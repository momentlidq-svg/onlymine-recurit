import { COOKIE_NAME, ADMIN_COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { createKOL, getActiveKOLs, getKOLById, submitKOLApplication, getPendingKOLApplications, updateKOLApplicationStatus, saveKOLValuation } from "./kol";
import { getTodayAnalytics, getLast30DaysAnalytics, calculateDailyAnalytics, getTodayPageViews } from "./analytics";
import { authenticateAdmin } from "./admin-auth";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  adminAuth: router({
    login: publicProcedure
      .input(
        z.object({
          username: z.string(),
          password: z.string(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const admin = await authenticateAdmin(input.username, input.password);
        if (!admin) {
          throw new Error("Invalid username or password");
        }

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(ADMIN_COOKIE_NAME, admin.id.toString(), {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS,
          httpOnly: true,
          secure: true,
          sameSite: "lax",
        });

        return {
          success: true,
          adminId: admin.id,
          username: admin.username,
        };
      }),

    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(ADMIN_COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true };
    }),

    checkSession: publicProcedure.query(({ ctx }) => {
      const adminId = ctx.req.cookies[ADMIN_COOKIE_NAME];
      return { isLoggedIn: !!adminId, adminId };
    }),
  }),

  kol: router({
    listActive: publicProcedure.query(async () => {
      return await getActiveKOLs();
    }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await getKOLById(input.id);
      }),

    submitApplication: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          name: z.string(),
          followers: z.number().optional(),
          platform: z.string().optional(),
          bio: z.string().optional(),
          formData: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await submitKOLApplication({
          email: input.email,
          name: input.name,
          followers: input.followers,
          platform: input.platform,
          bio: input.bio,
          formData: input.formData,
          status: "pending",
        });
        return { success: true, id: result[0] };
      }),

    calculateValuation: publicProcedure
      .input(
        z.object({
          followers: z.number(),
          conversionRate: z.number().optional().default(0.02),
          ltv: z.number().optional().default(3000),
        })
      )
      .query(async ({ input }) => {
        const potentialMonthlyEarnings = Math.round(
          input.followers * input.conversionRate * input.ltv
        );
        return {
          followers: input.followers,
          conversionRate: `${(input.conversionRate * 100).toFixed(1)}%`,
          ltv: input.ltv,
          potentialMonthlyEarnings,
        };
      }),
  }),

  admin: router({
    // Get all KOL applications
    getApplications: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return await getPendingKOLApplications();
    }),

    // Update application status
    updateApplicationStatus: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["pending", "approved", "rejected"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        await updateKOLApplicationStatus(input.id, input.status);
        return { success: true };
      }),

    // Get analytics
    getTodayAnalytics: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return await getTodayAnalytics();
    }),

    getLast30DaysAnalytics: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return await getLast30DaysAnalytics();
    }),

    calculateDailyAnalytics: protectedProcedure
      .input(z.object({ date: z.string() }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }
        return await calculateDailyAnalytics(input.date);
      }),
  }),
});

export type AppRouter = typeof appRouter;
