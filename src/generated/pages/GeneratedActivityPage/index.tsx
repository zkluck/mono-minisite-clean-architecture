import styles from './styles.module.scss';
import classNames from 'classnames/bind';
import { HeroBanner } from '@/generated/components/HeroBanner';
import { ActionPanel } from '@/generated/components/ActionPanel';
import { RewardGrid } from '@/generated/components/RewardGrid';

const cn = classNames.bind(styles);

export function GeneratedActivityPage() {
  return (
    <div className={cn("container")}>
      <section className={cn('section', 'sectionHero')}><HeroBanner /></section>
      <section className={cn('section')}><ActionPanel /></section>
      <section className={cn('section')}><RewardGrid /></section>
    </div>
  );
}

export default GeneratedActivityPage;
