import { useI18n } from '../hooks/useI18n';
import { Water, toCelsius, toMPa, fmt } from '../utils/water';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p
          className="footer-note"
          dangerouslySetInnerHTML={{ __html: t('footer.note') }}
        />
        <p className="footer-note">
          <span>{t('footer.copy')}</span>
          &ensp;·&ensp;
          <span className="footer-version">
            {t('footer.version')} <span id="appVersion">1.0.0</span>
          </span>
        </p>
      </div>
    </footer>
  );
}
