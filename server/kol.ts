import { eq } from "drizzle-orm";
import { InsertKOL, InsertKOLApplication, kols, kolApplications, kolValuations } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Create a new KOL profile
 */
export async function createKOL(data: InsertKOL) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(kols).values(data);
  return result;
}

/**
 * Get KOL by ID
 */
export async function getKOLById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(kols).where(eq(kols.id, id)).limit(1);
  return result[0];
}

/**
 * Get all active KOLs
 */
export async function getActiveKOLs() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(kols).where(eq(kols.isActive, 1));
  return result;
}

/**
 * Update KOL profile
 */
export async function updateKOL(id: number, data: Partial<InsertKOL>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(kols).set(data).where(eq(kols.id, id));
}

/**
 * Submit KOL application form
 */
export async function submitKOLApplication(data: InsertKOLApplication) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(kolApplications).values(data);
  return result;
}

/**
 * Get all KOL applications
 */
export async function getKOLApplications() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(kolApplications);
  return result;
}

/**
 * Get pending KOL applications
 */
export async function getPendingKOLApplications() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(kolApplications).where(eq(kolApplications.status, "pending"));
  return result;
}

/**
 * Update KOL application status
 */
export async function updateKOLApplicationStatus(id: number, status: "pending" | "approved" | "rejected") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(kolApplications).set({ status }).where(eq(kolApplications.id, id));
}

/**
 * Calculate and save KOL valuation
 */
export async function saveKOLValuation(kolId: number, followers: number, conversionRate: number = 0.02, ltv: number = 3000) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const potentialMonthlyEarnings = Math.round(followers * conversionRate * ltv);

  const result = await db.insert(kolValuations).values({
    kolId,
    followers,
    conversionRate: `${(conversionRate * 100).toFixed(1)}%`,
    ltv,
    potentialMonthlyEarnings,
  });

  return { potentialMonthlyEarnings, followers, conversionRate, ltv };
}
