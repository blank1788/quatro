// components/providers/user-provider.tsx

"use client";

import { createContext, useContext } from "react";
import type { User } from "@/lib/auth";

type UserContextValue = {
  user: User;
};

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ user, children }: { user: User; children: React.ReactNode }) {
  return <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }

  return context;
}
