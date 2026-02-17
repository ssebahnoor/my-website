import styles from './StrategyComponents.module.css';

interface Props {
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode; // خليناه ReactNode عشان نقدر نحط قائمة أو نص
}

export const VmvCard = ({ icon, title, description }: Props) => (
  <div className={styles.vmvCard}>
    {/* الدائرة مع الأيقونة في منتصف الحافة العلوية */}
    <div className={styles.iconCircle}>
      {icon}
    </div>
    
    <div className={styles.cardContent}>
      <h3 className={styles.cardTitle}>{title}</h3>
      {/* الخط الصغير تحت العنوان */}
      <div className={styles.titleLine}></div>
      
      <div className={styles.cardDescription}>
        {description}
      </div>
    </div>
  </div>
);