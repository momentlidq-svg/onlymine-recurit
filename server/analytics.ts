import { eq, sql, gte, lte, and } from "drizzle-orm";
import { InsertPageView, pageViews, analytics } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Track a page view
 */
export async function trackPageView(data: InsertPageView) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(pageViews).values(data);
}

/**
 * Get analytics for a specific date range
 */
export async function getAnalyticsByDateRange(startDate: string, endDate: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(analytics)
    .where(and(gte(analytics.date, startDate), lte(analytics.date, endDate)));

  return result;
}

/**
 * Get today's analytics
 */
export async function getTodayAnalytics() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const today = new Date().toISOString().split("T")[0];
  const result = await db.select().from(analytics).where(eq(analytics.date, today)).limit(1);

  return result[0];
}

/**
 * Get page views for today
 */
export async function getTodayPageViews() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const result = await db
    .select()
    .from(pageViews)
    .where(gte(pageViews.timestamp, today));

  return result;
}

/**
 * Calculate and save daily analytics
 */
export async function calculateDailyAnalytics(date: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const startOfDay = new Date(`${date}T00:00:00Z`);
  const endOfDay = new Date(`${date}T23:59:59Z`);

  // Get all page views for the day
  const views = await db
    .select()
    .from(pageViews)
    .where(and(gte(pageViews.timestamp, startOfDay), lte(pageViews.timestamp, endOfDay)));

  // Calculate metrics
  const totalPV = views.length;
  const uniqueSessions = new Set(views.map((v) => v.sessionId)).size;
  const uniqueUsers = new Set(views.map((v) => v.userId).filter(Boolean)).size;

  // Top pages
  const pageCount = views.reduce(
    (acc, v) => {
      acc[v.page] = (acc[v.page] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const topPages = Object.entries(pageCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([page, count]) => ({ page, count }));

  // Top referrers
  const referrerCount = views.reduce(
    (acc, v) => {
      if (v.referrer) {
        acc[v.referrer] = (acc[v.referrer] || 0) + 1;
      }
      return acc;
    },
    {} as Record<string, number>
  );

  const topReferrers = Object.entries(referrerCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([referrer, count]) => ({ referrer, count }));

  // Device breakdown
  const deviceCount = views.reduce(
    (acc, v) => {
      const device = v.deviceType || "unknown";
      acc[device] = (acc[device] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  // Geo breakdown
  const geoCount = views.reduce(
    (acc, v) => {
      const geo = v.country || "unknown";
      acc[geo] = (acc[geo] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  // Save analytics
  await db.insert(analytics).values({
    date,
    totalPV,
    totalUV: uniqueSessions,
    uniqueUsers,
    topPages: JSON.stringify(topPages),
    topReferrers: JSON.stringify(topReferrers),
    deviceBreakdown: JSON.stringify(deviceCount),
    geoBreakdown: JSON.stringify(geoCount),
  });

  return {
    date,
    totalPV,
    totalUV: uniqueSessions,
    uniqueUsers,
    topPages,
    topReferrers,
    deviceBreakdown: deviceCount,
    geoBreakdown: geoCount,
  };
}

/**
 * Get last 30 days analytics
 */
export async function getLast30DaysAnalytics() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const today = new Date();
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  const startDate = thirtyDaysAgo.toISOString().split("T")[0];
  const endDate = today.toISOString().split("T")[0];

  const result = await db
    .select()
    .from(analytics)
    .where(and(gte(analytics.date, startDate), lte(analytics.date, endDate)));

  return result;
}
