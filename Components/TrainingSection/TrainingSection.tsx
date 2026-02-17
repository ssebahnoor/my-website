import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import TrainingCard from './TrainingCard';
import styles from './styles.module.css';

const TrainingSection = () => {
  return (
    <section className={styles.section}>
      {/* الهيدر */}
      <div className={styles.headerRow}>
        <div className={styles.titleBadge}>الدورات التدريبية</div>
        
        <div className={styles.leftControls}>
          <button className={styles.arrowBtn}><ChevronRight /></button>
          <button className={styles.arrowBtn}><ChevronLeft /></button>
          <a href="#" className={styles.moreLink}>المزيد ←</a>
        </div>
      </div>

      {/* الكروت */}
      <div className={styles.gridContainer}>
        <TrainingCard 
          imageSrc="/meeting1.jpg" // تأكدي من الصورة
          duration="3 أيام"
          title="التفاوض وحل المشكلات"
          time="صباحاً"
          type="التنمية البشرية"
          price="1850"
          attendance="حضوري"
          date="2026/01/20"
        />
        <TrainingCard 
          imageSrc="/meeting2.jpg"
          duration="3 أيام"
          title="تطوير مهارات استشاري إدارة الجودة الشاملة"
          time="مساءً"
          type="التنمية البشرية"
          price="2026/01/12"
          attendance="عن بعد"
          date="2026/01/12"
        />
        <TrainingCard 
          imageSrc="/meeting3.jpg"
          duration="3 أيام"
          title="التواصل الفعال"
          time="صباحاً"
          type="التنمية البشرية"
          price="1850"
          attendance="حضوري"
          date="2026/01/20"
        />
      </div>
    </section>
  );
};

export default TrainingSection;