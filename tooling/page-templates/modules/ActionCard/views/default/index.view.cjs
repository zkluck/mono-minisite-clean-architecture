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
    code: `<article className={cn("card")}>
  <span className={cn("badge")}>{props.badge}</span>
  <h3 className={cn("title")}>{props.title}</h3>
  <p className={cn("description")}>{props.description}</p>
  <Button variant="ghost">{props.actionText}</Button>
</article>`,
  },
};
