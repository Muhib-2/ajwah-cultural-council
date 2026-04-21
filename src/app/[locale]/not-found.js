import {useTranslations} from 'next-intl';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="container" style={{ padding: '150px 20px', textAlign: 'center' }}>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}
