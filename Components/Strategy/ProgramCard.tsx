import styles from './ProgramCard.module.css';

interface ProgramProps {
  title: string;
  description: string;
  isActive?: boolean; // هل هذا الكارد هو الذي في المنتصف؟
}

export const ProgramCard = ({ title, description, isActive }: ProgramProps) => {
  return (
    <div className={`${styles.cardBase} ${isActive ? styles.activeCard : styles.inactiveCard}`}>
      {/* في حالة النشط يظهر العنوان داخل المربع الكحلي العلوي */}
      <h3 className={styles.title}>{title}</h3>
      
      <div className={styles.content}>
        <p>{description}</p>
      </div>

      {/* النقاط أو القائمة بالأسفل */}
      <ul className={styles.list}>
        <li>تطوير القدرات في سلسلة الإنتاج</li>
        <li>تحسين عمليات ما بعد الحصاد</li>
      </ul>
    </div>
  );
};