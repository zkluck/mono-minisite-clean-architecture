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
  <span className={cn("tier")}>{props.tier}</span>
  <h3 className={cn("title")}>{props.title}</h3>
  <p className={cn("summary")}>{props.summary}</p>
  <Button>接入此能力</Button>
</article>`,
  },
};
