import classNames from 'classnames/bind';
import styles from './styles.module.scss';
import { Button } from '@/shared/ui/button/Button';

const cn = classNames.bind(styles);

export function ActionCard(props: {
  title: string;
  description: string;
  actionText: string;
  badge: string;
}) {
  return (
    <article className={cn("card")}>
      <span className={cn("badge")}>{props.badge}</span>
      <h3 className={cn("title")}>{props.title}</h3>
      <p className={cn("description")}>{props.description}</p>
      <Button variant="ghost">{props.actionText}</Button>
    </article>
  );
}


const defaultActions = [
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
];

export function ActionPanel() {
  return (
    <div className={cn("panel")}>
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
    </div>
  );
}
export default ActionPanel;
