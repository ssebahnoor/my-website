import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import EventCard from './EventCard';
import styles from './styles.module.css';

const EventsSection = () => {
  return (
    <section className={styles.section}>
      
      {/* 1. الهيدر (عنوان + المزيد + تبويبات) */}
      <div className={styles.headerRow}>
        
        {/* يمين: العنوان */}
        <div className={styles.titleGroup}>
          <div className={styles.titleBadge}>الفعاليات</div>
          <a href="#" className={styles.moreLink}>المزيد ←</a>
        </div>

        {/* يسار: التبويبات */}
        <div className={styles.tabsWrapper}>
          
          {/* رمادي (غير متاح) */}
          <div className={`${styles.dateTab} ${styles.inactiveTab}`}>
            <span className={styles.dateLabel}>هذا الشهر</span>
            <span className={styles.dateValue}>1-31</span>
            <span className={styles.dateMonth}>يناير</span>
          </div>

          {/* رمادي (غير متاح) */}
          <div className={`${styles.dateTab} ${styles.inactiveTab}`}>
            <span className={styles.dateLabel}>الأسبوع القادم</span>
            <span className={styles.dateValue}>11-17</span>
            <span className={styles.dateMonth}>يناير</span>
          </div>

          {/* ملون Gradient (النشط) */}
          <div className={`${styles.dateTab} ${styles.activeTab}`}>
            <span className={styles.dateLabel}>هذا الأسبوع</span>
            <span className={styles.dateValue}>4-10</span>
            <span className={styles.dateMonth}>يناير</span>
          </div>

        </div>
      </div>

      {/* 2. السلايدر (كروت + أسهم) */}
      <div className={styles.carouselWrapper}>
        
        <button className={styles.arrow}><ChevronRight /></button>

        <div className={styles.cardsGrid}>
          {/* تأكدي من أسماء الصور هنا */}
          <EventCard 
            day="31" month="DEC"
            imageSrc="/poster33.jpg"
            text="اللقاء الثالث ضمن المعسكر التشغيلي الأول في قطاع المطاعم والمقاهي"
          />
          
          <EventCard 
            day="30" month="DEC"
            imageSrc="/poster11.jpg"
            text="اللقاء الثاني ضمن المعسكر التشغيلي الأول في قطاع المطاعم والمقاهي"
          />
          
          <EventCard 
            day="29" month="DEC"
            imageSrc="/poster22.jpg"
            text="لقاء المعسكر التشغيلي الأول في قطاع المطاعم والمقاهي إدارة المخزون والحد من الهدر"
          />
        </div>

        <button className={styles.arrow}><ChevronLeft /></button>

      </div>
    </section>
  );
};

export default EventsSection;