'use client';

import { motion } from 'framer-motion';
import styles from './SectionCard.module.css';

export default function SectionCard({ icon, title, children, bgColor = "transparent", id }) {
  return (
    <section id={id} className={styles.sectionCardWrapper} style={{ backgroundColor: bgColor }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.sectionCardContent}
        >
          <div className={styles.sectionCardIcon}>
            {icon}
          </div>
          <h2 className={styles.sectionCardTitle}>{title}</h2>
          <div className={styles.sectionCardBody}>
            {children}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
