/* eslint-disable */
import { AppConfigStore } from "@/shared/config/appConfig";
import { HttpClient } from "@/shared/http/HttpClient";
import { pickKeys } from "./baseInterface";
import type { QueryData, RequestExtraConfig, Response } from "./baseInterface";

import * as taskController from "../ItaskController";

const httpClient = new HttpClient(
  () => AppConfigStore.apiOrigin,
  () => AppConfigStore.token
);

/**
 * 获取地图活动配置基础数据
 */
export function getApiMapActivityConfigs(
  extraConfig: RequestExtraConfig = {}
): Response<object> {
  const requestUrl = "/api/map/activity/configs";
  return httpClient.request<object>(requestUrl, {
    ...extraConfig,
    method: "GET",
  });
}

/**
 * 地图活动列表搜索
 */
export function getApiMapActivityList(
  params: taskController.GetApiMapActivityListParams,
  extraConfig: RequestExtraConfig = {}
): Response<taskController.TaskSearchResList> {
  const requestUrl = "/api/map/activity/list";
  return httpClient.request<taskController.TaskSearchResList>(requestUrl, {
    ...extraConfig,
    method: "GET",
    query: params as unknown as QueryData,
  });
}
