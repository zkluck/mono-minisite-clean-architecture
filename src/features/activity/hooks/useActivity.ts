import { useEffect, useState } from "react";
import { AppConfigStore } from "@/shared/config/appConfig";
import { activityService } from "@/features/activity/api/activityService";
import { ActivityTask, ActivityUserInfo } from "@/features/activity/model/activity";
import { tracker } from "@/shared/tracking/tracker";
import { message } from "@/shared/ui/message";

const fallbackData: ActivityUserInfo = {
  playerId: 10001,
  nickname: "示例玩家",
  amount: 3,
  remark: "这里展示的是可直接开发新活动的默认示例数据。",
  tasks: [
    { code: "login", title: "登录活动页面", status: "claimed" },
    { code: "bind-role", title: "绑定角色信息", status: "done" },
    { code: "share", title: "完成一次分享", status: "todo" },
  ],
};

export function useActivity() {
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState<ActivityUserInfo>(fallbackData);

  async function reload() {
    setLoading(true);

    try {
      const data = await activityService.getUserInfo();
      setUserInfo(data);
      tracker.track("activity_user_loaded", {
        playerId: data.playerId,
      });
    } catch {
      setUserInfo(fallbackData);
      message.info("真实接口不可用，已回退到模板示例数据。");
    } finally {
      setLoading(false);
    }
  }

  async function claimTask(task: ActivityTask) {
    try {
      await activityService.acquireTask(task.code);
      setUserInfo((prev) => ({
        ...prev,
        tasks: prev.tasks.map((item) =>
          item.code === task.code ? { ...item, status: "claimed" } : item
        ),
      }));
      tracker.track("activity_task_claimed", {
        taskCode: task.code,
      });
      message.success(`任务 ${task.title} 已领取`);
    } catch {
      message.error("领取失败，请检查接口或 Mock 配置。");
    }
  }

  useEffect(() => {
    void reload();
  }, []);

  return {
    loading,
    userInfo,
    enableMock: AppConfigStore.enableMock,
    reload,
    claimTask,
  };
}
