'use client';

import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import styles from './Footer.module.css';

export default function Footer() {
  const tNav = useTranslations('Navigation');
  const tFoot = useTranslations('Footer');

  return (
    <footer className={styles.footerContainerMain}>
      <div className={styles.footerInner}>
        <div className={styles.footerRowTop}>
          <div className={styles.footerBrandIdentity}>
            <Link href="/" className={styles.footerLogoBox}>
              <img src="/logo.png" alt="Ajwah Logo" className={styles.footerLogoIcon} />
            </Link>
            <p className={styles.footerTagline}>{tFoot('tagline')}</p>
          </div>

          <div className={styles.footerLinksSection}>
            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>{tFoot('quick_links')}</h4>
              <nav className={styles.footerNavigation}>
                <Link href="/" className={styles.footerNavItem}>{tNav('home')}</Link>
                <Link href="/about" className={styles.footerNavItem}>{tNav('about')}</Link>
                <Link href="/our-work" className={styles.footerNavItem}>{tNav('our_work')}</Link>
              </nav>
            </div>

            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>{tFoot('explore')}</h4>
              <nav className={styles.footerNavigation}>
                <Link href="/our-talent" className={styles.footerNavItem}>{tNav('our_talent')}</Link>
                <Link href="/news" className={styles.footerNavItem}>{tNav('news')}</Link>
                <Link href="/contact" className={styles.footerNavItem}>{tNav('contact')}</Link>
              </nav>
            </div>

            <div className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>{tFoot('connect')}</h4>
              <div className={styles.footerSocialGroup}>
                <a href="#" className={styles.footerSocialLink} aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href="#" className={styles.footerSocialLink} aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" className={styles.footerSocialLink} aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className={styles.footerSocialLink} aria-label="Instagram">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className={styles.footerHrLine} />

        <div className={styles.footerRowBottom}>
          <div className={styles.footerCopyText}>
            <p>{tFoot('rights')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
