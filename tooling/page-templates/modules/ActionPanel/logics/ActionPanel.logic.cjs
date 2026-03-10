module.exports = {
  id: "ActionPanel",
  name: "ActionPanel",
  state: {
    code: `const defaultActions = [
  {
    id: "calendar",
    badge: "运营配置",
    title: "活动排期校准",
    description: "集中管理阶段配置、活动开关和预热素材，避免多人并行修改时出现口径漂移。",
    actionText: "检查配置"
  },
  {
    id: "api",
    badge: "接口联调",
    title: "Swagger 类型生成",
    description: "从 swagger 文档增量生成接口类型与控制器文件，再由 service mapper 统一暴露业务入口。",
    actionText: "生成类型"
  },
  {
    id: "pages",
    badge: "页面搭建",
    title: "页面代码生成",
    description: "通过 page.config.json 组合模块模板，快速生成活动页面与可复用区块。",
    actionText: "生成页面"
  }
];`,
  },
};
