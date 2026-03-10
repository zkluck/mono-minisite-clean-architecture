import { AppConfigStore } from "@/shared/config/appConfig";
import { createService } from "@/shared/http/createService";
import { platformBridge } from "@/shared/platform/platformBridge";
import { ActivityUserInfo } from "@/features/activity/model/activity";
import {
  claimMockTask,
  getMockActivityUserInfo,
} from "@/features/activity/mock/activityMock";

const activityApi = createService(
  `/api/v1/activity/${AppConfigStore.activityCode}`
);

export const activityService = {
  async getUserInfo() {
    if (AppConfigStore.enableMock) {
      return getMockActivityUserInfo();
    }

    return activityApi.get<ActivityUserInfo>("/user");
  },

  async acquireTask(taskCode: string) {
    if (AppConfigStore.enableMock) {
      return claimMockTask(taskCode);
    }

    return activityApi.post<{ success: boolean }>(`/task/${taskCode}/claim`);
  },

  async getRuneAmount(cfgKey: string) {
    return platformBridge.getItemStatusByCfgkey(cfgKey);
  },
};
