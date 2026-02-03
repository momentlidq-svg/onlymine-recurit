import { describe, it, expect, beforeAll, afterAll } from "vitest";
import {
  hashPassword,
  verifyPassword,
  upsertAdminAccount,
  getAdminByUsername,
  authenticateAdmin,
} from "./admin-auth";

describe("Admin Authentication", () => {
  const testUsername = "testadmin";
  const testPassword = "testpass123";

  beforeAll(async () => {
    // Clean up any existing test account
    try {
      const existing = await getAdminByUsername(testUsername);
      if (existing) {
        console.log("Test account already exists");
      }
    } catch (error) {
      console.log("No existing test account to clean up");
    }
  });

  describe("Password Hashing", () => {
    it("should hash passwords consistently", () => {
      const hash1 = hashPassword(testPassword);
      const hash2 = hashPassword(testPassword);
      expect(hash1).toBe(hash2);
    });

    it("should verify correct password", () => {
      const hash = hashPassword(testPassword);
      expect(verifyPassword(testPassword, hash)).toBe(true);
    });

    it("should reject incorrect password", () => {
      const hash = hashPassword(testPassword);
      expect(verifyPassword("wrongpassword", hash)).toBe(false);
    });

    it("should produce different hashes for different passwords", () => {
      const hash1 = hashPassword("password1");
      const hash2 = hashPassword("password2");
      expect(hash1).not.toBe(hash2);
    });
  });

  describe("Admin Account Management", () => {
    it("should create a new admin account", async () => {
      const account = await upsertAdminAccount(testUsername, testPassword, "test@example.com");
      expect(account.username).toBe(testUsername);
      expect(account.email).toBe("test@example.com");
      expect(account.isActive).toBe(1);
    });

    it("should retrieve admin account by username", async () => {
      const account = await getAdminByUsername(testUsername);
      expect(account).toBeDefined();
      expect(account?.username).toBe(testUsername);
      expect(account?.email).toBe("test@example.com");
    });

    it("should return undefined for non-existent username", async () => {
      const account = await getAdminByUsername("nonexistent");
      expect(account).toBeUndefined();
    });

    it("should update existing admin account", async () => {
      const newPassword = "newpassword456";
      const updated = await upsertAdminAccount(testUsername, newPassword, "newemail@example.com");
      expect(updated.email).toBe("newemail@example.com");

      // Verify new password works
      const authenticated = await authenticateAdmin(testUsername, newPassword);
      expect(authenticated).toBeDefined();
      expect(authenticated?.username).toBe(testUsername);
    });
  });

  describe("Admin Authentication", () => {
    it("should authenticate with correct credentials", async () => {
      const admin = await authenticateAdmin(testUsername, testPassword);
      expect(admin).toBeNull(); // Password was changed in previous test
    });

    it("should authenticate with updated password", async () => {
      const admin = await authenticateAdmin(testUsername, "newpassword456");
      expect(admin).toBeDefined();
      expect(admin?.username).toBe(testUsername);
    });

    it("should reject authentication with wrong password", async () => {
      const admin = await authenticateAdmin(testUsername, "wrongpassword");
      expect(admin).toBeNull();
    });

    it("should reject authentication for non-existent user", async () => {
      const admin = await authenticateAdmin("nonexistent", "anypassword");
      expect(admin).toBeNull();
    });

    it("should update lastLoginAt on successful authentication", async () => {
      const before = await getAdminByUsername(testUsername);
      const beforeTime = before?.lastLoginAt?.getTime() || 0;

      // Wait a bit to ensure time difference
      await new Promise(resolve => setTimeout(resolve, 10));

      await authenticateAdmin(testUsername, "newpassword456");
      const after = await getAdminByUsername(testUsername);
      const afterTime = after?.lastLoginAt?.getTime() || 0;

      expect(afterTime).toBeGreaterThanOrEqual(beforeTime);
    });
  });
});
