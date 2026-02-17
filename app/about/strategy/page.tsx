"use client";
import { useState } from 'react';
import PageHero from '@/Components/HeroSection/PageHero';
import styles from './strategy.module.css';
import { 
  LucideEye, LucideMail, LucideGem, LucideShieldCheck, 
  LucideLayoutGrid, LucideUsers, LucideCloud, LucideArrowLeft 
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';


const programs = [
  {
    title: "تنمية قطاع التمور",
    intro: "يستهدف البرنامج الثالث إلى تحسين القدرة التنافسية لتمور المدينة المنورة وزيادة الصادرات من تمور المدينة المنورة وتعزيز الفرص الوظيفية بما يسهم في التنويع الاقتصادي المستدام.",
    details: [
      "تنظيم قطاع التمور بالمدينة المنورة.",
      "تطوير القدرات في سلسلة الإنتاج والرفع من جودة المنتج.",
      "تحسين عمليات ما بعد الحصاد والرفع من تنافسية تمور منطقة المدينة المنورة.",
      "تحسين الأداء التسويقي لتمور منطقة المدينة المنورة على المستويين الداخلي والدولي.",
      "الصناعات التحويلية وتعزيز القيمة المضافة لتمور المدينة المنورة."
    ]
  },
  {
    title: "تعزيز المحتوى المحلي والصناعة",
    intro: "يستهدف البرنامج تمكين منشآت القطاع الخاص بمنطقة المدينة المنورة للمنافسة على المشاريع المطروحة وتعظيم استفادة المنشآت الصناعية في تنفيذ هذه المشاريع.",
    details: [
      "تعزيز تنافسية ومكانة السلع والخدمات المنتجة بمنطقة المدينة المنورة (صنع في المدينة).",
      "تعزيز مساهمة منطقة المدينة المنورة في دعم الاقتصاد الوطني لتحقيق إحدى مستهدفات رؤية المملكة 2030.",
      "توطين الصناعات المحلية في مختلف القطاعات الواعدة بالمنطقة.",
      "تسهيل الوصول لمزودين الخدمة المحليين ومشاريع المنطقة."
    ]
  },
  {
    title: "تنمية قطاع الحج والعمرة",
    intro: "يقوم البرنامج الأول على تحليل مراحل رحلة ضيوف الرحمن، واستكشاف مواطن استفادة القطاع الخاص بالمدينة المنورة من خلال تعزيز الطاقة الاستيعابية وإثراء تجربة زوار المنطقة.",
    details: [
      "المساهمة في تحقيق مستهدفات برنامج ضيوف الرحمن.",
      "تعزيز جاهزية المرافق السياحية بالمنطقة.",
      "استكشاف الفرص الاستثمارية الواعدة وإتاحتها أمام المستثمرين.",
      "تعظيم الفائدة من الشريحة المستهدفة من الزوار على البعد الاقتصادي."
    ]
  },
  {
    title: "تنمية المحافظات",
    intro: "يستهدف البرنامج الرابع إيجاد تنمية مستدامة تشمل المنطقة والمحافظات التابعة لها، وفق الميزات التنافسية لكل محافظة.",
    details: [
      "تنمية ممتدة ومستدامة تشمل المنطقة والمحافظات التابعة لها.",
      "إبراز الميزات التنافسية لمحافظات المنطقة.",
      "توعية المستثمرين بالفرص الاستثمارية الواعدة في المحافظات."
    ]
  },
  {
    title: "تعزيز استفادة المنطقة من ملفات المملكة",
    intro: "يستهدف البرنامج تعزيز استفادة الأنشطة الاقتصادية بمنطقة المدينة المنورة من ملفات وبرامج رؤية المملكة مثل (كأس العالم، إكسبو الرياض 2030، سباقات الفورمولا).",
    details: [
      "إثراء تجربة زوار المنطقة من جميع الشرائح المستهدفة.",
      "تعظيم استضافة القطاعات الاقتصادية من الحدث العالمي.",
      "تسهيل زيارة زوار المدينة المنورة لإكسبو الرياض 2030."
    ]
  }
];

const pillars = [
  {
    title: "التأثير المجتمعي",
    target: "منسوبي الأمانة العامة",
    desc: "ينطلق هذا المحور من إيمان الغرفة بدورها الوطني والاجتماعي، ويهدف إلى المساهمة الفاعلة في دعم الاستقرار المجتمعي من خلال المبادرات المجتمعية والتنموية وقياس الأثر عبر مؤشرات تتعلق برفع وعي المنتسبين.",
    goals: [
      { num: "2", label: "الأهداف الرئيسية", text: "المساهمة في انخفاض معدل البطالة ورفع نسبة التوطين" },
      { num: "2", label: "الأهداف الرئيسية", text: "مساهمة الغرفة في خدمة المجتمع المديني" },
      { num: "6", label: "الأهداف الرئيسية", text: "نسبة المساهمات المجتمعية" }
    ]
  },
  {
    title: "خدمة المنتسبين",
    target: "منتسبي الغرفة",
    desc: "يعني هذا المحور بتطوير تجربة المنتسب وتعظيم القيمة المقدمة له من خلال خدمات نوعية وموجهة تلبي احتياجات قطاع الأعمال، يشمل ذلك تفعيل دور اللجان القطاعية، التحول الرقمي، وتقديم برامج متخصصة للمشاريع الصغيرة والمتوسطة.",
    goals: [
      { num: "3", label: "الأهداف الرئيسية", text: "تطوير الخدمات الموجهة لقطاع الأعمال وجودة الخدمات" },
      { num: "11", label: "مؤشر أداء رئيسي", text: "نسبة التحول الرقمي لخدمات الغرفة وعدد الاستشارات" },
      { num: "33", label: "مؤشر أداء فرعي", text: "زيادة نسبة رضا المنتسبين ورفع وعيهم باللوائح" }
    ]
  },
  {
    title: "التنمية الاقتصادية",
    target: "قطاع الأعمال",
    desc: "يرتكز هذا المحور على تمكين القدرات الاقتصادية للمنطقة عبر استثمار مزاياها التنافسية وتعزيز البيئة الجاذبة للاستثمار، ويتم ذلك من خلال تفعيل الفعاليات الاقتصادية، دعم المحتوى المحلي، وتحفيز الشراكات النوعية.",
    goals: [
      { num: "2", label: "الأهداف الرئيسية", text: "تعزيز الأنشطة والبرامج ذات العلاقة بالميزة التنافسية" },
      { num: "13", label: "مؤشر أداء رئيسي", text: "جذب وتحفيز الفرص الاستثمارية ودعم المحتوى المحلي" },
      { num: "88", label: "مؤشر أداء فرعي", text: "تنفيذ خطط اللجان القطاعية وتفعيل الدراسات الاقتصادية" }
    ]
  }
];

export default function StrategyPage() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <main className={styles.mainContainer}>
      <PageHero title="أهداف مجلس الإدارة" bgImage="/building-about.jpg" />

      <section className={styles.section}>
        
        {/* 1. الرؤية والرسالة والقيم */}
        <div className={styles.vmvGrid}>
          {[
            { title: "رؤيتنا", icon: <LucideEye />, text: "أن تكون المدينة المنورة مركزاً ووجهة استثمارية واعدة بما يحقق التنمية الاقتصادية المستدامة وفق رؤية المملكة 2030." },
            { title: "رسالتنا", icon: <LucideMail />, text: "أن نعمل على تقديم حلول وبرامج ومسارات ونماذج أعمال علمية وعملية عالية الجودة لخدمة منتسبينا وتطوير القدرات البحثية." },
            { title: "قيمنا", icon: <LucideGem />, text: "تمكين قطاع الأعمال، التميز في خدمة المنتسبين، الشراكة والتعاون، الاحترافية والالتزام، الشفافية والمصداقية." }
          ].map((item, i) => (
            <div key={i} className={styles.vmvCard}>
              <div className={styles.iconCircle}>{item.icon}</div>
              <h3 className={styles.vmvTitle}>{item.title}</h3>
              <div className={styles.titleLine}></div>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        {/* 2. الممكنات */}
        <div className={styles.enablersBox}>
          <h2 style={{color: '#fff', fontSize: '2.5rem', marginBottom: '50px', textAlign: 'center'}}>الممكنات</h2>
          <div className={styles.enablersGrid}>
            {[
              { t: "الحوكمة والشفافية", i: <LucideShieldCheck size={28} /> },
              { t: "الكفاءة والاستدامة المالية", i: <LucideLayoutGrid size={28} /> },
              { t: "تحسين وتطوير البيئة الداخلية", i: <LucideUsers size={28} /> },
              { t: "تطوير البنية الرقمية", i: <LucideCloud size={28} /> }
            ].map((item, i) => (
              <div key={i} className={styles.enablerCard}>
                <div className={styles.enablerCircle}>{item.i}</div>
                <p style={{fontWeight: 'bold', fontSize: '1.1rem'}}>{item.t}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. الركائز (الأكورديون الأفقي) */}
        <h2 style={{color: '#6b8e4e', fontSize: '2.8rem', textAlign: 'center', marginBottom: '40px'}}>الركائز</h2>
        <div className={styles.pillarsWrapper}>
          {pillars.map((pillar, idx) => (
            <div 
              key={idx} 
              className={`${styles.pillarItem} ${activePillar === idx ? styles.isExpanded : styles.isCollapsed}`}
              onClick={() => setActivePillar(idx)}
            >
              {activePillar === idx ? (
                <div className={styles.pillarDetails}>
                  <div className={styles.expandedHeader}>
                    <h3>{pillar.title}</h3>
                    <div className={styles.targetAudience}>
                       <LucideUsers size={18} />
                       <span>الفئة المستهدفة: {pillar.target}</span>
                    </div>
                  </div>
                  <p className={styles.descriptionText}>{pillar.desc}</p>
                  <div className={styles.goalsTable}>
                    {pillar.goals.map((goal, gIdx) => (
                      <div key={gIdx} className={styles.goalRow}>
                        <div className={styles.goalLabel}>
                          <span>{goal.num}</span>
                          <small>{goal.label}</small>
                        </div>
                        <div className={styles.goalValue}>{goal.text}</div>
                      </div>
                    ))}
                  </div>
                  <div className={styles.buildingOutline}></div>
                </div>
              ) : (
                <div className={styles.collapsedHeader}>
                  <h3>{pillar.title}</h3>
                  <div className={styles.arrowBtn}><LucideArrowLeft size={20} color="white" /></div>
                  <div className={styles.buildingOutline} style={{opacity: 0.1, height: '100px'}}></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 4. البرامج */}
        <div className={styles.programSection}>
          <h2 style={{color: '#6b8e4e', fontSize: '2.8rem', marginBottom: '60px'}}>البرامج</h2>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={50}
            slidesPerView={3}
            centeredSlides={true}
            loop={true}
            pagination={{ clickable: true }}
            className={styles.programSwiper}
          >
            {programs.map((prog, i) => (
              <SwiperSlide key={i}>
                {({ isActive }) => (
                  <div className={isActive ? styles.activeProgramWrapper : styles.inactiveProgramCard}>
                    {isActive ? (
                      <>
                        <div className={styles.greenShieldBack}></div>
                        <div className={styles.navyContentBox}>
                          <h3>{prog.title}</h3>
                          <p className={styles.progIntro}>{prog.intro}</p>
                          <ul className={styles.detailsList}>
                            {prog.details.map((point, index) => (
                              <li key={index}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      </>
                    ) : (
                      <>
                        <h3>{prog.title}</h3>
                        <p className={styles.progIntro} style={{textAlign: 'center'}}>{prog.intro.substring(0, 100)}...</p>
                      </>
                    )}
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </main>
  );
}