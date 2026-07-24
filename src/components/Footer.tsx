import { MapPin, Phone, Mail, Linkedin, Facebook, Globe } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../i18n/LanguageProvider';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { language, isRTL } = useLanguage();

  const navLinks = [
    { labelKey: 'footer.navHome', href: '#hero', route: '/' },
    { labelKey: 'footer.navAbout', href: '#about', route: '/' },
    { labelKey: 'footer.navServices', href: '#services', route: '/' },
    { labelKey: 'footer.navVisionMission', href: '/vision-mission', route: '/vision-mission' },
    { labelKey: 'footer.navContact', href: '#contact', route: '/' },
  ];

  const serviceLinks = [
    'footer.serviceIndustrial',
    'footer.serviceHSE',
    'footer.serviceWorkwear',
    'footer.serviceOffice',
    'footer.serviceGeneral',
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { href: string; route: string }) => {
    e.preventDefault();
    if (link.route === '/vision-mission') {
      navigate('/vision-mission');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(link.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(link.href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ background: '#031020' }} className={`text-slate-300 ${isRTL ? 'text-right' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 ${isRTL ? 'text-right' : ''}`}>

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src={language === 'tr' ? '/images/logo/portnewlogo.png' : '/images/logo/porttrade.jpg'}
                alt={language === 'tr' ? 'PORT Ticaret Danışmanlık' : 'PORT Trade & Consultancy'}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {t('footer.brandDescription')}
            </p>
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
              <a href="#" onClick={e => e.preventDefault()} aria-label="LinkedIn"
                className="w-8 h-8 rounded border border-slate-700 flex items-center justify-center text-slate-400 hover:text-gold-400 hover:border-gold-500/50 transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} aria-label="Facebook"
                className="w-8 h-8 rounded border border-slate-700 flex items-center justify-center text-slate-400 hover:text-gold-400 hover:border-gold-500/50 transition-colors">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} aria-label="Global"
                className="w-8 h-8 rounded border border-slate-700 flex items-center justify-center text-slate-400 hover:text-gold-400 hover:border-gold-500/50 transition-colors">
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5 pb-2 border-b border-slate-800">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.labelKey}>
                  <a
                    href={link.href}
                    onClick={e => handleClick(e, link)}
                    className={`text-slate-400 hover:text-gold-400 text-sm transition-colors flex items-center gap-1.5 group ${isRTL ? 'flex-row-reverse justify-end' : ''}`}
                  >
                    <span className="w-1.5 h-px bg-slate-600 group-hover:w-3 group-hover:bg-gold-500 transition-all duration-200 shrink-0" />
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5 pb-2 border-b border-slate-800">
              {t('footer.ourServices')}
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((key) => (
                <li key={key}>
                  <a
                    href="#services"
                    onClick={e => handleClick(e, { href: '#services', route: '/' })}
                    className={`text-slate-400 hover:text-gold-400 text-sm transition-colors flex items-center gap-1.5 group ${isRTL ? 'flex-row-reverse justify-end' : ''}`}
                  >
                    <span className="w-1.5 h-px bg-slate-600 group-hover:w-3 group-hover:bg-gold-500 transition-all duration-200 shrink-0" />
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5 pb-2 border-b border-slate-800">
              {t('footer.contactHeading')}
            </h4>
            <ul className="space-y-3">
              <li className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  Duvarci Sokak No1 D3 34347<br />Ortakoy ISTANBUL / Turkey
                </span>
              </li>
              <li className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="tel:+902123373744" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                  +90 212 337 37 44
                </a>
              </li>
              <li className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                <a href="mailto:info@porttc.com" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                  info@porttc.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800/80">
        <div className={`max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} PORT Foreign Trade &amp; Energy Inc.{' '}
            {t('footer.privacy').split(' ').length > 1 ? 'All rights reserved.' : ''}
          </p>
          <div className={`flex items-center gap-5 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <a href="#" onClick={e => e.preventDefault()} className="text-slate-500 hover:text-slate-400 text-xs transition-colors">{t('footer.privacy')}</a>
            <a href="#" onClick={e => e.preventDefault()} className="text-slate-500 hover:text-slate-400 text-xs transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
