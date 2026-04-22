'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import styles from './Team.module.css';

// Placeholder images for team members, using professional portraits
const placeholderImages = [
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80', // Dr. Ammar Mohammed Qaid - Vice Chairman
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80', // Mansour Mohammed Ali - Secretary
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80', // Eng. Abdullatif Qaid Rashid - Secretary
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80', // Dr. Mohammed Naji Al-Adhini - Member
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80', // Executive Director
  'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?auto=format&fit=crop&w=500&q=80', // Dr. Abdulrahman Ahmed Saleh - Financial Officer
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function Team() {
  const t = useTranslations('Team');

  // Generate team data from translation keys
  const teamMembers = [1, 2, 3, 4, 5, 6].map((id, index) => ({
    id,
    name: t(`member_${id}_name`),
    role: t(`member_${id}_role`),
    image: placeholderImages[index],
  }));

  return (
    <section className={styles.teamSection}>
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className={styles.header}
        >
          <motion.h2 variants={cardVariants} className={styles.title}>
            {t('title')}
          </motion.h2>
          <motion.p variants={cardVariants} className={styles.subtitle}>
            {t('subtitle')}
          </motion.p>
          <motion.div variants={cardVariants} className={styles.titleDivider} />
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {teamMembers.map((member) => (
            <motion.div key={member.id} className={styles.card} variants={cardVariants} whileHover={{ y: -10 }}>
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} className={styles.image} />
                <div className={styles.overlay}>
                  <div className={styles.socials}>
                    <button className={styles.socialBtn}>in</button>
                    <button className={styles.socialBtn}>𝕏</button>
                  </div>
                </div>
              </div>
              <div className={styles.info}>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
