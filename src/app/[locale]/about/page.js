import { getTranslations } from 'next-intl/server';
import About from '@/components/About';
import Vision from '@/components/Vision';
import Mission from '@/components/Mission';
import Affiliation from '@/components/Affiliation';
import GeographicalScope from '@/components/GeographicalScope';
import Team3D from '@/components/Team3D';
// import OrganizationalChart from '@/components/OrganizationalChart';
import styles from './page.module.css';

export default async function AboutPage() {
  const t = await getTranslations('About');

  return (
    <>
      <div className={styles.pageHeader}>
        <h1>{t('title')}</h1>
        <p>{t('subtitle')}</p>
      </div>
      <Team3D />
      {/* <OrganizationalChart /> */}
      <About />
      <Vision />
      <Mission />
      <Affiliation />
      <GeographicalScope />
    </>
  );
}
