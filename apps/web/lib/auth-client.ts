// import { sentinelClient  from "@better-auth/infra/client";

import { apiKeyClient } from "@better-auth/api-key/client";
import {
  adminClient,
  emailOTPClient,
  inferAdditionalFields,
  lastLoginMethodClient,
  magicLinkClient,
  multiSessionClient,
  usernameClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import type { auth } from "./auth";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  plugins: [
    inferAdditionalFields<typeof auth>(),
    usernameClient(),
    magicLinkClient(),
    emailOTPClient(),
    lastLoginMethodClient(),
    multiSessionClient(),
    apiKeyClient(),
    // sentinelClient()
    adminClient(),
  ],
});

export const { signIn, useSession, signOut } = authClient;
