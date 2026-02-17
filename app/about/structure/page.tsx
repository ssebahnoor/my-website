import PageHero from '@/Components/HeroSection/PageHero';
import Image from 'next/image';
import styles from './structure.module.css';
export const metadata = {
  title: 'الهيكل التنظيمي - غرفة المدينة المنورة',
}

export default function StructurePage() {
  return (
    <main className={styles.mainWrapper}>
      {/* 1. الهيرو الموحد */}
      <PageHero 
        title="الهيكل التنظيمي" 
        bgImage="/building-about.jpg" 
      />

      {/* 2. منطقة البياض مع الباترن وصورة الهيكل */}
      <section className={styles.contentSection}>
        <div className={styles.innerContainer}>
          
          <div className={styles.chartWrapper}>
            <Image 
              src="/structure-chart.png" // ضع هنا صورة الهيكل التنظيمي
              alt="الهيكل التنظيمي لغرفة المدينة"
              width={1200}
              height={800}
              className={styles.chartImage}
              priority
            />
          </div>

        </div>
      </section>
    </main>
  );
}