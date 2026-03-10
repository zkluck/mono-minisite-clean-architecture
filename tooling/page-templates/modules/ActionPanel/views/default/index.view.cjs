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
      <span className={cn("caption")}>完整工程工具链</span>
      <h2 className={cn("title")}>把发布、接口、页面生成串成一条开发主链路</h2>
    </div>
    <p className={cn("description")}>
      业务开发只需要维护配置、模块模板和接口映射，不再重复搭建脚手架底座。
    </p>
  </div>
  <div className={cn("grid")}>
    {defaultActions.map((item) => (
      <ActionCard
        key={item.id}
        title={item.title}
        description={item.description}
        actionText={item.actionText}
        badge={item.badge}
      />
    ))}
  </div>
</div>`,
  },
};
