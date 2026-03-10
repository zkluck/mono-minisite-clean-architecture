/* eslint-disable */
import { AppConfigStore } from "@/shared/config/appConfig";
import { HttpClient } from "@/shared/http/HttpClient";
import { pickKeys } from "./baseInterface";
import type { QueryData, RequestExtraConfig, Response } from "./baseInterface";

import * as giftBagController from "../IgiftBagController";

const httpClient = new HttpClient(
  () => AppConfigStore.apiOrigin,
  () => AppConfigStore.token
);

/**
 * 获取礼包列表
 */
export function getApiBundleList(
  params: giftBagController.GetApiBundleListParams,
  extraConfig: RequestExtraConfig = {}
): Response<giftBagController.GiftBagResList> {
  const requestUrl = "/api/bundle/list";
  return httpClient.request<giftBagController.GiftBagResList>(requestUrl, {
    ...extraConfig,
    method: "GET",
    query: params as unknown as QueryData,
  });
}

/**
 * 查询礼包详情
 */
export function getApiBundleIdDetail(
  params: giftBagController.GetApiBundleIdDetailParams,
  extraConfig: RequestExtraConfig = {}
): Response<giftBagController.GiftBagDetailRes> {
  const requestUrl = `/api/bundle/${params.id}/detail`;
  return httpClient.request<giftBagController.GiftBagDetailRes>(requestUrl, {
    ...extraConfig,
    method: "GET",
    query: params as unknown as QueryData,
  });
}
