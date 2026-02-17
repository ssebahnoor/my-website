import styles from './StrategyComponents.module.css';

interface Props { icon: string; text: string; }

export const EnablerItem = ({ icon, text }: Props) => (
  <div className={styles.enablerItem}>
    <div className={styles.enablerIcon}>{icon}</div>
    <p>{text}</p>
  </div>
);