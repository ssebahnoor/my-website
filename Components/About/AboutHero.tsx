import React from 'react';
import styles from './heroStyle.module.css';

const AboutHero = () => {
  return (
    <section className={styles.heroSection}>
      {/* طبقة التغميق عشان الكلام يوضح */}
      <div className={styles.overlay}></div>
      
      {/* البوكس الزجاجي في النص */}
      <div className={styles.titleBox}>
        <h1 className={styles.title}>عن غرفة المدينة</h1>
      </div>
    </section>
  );
};

export default AboutHero;