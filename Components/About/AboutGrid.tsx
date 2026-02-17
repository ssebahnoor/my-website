import React from 'react';
import Link from 'next/link';
import { 
  Users, BarChart3, Trophy, Network, Fingerprint, 
  ArrowLeft, Star 
} from 'lucide-react';
import styles from './gridStyle.module.css';

const AboutGrid = () => {
  const cards = [
    { 
      id: 1, 
      title: "كلمة الرئيس", 
      icon: <Star size={50} strokeWidth={1.5} />, 
      href: "/about/chairman-message" // الرابط
    },
    { 
      id: 2, 
      title: "أعضاء مجلس الإدارة", 
      icon: <Users size={50} strokeWidth={1.5} />, 
      href: "/about/board-members"
    },
    { 
      id: 3, 
      title: "استراتيجية غرفة المدينة", 
      icon: <BarChart3 size={50} strokeWidth={1.5} />, 
      href: "/about/strategy"
    },
    { 
      id: 4, 
      title: "الهيكل التنظيمي", 
      icon: <Network size={50} strokeWidth={1.5} />, 
      href: "/about/structure"
    },
    { 
      id: 5, 
      title: "هوية غرفة المدينة", 
      icon: <Fingerprint size={50} strokeWidth={1.5} />, 
      href: "/about/identity"
    },
    { 
      id: 6, 
      title: "الجوائز والشهادات", 
      icon: <Trophy size={50} strokeWidth={1.5} />, 
      href: "/about/awards"
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {cards.map((card) => (
          <Link key={card.id} href={card.href} className={styles.card}>
            {/* تظليل خفيف فوق القرادينت */}
            <div className={styles.cardOverlay}></div>
            
            <div className={styles.content}>
              <div className={styles.iconWrapper}>{card.icon}</div>
              <h2 className={styles.title}>{card.title}</h2>
              <div className={styles.detailsLink}>
                جميع التفاصيل <ArrowLeft size={18} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default AboutGrid;