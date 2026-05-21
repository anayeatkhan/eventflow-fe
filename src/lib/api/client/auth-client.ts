import axios from "axios";

import { clientEnv } from "@/lib/env.client";

export const authClient = axios.create({
  baseURL: clientEnv.NEXT_PUBLIC_API_URL,
  timeout: 10_000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});
