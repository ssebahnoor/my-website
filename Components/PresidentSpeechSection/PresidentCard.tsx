import Image from 'next/image';
import styles from './presidentStyle.module.css';

const PresidentCard = () => {
  return (
    <div className={styles.gradientBox}>
      {/* الباترن الجانبي */}
      <div className={styles.patternOverlay}></div>

      {/* الشعار المائي 30% */}
      <div className={styles.logoWatermark}>
        <Image src="/mcc.png" alt="watermark" width={250} height={250} />
      </div>

      <div className={styles.content}>
        {/* صورة الرئيس */}
        <div className={styles.imageContainer}>
          <Image 
            src="/mazen.png" 
            alt="مازن رجب" 
            width={200} 
            height={260} 
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* النص التعريفي */}
        <div className={styles.textSide}>
          <h2 className={styles.presidentName}>الأستاذ مازن بن إبراهيم رجب</h2>
          <p className={styles.presidentTitle}>المنصب : رئيس مجلس إدارة غرفة المدينة</p>
        </div>
      </div>
    </div>
  );
};

export default PresidentCard;