'use client';

import { Rocket } from 'lucide-react';
import { useTranslations } from 'next-intl';
import SectionCard from './SectionCard';

export default function Mission() {
  const t = useTranslations('Mission');
  return (
    <SectionCard
      id="mission"
      title={t('title')}
      icon={<Rocket size={40} />}
      bgColor="var(--background)"
    >
      <p>{t('text')}</p>
    </SectionCard>
  );
}
