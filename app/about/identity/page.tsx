import PageHero from '@/Components/HeroSection/PageHero';
import Image from 'next/image';
import styles from './identity.module.css';

export const metadata = {
  title: 'هوية الغرفة  - غرفة المدينة المنورة',
}

export default function IdentityPage() {
  const logos = [
    { id: 1, title: "شعار عامودي عربي - سلبي", file: "/logos1.png" },
    { id: 2, title: "شعار عامودي عربي - سلبي", file: "/logos2.png" },
    { id: 3, title: "شعار أفقي عربي - سلبي", file: "/logos3.png" },
    { id: 4, title: "شعار أفقي عربي - سلبي", file: "/logos4.png" },
  ];

  return (
    <main className={styles.mainContainer}>
      <PageHero title="هوية الغرفة" bgImage="/building-about.jpg" />

      <div className={styles.pageWrapper}>
        <section className={styles.content}>
          
          {/* الجزء الأول: التعريف + المستطيلات + الفيديو */}
          <div className={styles.introSection}>
            <div className={styles.textSide}>
              <h2>غرفة المدينة المنورة</h2>
              <p>
                دأبت غرفة المدينة المنورة منذ تأسيسها أن تكون انعكاسا حقيقيا لمكانة المدينة المنورة الحضارية وممثلا لحراكها الاقتصادي، وتمثلا جماليا لهوية طيبة الطيبة. فكان من لوازم هذه المواكبة أن تنعكس على وسمها الذي تراه الأعين. ولم تقف وثبات التطوير عند هذا الحد ففي دورتها الرابعة عشرة طور وسمها، ليتوافق مع رسالتها السامية ويوائم رؤية المملكة 2030.
              </p>

              {/* المستطيلات تحت الكلام مباشرة */}
              <div className={styles.identityButtonsRow}>
                <a 
                  href="/files/identity-guide.pdf" 
                  download="دليل_الهوية_البصرية.pdf" 
                  className={styles.sketchLinkSmall}
                >
                  دليل الهوية البصرية لشعار غرفة المدينة المنورة
                </a>

                <a 
                  href="/videos/video.mp4" 
                  download="فيلم_هوية_الغرفة.mp4" 
                  className={styles.sketchLinkSmall}
                >
                  فـيـلـم هـويـة غرفة المدينة المنورة
                </a>
              </div>
            </div>

            <div className={styles.visualSide}>
              <div className={styles.doorShape}></div>
              
              <div className={styles.videoBox}>
                <video width="100%" autoPlay muted loop playsInline className={styles.videoElement}>
                   <source src="/videos/video.mp4" type="video/mp4" />
                   متصفحك لا يدعم تشغيل الفيديو.
                </video>
              </div>
              
              <div className={styles.navyBar}>
                 <span>باب الأعمال - الارتقاء نحو الريادة والقيادة لمستقبل مديني زاهر </span>
              </div>
            </div>
          </div>

          {/* الجزء الثاني: الشعارات والتحميل */}
          <div className={styles.logoGrid}>
            {logos.map((logo) => (
              <div key={logo.id} className={styles.logoCard}>
                <div className={styles.imagePlaceholder}>
                  <Image src={logo.file} alt={logo.title} width={150} height={80} style={{objectFit: 'contain'}} />
                </div>
                <p style={{fontSize: '0.8rem', color: '#666', marginBottom: '10px'}}>{logo.title}</p>
                
                <a href={logo.file} download className={styles.downloadBtn}>
                  تحميل الشعار
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}