module.exports = {
  id: "HeroBanner",
  name: "HeroBanner",
  imports: [
    {
      module: ["Button"],
      path: "@/shared/ui/button/Button",
    },
  ],
  state: {
    code: `const heroMetrics = [
  { label: "活动周期", value: "3 月 10 日 - 4 月 7 日" },
  { label: "参与门槛", value: "登录并完成 1 个任务" },
  { label: "奖励上限", value: "最高可领 5 档礼包" },
];`,
  },
};
