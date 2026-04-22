'use client';

import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { useTranslations } from 'next-intl';
import styles from './Hero.module.css';

export default function Hero() {
  const t = useTranslations('Hero');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={styles.heroContent}
        >
          <motion.div 
            className={styles.heroIconBox}
            variants={itemVariants}
          >
            <BookOpen size={48} color="#fff" strokeWidth={1.5} />
          </motion.div>
          
          <motion.h1 
            className={styles.heroTitle}
            variants={itemVariants}
          >
            {t('title')}
          </motion.h1>
          
          <motion.h2 
            className={styles.heroSubtitle}
            variants={itemVariants}
          >
            {t('subtitle')}
          </motion.h2>
          
          <motion.p 
            className={styles.heroText}
            variants={itemVariants}
          >
            {t('text')}
          </motion.p>

          <motion.div 
            className={styles.heroCtas}
            variants={itemVariants}
          >
            <button className={styles.ctaPrimary}>
              {t('join_now')}
            </button>
            
            <button className={styles.ctaSecondary}>
              {t('learn_more')}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
