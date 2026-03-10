/**
 * 服务映射文件
 * 由 scripts/toolchain/generate-service-mapper.cjs 自动生成
 */

import { getApiActivityFind_user_info, getApiActivityFind_user_status } from './activity/api/activityUserController';
import { getApiMapActivityConfigs, getApiMapActivityList } from './activity/api/taskController';
import { getApiBundleList, getApiBundleIdDetail } from './activity/api/giftBagController';

export const activityUserInfo = getApiActivityFind_user_info;
export const activityUserStatus = getApiActivityFind_user_status;
export const activityConfigBase = getApiMapActivityConfigs;
export const activityList = getApiMapActivityList;
export const bundleList = getApiBundleList;
export const bundleDetail = getApiBundleIdDetail;
