import classNames from 'classnames/bind';
import styles from './styles.module.scss';
import { Button } from '@/shared/ui/button/Button';

const cn = classNames.bind(styles);

export function RewardCard(props: {
  tier: string;
  title: string;
  summary: string;
}) {
  return (
    <article className={cn("card")}>
      <span className={cn("tier")}>{props.tier}</span>
      <h3 className={cn("title")}>{props.title}</h3>
      <p className={cn("summary")}>{props.summary}</p>
      <Button>接入此能力</Button>
    </article>
  );
}


const rewardItems = [
  {
    id: "starter",
    tier: "新手档",
    title: "基础参与礼包",
    summary: "适合快速验证活动主链路是否完整，包括曝光、登录、报名和领奖。"
  },
  {
    id: "growth",
    tier: "成长档",
    title: "模块复用礼包",
    summary: "适合将页面配置、接口映射和业务模块抽成多活动共享资产。"
  },
  {
    id: "advanced",
    tier: "进阶档",
    title: "发布联调礼包",
    summary: "适合打通 CDN 上传、HTML 同步和正式环境构建验收流程。"
  }
];

export function RewardGrid() {
  return (
    <div className={cn("panel")}>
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
    </div>
  );
}
export default RewardGrid;
