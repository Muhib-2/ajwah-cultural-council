import { getTranslations } from 'next-intl/server';
import styles from './page.module.css';

export default async function OurTalentPage() {
  const t = await getTranslations('OurTalent');

  const talents = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80',
    },
  ];

  return (
    <>
      <div className={styles.pageHeader}>
        <h1>{t('title')}</h1>
        <p>{t('subtitle')}</p>
      </div>

      <section className={styles.talentSection}>
        <div className="container">
          <div className={styles.talentGrid}>
            {talents.map((talent) => (
              <div key={talent.id} className={styles.talentCard}>
                <div className={styles.imageWrapper}>
                  <img src={talent.image} alt={t(`talent_${talent.id}_name`)} className={styles.image} />
                </div>
                <div className={styles.content}>
                  <h3 className={styles.name}>{t(`talent_${talent.id}_name`)}</h3>
                  <p className={styles.field}>{t(`talent_${talent.id}_field`)}</p>
                  <p className={styles.achievement}>{t(`talent_${talent.id}_achievement`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
