import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// TODO: Add your tables here
/**
 * KOL (Key Opinion Leader) information table
 * Stores creator/influencer profile data
 */
export const kols = mysqlTable("kols", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  followers: int("followers").default(0),
  bio: text("bio"),
  avatarUrl: text("avatarUrl"),
  isActive: int("isActive").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type KOL = typeof kols.$inferSelect;
export type InsertKOL = typeof kols.$inferInsert;

/**
 * KOL Application Form submissions
 * Stores form data when KOLs apply to join the platform
 */
export const kolApplications = mysqlTable("kolApplications", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  followers: int("followers"),
  platform: varchar("platform", { length: 100 }),
  bio: text("bio"),
  formData: text("formData"),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type KOLApplication = typeof kolApplications.$inferSelect;
export type InsertKOLApplication = typeof kolApplications.$inferInsert;

/**
 * KOL Valuation Data
 * Stores calculated valuation/earnings potential for KOLs
 */
export const kolValuations = mysqlTable("kolValuations", {
  id: int("id").autoincrement().primaryKey(),
  kolId: int("kolId").references(() => kols.id),
  followers: int("followers"),
  conversionRate: varchar("conversionRate", { length: 50 }),
  ltv: int("ltv"),
  potentialMonthlyEarnings: int("potentialMonthlyEarnings"),
  calculatedAt: timestamp("calculatedAt").defaultNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type KOLValuation = typeof kolValuations.$inferSelect;
export type InsertKOLValuation = typeof kolValuations.$inferInsert;


/**
 * Page Views tracking for analytics
 * Records each page visit with metadata
 */
export const pageViews = mysqlTable("pageViews", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: varchar("sessionId", { length: 64 }).notNull(),
  userId: int("userId"),
  page: varchar("page", { length: 255 }).notNull(),
  referrer: varchar("referrer", { length: 512 }),
  userAgent: text("userAgent"),
  country: varchar("country", { length: 100 }),
  region: varchar("region", { length: 100 }),
  city: varchar("city", { length: 100 }),
  deviceType: varchar("deviceType", { length: 50 }), // desktop, mobile, tablet
  browser: varchar("browser", { length: 100 }),
  os: varchar("os", { length: 100 }),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type PageView = typeof pageViews.$inferSelect;
export type InsertPageView = typeof pageViews.$inferInsert;

/**
 * Analytics summary data
 * Aggregated statistics for dashboard display
 */
export const analytics = mysqlTable("analytics", {
  id: int("id").autoincrement().primaryKey(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  totalPV: int("totalPV").default(0),
  totalUV: int("totalUV").default(0),
  uniqueUsers: int("uniqueUsers").default(0),
  topPages: text("topPages"), // JSON array
  topReferrers: text("topReferrers"), // JSON array
  deviceBreakdown: text("deviceBreakdown"), // JSON object
  geoBreakdown: text("geoBreakdown"), // JSON object
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Analytics = typeof analytics.$inferSelect;
export type InsertAnalytics = typeof analytics.$inferInsert;

/**
 * Local Admin Accounts for non-OAuth authentication
 * Separate from Manus OAuth users table
 */
export const adminAccounts = mysqlTable("adminAccounts", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  isActive: int("isActive").default(1),
  lastLoginAt: timestamp("lastLoginAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AdminAccount = typeof adminAccounts.$inferSelect;
export type InsertAdminAccount = typeof adminAccounts.$inferInsert;
