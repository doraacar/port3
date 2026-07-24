import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../i18n/LanguageProvider';

export default function Hero() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[88vh] flex items-center overflow-hidden">
      <img
        src="/images/hero/porthero2.webp"
        alt="Oil refinery and petrochemical plant at night"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Deep navy gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/40" />

      {/* Gold accent line on left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

      <div className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-20 w-full ${isRTL ? 'text-right' : ''}`}>
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className={`flex items-center gap-3 mb-5 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
            <span className="w-8 h-0.5 bg-gold-500" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">
              {t('hero.badge')}
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
            {t('hero.title')}<br />
            <span className="text-gold-400">{t('hero.titleHighlight')}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl">
            {t('hero.subtitle')}
          </p>

          {/* CTA */}
          <div className={`flex flex-col sm:flex-row items-start gap-4 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <button
              onClick={() => scrollTo('#services')}
              className="group flex items-center gap-2 px-7 py-3.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold text-sm tracking-wider uppercase transition-all duration-200"
            >
              {t('hero.ctaPrimary')}
              <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="flex items-center gap-2 px-7 py-3.5 border-2 border-white/30 text-white hover:border-gold-400 hover:text-gold-400 font-bold text-sm tracking-wider uppercase transition-all duration-200"
            >
              {t('hero.ctaSecondary')}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
