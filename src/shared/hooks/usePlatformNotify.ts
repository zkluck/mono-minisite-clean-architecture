import { useEffect } from "react";
import { platformBridge } from "@/shared/platform/platformBridge";

/**
 * 平台通知监听 Hook。
 * 业务层不再直接 connect / disconnect。
 */
export function usePlatformNotify(listener: (...args: unknown[]) => void) {
  useEffect(() => {
    return platformBridge.subscribeNotify(listener);
  }, [listener]);
}

