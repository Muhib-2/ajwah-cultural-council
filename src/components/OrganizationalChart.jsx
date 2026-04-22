'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import styles from './OrganizationalChart.module.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

const lineVariants = {
  hidden: { 
    pathLength: 0,
    opacity: 0
  },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 1.5,
      ease: "easeInOut",
      delay: 0.5
    },
  },
};

export default function OrganizationalChart() {
  const t = useTranslations('Organization');
  const [hoveredNode, setHoveredNode] = useState(null);

  return (
    <section className={styles.orgSection}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className={styles.header}
        >
          <motion.h2 variants={itemVariants} className={styles.title}>
            {t('title')}
          </motion.h2>
          <motion.p variants={itemVariants} className={styles.subtitle}>
            {t('subtitle')}
          </motion.p>
          <motion.div variants={itemVariants} className={styles.titleDivider} />
        </motion.div>

        {/* Organizational Chart */}
        <motion.div
          className={styles.chartContainer}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Institution Level */}
          <motion.div 
            className={styles.institutionLevel}
            variants={itemVariants}
          >
            <div className={styles.institutionBox}>
              <div className={styles.institutionIcon}>🏛️</div>
              <h3 className={styles.institutionTitle}>{t('institution_title')}</h3>
            </div>
          </motion.div>

          {/* Connection Line */}
          <svg className={styles.connectionSvg} viewBox="0 0 400 100">
            <motion.path
              d="M200 20 L200 80"
              stroke="url(#gradient1)"
              strokeWidth="3"
              fill="none"
              variants={lineVariants}
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Board of Trustees Level */}
          <motion.div 
            className={styles.boardLevel}
            variants={itemVariants}
          >
            <div className={styles.boardContainer}>
              <div className={styles.boardHeader}>
                <div className={styles.boardIcon}>👥</div>
                <h3 className={styles.boardTitle}>{t('board_title')}</h3>
              </div>
              
              <div className={styles.boardMembers}>
                {/* Chairman */}
                <motion.div 
                  className={`${styles.memberCard} ${styles.chairman}`}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5,
                    transition: { duration: 0.3 }
                  }}
                  onHoverStart={() => setHoveredNode('chairman')}
                  onHoverEnd={() => setHoveredNode(null)}
                >
                  <div className={styles.memberIcon}>👑</div>
                  <div className={styles.memberInfo}>
                    <h4 className={styles.memberRole}>{t('chairman_title')}</h4>
                    <p className={styles.memberName}>{t('chairman_name')}</p>
                  </div>
                  <motion.div 
                    className={styles.memberGlow}
                    animate={{ 
                      opacity: hoveredNode === 'chairman' ? 1 : 0,
                      scale: hoveredNode === 'chairman' ? 1 : 0.8
                    }}
                  />
                </motion.div>

                {/* Vice Chairman */}
                <motion.div 
                  className={`${styles.memberCard} ${styles.viceChairman}`}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: -5,
                    transition: { duration: 0.3 }
                  }}
                  onHoverStart={() => setHoveredNode('vice')}
                  onHoverEnd={() => setHoveredNode(null)}
                >
                  <div className={styles.memberIcon}>🎖️</div>
                  <div className={styles.memberInfo}>
                    <h4 className={styles.memberRole}>{t('vice_chairman_title')}</h4>
                    <p className={styles.memberName}>{t('vice_chairman_name')}</p>
                  </div>
                  <motion.div 
                    className={styles.memberGlow}
                    animate={{ 
                      opacity: hoveredNode === 'vice' ? 1 : 0,
                      scale: hoveredNode === 'vice' ? 1 : 0.8
                    }}
                  />
                </motion.div>

                {/* Secretary */}
                <motion.div 
                  className={`${styles.memberCard} ${styles.secretary}`}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5,
                    transition: { duration: 0.3 }
                  }}
                  onHoverStart={() => setHoveredNode('secretary')}
                  onHoverEnd={() => setHoveredNode(null)}
                >
                  <div className={styles.memberIcon}>📝</div>
                  <div className={styles.memberInfo}>
                    <h4 className={styles.memberRole}>{t('secretary_title')}</h4>
                    <p className={styles.memberName}>{t('secretary_name')}</p>
                  </div>
                  <motion.div 
                    className={styles.memberGlow}
                    animate={{ 
                      opacity: hoveredNode === 'secretary' ? 1 : 0,
                      scale: hoveredNode === 'secretary' ? 1 : 0.8
                    }}
                  />
                </motion.div>

                {/* Rapporteur */}
                <motion.div 
                  className={`${styles.memberCard} ${styles.rapporteur}`}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: -5,
                    transition: { duration: 0.3 }
                  }}
                  onHoverStart={() => setHoveredNode('rapporteur')}
                  onHoverEnd={() => setHoveredNode(null)}
                >
                  <div className={styles.memberIcon}>📊</div>
                  <div className={styles.memberInfo}>
                    <h4 className={styles.memberRole}>{t('rapporteur_title')}</h4>
                    <p className={styles.memberName}>{t('rapporteur_name')}</p>
                  </div>
                  <motion.div 
                    className={styles.memberGlow}
                    animate={{ 
                      opacity: hoveredNode === 'rapporteur' ? 1 : 0,
                      scale: hoveredNode === 'rapporteur' ? 1 : 0.8
                    }}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Executive Level */}
          <motion.div 
            className={styles.executiveLevel}
            variants={itemVariants}
          >
            <motion.div 
              className={`${styles.memberCard} ${styles.executive}`}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              onHoverStart={() => setHoveredNode('executive')}
              onHoverEnd={() => setHoveredNode(null)}
            >
              <div className={styles.memberIcon}>⚡</div>
              <div className={styles.memberInfo}>
                <h4 className={styles.memberRole}>{t('executive_title')}</h4>
                <p className={styles.memberName}>{t('manager_name')}</p>
              </div>
              <motion.div 
                className={styles.memberGlow}
                animate={{ 
                  opacity: hoveredNode === 'executive' ? 1 : 0,
                  scale: hoveredNode === 'executive' ? 1 : 0.8
                }}
              />
            </motion.div>
          </motion.div>

          {/* Departments Level */}
          <motion.div 
            className={styles.departmentsLevel}
            variants={containerVariants}
          >
            <div className={styles.departmentsGrid}>
              {/* Programs Department */}
              <motion.div 
                className={`${styles.departmentCard} ${styles.programs}`}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className={styles.deptIcon}>🎯</div>
                <h4 className={styles.deptTitle}>{t('programs_dept')}</h4>
                <p className={styles.deptHead}>{t('programs_head')}</p>
              </motion.div>

              {/* Media Department */}
              <motion.div 
                className={`${styles.departmentCard} ${styles.media}`}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className={styles.deptIcon}>📢</div>
                <h4 className={styles.deptTitle}>{t('media_dept')}</h4>
                <p className={styles.deptHead}>{t('media_head')}</p>
              </motion.div>

              {/* Finance Department */}
              <motion.div 
                className={`${styles.departmentCard} ${styles.finance}`}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className={styles.deptIcon}>💰</div>
                <h4 className={styles.deptTitle}>{t('finance_dept')}</h4>
                <p className={styles.deptHead}>{t('finance_head')}</p>
              </motion.div>

              {/* Activities Department */}
              <motion.div 
                className={`${styles.departmentCard} ${styles.activities}`}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className={styles.deptIcon}>🎭</div>
                <h4 className={styles.deptTitle}>{t('activities_dept')}</h4>
                <p className={styles.deptHead}>{t('activities_head')}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Floating Background Elements */}
          <div className={styles.floatingElements}>
            <motion.div 
              className={styles.floatingShape}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className={styles.floatingShape}
              animate={{
                y: [0, 40, 0],
                rotate: [0, -180, -360],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}