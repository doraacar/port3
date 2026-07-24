import { CheckCircle2, ArrowRight, Globe2, Flame, FlaskConical, Zap, Anchor, Factory } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../i18n/LanguageProvider';
import { useScrollAnimation } from '../lib/useScrollAnimation';

const industryKeys = ['oilGas', 'refineries', 'petrochemical', 'energyPower', 'marine', 'industrial'] as const;
const industryIcons = [
  <Flame className="w-5 h-5" />,
  <Factory className="w-5 h-5" />,
  <FlaskConical className="w-5 h-5" />,
  <Zap className="w-5 h-5" />,
  <Anchor className="w-5 h-5" />,
  <Factory className="w-5 h-5" />,
];

export default function About() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { ref: sectionRef, isVisible } = useScrollAnimation(0.1);

  const whyChooseItems = t('about.whyChooseItems', { returnObjects: true }) as string[];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={sectionRef}
          className={`grid grid-cols-1 lg:grid-cols-3 gap-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          } ${isRTL ? 'text-right' : ''}`}
        >
          {/* Left: About Us */}
          <div className="lg:col-span-1">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
              <span className="w-6 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">{t('about.sectionBadge')}</span>
            </div>
            <h2 className="text-2xl font-bold text-navy-900 mb-4 leading-tight">
              {t('about.title')} <span className="text-gold-500">{t('about.titleHighlight')}</span>
            </h2>

            {/* Engineers photo */}
            <div className="relative rounded-lg overflow-hidden mb-5 aspect-[4/3]">
              <img
                src="/images/about/partner.webp"
                alt="Industrial engineers in hard hats on site"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={e => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-navy-900/80 backdrop-blur-sm border border-gold-500/30 rounded px-3 py-1.5">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                <span className="text-white text-xs font-semibold">Est. 2019</span>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              {t('about.description')}
            </p>

            <button
              onClick={() => scrollTo('#contact')}
              className={`group inline-flex items-center gap-2 text-gold-500 hover:text-gold-600 font-bold text-sm uppercase tracking-wider transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
            >
              {t('about.readMore')}
              <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Center: Why Choose Port */}
          <div className="lg:col-span-1 bg-f4f7fb rounded-xl p-7" style={{ background: '#f4f7fb' }}>
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
              <span className="w-6 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">{t('about.whyChooseBadge')}</span>
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-6 leading-snug">
              {t('about.whyChooseTitle')}<br /><span className="text-gold-500">{t('about.whyChooseTitleHighlight')}</span>
            </h3>

            <ul className="space-y-3 mb-8">
              {Array.isArray(whyChooseItems) && whyChooseItems.map((item) => (
                <li key={item} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Spinning globe graphic */}
            <div className={`flex ${isRTL ? 'justify-start' : 'justify-end'}`}>
              <div className="relative w-16 h-16">
                <Globe2 className="w-16 h-16 text-navy-800/10 animate-spin-slow" strokeWidth={0.8} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe2 className="w-8 h-8 text-gold-500/60" strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Industries We Serve */}
          <div id="industries" className="lg:col-span-1">
            <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
              <span className="w-6 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">{t('about.sectorsBadge')}</span>
            </div>
            <h3 className="text-xl font-bold text-navy-900 mb-6 leading-snug">
              {t('about.sectorsTitle')}<br /><span className="text-gold-500">{t('about.sectorsTitleHighlight')}</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {industryKeys.map((key, i) => (
                <div
                  key={key}
                  className="group flex flex-col items-center justify-center gap-2 p-4 bg-white border border-slate-200 rounded-lg hover:border-gold-400 hover:bg-navy-900 transition-all duration-200 cursor-default"
                >
                  <div className="text-gold-500 group-hover:text-gold-400 transition-colors">{industryIcons[i]}</div>
                  <span className="text-navy-900 group-hover:text-white font-bold text-xs tracking-wider text-center transition-colors">
                    {t(`about.industries.${key}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
