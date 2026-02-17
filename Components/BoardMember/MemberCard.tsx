import Image from 'next/image';
import styles from './MemberCard.module.css';

interface MemberProps {
  name: string;
  position: string;
  image: string;
}

const MemberCard = ({ name, position, image }: MemberProps) => {
  return (
    <div className={styles.card}>
      {/* الباترن الخفيف جداً داخل الكارد */}
      <div className={styles.cardPattern}></div>
      
      {/* صورة العضو */}
      <div className={styles.imageWrapper}>
        <Image src={image} alt={name} width={300} height={350} className={styles.memberImg} />
      </div>

      {/* المستطيل الشفاف للاسم والمنصب */}
      <div className={styles.overlay}>
        <h4 className={styles.memberName}>{name}</h4>
        <p className={styles.memberPosition}>{position}</p>
      </div>
    </div>
  );
};

export default MemberCard;