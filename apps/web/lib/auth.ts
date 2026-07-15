// import { dash } from "@better-auth/infra";

import { apiKey } from "@better-auth/api-key";
import * as schema from "@quatro/database";
import { db } from "@quatro/database";
import { sendEmail } from "@quatro/email";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth/minimal";
import { nextCookies } from "better-auth/next-js";
import { admin as adminPlugin, lastLoginMethod, multiSession, username } from "better-auth/plugins";
// import SignInOTPEmail from "@/components/emails/otp/signin-otp";
import { ac, admin, user } from "@/config/permissions";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
    // sendResetPassword: async ({ user, url }) => {
    //   await sendEmail({
    //     to: user.email,
    //     subject: "Reset your password",
    //     react: PasswordResetEmail({
    //       userEmail: user.email,
    //       resetUrl: url,
    //       userName: user.name,
    //     }),
    //   });
    // },
    onPasswordReset: async ({ user }) => {
      await sendEmail({
        subject: "Security Notice",
        text: `${user.name} your password for account ${user.email} has been changed. If you are unaware of this, please contact our support immedietly. if not, ignore this message.`,
        to: user.email,
      });
    },
    requireEmailVerification: true,
  },
  emailVerification: {
    autoSignInAfterVerification: true,
    expiresIn: 1 * 60 * 60, //? In seconds - 1 Hour
    sendOnSignUp: true,
  },
  experimental: {
    // joins: true,
  },
  plugins: [
    lastLoginMethod(),
    username(),
    multiSession(),
    apiKey(),
    // dash(),
    // emailOTP({
    //   expiresIn: 600, //? In seconds - 10 Minutes
    //   async sendVerificationOTP({ email, otp, type }) {
    //       if (type === "sign-in") {
    //           await sendEmail({
    //             to: email,
    //             subject: "Sign in to your account",
    //             react: SignInOTPEmail({
    //               email,
    //               otp,
    //             }),
    //           });
    //       } else if (type === "email-verification") {
    //           await sendEmail({
    //             to: email,
    //             subject: "Verify your email address",
    //             react: UserVerificationOTPEmail({
    //               userEmail: email,
    //               otp: otp,
    //             }),
    //           });
    //       } else {
    //           await sendEmail({
    //             to: email,
    //             subject: "Reset your password",
    //             react: PasswordResetOTPEmail({
    //               userEmail: email,
    //               otp: otp,
    //             }),
    //           });
    //       }
    //   },
    // }),
    adminPlugin({
      ac,
      adminUserIds: ["Eb0Frt8WKYU9ilOzffpeJ93OhZSDWAzP"], // Nima Jafarlou
      roles: {
        admin,
        user,
      },
    }),
    nextCookies(),
  ],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, //INFO: Cache duration in seconds - 5 Minutes
    },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  user: {
    additionalFields: {
      bio: {
        required: false,
        type: "string",
      },
      department: {
        input: false,
        required: false,
        type: "string",
      },
      lastSeen: {
        input: false,
        required: false,
        type: "date",
      },
      location: {
        required: false,
        type: "string",
      },
      position: {
        input: false,
        required: false,
        type: "string",
      },
      status: {
        defaultValue: "offline",
        input: false,
        required: true,
        type: "string",
      },
      website: {
        required: false,
        type: "string",
      },
    },
  },
});

type Session = typeof auth.$Infer.Session;
type User = typeof auth.$Infer.Session.user;

export type { Session, User };
