'use client';

import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import styles from './page.module.css';

export default function ContactPage() {
  const t = useTranslations('Contact');

  return (
    <section className={styles.contactDarkSection}>
      <div className={`container ${styles.contactWrapper}`}>
        
        {/* Top: Location / Map Area */}
        <div className={styles.locationArea}>
          <div className={styles.mapVisual}>
            <div className={`${styles.mapPin} ${styles.pin1}`}>
              <MapPin size={32} strokeWidth={1.5} color="var(--accent)" />
            </div>
            <div className={`${styles.mapPin} ${styles.pin2}`}>
              <MapPin size={32} strokeWidth={1.5} color="var(--accent)" />
            </div>
          </div>

          <div className={styles.officeInfoList}>
            <div className={styles.officeBlock}>
              <h3 className={styles.officeTitle}>{t('hq_title')}</h3>
              <p>{t('hq_address')}</p>
              <p>{t('hq_city')}</p>
              <p>{t('hq_country')}</p>
            </div>

            <div className={styles.officeBlock}>
              <h3 className={styles.officeTitle}>{t('riyadh_title')}</h3>
              <p>{t('riyadh_address')}</p>
              <p>{t('riyadh_city')}</p>
              <p>{t('riyadh_country')}</p>
            </div>
          </div>
        </div>

        {/* Bottom: Contact Form Area */}
        <div className={styles.formArea}>
          <h1 className={styles.formMainTitle}>{t('form_title')}</h1>
          
          <form className={styles.darkForm} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">{t('label_name')}</label>
                <input type="text" id="name" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="email">{t('label_email')}</label>
                <input type="email" id="email" required />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="company">{t('label_company')}</label>
                <input type="text" id="company" />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="title">{t('label_role')}</label>
                <input type="text" id="title" />
              </div>
            </div>

            <div className={`${styles.formRow} ${styles.formRowFullWidth}`}>
              <div className={styles.inputGroup}>
                <label htmlFor="subject">{t('label_subject')}</label>
                <input type="text" id="subject" required />
              </div>
            </div>

            <div className={`${styles.formRow} ${styles.formRowFullWidth}`}>
              <div className={styles.inputGroup}>
                <label htmlFor="message">{t('label_message')}</label>
                <textarea id="message" rows="1" required></textarea>
              </div>
            </div>

            <div className={styles.submitRow}>
              <button type="submit" className={styles.submitActionBtn}>{t('btn_send')}</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
