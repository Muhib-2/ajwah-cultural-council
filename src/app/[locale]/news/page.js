'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import styles from './page.module.css';
import NewsMarquee from '@/components/NewsMarquee';

export default function NewsPage() {
  const t = useTranslations('News');

  const newsItems = [
    {
      id: 1,
      ...t.raw('item_1'),
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      ...t.raw('item_2'),
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      ...t.raw('item_3'),
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <>
      <div className={styles.pageHeader}>
        <h1>{t('title')}</h1>
        <p>{t('subtitle')}</p>
      </div>
      
      {/* Animated News Header */}
      <NewsMarquee hideButton />

      {/* Detailed Grid List */}
      <section className={styles.newsSection}>
        <div className="container">
          <div className={styles.newsGrid}>
            {newsItems.map((news) => (
              <div key={news.id} id={`news-${news.id}`} className={styles.newsCard}>
                <div className={styles.newsImageWrapper}>
                  <img src={news.image} alt={news.title} className={styles.newsImage} />
                  <div className={styles.imageBottomLine}></div>
                </div>
                <div className={styles.newsContent}>
                  <h3 className={styles.newsTitle}>{news.title}</h3>
                  <span className={styles.newsDate}>{news.date}</span>
                  <hr className={styles.newsDivider} />
                  <p className={styles.newsDescription}>{news.description}</p>
                  <Link href={`/news/${news.id}`} className={styles.readMore}>
                    {t('read_more')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
