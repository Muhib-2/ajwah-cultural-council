'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import styles from './About.module.css';

export default function About() {
  const t = useTranslations('About');

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.aboutContainer}`}>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.aboutImageWrapper}
        >
          <img src="/about.jpeg" alt="About Us" className={styles.aboutImage} />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.aboutTextContent}
        >
          <span className={styles.sectionSubtitle}>{t('section_subtitle')}</span>
          <h2 className={styles.sectionTitle}>{t('section_title')}</h2>
          <p className={styles.aboutDescription}>{t('description_1')}</p>
          <p className={styles.aboutDescription}>{t('description_2')}</p>
          
          <div className={styles.aboutStats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>+500</span>
              <span className={styles.statLabel}>{t('stat_students')}</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>+20</span>
              <span className={styles.statLabel}>{t('stat_events')}</span>
            </div>
          </div>

          <button className={styles.aboutCta}>{t('read_more')}</button>
        </motion.div>
      </div>
    </section>
  );
}
