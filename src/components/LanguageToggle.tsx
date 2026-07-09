import { useTranslation } from 'react-i18next';
import { setLanguage } from '../lib/i18n';

export function LanguageToggle() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <button
      onClick={() => setLanguage(isAr ? 'en' : 'ar')}
      className="rounded-[var(--radius-pill)] border border-bussal-ink/15 bg-bussal-white px-4 py-2 text-sm font-medium hover:bg-bussal-sand transition-colors"
    >
      {isAr ? 'EN' : 'AR'}
    </button>
  );
}
