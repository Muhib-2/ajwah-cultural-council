import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import styles from './page.module.css';

export default async function OurWorkPage() {
  const t = await getTranslations('OurWork');

  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <>
      <div className={styles.pageHeader}>
        <h1>{t('title')}</h1>
        <p>{t('subtitle')}</p>
      </div>

      <section className={styles.workSection}>
        <div className="container">
          <div className={styles.workGrid}>
            {projects.map((project) => (
              <div key={project.id} className={styles.workCard}>
                <div className={styles.imageWrapper}>
                  <img src={project.image} alt={t(`project_${project.id}_title`)} className={styles.image} />
                  <div className={styles.overlay}>
                    <h3 className={styles.projectTitle}>{t(`project_${project.id}_title`)}</h3>
                  </div>
                </div>
                <div className={styles.content}>
                  <p className={styles.description}>{t(`project_${project.id}_description`)}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.category}>{t(`project_${project.id}_category`)}</span>
                    <Link href={`/our-work/${project.id}`} className={styles.readMoreBtn}>
                      {t('read_more')}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
