import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

export default async function NewsDetailPage({ params }) {
  const { id } = await params;
  const t = await getTranslations('News');

  // Validate news ID
  const newsId = parseInt(id);
  if (isNaN(newsId) || newsId < 1 || newsId > 3) {
    notFound();
  }

  const newsImages = {
    1: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    2: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    3: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
  };

  const newsItem = t.raw(`item_${newsId}`);

  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <Link href="/news" className={styles.backLink}>
            ← {t('back_to_news')}
          </Link>
          <span className={styles.date}>{newsItem.date}</span>
          <h1>{newsItem.title}</h1>
        </div>
      </div>

      <article className={styles.newsArticle}>
        <div className="container">
          <div className={styles.imageSection}>
            <img 
              src={newsImages[newsId]} 
              alt={newsItem.title} 
              className={styles.mainImage}
            />
          </div>

          <div className={styles.contentSection}>
            <div className={styles.articleMeta}>
              <span className={styles.metaDate}>{newsItem.date}</span>
              <span className={styles.metaDivider}>•</span>
              <span className={styles.metaCategory}>{t('category')}</span>
            </div>

            <div className={styles.articleBody}>
              <p className={styles.lead}>{newsItem.description}</p>
              
              <h2>{t('details_title')}</h2>
              <p>{t(`item_${newsId}_full_content`)}</p>

              <h2>{t('highlights_title')}</h2>
              <ul className={styles.highlightsList}>
                <li>{t(`item_${newsId}_highlight_1`)}</li>
                <li>{t(`item_${newsId}_highlight_2`)}</li>
                <li>{t(`item_${newsId}_highlight_3`)}</li>
              </ul>

              <div className={styles.quote}>
                <p>{t(`item_${newsId}_quote`)}</p>
              </div>

              <h2>{t('conclusion_title')}</h2>
              <p>{t(`item_${newsId}_conclusion`)}</p>
            </div>

            <div className={styles.shareSection}>
              <h3>{t('share_article')}</h3>
              <div className={styles.shareButtons}>
                <button className={styles.shareBtn}>Facebook</button>
                <button className={styles.shareBtn}>Twitter</button>
                <button className={styles.shareBtn}>LinkedIn</button>
              </div>
            </div>

            <div className={styles.ctaSection}>
              <Link href="/news" className={styles.backButton}>
                {t('view_all_news')}
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];
}
