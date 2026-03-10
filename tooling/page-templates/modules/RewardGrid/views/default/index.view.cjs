module.exports = {
  imports: [
    {
      defaultImport: "classNames",
      path: "classnames/bind",
    },
    {
      defaultImport: "styles",
      path: "./styles.module.scss",
    },
  ],
  init: {
    params: [
      {
        name: "cn",
        module: "classNames",
        method: "bind",
        args: ["$$styles"],
      },
    ],
  },
  render: {
    code: `<div className={cn("panel")}>
  <div className={cn("header")}>
    <div>
      <span className={cn("caption")}>复用资产清单</span>
      <h2 className={cn("title")}>把可复用能力沉淀为共享模块</h2>
    </div>
    <p className={cn("description")}>
      共享模块负责承接请求、鉴权、配置和 UI 基座，活动层只保留真正差异化的业务表达。
    </p>
  </div>
  <div className={cn("grid")}>
    {rewardItems.map((item) => (
      <RewardCard
        key={item.id}
        tier={item.tier}
        title={item.title}
        summary={item.summary}
      />
    ))}
  </div>
</div>`,
  },
};
