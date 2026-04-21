'use client';

import { Target } from 'lucide-react';
import { useTranslations } from 'next-intl';
import SectionCard from './SectionCard';

export default function Vision() {
  const t = useTranslations('Vision');
  return (
    <SectionCard
      id="vision"
      title={t('title')}
      icon={<Target size={40} />}
      bgColor="transparent"
    >
      <p>{t('text')}</p>
    </SectionCard>
  );
}
