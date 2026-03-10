import { HttpRequestOptions } from "@/shared/http/HttpClient";
import { runtimeHttpClient } from "@/shared/http/runtimeClient";

type QueryValue = string | number | boolean | null | undefined;
type QueryMap = Record<string, QueryValue>;

/**
 * 基于 basePath 生成领域服务，减少业务层重复拼接路径。
 */
export function createService(basePath: string) {
  const createPath = (path: string) => `${basePath}${path}`;

  return {
    get<T>(path: string, query?: QueryMap, options?: HttpRequestOptions) {
      return runtimeHttpClient.request<T>(createPath(path), {
        ...options,
        method: "GET",
        query,
      });
    },

    post<T>(
      path: string,
      body?: unknown,
      options?: Omit<HttpRequestOptions, "body">
    ) {
      return runtimeHttpClient.request<T>(createPath(path), {
        ...options,
        method: "POST",
        body,
      });
    },

    put<T>(
      path: string,
      body?: unknown,
      options?: Omit<HttpRequestOptions, "body">
    ) {
      return runtimeHttpClient.request<T>(createPath(path), {
        ...options,
        method: "PUT",
        body,
      });
    },

    delete<T>(path: string, query?: QueryMap, options?: HttpRequestOptions) {
      return runtimeHttpClient.request<T>(createPath(path), {
        ...options,
        method: "DELETE",
        query,
      });
    },
  };
}
