'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import styles from './Team3D.module.css';

export default function Team3D() {
  const t = useTranslations('Team');
  const [selectedMember, setSelectedMember] = useState(0);

  // Team structure based on organizational chart
  const teamMembers = [
    {
      id: 1,
      name: 'د.عمار محمد قائد',
      nameEn: 'Dr. Ammar Mohammed Qaid',
      role: 'نائب رئيس مجلس الأمناء',
      roleEn: 'Vice Chairman of Board of Trustees',
      image: '/د.عمار محمد قائد_',
      bio: 'حاصل على شهادة بكلاريوس طب عام وجراحة من جامعة عدن عام ٢٠٢٤/٢٠٢٥. يتمتع بخبرة واسعة في القيادة الإستراتيجية وإدارة المؤسسات الثقافية.',
      bioEn: 'Dr. Ammar possesses extensive experience in strategic leadership and cultural institution management, with a strong background in medical practice and community development.',
      education: 'بكلاريوس طب عام وجراحة - جامعة عدن ٢٠٢٤/٢٠٢٥',
      educationEn: 'Bachelor of General Medicine and Surgery - University of Aden 2024/2025',
      responsibilities: [
        'الإشراف على التخطيط الاستراتيجي للمجلس',
        'قيادة اجتماعات مجلس الأمناء',
        'تطوير الشراكات الخارجية',
        'وضع السياسات والإجراءات'
      ],
      responsibilitiesEn: [
        'Strategic planning and organizational oversight',
        'Leading Board of Trustees meetings',
        'Developing external partnerships',
        'Policy development and implementation'
      ]
    },
    {
      id: 2,
      name: 'أ.منصور محمد علي',
      nameEn: 'Mansour Mohammed Ali',
      role: 'أمين السر - مجلس الأمناء',
      roleEn: 'Secretary of Board of Trustees',
      image: '/م.زكريا عبدالله قائد_',
      bio: 'حاصل على شهادة بكلاريوس رياضيات/فيزياء من جامعة عدن. يتمتع بخبرة ٩ سنوات في التدريس والإدارة.',
      bioEn: 'Mansour has 9+ years of experience in education and administration, with expertise in mathematics and physics instruction.',
      education: 'بكلاريوس رياضيات/فيزياء - جامعة عدن',
      educationEn: 'Bachelor of Mathematics/Physics - University of Aden',
      experience: 'عمل لتدريس مادة الرياضيات ٥ سنوات في مدرسة لوشار، و٤ سنوات كمدرس للرياضيات والفيزياء في مديرية الشعيب',
      experienceEn: '5 years teaching Mathematics at Loshar School, 4 years teaching Mathematics and Physics in Al-Shaib Directorate',
      responsibilities: [
        'توثيق محاضر الاجتماعات',
        'التنسيق الإداري',
        'إدارة الاتصالات الداخلية',
        'متابعة الامتثال والشؤون التنظيمية'
      ],
      responsibilitiesEn: [
        'Meeting documentation and records',
        'Administrative coordination',
        'Internal communications management',
        'Compliance and regulatory affairs'
      ]
    },
    {
      id: 3,
      name: 'م.عبداللطيف قايد راشد',
      nameEn: 'Eng. Abdullatif Qaid Rashid',
      role: 'أمين السر - مجلس الأمناء',
      roleEn: 'Secretary of Board of Trustees',
      image: '/م.عبداللطيف قايد راشد',
      bio: 'مهندس ميكانيكي حاصل على البكالوريوس من جامعة عدن عام ٢٠١٨. يجمع بين الخبرة الهندسية والتصميم الجرافيكي.',
      bioEn: 'Mechanical Engineer with expertise in technical documentation and design, combining engineering knowledge with creative skills.',
      education: 'بكلاريوس هندسة ميكانيكية - جامعة عدن ٢٠١٨',
      educationEn: 'Bachelor of Mechanical Engineering - University of Aden 2018',
      experience: 'مصمم جرافيكس في مكتب ديزاني (٢٠١٩-٢٠٢١)، مهندس ميكانيكا في شركة بلاسكو (٢٠٢١-٢٠٢٤)، مهندس صيانة في الوطنية للاسمنت (٢٠٢٤-حتى الآن)',
      experienceEn: 'Graphic Designer at Dezani Office (2019-2021), Mechanical Engineer at Plasco (2021-2024), Maintenance Engineer at National Cement (2024-present)',
      responsibilities: [
        'التوثيق الفني',
        'تنسيق المشاريع',
        'الإشراف على التصميم والتطوير',
        'ضمان الجودة'
      ],
      responsibilitiesEn: [
        'Technical documentation',
        'Project coordination',
        'Design and development oversight',
        'Quality assurance'
      ]
    },
    {
      id: 4,
      name: 'د.محمد ناجي الاذيني',
      nameEn: 'Dr. Mohammed Naji Al-Adhini',
      role: 'عضو ومقرر مجلس الأمناء',
      roleEn: 'Member and Rapporteur of Board of Trustees',
      image: '/team/member-placeholder.jpg',
      bio: 'طالب في المستوى الثاني لطب عام وجراحة بجامعة عدن. يساهم في البحث العلمي وتطوير البرامج الأكاديمية.',
      bioEn: 'Medical student with strong research capabilities and commitment to academic excellence and community development.',
      education: 'المستوى الثاني - طب عام وجراحة، جامعة عدن',
      educationEn: 'Second Level - General Medicine and Surgery, University of Aden',
      responsibilities: [
        'إدارة المشاريع البحثية',
        'تحليل البيانات وإعداد التقارير',
        'تطوير الشراكات الأكاديمية',
        'التوثيق والنشر العلمي'
      ],
      responsibilitiesEn: [
        'Research project management',
        'Data analysis and reporting',
        'Academic partnerships development',
        'Scientific documentation and publication'
      ]
    },
    {
      id: 5,
      name: 'المدير التنفيذي',
      nameEn: 'Executive Director',
      role: 'المدير التنفيذي',
      roleEn: 'Executive Director',
      image: '/team/member-placeholder.jpg',
      bio: 'مهندس صناعي متخصص في إدارة العمليات والمشاريع، مع خبرة في السلامة المهنية والإشراف الميداني.',
      bioEn: 'Industrial Engineer specializing in operations and project management, with expertise in occupational safety and field supervision.',
      education: 'بكلاريوس هندسة صناعية وإنتاج - جامعة عدن',
      educationEn: 'Bachelor of Industrial and Production Engineering - University of Aden',
      experience: 'مهندس ميداني في منظمة ACTED والأشغال العامة (٢٠٢٥)، مشرف السلامة المهنية في الأشغال العامة',
      experienceEn: 'Field Engineer at ACTED and Public Works (2025), Occupational Safety Supervisor at Public Works',
      responsibilities: [
        'إدارة العمليات اليومية',
        'تنفيذ البرامج والمشاريع',
        'تنسيق الفرق',
        'مراقبة الأداء'
      ],
      responsibilitiesEn: [
        'Daily operations management',
        'Program and project implementation',
        'Team coordination',
        'Performance monitoring'
      ]
    },
    {
      id: 6,
      name: 'د.عبدالرحمن احمد صالح',
      nameEn: 'Dr. Abdulrahman Ahmed Saleh',
      role: 'المسؤول المالي',
      roleEn: 'Financial Officer',
      image: '/team/member-placeholder.jpg',
      bio: 'متخصص في المختبرات الطبية والتخدير، مع خبرة في الإدارة المالية والتخطيط المالي.',
      bioEn: 'Laboratory Sciences specialist with expertise in financial management, budgeting, and healthcare administration.',
      education: 'بكلاريوس مختبرات - كلية المجتمع، دبلوم تخدير - معهد أمين ناشر للعلوم الصحية',
      educationEn: 'Bachelor of Laboratory Sciences - Community College, Anesthesia Diploma - Amin Nasher Institute',
      responsibilities: [
        'التخطيط المالي وإعداد الميزانيات',
        'إدارة النفقات',
        'إعداد التقارير المالية',
        'تنسيق عمليات التدقيق'
      ],
      responsibilitiesEn: [
        'Financial planning and budgeting',
        'Expense management',
        'Financial reporting',
        'Audit coordination'
      ]
    }
  ];

  const currentMember = teamMembers[selectedMember];

  return (
    <section className={styles.teamSection}>
      <div className={styles.container}>
        
        {/* Top Carousel - Team Members */}
        <div className={styles.topCarousel}>
          <button 
            className={styles.navArrow}
            onClick={() => setSelectedMember(selectedMember > 0 ? selectedMember - 1 : teamMembers.length - 1)}
            aria-label="Previous"
          >
            ‹
          </button>
          
          <div className={styles.membersRow}>
            {teamMembers.map((member, index) => (
              <div
                key={member.id}
                className={`${styles.memberCard} ${selectedMember === index ? styles.selected : ''}`}
                onClick={() => setSelectedMember(index)}
              >
                <div className={styles.memberPhoto}>
                  <img src={member.image} alt={member.name} />
                </div>
                <p className={styles.memberCardName}>{member.name}</p>
                <p className={styles.memberCardRole}>{member.role}</p>
              </div>
            ))}
          </div>
          
          <button 
            className={styles.navArrow}
            onClick={() => setSelectedMember(selectedMember < teamMembers.length - 1 ? selectedMember + 1 : 0)}
            aria-label="Next"
          >
            ›
          </button>
        </div>

        {/* Bottom Section - Selected Member Details */}
        <div className={styles.memberDetails}>
          <div className={styles.detailsLayout}>
            {/* Left: Large Photo */}
            <div className={styles.largePhoto}>
              <img src={teamMembers[selectedMember].image} alt={teamMembers[selectedMember].name} />
            </div>
            
            {/* Right: Information */}
            <div className={styles.memberInfo}>
              <h2 className={styles.detailName}>{teamMembers[selectedMember].name}</h2>
              <h3 className={styles.detailRole}>{teamMembers[selectedMember].role}</h3>
              
              <div className={styles.infoSection}>
                <p className={styles.bio}>{teamMembers[selectedMember].bio}</p>
              </div>
              
              <div className={styles.infoSection}>
                <h4 className={styles.sectionTitle}>التعليم / Education</h4>
                <p className={styles.sectionText}>{teamMembers[selectedMember].education}</p>
              </div>
              
              {teamMembers[selectedMember].experience && (
                <div className={styles.infoSection}>
                  <h4 className={styles.sectionTitle}>الخبرة / Experience</h4>
                  <p className={styles.sectionText}>{teamMembers[selectedMember].experience}</p>
                </div>
              )}
              
              <div className={styles.infoSection}>
                <h4 className={styles.sectionTitle}>المسؤوليات / Responsibilities</h4>
                <ul className={styles.responsibilitiesList}>
                  {teamMembers[selectedMember].responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}