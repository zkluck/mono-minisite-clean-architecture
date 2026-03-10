/* eslint-disable */

export interface GetApiMapActivityConfigsParams {
  /** 占位符，不传值，请忽略 */
  __placeholder__?: number;
}

export interface GetApiMapActivityListParams {
  /** mapId */
  mapId: number;
}

export interface TaskSearchResList {
  rows: TaskSearchRes[];
  total: number;
}

export interface TaskSearchRes {
  /** 活动类型 */
  actType: string;
  /** 活动结束时间 */
  endTime: string;
  /** 活动ID */
  id: number;
  /** 活动名称 */
  name: string;
  /** 活动规则 */
  rule: string;
  /** 活动开始时间 */
  startTime: string;
  /** 状态 */
  status: number;
  /** 权重 */
  weight: number;
}
