/* eslint-disable */
import { AppConfigStore } from "@/shared/config/appConfig";
import { HttpClient } from "@/shared/http/HttpClient";
import { pickKeys } from "./baseInterface";
import type { QueryData, RequestExtraConfig, Response } from "./baseInterface";

import * as activityUserController from "../IactivityUserController";

const httpClient = new HttpClient(
  () => AppConfigStore.apiOrigin,
  () => AppConfigStore.token
);

/**
 * 查询活动用户信息
 */
export function getApiActivityFind_user_info(
  extraConfig: RequestExtraConfig = {}
): Response<activityUserController.ActivityUserRes> {
  const requestUrl = "/api/activity/find_user_info";
  return httpClient.request<activityUserController.ActivityUserRes>(
    requestUrl,
    {
      ...extraConfig,
      method: "GET",
    }
  );
}

/**
 * 查询活动用户进度
 */
export function getApiActivityFind_user_status(
  extraConfig: RequestExtraConfig = {}
): Response<activityUserController.ActivityUserStatusRes> {
  const requestUrl = "/api/activity/find_user_status";
  return httpClient.request<activityUserController.ActivityUserStatusRes>(
    requestUrl,
    {
      ...extraConfig,
      method: "GET",
    }
  );
}
