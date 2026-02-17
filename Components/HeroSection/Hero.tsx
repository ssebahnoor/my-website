"use client";

import React, { useState, useEffect } from 'react';
import { 
  Facebook, Twitter, Instagram, Linkedin, Youtube, 
  MessageCircle, Ghost, HelpCircle, User 
} from 'lucide-react';
import styles from './styles.module.css';
import RamadanTheme from './RamadanTheme';

const Hero = () => {
  // الجمل التي ستتبدل تلقائياً
  const phrases = [
    "رحلة الارتقاء",
    "نحو الريادة والقيادة",
    "لمستقبل مديني زاهر"
  ];

  const [index, setIndex] = useState(0);

  // منطق تبديل الجمل كل 3 ثوانٍ
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [phrases.length]);

  return (
    <section className={styles.heroSection}>
      
      {/* طبقة رمضان الاحترافية */}
      <RamadanTheme />

      {/* 1. القائمة الجانبية اليسرى (لاصقة عاليسار وتحت) */}
      <div className={styles.leftSidebar}>
        <div className={styles.valuesBadge}>
          قيمنا
          
        </div>
        
        <div className={styles.accessIcons}>
           <button className={styles.iconCircle}>
             <User size={18} />
           </button>
           <button className={styles.iconCircle}>
             {/* الأيقونة نص أبيض نص أخضر */}
             <div className={styles.halfCircleIcon}></div>
           </button>
        </div>
      </div>

      {/* 2. القائمة الجانبية اليمنى (سوشيال ميديا) */}
      <div className={styles.rightSidebar}>
        <a href="#"><Facebook size={18} /></a>
        <a href="#"><Youtube size={18} /></a>
        <a href="#"><Instagram size={18} /></a>
        <a href="#"><MessageCircle size={18} /></a>
        <a href="#"><Twitter size={18} /></a>
        <a href="#"><Linkedin size={18} /></a>
        <a href="#"><Ghost size={18} /></a>
      </div>

      {/* 3. زر المساعدة */}
      <div className={styles.helpBtnWrapper}>
        <button className={styles.helpBtn}>
           مساعدة <HelpCircle size={16} />
        </button>
      </div>

      {/* 4. المربع الوسطي (المعدل مكانه وشكله) */}
      <div className={styles.centerBoxWrapper}>
        <div className={styles.glassBox}>
          <h1 className={styles.mainTitle}>باب الاعمال</h1>
          
          <div className={styles.blueDivider}></div>
          
          {/* النص المتحرك */}
          <div className={styles.animatedTextContainer}>
            <p key={index} className={styles.subTitleAnimated}>
              {phrases[index]}
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;