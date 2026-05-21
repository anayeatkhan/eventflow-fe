import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL missing");
}

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 15_000,
  withCredentials: true,
});
