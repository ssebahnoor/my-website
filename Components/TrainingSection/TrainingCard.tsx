import React from 'react';
import { Clock, Calendar, User, Sun, Moon, DollarSign } from 'lucide-react'; // تأكدي من المكتبة
import styles from './styles.module.css';

interface TrainingCardProps {
  imageSrc: string;
  duration: string; // "3 أيام"
  title: string;
  time: string;     // "صباحاً"
  type: string;     // "التنمية البشرية"
  price: string;    // "1850"
  attendance: string; // "حضوري"
  date: string;     // "2026/01/20"
}

const TrainingCard: React.FC<TrainingCardProps> = ({ 
  imageSrc, duration, title, time, type, price, attendance, date 
}) => {
  return (
    <div className={styles.card}>
      {/* الصورة */}
      <img src={imageSrc} alt={title} className={styles.cardBg} />
      
      {/* التظليل الأخضر */}
      <div className={styles.greenOverlay}></div>

      {/* المدة (فوق يمين) */}
      <div className={styles.durationBadge}>
        {duration}
      </div>

      {/* العنوان (وسط) */}
      <h3 className={styles.courseTitle}>{title}</h3>

      {/* المربع الأزرق (تحت) */}
      <div className={styles.blueInfoBox}>
        <div className={styles.infoGrid}>
          {/* الصف الأول */}
          <div className={styles.infoItem}>
             <Sun size={14} /> {time}
          </div>
          <div className={styles.infoItem} dir="ltr"> {/* ltr عشان الايقونة تجي صح */}
             {type} <User size={14} /> 
          </div>

          {/* الصف الثاني */}
          <div className={styles.infoItem}>
             <DollarSign size={14} /> {price}
          </div>
          <div className={styles.infoItem} dir="ltr">
             {attendance} <User size={14} />
          </div>
          
          {/* التاريخ تحتهم */}
           <div className={styles.infoItem} style={{gridColumn: 'span 2', justifyContent:'center'}}>
             <Calendar size={14} /> {date}
          </div>
        </div>

        <button className={styles.detailsBtn}>التفاصيل</button>
      </div>
    </div>
  );
};

export default TrainingCard;