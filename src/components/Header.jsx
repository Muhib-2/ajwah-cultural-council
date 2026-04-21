'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import styles from './Header.module.css';

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const t = useTranslations('Navigation');
  const locale = useLocale();
  const pathname = usePathname();

  const nextLocale = locale === 'en' ? 'ar' : 'en';

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 20) {
            setIsSticky(true);
          } else {
            setIsSticky(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isSticky ? styles.sticky : ''}`}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logoSection}>
          <Link href="/" className={styles.logoLink}>
            <img src="/logo.png" alt="Ajwah Logo" className={styles.logoImg} />
          </Link>
        </div>

        <nav className={styles.navMenu}>
          <Link href="/" className={pathname === '/' ? styles.active : ''}>{t('home')}</Link>
          <Link href="/about" className={pathname === '/about' ? styles.active : ''}>{t('about')}</Link>
          <Link href="/our-work" className={pathname === '/our-work' ? styles.active : ''}>{t('our_work')}</Link>
          <Link href="/our-talent" className={pathname === '/our-talent' ? styles.active : ''}>{t('our_talent')}</Link>
          <Link href="/news" className={pathname === '/news' ? styles.active : ''}>{t('news')}</Link>
          <Link href="/contact" className={pathname === '/contact' ? styles.active : ''}>{t('contact')}</Link>
        </nav>

        <div className={styles.headerActions}>
          <Link 
            href={pathname}
            locale={nextLocale} 
            className={styles.langSwitch}
            prefetch={false}
          >
            {nextLocale.toUpperCase()}
          </Link>
        </div>
      </div>
    </header>
  );
}
