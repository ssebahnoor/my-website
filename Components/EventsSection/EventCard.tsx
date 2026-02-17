"use client";
import React from 'react';
import { MapPin, Mic } from 'lucide-react';
import styles from './styles.module.css';
import { motion } from 'framer-motion'; // استيراد المكتبة

interface EventProps {
  day: string;
  month: string;
  imageSrc: string; // رابط الصورة
  text: string;     // الكلام اللي تحت
}

const EventCard: React.FC<EventProps> = ({ day, month, imageSrc, text }) => {
  return (
    // هنا دمجنا حركات الظهور (initial/whileInView) مع حركات الماوس (whileHover)
    <motion.div 
      className={styles.card} 
      style={{ backgroundImage: `url(${imageSrc})` }}
      
      // 1. أنيميشن الظهور عند السكرول
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      
      // 2. أنيميشن الـ Hover (عند وضع الماوس)
      whileHover={{ 
        scale: 1.03,          // يكبر شوي
        y: -10,               // يرتفع لفوق
        transition: { duration: 0.2 } // سرعة الاستجابة للماوس
      }}
    >
      
      {/* التظليل */}
      <div className={styles.overlay}></div>

      {/* التاريخ (شكل الدمعة/الدرع فوق يسار) */}
      <div className={styles.dateBadge}>
        <span className={styles.month}>{month}</span>
        <span className={styles.day}>{day}</span>
      </div>

      {/* البوكس الأبيض العائم تحت */}
      <div className={styles.bottomBox}>
        <p className={styles.bottomText}>{text}</p>
        
        <div className={styles.iconsRow}>
          <div className={styles.iconItem}>
            <span>غرفة المدينة</span> <MapPin size={16} color="#6d8440" />
          </div>
          <div className={styles.iconItem}>
            <span>لقاء</span> <Mic size={16} color="#6d8440" />
          </div>
        </div>
      </div>

    </motion.div>
  );
};

export default EventCard;