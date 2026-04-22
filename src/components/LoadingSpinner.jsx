'use client';

import { motion } from 'framer-motion';
import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({ size = 'medium' }) {
  return (
    <div className={`${styles.spinner} ${styles[size]}`}>
      <motion.div
        className={styles.ring}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <motion.div
        className={styles.ring}
        animate={{ rotate: -360 }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <motion.div
        className={styles.ring}
        animate={{ rotate: 360 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <motion.div
        className={styles.center}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <span className={styles.logo}>أجوة</span>
      </motion.div>
    </div>
  );
}