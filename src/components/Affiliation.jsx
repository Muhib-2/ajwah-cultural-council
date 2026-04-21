'use client';

import { ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import SectionCard from './SectionCard';

export default function Affiliation() {
  const t = useTranslations('Affiliation');
  return (
    <SectionCard
      id="affiliation"
      title={t('title')}
      icon={<ShieldCheck size={40} />}
      bgColor="transparent"
    >
      <p>{t('text')}</p>
    </SectionCard>
  );
}
