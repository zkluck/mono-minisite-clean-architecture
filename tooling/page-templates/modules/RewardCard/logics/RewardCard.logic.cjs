module.exports = {
  id: "RewardCard",
  name: "RewardCard",
  imports: [
    {
      module: ["Button"],
      path: "@/shared/ui/button/Button",
    },
  ],
  props: {
    code: `props: {
  tier: string;
  title: string;
  summary: string;
}`,
  },
};
