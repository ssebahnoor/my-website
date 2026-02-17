import PageHero from '@/Components/HeroSection/PageHero';
import AboutGrid from '@/Components/About/AboutGrid';
import { ScrollReveal } from '@/Components/ScrollReveal'; // 1. أضفنا الاستيراد هنا
import { title } from 'process';
export const metadata = {
  title: 'عن الغرفة - غرفة المدينة المنورة',
}
export default function AboutPage() {
  return (
    <main>
      <PageHero 
        title="عن غرفة المدينة"
        bgImage="/building-about.jpg"
      />

      {/* 2. تغليف المربعات بالأنيميشن هنا */}
      <ScrollReveal>
        <AboutGrid />
      </ScrollReveal>
      
    </main>
  );
}
