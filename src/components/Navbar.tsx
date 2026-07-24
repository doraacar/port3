import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageProvider';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, ChevronDown, Phone, Mail, Linkedin, Facebook } from 'lucide-react';

const languages = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
] as const;

export default function Navbar() {
  const { language, setLanguage, isRTL } = useLanguage();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.lang-switcher')) setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navLinks = [
    { labelKey: 'navbar.home', href: '#hero', route: '/' },
    { labelKey: 'navbar.services', href: '#services', route: '/' },
    { labelKey: 'navbar.about', href: '#about', route: '/' },
    { labelKey: 'navbar.visionMission', href: '/vision-mission', route: '/vision-mission' },
    { labelKey: 'navbar.contact', href: '#contact', route: '/' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[number]) => {
    e.preventDefault();
    setMobileOpen(false);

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
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-navy-900 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-9">
            <div className={`flex items-center gap-5 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <a href="mailto:info@porttc.com" className="flex items-center gap-1.5 text-slate-300 hover:text-gold-400 text-xs transition-colors">
                <Mail className="w-3 h-3" />
                info@porttc.com
              </a>
              <a href="tel:+902123373744" className="flex items-center gap-1.5 text-slate-300 hover:text-gold-400 text-xs transition-colors">
                <Phone className="w-3 h-3" />
                +90 212 337 37 44
              </a>
            </div>
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <a href="#" onClick={e => e.preventDefault()} className="text-slate-400 hover:text-gold-400 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} className="text-slate-400 hover:text-gold-400 transition-colors" aria-label="Facebook">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="#" onClick={e => e.preventDefault()} className="text-slate-400 hover:text-gold-400 transition-colors" aria-label="Global">
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md border-b border-slate-200' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`flex items-center justify-between h-16 ${isRTL ? 'flex-row-reverse' : ''}`}>

            {/* Logo */}
            <a
              href="#hero"
              onClick={e => handleNavClick(e, navLinks[0])}
              className="shrink-0"
            >
              <img
                src={language === 'tr' ? '/images/logo/portnewlogo.png' : '/images/logo/porttrade.jpg'}
                alt={language === 'tr' ? 'PORT Ticaret Danışmanlık' : 'PORT Trade & Consultancy'}
                className="h-11 w-auto object-contain"
              />
            </a>

            {/* Desktop nav links - centered */}
            <div className="hidden xl:flex items-center gap-1 mx-auto">
              {navLinks.map((link) => (
                <a
                  key={link.labelKey}
                  href={link.href}
                  onClick={e => handleNavClick(e, link)}
                  className="px-4 py-2 text-xs font-semibold tracking-wide text-slate-700 hover:text-gold-500 transition-colors whitespace-nowrap uppercase"
                >
                  {t(link.labelKey)}
                </a>
              ))}
            </div>

            {/* Right: Lang + CTA + Mobile */}
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="relative lang-switcher hidden lg:block">
                <button
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-sm font-medium text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                  aria-label="Select language"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span className="uppercase">{language}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {langMenuOpen && (
                  <div className={`absolute top-full mt-1 py-1 rounded-lg bg-white shadow-lg border border-slate-200 min-w-[90px] z-50 ${isRTL ? 'right-0' : 'left-0'}`}>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang.code); setLangMenuOpen(false); }}
                        className={`w-full text-left px-3 py-1.5 text-sm font-medium transition-colors hover:bg-slate-50 ${
                          language === lang.code ? 'text-gold-500 bg-amber-50/50' : 'text-slate-600'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#contact"
                onClick={e => handleNavClick(e, { labelKey: 'navbar.contact', href: '#contact', route: '/' })}
                className="hidden lg:inline-flex items-center px-4 py-2 text-xs font-bold tracking-wider uppercase bg-gold-500 hover:bg-gold-600 text-white rounded transition-colors"
              >
                {t('navbar.cta')}
              </a>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2 rounded text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.labelKey}
                  href={link.href}
                  onClick={e => handleNavClick(e, link)}
                  className="block px-3 py-2.5 text-sm font-semibold uppercase tracking-wide text-slate-600 hover:text-gold-500 hover:bg-slate-50 rounded transition-colors"
                >
                  {t(link.labelKey)}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                      language === lang.code ? 'bg-navy-900 text-gold-400' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
