import { Target, ShieldCheck, Sparkles, Handshake, ArrowRight, Globe2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageProvider';
import { useScrollAnimation } from '../lib/useScrollAnimation';

const pillars = [
  {
    icon: ShieldCheck,
    key: 'integrity',
  },
  {
    icon: Sparkles,
    key: 'excellence',
  },
  {
    icon: Handshake,
    key: 'partnerships',
  },
];

export default function VisionMission() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const navigate = useNavigate();
  const { ref: visionRef, isVisible: visionVisible } = useScrollAnimation(0.15);
  const { ref: missionRef, isVisible: missionVisible } = useScrollAnimation(0.15);
  const { ref: pillarsRef, isVisible: pillarsVisible } = useScrollAnimation(0.15);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation(0.15);

  const goToContact = () => {
    navigate('/');
    setTimeout(() => {
      const el = document.querySelector('#contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="bg-white">
      {/* Hero header banner */}
      <section className="relative overflow-hidden bg-navy-900 py-24 sm:py-32">
        {/* Industrial abstract gradient overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/10 to-transparent" />
          <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-gradient-to-tr from-navy-700/40 to-transparent" />
        </div>
        {/* Decorative grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Gold accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

        <div className={`relative z-10 max-w-7xl mx-auto px-6 ${isRTL ? 'text-right' : 'text-center'}`}>
          <div className={`flex items-center gap-3 mb-5 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-center'}`}>
            <span className="w-8 h-0.5 bg-gold-500" />
            <span className="text-gold-400 text-xs font-bold tracking-[0.25em] uppercase">
              {t('visionMission.badge')}
            </span>
            <span className="w-8 h-0.5 bg-gold-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
            {t('visionMission.title')}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t('visionMission.subtitle')}
          </p>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div
            ref={visionRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
              visionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Text */}
            <div className={isRTL ? 'order-2 lg:order-1' : ''}>
              <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                <span className="w-8 h-0.5 bg-gold-500" />
                <span className="text-gold-500 text-xs font-bold tracking-[0.25em] uppercase">
                  {t('visionMission.vision.label')}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-6 leading-tight tracking-tight">
                {t('visionMission.vision.headline')}
              </h2>
              <p className="text-slate-500 text-base leading-relaxed">
                {t('visionMission.vision.body')}
              </p>
            </div>

            {/* Visual card */}
            <div className={isRTL ? 'order-1 lg:order-2' : ''}>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-gold-500/30 to-gold-700/20 rounded-2xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-navy-900 rounded-2xl p-10 border border-gold-500/30 overflow-hidden">
                  {/* Decorative grid */}
                  <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />
                  <div className="relative flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mb-6 shadow-lg shadow-gold-500/20">
                      <Target className="w-10 h-10 text-navy-900" strokeWidth={1.5} />
                    </div>
                    <Globe2 className="w-48 h-48 text-navy-700/30 absolute -bottom-8 -right-8" strokeWidth={0.5} />
                    <div className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-3">
                      {t('visionMission.vision.label')}
                    </div>
                    <p className="text-white text-lg font-semibold leading-snug max-w-xs">
                      {t('visionMission.vision.headline')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div
            ref={missionRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
              missionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Visual card */}
            <div className={isRTL ? 'order-2' : ''}>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-navy-700/30 to-navy-900/20 rounded-2xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative bg-white rounded-2xl p-10 border border-slate-200 shadow-sm overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(6,24,46,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6,24,46,0.5) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />
                  <div className="relative flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-navy-800 to-navy-950 flex items-center justify-center mb-6 shadow-lg shadow-navy-900/20 border border-gold-500/30">
                      <Sparkles className="w-10 h-10 text-gold-400" strokeWidth={1.5} />
                    </div>
                    <div className="text-gold-500 text-xs font-bold tracking-[0.3em] uppercase mb-3">
                      {t('visionMission.mission.label')}
                    </div>
                    <p className="text-navy-900 text-lg font-semibold leading-snug max-w-xs">
                      {t('visionMission.mission.headline')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className={isRTL ? 'order-1' : ''}>
              <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                <span className="w-8 h-0.5 bg-gold-500" />
                <span className="text-gold-500 text-xs font-bold tracking-[0.25em] uppercase">
                  {t('visionMission.mission.label')}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-6 leading-tight tracking-tight">
                {t('visionMission.mission.headline')}
              </h2>
              <p className="text-slate-500 text-base leading-relaxed">
                {t('visionMission.mission.body')}
              </p>
            </div>
          </div>

          {/* Value Pillars Grid */}
          <div
            ref={pillarsRef}
            className={`mt-20 transition-all duration-700 ${
              pillarsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className={`flex items-center gap-3 mb-10 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-center'}`}>
              <span className="w-8 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.25em] uppercase">
                {t('visionMission.pillars.label')}
              </span>
              <span className="w-8 h-0.5 bg-gold-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.key}
                    className="group relative bg-white rounded-xl p-8 border border-slate-200 hover:border-gold-400 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="w-12 h-12 rounded-lg bg-navy-900 flex items-center justify-center mb-5 group-hover:bg-gold-500 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-gold-400 group-hover:text-navy-900 transition-colors duration-300" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 mb-3 tracking-tight">
                      {t(`visionMission.pillars.${pillar.key}.title`)}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {t(`visionMission.pillars.${pillar.key}.body`)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden bg-navy-900 py-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-navy-800 via-navy-900 to-navy-950" />
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-gold-500/10 to-transparent" />
        </div>
        <div
          ref={ctaRef}
          className={`relative z-10 max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${
            ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
            {t('visionMission.cta.title')}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            {t('visionMission.cta.subtitle')}
          </p>
          <button
            onClick={goToContact}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold text-sm tracking-wider uppercase transition-all duration-200 rounded-md"
          >
            {t('visionMission.cta.button')}
            <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </section>
    </div>
  );
}
