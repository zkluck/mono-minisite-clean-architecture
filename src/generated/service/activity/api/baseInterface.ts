/* eslint-disable */
import type { HttpRequestOptions } from "@/shared/http/HttpClient";

export type Primitive = string | number | boolean | null | undefined;
export type QueryData = Record<string, Primitive>;
export type Response<T> = Promise<T>;
export type RequestExtraConfig = Omit<
  HttpRequestOptions,
  "method" | "body" | "query"
>;

export function pickKeys<T extends Record<string, unknown>>(
  source: T,
  keys: string[]
) {
  return keys.reduce((result, key) => {
    if (key in source) {
      result[key] = source[key];
    }
    return result;
  }, {} as Record<string, unknown>);
}
