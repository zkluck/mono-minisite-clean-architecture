module.exports = {
  id: "ActionCard",
  name: "ActionCard",
  imports: [
    {
      module: ["Button"],
      path: "@/shared/ui/button/Button",
    },
  ],
  props: {
    code: `props: {
  title: string;
  description: string;
  actionText: string;
  badge: string;
}`,
  },
};
