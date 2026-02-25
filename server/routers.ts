import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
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

  web3: router({
    getTransactions: protectedProcedure.query(async ({ ctx }) =>
      await db.getUserTransactions(ctx.user.id)
    ),
    getDeployedContracts: protectedProcedure.query(async ({ ctx }) =>
      await db.getUserDeployedContracts(ctx.user.id)
    ),
    getContractTransactions: publicProcedure
      .input((val: unknown) => {
        if (typeof val === 'string') return val;
        throw new Error('Invalid input');
      })
      .query(async ({ input }) => await db.getContractTransactions(input)),
  })
});

export type AppRouter = typeof appRouter;
