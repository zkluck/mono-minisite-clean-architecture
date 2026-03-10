export type Primitive = string | number | boolean;

export interface HttpRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  query?: Record<string, Primitive | null | undefined>;
  body?: unknown;
  timeoutMs?: number;
  includeToken?: boolean;
}

export class HttpError extends Error {
  status: number;
  payload: unknown;

  constructor(message: string, status: number, payload: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.payload = payload;
  }
}

/**
 * 统一请求内核。
 * 负责构造 URL、注入 token、解析响应、处理超时和统一抛错。
 */
export class HttpClient {
  constructor(
    private readonly getBaseUrl: () => string,
    private readonly getToken: () => string
  ) {}

  async request<T>(path: string, options: HttpRequestOptions = {}): Promise<T> {
    const controller = new AbortController();
    const timeoutMs = options.timeoutMs ?? 30000;
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(this.buildUrl(path, options.query), {
        method: options.method || "GET",
        headers: this.buildHeaders(options),
        body: this.buildBody(options.body, options.headers),
        signal: controller.signal,
      });

      const payload = await this.parsePayload(response);

      if (!response.ok) {
        throw new HttpError("接口请求失败", response.status, payload);
      }

      if (this.isWrappedPayload(payload)) {
        if (payload.status === 200 || payload.code === 0) {
          return (payload.data ?? payload) as T;
        }

        throw new HttpError(
          payload.message || payload.msg || "业务请求失败",
          response.status,
          payload
        );
      }

      return payload as T;
    } catch (error) {
      if (error instanceof HttpError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new HttpError("请求超时", 408, null);
      }

      throw new HttpError("网络异常", 500, error);
    } finally {
      window.clearTimeout(timer);
    }
  }

  private buildUrl(
    path: string,
    query?: Record<string, Primitive | null | undefined>
  ) {
    const baseUrl = this.getBaseUrl().replace(/\/$/, "");
    const requestUrl = new URL(`${baseUrl}${path.startsWith("/") ? path : `/${path}`}`);

    Object.entries(query || {}).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        requestUrl.searchParams.set(key, String(value));
      }
    });

    return requestUrl.toString();
  }

  private buildHeaders(options: HttpRequestOptions) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (options.includeToken !== false) {
      const token = this.getToken();

      if (token) {
        headers.token = token;
      }
    }

    return headers;
  }

  private buildBody(
    body: unknown,
    headers: Record<string, string> | undefined
  ): BodyInit | null {
    if (body === undefined || body === null) {
      return null;
    }

    const contentType = headers?.["Content-Type"] || headers?.["content-type"];

    if (contentType === "application/x-www-form-urlencoded") {
      return new URLSearchParams(body as Record<string, string>).toString();
    }

    if (body instanceof FormData) {
      return body;
    }

    return JSON.stringify(body);
  }

  private async parsePayload(response: Response) {
    const text = await response.text();

    if (!text) {
      return null;
    }

    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }

  private isWrappedPayload(payload: unknown): payload is {
    code?: number;
    data?: unknown;
    msg?: string;
    message?: string;
    status?: number;
  } {
    return typeof payload === "object" && payload !== null;
  }
}
