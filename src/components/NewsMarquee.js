'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import styles from './NewsMarquee.module.css';
import { useLocale } from 'next-intl';

export default function NewsMarquee({ hideButton }) {
  const t = useTranslations('News');
  const locale = useLocale();
  const isRtl = locale === 'ar';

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

  // We duplicate the items to create a seamless infinite loop
  const marqueeItems = [...newsItems, ...newsItems];

  return (
    <section className={styles.marqueeSection}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>{t('title')}</h2>
          <p className={styles.subtitle}>{t('subtitle')}</p>
        </div>
      </div>

      <div className={styles.marqueeContainer}>
        <div className={`${styles.marqueeTrack} ${isRtl ? styles.marqueeTrackRtl : ''}`}>
          {marqueeItems.map((news, index) => (
            <div key={`${news.id}-${index}`} className={styles.newsCard}>
              <div className={styles.imageWrapper}>
                <img src={news.image} alt={news.title} className={styles.image} />
              </div>
              <div className={styles.content}>
                <span className={styles.date}>{news.date}</span>
                <h3 className={styles.newsTitle}>{news.title}</h3>
                <p className={styles.description}>{news.description}</p>
                <Link href={`#news-${news.id}`} className={styles.readMore}>{t('read_more')}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!hideButton && (
        <div className="container">
          <div className={styles.footer}>
            <Link href="/news" className={styles.viewAllBtn}>
              {t('view_all') || (locale === 'ar' ? 'عرض جميع الأخبار' : 'View All News')}
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
