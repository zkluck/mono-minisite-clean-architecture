import { AppConfigStore } from "@/shared/config/appConfig";
import { tracker } from "@/shared/tracking/tracker";

let initialized = false;

export function initApp() {
  if (initialized) {
    return;
  }

  // 统一初始化埋点，避免业务页面自行重复调用。
  tracker.init({
    appName: AppConfigStore.appName,
    enabled: AppConfigStore.trackEnabled,
    trackKey: AppConfigStore.trackKey,
  });

  tracker.track("app_bootstrap", {
    activityCode: AppConfigStore.activityCode,
  });

  initialized = true;
}
