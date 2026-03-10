import { createHashRouter } from "react-router-dom";
import { AppLayout } from "@/app/layouts/AppLayout";
import { ActivityPage } from "@/features/activity/components/ActivityPage";
import { PlaygroundPage } from "@/features/playground/components/PlaygroundPage";

/**
 * 活动模板默认采用 hash 路由。
 * 这样即使最终以静态 HTML 部署，也不依赖服务端回源配置。
 */
export const router = createHashRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <ActivityPage />,
      },
      {
        path: "playground",
        element: <PlaygroundPage />,
      },
    ],
  },
]);

