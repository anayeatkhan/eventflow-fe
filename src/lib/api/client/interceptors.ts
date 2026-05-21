import { AxiosError, InternalAxiosRequestConfig } from "axios";

import { authApi } from "@/lib/api/client/auth-api";

import { AuthError } from "../shared/auth-error";
import { apiClient } from "./axios";
import { refreshQueue } from "./queue";

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

function toError(err: unknown): Error {
  if (err instanceof Error) return err;
  return new Error(String(err));
}

function attachResponseInterceptor() {
  apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as RetryConfig;

      if (error.response?.status !== 401 || originalRequest._retry) {
        return Promise.reject(error);
      }

      if (refreshQueue.isRefreshing()) {
        return new Promise((resolve, reject) => {
          refreshQueue.add(
            () => resolve(apiClient(originalRequest)),
            (err: unknown) => reject(toError(err)),
          );
        });
      }

      originalRequest._retry = true;
      refreshQueue.setRefreshing(true);

      try {
        await authApi.refresh();
        refreshQueue.resolve();
        return apiClient(originalRequest);
      } catch (refreshError: unknown) {
        refreshQueue.reject(toError(refreshError));
        return Promise.reject(new AuthError());
      } finally {
        refreshQueue.setRefreshing(false);
      }
    },
  );
}

let isSetup = false;

export function setupInterceptors() {
  if (isSetup) return;
  isSetup = true;

  attachResponseInterceptor();
}
