import React from 'react';
import NewsCard from './NewsCard';
import styles from './styles.module.css';

const NewsSection = () => {
  return (
    <section className={styles.section}>
      
      {/* الهيدر */}
      <div className={styles.headerRow}>
        {/* بما أن الصفحة RTL: */}
        {/* العنصر الأول بيجي يمين */}
        <div className={styles.titleBadge}>الأخبار</div>
        
        {/* العنصر الثاني بيجي يسار */}
        <a href="#" className={styles.moreLink}>
          المزيد <span>←</span>
        </a>
      </div>

      {/* الشبكة */}
      <div className={styles.gridContainer}>
        
        {/* العمود الأيمن (الكروت الكبيرة) */}
        <div className={styles.rightColumn}>
          <NewsCard 
            size="large"
            imageSrc="/news11.jpg"
            date="25" month="DEC"
            tag="آخر الأخبار"
            title="غرفة المدينة المنورة تستقبل وفداً تجارياً من جمهورية أوزبكستان"
          />
          <NewsCard 
            size="large"
            imageSrc="/news22.jpg"
            date="25" month="DEC"
            tag="آخر الأخبار"
            title="اللجنة العقارية بغرفة المدينة المنورة تنظم لقاء الاستثمار في البساتين"
          />
        </div>

        {/* العمود الأيسر (الكروت الصغيرة) */}
        <div className={styles.leftColumn}>
          <NewsCard 
            size="small"
            imageSrc="/news33.jpg"
            date="9" month="DEC"
            title="غرفة المدينة المنورة تشارك في المؤتمر السعودي الدولي للتقييم بالرياض"
          />
          <NewsCard 
            size="small"
            imageSrc="/news44.jpg"
            date="1" month="DEC"
            title='المركز الوطني للمنشآت العائلية ينظم فعالية "الاستثمارات العائلية"'
          />
          <NewsCard 
            size="small"
            imageSrc="/news55.jpg"
            date="10" month="NOV"
            title="فرضية إخلاء ناجحة في مبنى غرفة المدينة المنورة"
          />
        </div>

      </div>
    </section>
  );
};

export default NewsSection;