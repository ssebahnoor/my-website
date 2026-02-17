"use client"; // ضروري جداً لتشغيل الأنيميشن

import React from 'react';
import { ChevronRight, ChevronLeft, ArrowUpRight, CheckCircle, FileText, Smartphone } from 'lucide-react';
import styles from './styles.module.css';
import { motion } from 'framer-motion'; // استيراد مكتبة الأنيميشن

const Services = () => {
  const data = [
    {
      id: 1, 
      number: "01",
      title: "التحقق من التصديق",
      desc: "هذه الخدمة تقدم ميزة التحقق من وثائق مشتركي الغرفة",
      icon: <CheckCircle size={48} color="white" strokeWidth={3} />
    },
    {
      id: 2, 
      number: "02", 
      title: "بوابة الخدمات الالكترونية",
      desc: "بوابة شاملة للخدمات التي تقدمها الغرفة للمشتركين تمت بشكل كامل في بوابة إلكترونية موحدة",
      icon: <FileText size={48} color="white" strokeWidth={3} />
    },
    {
      id: 3, 
      number: "03", 
      title: "تجديد الاشتراك",
      desc: "خدمة تجديد الاشتراك في الغرفة التجارية والتي من خلالها يمكن اصدار الاشتراك او تجديده او مزامنته",
      icon: <Smartphone size={48} color="white" strokeWidth={3} />
    }
  ];

  return (
    <section className={styles.section}>
      
      {/* الهيدر */}
      <div className={styles.header}>
        {/* جعلنا المستطيل الكحلي فوق الخط دائماً */}
        <div className={styles.titleBadge} style={{ position: 'relative', zIndex: 10, transform: 'translateY(-20px)' }}>
          خدمات المشتركين
        </div>
        <a href="#" className={styles.moreLink}>
          المزيد <span>←</span>
        </a>
      </div>

      {/* منطقة الكروت والأسهم */}
      <div className={styles.cardsWrapper}>
        
        {/* سهم يمين */}
        <button className={styles.arrow}>
          <ChevronRight size={24} />
        </button>

        {/* الكروت مع إضافة الأنيميشن */}
        <div className={styles.grid}>
          {data.map((item, index) => (
            <motion.div 
              key={item.id} 
              className={styles.card}
              // 1. أنيميشن الظهور التدريجي
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }} // كل كارد يتأخر عن اللي قبله شوي
              
              // 2. أنيميشن الـ Hover (لما تحط الماوس)
              whileHover={{ 
                y: -15,          // يرتفع لفوق
                scale: 1.02,     // يكبر لمسة بسيطة
                transition: { duration: 0.2 } 
              }}
            >
              
              {/* التاج الأخضر (الرقم) */}
              <div className={styles.numberTag}>
                {item.number}.
              </div>

              {/* المستطيل الأزرق العريض للأيقونة */}
              <div className={styles.iconBox}>
                {item.icon}
              </div>

              {/* النصوص */}
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>

              {/* الزر */}
              <button className={styles.visitBtn}>
                زيارة الصفحة
                <ArrowUpRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* سهم يسار */}
        <button className={styles.arrow}>
          <ChevronLeft size={24} />
        </button>

      </div>
    </section>
  );
};

export default Services;