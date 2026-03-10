import { AppConfigStore } from "@/shared/config/appConfig";
import { HttpClient } from "@/shared/http/HttpClient";

/**
 * 全局请求客户端。
 * 所有领域服务都建议基于它来创建。
 */
export const runtimeHttpClient = new HttpClient(
  () => AppConfigStore.apiOrigin,
  () => AppConfigStore.token
);

