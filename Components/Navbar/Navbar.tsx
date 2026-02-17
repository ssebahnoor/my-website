import Link from 'next/link';
import Image from 'next/image';
import { FaChevronDown } from 'react-icons/fa';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      {/* اليمين: الشعار */}
      <div className={styles.logoContainer}>
        <Link href="/">
        {/* مسار صورة الشعار   */}
        <Image src="/logo1.png" alt="Logo" width={500} height={85} />
        </Link>
      </div>

      {/* الوسط: القائمة */}
     <li className={styles.menuItem}>
  <Link href="/about" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}> عن الغرفة </Link>
</li>
        <li className={styles.menuItem}>خدماتنا ومنصاتنا <FaChevronDown size={10} /></li>
        <li className={styles.menuItem}>مركز المعرفة <FaChevronDown size={10} /></li>
        <li className={styles.menuItem}>اللجان القطاعية <FaChevronDown size={10} /></li>
        <li className={styles.menuItem}>تواصل معنا</li>
      

      {/* اليسار: الأزرار */}
      <div className={styles.actions}>
        <button className={styles.langBtn}>EN</button>
        <button className={styles.loginBtn}>تسجيل الدخول</button>
      </div>
    </nav>
  );
};

export default Navbar;