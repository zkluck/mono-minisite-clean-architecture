import { Button } from '@/shared/ui/button/Button';
import classNames from 'classnames/bind';
import styles from './styles.module.scss';

const cn = classNames.bind(styles);

const heroMetrics = [
  { label: "活动周期", value: "3 月 10 日 - 4 月 7 日" },
  { label: "参与门槛", value: "登录并完成 1 个任务" },
  { label: "奖励上限", value: "最高可领 5 档礼包" },
];

export function HeroBanner() {
  return (
    <div className={cn("hero")}>
      <div className={cn("heroMain")}>
        <span className={cn("eyebrow")}>活动模板工具链</span>
        <h1 className={cn("title")}>可直接启动的新活动骨架</h1>
        <p className={cn("description")}>
          统一保留发布链路、Swagger 类型生成、页面代码生成和共享模块，支持快速拉起新活动页并持续演进。
        </p>
        <div className={cn("actions")}>
          <Button>立即开发</Button>
          <Button variant="ghost">查看生成配置</Button>
        </div>
      </div>
      <div className={cn("metrics")}>
        {heroMetrics.map((item) => (
          <div className={cn("metricCard")} key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
export default HeroBanner;
