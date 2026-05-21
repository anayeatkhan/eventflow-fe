"use server";

import { signInSchema } from "../schemas/sign-in.schema";

export async function signInAction(data: unknown) {
  const parsed = signInSchema.parse(data);

  // TODO: will replace with real API call when backend is ready
  if (process.env.NODE_ENV === "development") {
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("DEV: sign-up payload →", parsed);
    return;
  }

  const res = await fetch(`${process.env.API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed),
  });

  if (!res.ok) {
    throw new Error("Sign-up failed");
  }
}
