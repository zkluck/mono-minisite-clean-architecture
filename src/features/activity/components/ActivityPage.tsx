import { useCallback, useState } from "react";
import { useAppConfig } from "@/app/providers/AppProvider";
import { useActivity } from "@/features/activity/hooks/useActivity";
import { usePlatformNotify } from "@/shared/hooks/usePlatformNotify";
import { usePreventWheelZoom } from "@/shared/hooks/usePreventWheelZoom";
import { platformBridge } from "@/shared/platform/platformBridge";
import { Button } from "@/shared/ui/button/Button";
import { EmptyState } from "@/shared/ui/states/EmptyState";
import { LoadingState } from "@/shared/ui/states/LoadingState";

const architectureCards = [
  {
    title: "应用壳层",
    description: "统一启动入口、Provider、Layout 和路由，不让页面直接承担装配职责。",
  },
  {
    title: "配置中心",
    description: "把环境变量、QueryString、活动编码、Token 聚合成单一配置源。",
  },
  {
    title: "请求内核",
    description: "统一处理 Base URL、Header、超时、错误和返回值解包。",
  },
  {
    title: "平台桥接",
    description: "所有宿主能力通过 bridge 暴露，业务不再直接碰 window.platform。",
  },
  {
    title: "埋点层",
    description: "业务只关心事件，不关心 SDK 生命周期和初始化时机。",
  },
  {
    title: "Feature 模块",
    description: "接口、状态、页面按业务域内聚，替代历史大而全的服务聚合。",
  },
];

/**
 * 活动首页模板。
 * 这里保留了新活动最常见的几块内容：概览、能力说明、任务列表、宿主能力入口。
 */
export function ActivityPage() {
  const config = useAppConfig();
  const { loading, userInfo, enableMock, claimTask, reload } = useActivity();
  const [notifyCount, setNotifyCount] = useState(0);

  usePreventWheelZoom();

  const handlePlatformNotify = useCallback(() => {
    setNotifyCount((value) => value + 1);
  }, []);

  usePlatformNotify(handlePlatformNotify);

  if (loading) {
    return <LoadingState />;
  }

  if (!userInfo.tasks.length) {
    return <EmptyState description="当前活动还没有初始化任何任务数据。" />;
  }

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">READY FOR NEW ACTIVITY</span>
          <h1>Mono Minisite 新活动开发模板</h1>
          <p className="hero-copy">
            这份模板已经补齐了活动页开发的通用骨架，你可以直接替换文案、接口和区块组件开始业务开发。
          </p>
        </div>
        <div className="meta-grid">
          <article className="meta-card">
            <span>活动编码</span>
            <strong>{config.activityCode}</strong>
          </article>
          <article className="meta-card">
            <span>接口域名</span>
            <strong>{config.apiOrigin}</strong>
          </article>
          <article className="meta-card">
            <span>Token 状态</span>
            <strong>{config.token ? "已获取" : "未获取"}</strong>
          </article>
          <article className="meta-card">
            <span>运行模式</span>
            <strong>{enableMock ? "本地 Mock" : "真实接口"}</strong>
          </article>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <h2>模板分层</h2>
          <Button variant="ghost" onClick={() => void reload()}>
            刷新示例数据
          </Button>
        </div>
        <div className="card-grid">
          {architectureCards.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <h2>活动任务区</h2>
          <Button variant="ghost" onClick={() => platformBridge.closeWindow()}>
            调用关闭窗口
          </Button>
        </div>

        <article className="activity-panel">
          <header className="activity-header">
            <div>
              <span>玩家</span>
              <strong>{userInfo.nickname}</strong>
            </div>
            <div>
              <span>符文数量</span>
              <strong>{userInfo.amount}</strong>
            </div>
            <div>
              <span>活动备注</span>
              <strong>{userInfo.remark}</strong>
            </div>
            <div>
              <span>平台通知</span>
              <strong>{notifyCount}</strong>
            </div>
          </header>

          <div className="task-list">
            {userInfo.tasks.map((task) => (
              <article className="task-item" key={task.code}>
                <div>
                  <h3>{task.title}</h3>
                  <p>任务编码：{task.code}</p>
                </div>
                <Button
                  disabled={task.status !== "done"}
                  onClick={() => void claimTask(task)}
                >
                  {task.status === "claimed"
                    ? "已领取"
                    : task.status === "done"
                    ? "领取奖励"
                    : "未完成"}
                </Button>
              </article>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}

