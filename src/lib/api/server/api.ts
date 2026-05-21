import { cookies } from "next/headers";

export async function api(endpoint: string, options: RequestInit = {}) {
  const cookieStore = await cookies();

  // const accessToken = cookieStore.get("access_token")?.value;

  let response = await fetch(`${process.env.API_URL}${endpoint}`, {
    ...options,
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  if (response.status === 401) {
    const refreshToken = cookieStore.get("refresh_token")?.value;

    const refreshRes = await fetch(`${process.env.API_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    if (refreshRes.ok) {
      // temporary: later data will be typesafe according to our backend logic
      const data = (await refreshRes.json()) as { accessToken: string };

      cookieStore.set("access_token", data.accessToken);

      response = await fetch(`${process.env.API_URL}${endpoint}`, {
        ...options,
        headers: {
          Authorization: `Bearer ${data.accessToken}`,
        },
      });
    }
  }

  return response;
}
