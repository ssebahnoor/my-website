import React from 'react';
import styles from './RamadanTheme.module.css';

const RamadanTheme = () => {
  // توزيع الفوانيس بأطوال مختلفة عشان يلمسوا الخيوط المنقطة
  const lanterns = [
    { id: 1, left: '10%', height: '140px', delay: '0s' },
    { id: 2, left: '25%', height: '240px', delay: '0.4s' },
    { id: 3, left: '42%', height: '160px', delay: '1s' },
    { id: 4, left: '60%', height: '220px', delay: '0.2s' },
    { id: 5, left: '78%', height: '140px', delay: '0.7s' },
    { id: 6, left: '92%', height: '260px', delay: '1.3s' },
  ];

  return (
    <div className={styles.ramadanWrapper}>
      {/* الخيوط المنقطة المضيئة */}
      <svg className={styles.linesSvg} viewBox="0 0 1440 200" preserveAspectRatio="none">
        <path d="M0,20 Q360,130 720,20 T1440,20" className={styles.glowingLine} />
        <path d="M0,50 Q360,160 720,50 T1440,50" className={styles.glowingLine} />
      </svg>

      {/* الفوانيس المتدلية */}
      {lanterns.map((l) => (
        <div key={l.id} className={styles.lanternNode} style={{ left: l.left, animationDelay: l.delay }}>
          <div className={styles.rope} style={{ height: l.height }}></div>
          
          {/* رسمة الفانوس نسخة طبق الأصل من صورتك */}
          <svg className={styles.fanoosIcon} viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* القمة والكرة الصغيرة */}
            <circle cx="50" cy="10" r="3" stroke="white" strokeWidth="2"/>
            <path d="M50,13 C35,13 30,25 30,35 L70,35 C70,25 65,13 50,13 Z" stroke="white" strokeWidth="2"/>
            
            {/* الحزام العلوي */}
            <rect x="25" y="35" width="50" height="8" rx="4" stroke="white" strokeWidth="2"/>
            
            {/* الجسم الأساسي والفتحات المقوسة (الشبابيك) */}
            <path d="M28,43 L28,105 L72,105 L72,43 Z" stroke="white" strokeWidth="2"/>
            
            {/* الشباك اليمين */}
            <path d="M35,55 Q40,50 45,55 L45,95 Q40,100 35,95 Z" stroke="white" strokeWidth="2"/>
            {/* الشباك الوسط */}
            <path d="M47,55 Q50,50 53,55 L53,95 Q50,100 47,95 Z" stroke="white" strokeWidth="2"/>
            {/* الشباك اليسار */}
            <path d="M55,55 Q60,50 65,55 L65,95 Q60,100 55,95 Z" stroke="white" strokeWidth="2"/>
            
            {/* الحزام السفلي */}
            <rect x="25" y="105" width="50" height="8" rx="4" stroke="white" strokeWidth="2"/>
            
            {/* القاعدة السفلية */}
            <path d="M30,113 C30,125 35,135 50,135 C65,135 70,125 70,113 Z" stroke="white" strokeWidth="2"/>
            <circle cx="50" cy="140" r="3" stroke="white" strokeWidth="2"/>
          </svg>
        </div>
      ))}
    </div>
  );
};

export default RamadanTheme;