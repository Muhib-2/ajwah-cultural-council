'use client';

import { MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import SectionCard from './SectionCard';

export default function GeographicalScope() {
  const t = useTranslations('Geographical');
  return (
    <SectionCard
      id="geographical-scope"
      title={t('title')}
      icon={<MapPin size={40} />}
      bgColor="var(--background)"
    >
      <p>{t('text')}</p>
    </SectionCard>
  );
}
