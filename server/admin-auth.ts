import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import crypto from "crypto";
import { adminAccounts, AdminAccount, InsertAdminAccount } from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

/**
 * Hash password using SHA-256
 */
export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

/**
 * Verify password against hash
 */
export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

/**
 * Get admin account by username
 */
export async function getAdminByUsername(username: string): Promise<AdminAccount | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get admin: database not available");
    return undefined;
  }

  try {
    const result = await db
      .select()
      .from(adminAccounts)
      .where(eq(adminAccounts.username, username))
      .limit(1);

    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get admin by username:", error);
    throw error;
  }
}

/**
 * Create or update admin account
 */
export async function upsertAdminAccount(
  username: string,
  password: string,
  email?: string
): Promise<AdminAccount> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    const passwordHash = hashPassword(password);
    const existing = await getAdminByUsername(username);

    if (existing) {
      // Update existing account
      await db
        .update(adminAccounts)
        .set({
          passwordHash,
          email: email || existing.email,
          updatedAt: new Date(),
        })
        .where(eq(adminAccounts.username, username));

      return {
        ...existing,
        passwordHash,
        email: email || existing.email,
        updatedAt: new Date(),
      };
    } else {
      // Create new account
      const newAccount: InsertAdminAccount = {
        username,
        passwordHash,
        email,
        isActive: 1,
      };

      await db.insert(adminAccounts).values(newAccount);
      const created = await getAdminByUsername(username);
      if (!created) {
        throw new Error("Failed to create admin account");
      }
      return created;
    }
  } catch (error) {
    console.error("[Database] Failed to upsert admin account:", error);
    throw error;
  }
}

/**
 * Authenticate admin with username and password
 */
export async function authenticateAdmin(
  username: string,
  password: string
): Promise<AdminAccount | null> {
  try {
    const admin = await getAdminByUsername(username);

    if (!admin || admin.isActive === 0) {
      return null;
    }

    if (!verifyPassword(password, admin.passwordHash)) {
      return null;
    }

    // Update last login time
    const db = await getDb();
    if (db) {
      await db
        .update(adminAccounts)
        .set({ lastLoginAt: new Date() })
        .where(eq(adminAccounts.username, username));
    }

    return admin;
  } catch (error) {
    console.error("[Admin Auth] Authentication failed:", error);
    return null;
  }
}

/**
 * Initialize default admin account (admin01/admin001)
 */
export async function initializeDefaultAdmin(): Promise<void> {
  try {
    const existing = await getAdminByUsername("admin01");
    if (!existing) {
      await upsertAdminAccount("admin01", "admin001", "admin@onlymine.local");
      console.log("[Admin Auth] Default admin account created: admin01");
    }
  } catch (error) {
    console.error("[Admin Auth] Failed to initialize default admin:", error);
  }
}
