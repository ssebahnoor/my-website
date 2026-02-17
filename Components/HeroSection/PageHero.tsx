import React from 'react';
import styles from './pageHero.module.css';

interface PageHeroProps {
  title: string;
  bgImage: string;
}

const PageHero = ({ title, bgImage }: PageHeroProps) => {
  return (
    <section 
      className={styles.pageHero} 
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className={styles.overlay}></div>
      <div className={styles.glassBox}>
        <h1>{title}</h1>
      </div>
    </section>
  );
};

export default PageHero;