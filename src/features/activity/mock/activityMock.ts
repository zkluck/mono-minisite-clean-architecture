import { ActivityTask, ActivityUserInfo } from "@/features/activity/model/activity";

let mockUserInfo: ActivityUserInfo = {
  playerId: 10001,
  nickname: "示例玩家",
  amount: 3,
  remark: "这里是完整模板下的本地 Mock 数据，可直接开始开发活动页面。",
  tasks: [
    { code: "login", title: "登录活动页面", status: "claimed" },
    { code: "bind-role", title: "绑定角色信息", status: "done" },
    { code: "share", title: "完成一次分享", status: "todo" },
  ],
};

export async function getMockActivityUserInfo() {
  return wait(mockUserInfo);
}

export async function claimMockTask(taskCode: string) {
  mockUserInfo = {
    ...mockUserInfo,
    tasks: mockUserInfo.tasks.map((task: ActivityTask) =>
      task.code === taskCode ? { ...task, status: "claimed" } : task
    ),
  };

  return wait({ success: true });
}

function wait<T>(value: T, delay = 200) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), delay);
  });
}

