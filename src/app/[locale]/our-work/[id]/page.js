import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const t = await getTranslations('OurWork');

  // Validate project ID
  const projectId = parseInt(id);
  if (isNaN(projectId) || projectId < 1 || projectId > 4) {
    notFound();
  }

  const projectImages = {
    1: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    2: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    3: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    4: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
  };

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <Link href="/our-work" className={styles.backLink}>
            ← {t('back_to_projects')}
          </Link>
          <h1>{t(`project_${projectId}_title`)}</h1>
          <span className={styles.category}>{t(`project_${projectId}_category`)}</span>
        </div>
      </div>

      <section className={styles.projectDetail}>
        <div className="container">
          <div className={styles.imageSection}>
            <img 
              src={projectImages[projectId]} 
              alt={t(`project_${projectId}_title`)} 
              className={styles.mainImage}
            />
          </div>

          <div className={styles.contentSection}>
            <h2 className={styles.sectionTitle}>{t('about_project')}</h2>
            <p className={styles.description}>{t(`project_${projectId}_description`)}</p>
            
            <div className={styles.detailsGrid}>
              <div className={styles.detailCard}>
                <h3>{t('objectives')}</h3>
                <p>{t(`project_${projectId}_objectives`)}</p>
              </div>
              
              <div className={styles.detailCard}>
                <h3>{t('impact')}</h3>
                <p>{t(`project_${projectId}_impact`)}</p>
              </div>
              
              <div className={styles.detailCard}>
                <h3>{t('duration')}</h3>
                <p>{t(`project_${projectId}_duration`)}</p>
              </div>
            </div>

            <div className={styles.ctaSection}>
              <Link href="/contact" className={styles.ctaButton}>
                {t('get_involved')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
  ];
}
