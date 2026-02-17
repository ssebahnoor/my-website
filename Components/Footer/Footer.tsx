import React from 'react';
import { 
  Phone, Mail, MapPin, 
  Twitter, Facebook, Instagram, Linkedin, Youtube, Ghost, MessageCircle 
} from 'lucide-react';
import styles from './styles.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      
      {/* خلفية المبنى الشفافة */}
      <div className={styles.bgImage}></div>

      <div className={styles.container}>
        
        {/* --- القسم العلوي: الروابط ومعلومات الاتصال --- */}
        <div className={styles.topSection}>
          
          {/* عمود 1 */}
          <div className={styles.column}>
            <h3>روابط ذات صلة</h3>
            <ul>
              <li><a href="#">الخدمات الحكومية الموحدة</a></li>
              <li><a href="#">وزارة التجارة</a></li>
              <li><a href="#">اتحاد غرف دول مجلس التعاون</a></li>
              <li><a href="#">وزارة الموارد البشرية</a></li>
            </ul>
          </div>

          {/* عمود 2 */}
          <div className={styles.column}>
            <h3>روابط مهمة</h3>
            <ul>
              <li><a href="#">الصفحة الرئيسية</a></li>
              <li><a href="#">عن الغرفة</a></li>
              <li><a href="#">مركز الترقيم السعودي</a></li>
              <li><a href="#">الأسئلة الشائعة</a></li>
            </ul>
          </div>

          {/* عمود 3 */}
          <div className={styles.column}>
            <h3>خدماتنا</h3>
            <ul>
              <li><a href="#">جميع الخدمات</a></li>
              <li><a href="#">التصديق الإلكتروني</a></li>
              <li><a href="#">إصدار شهادة</a></li>
              <li><a href="#">مركز دعم الأعمال</a></li>
            </ul>
          </div>

          {/* عمود 4: اتصل بنا + السوشيال ميديا */}
          <div className={styles.column}>
            <h3>اتصل بنا</h3>
            <div className={styles.contactInfo}>
              <p><MapPin size={16} /> المدينة المنورة - طريق الملك عبد العزيز</p>
              <p><Phone size={16} /> 920022910</p>
              <p><Mail size={16} /> info@mcci.org.sa</p>
            </div>

            {/* أيقونات السوشيال ميديا كاملة */}
            <div className={styles.socialWrapper}>
               <a href="#" className={styles.icon}><Twitter size={18}/></a>
               <a href="#" className={styles.icon}><Linkedin size={18}/></a>
               <a href="#" className={styles.icon}><Instagram size={18}/></a>
               <a href="#" className={styles.icon}><Facebook size={18}/></a>
               <a href="#" className={styles.icon}><Youtube size={18}/></a>
               <a href="#" className={styles.icon}><Ghost size={18}/></a>
               
            </div>
          </div>
        </div>

        {/* --- القسم السفلي (الشعارات والحقوق) --- */}
        <div className={styles.bottomBar}>
           
           {/* يمين: شعار الغرفة */}
           <div className={styles.rightSide}>
             {/* تأكدي من وجود الصورة logo-white.png */}
             <img src="/logo-white.png" alt="MCCI Logo" className={styles.mainLogo} />
           </div>

           {/* وسط: حقوق النشر */}
           <div className={styles.centerSide}>
             <p>الغرفة التجارية المدينة المنورة - جميع الحقوق محفوظة © 2026</p>
             <p className={styles.subText}>This website is owned by Al Madinah Chamber</p>
           </div>

           {/* يسار: الشعارات الثلاثة */}
           <div className={styles.leftSide}>
             {/* حطي صور الشعارات هنا */}
             <img src="/vision2030.png" alt="Vision 2030" />
             <img src="/logo222.png" alt="Logo 2" />
             <img src="/logo333.png" alt="Logo 3" />
           </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;