import { useEffect } from "react";

/**
 * 防止在活动页里因为 Ctrl/Command + 滚轮触发浏览器缩放。
 */
export function usePreventWheelZoom() {
  useEffect(() => {
    const preventWheelZoom = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
      }
    };

    document.addEventListener("wheel", preventWheelZoom, { passive: false });

    return () => {
      document.removeEventListener("wheel", preventWheelZoom);
    };
  }, []);
}

