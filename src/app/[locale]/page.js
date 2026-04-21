import {getTranslations} from 'next-intl/server';
import Hero from '@/components/Hero';
import {Link} from '@/i18n/routing';
import styles from './page.module.css';

export default async function Home() {
  const t = await getTranslations('Index');

  return (
    <main>
      <Hero />
      
      {/* Short About Preview */}
      <section className={styles.previewSection}>
        <div className="container">
          <div className={styles.previewContent}>
            <h2 className={styles.sectionTitle}>{t('about_title')}</h2>
            <p className={styles.previewDescription}>{t('about_text')}</p>
            <Link href="/about" className={styles.ctaButton}>
              {t('read_more')}
            </Link>
          </div>
        </div>
      </section>

      {/* Short Vision & Objectives Preview */}
      <section className={`${styles.previewSection} ${styles.bgLight}`}>
        <div className="container">
          <div className={styles.previewGrid}>
            <div className={styles.previewCard}>
              <h3>{t('vision_title')}</h3>
              <p>{t('vision_text')}</p>
              <Link href="/about" className={styles.textLink}>
                {t('view_details')}
              </Link>
            </div>
            <div className={styles.previewCard}>
              <h3>{t('objectives_title')}</h3>
              <p>{t('objectives_text')}</p>
              <Link href="/news" className={styles.textLink}>
                {t('discover_objectives')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <h2 className={styles.ctaTitle}>{t('cta_ready')}</h2>
          <p className={styles.ctaSubtitle}>{t('cta_subtitle')}</p>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className={`${styles.ctaButton} ${styles.primary}`}>
              {t('contact_us')}
            </Link>
            <Link href="/news" className={`${styles.ctaButton} ${styles.outline}`}>
              {t('latest_news')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
