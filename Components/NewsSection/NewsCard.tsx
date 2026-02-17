import React from 'react';
import styles from './styles.module.css';

interface NewsCardProps {
  imageSrc: string;
  date: string;
  month: string;
  title: string;
  tag?: string; 
  size?: 'large' | 'small';
}

const NewsCard: React.FC<NewsCardProps> = ({ imageSrc, date, month, title, tag, size = 'small' }) => {
  return (
    <div className={`${styles.card} ${size === 'large' ? styles.cardLarge : styles.cardSmall}`}>
      
      {/* الصورة */}
      <img src={imageSrc} alt={title} className={styles.image} />
      
      {/* التظليل */}
      <div className={styles.overlay}></div>

      {/* الشريط العلوي */}
      <div className={styles.topBar}>
        {/* التاريخ يمين */}
        <div className={styles.badgeBox}>
          {date} {month}
        </div>

        {/* التاق يسار (لو موجود) */}
        {tag && (
          <div className={styles.badgeBox}>
            {tag}
          </div>
        )}
      </div>

      {/* المحتوى السفلي */}
      <div className={styles.bottomContent}>
        {/* العنوان */}
        <h3 className={`${styles.titleText} ${size === 'large' ? styles.largeText : styles.smallText}`}>
          {title}
        </h3>
        
        {/* زر المزيد */}
        <button className={styles.moreBtn}>
          المزيد...
        </button>
      </div>

    </div>
  );
};

export default NewsCard;