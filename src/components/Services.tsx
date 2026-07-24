import { Wrench, HardHat, Shirt, Monitor, Package } from 'lucide-react';
import { useScrollAnimation } from '../lib/useScrollAnimation';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../i18n/LanguageProvider';

const supplyKeys = [
  {
    key: 'industrial',
    icon: <Wrench className="w-5 h-5" />,
    image: '/images/services/raf.webp',
    alt: 'Industrial technical equipment and machinery',
  },
  {
    key: 'hse',
    icon: <HardHat className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80',
    alt: 'Safety helmets and protective equipment',
  },
  {
    key: 'workwear',
    icon: <Shirt className="w-5 h-5" />,
    image: '/images/services/portwork.webp',
    alt: 'Industrial workers in protective uniforms',
  },
  {
    key: 'office',
    icon: <Monitor className="w-5 h-5" />,
    image: '/images/services/portoffice.webp',
    alt: 'Modern office workspace and equipment',
  },
  {
    key: 'general',
    icon: <Package className="w-5 h-5" />,
    image: '/images/services/general.webp',
    alt: 'Warehouse logistics and supply chain',
  },
];

function SupplyCard({
  icon,
  image,
  alt,
  title,
  text,
  index,
}: {
  icon: React.ReactNode;
  image: string;
  alt: string;
  title: string;
  text: string;
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <div
      ref={ref}
      className={`group bg-white border border-slate-200 overflow-hidden hover:shadow-lg hover:border-gold-400 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
        {/* Icon badge */}
        <div className="absolute bottom-3 left-3 w-9 h-9 rounded bg-gold-500 flex items-center justify-center text-navy-900">
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-navy-900 font-bold text-xs tracking-wider uppercase mb-2 group-hover:text-gold-600 transition-colors">
          {title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

export default function Services() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${isRTL ? 'text-right' : ''}`}
        >
          <div className={`flex items-center gap-3 mb-3 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-center'}`}>
            <span className="w-8 h-0.5 bg-gold-500" />
            <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">{t('services.sectionBadge')}</span>
            <span className="w-8 h-0.5 bg-gold-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4 tracking-tight">
            {t('services.title')}
          </h2>
          <p className={`max-w-2xl mx-auto text-slate-500 text-sm leading-relaxed ${isRTL ? 'mx-0' : ''}`}>
            {t('services.subtitle')}
          </p>
        </div>

        {/* 5-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {supplyKeys.map((item, i) => (
            <SupplyCard
              key={item.key}
              icon={item.icon}
              image={item.image}
              alt={item.alt}
              title={t(`services.${item.key}.title`)}
              text={t(`services.${item.key}.text`)}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
