import { authClient } from "./auth-client";

export const authApi = {
  // later will change the return type: just placeholder things here
  async login(email: string, password: string): Promise<void> {
    // NestJS sets httpOnly cookies in the response — nothing to return
    await authClient.post("/auth/login", { email, password });
  },

  async refresh(): Promise<void> {
    // Browser sends refresh token cookie automatically
    // NestJS rotates both tokens and sets fresh cookies
    await authClient.post("/auth/refresh");
  },

  async logout(): Promise<void> {
    await authClient.post("/auth/logout");
    // NestJS clears the cookies via Set-Cookie: maxAge=0
  },
};
