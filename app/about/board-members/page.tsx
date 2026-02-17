import PageHero from '@/Components/HeroSection/PageHero';
import MemberCard from '@/Components/BoardMember/MemberCard';
import styles from './board.module.css';
export const metadata = {
  title: 'أعضاء مجلس الإدارة - غرفة المدينة المنورة',
}
const members = [
  { id: 1, name: "أ. مازن بن إبراهيم رجب", position: "رئيس مجلس الإدارة", image: "/mazen.png" },
  { id: 2, name: "أ. نايف بن عودة الحربي", position: "نائب أول رئيس مجلس الإدارة", image: "/image2.png" },
  { id: 3, name: "أ.فهد بن عليان السهلي", position: "نائب ثاني رئيس مجلس الإدارة", image: "/image 3.png" },
  { id: 4, name:"أ.أحمد بن سعود الزغيبي", position: "عضو مجلس", image: "/image 4.png" },
   { id: 5, name:"أ.حازم بن عبدالله الصقيري", position: "عضو مجلس", image: "/image 5.png" },
   { id: 6, name:"أ.خالد بن رويفد الصاعدي", position: "عضو مجلس", image: "/image 6.png" },
   { id: 7, name:"أ.صالح بن خالد الخلف", position: "عضو مجلس", image: "/image 7.png" },
   { id: 8, name:"أ.عبدالله بن محمد الجهني", position: "عضو مجلس", image: "/image 8.png" },
   { id: 9, name:"أ.عصام بن سالم الهلالي", position: "عضو مجلس", image: "/image 9.png" },
   { id: 10, name:"أ.غازي بن جمال قطب", position: "عضو مجلس", image: "/image 10.png" },
   { id: 11, name:"أ.فؤاد بن خالد الجربوع", position: "عضو مجلس", image: "/image 11.png" },
   { id: 12, name:"أ.نايف بن مبيريك الجابري", position: "عضو مجلس", image: "/image 12.png" },
  
];

export default function BoardMembersPage() {
  return (
    <main style={{width:'100%'}}>
      {/* الباترن الموجي من بداية الأبيض للنهاية */}
    

      <PageHero title="أعضاء مجلس الإدارة" bgImage="/building-about.jpg" />

      <section className={styles.gridSection}>
          <div className={styles.wavePattern}></div>
        <div className={styles.container}>
    
          
          {/* أول عضو (الرئيس) يكون في النص لوحده */}
          <div className={styles.topMember}>
             <MemberCard name={members[0].name} position={members[0].position} image={members[0].image} />
          </div>

          {/* باقي الأعضاء في جريد (Grid) */}
          <div className={styles.membersGrid}>
            {members.slice(1).map((member) => (
              <MemberCard key={member.id} name={member.name} position={member.position} image={member.image} />
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}