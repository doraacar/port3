import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../i18n/LanguageProvider';
import { useScrollAnimation } from '../lib/useScrollAnimation';
import { Send, CheckCircle, AlertCircle, Building2, User, Mail, MessageSquare, Phone, MapPin } from 'lucide-react';

interface FormData {
  company_name: string;
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const { ref, isVisible } = useScrollAnimation(0.15);
  const [form, setForm] = useState<FormData>({ company_name: '', name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company_name.trim() || !form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setErrorMsg(t('contact.error'));
      return;
    }
    setStatus('loading');
    setErrorMsg('');
    try {
      const resp = await fetch('https://formsubmit.co/ajax/info@porttc.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...form,
          _subject: 'New Contact Request - Port TC Website',
          _template: 'table',
          _captcha: 'false',
        }),
      });
      if (!resp.ok) {
        setStatus('error');
        setErrorMsg(t('contact.error'));
        return;
      }
      setStatus('success');
      setForm({ company_name: '', name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setErrorMsg(t('contact.errorConnection'));
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          {/* Header */}
          <div className={`mb-12 ${isRTL ? 'text-right' : 'text-center'}`}>
            <div className={`flex items-center gap-3 mb-3 ${isRTL ? 'flex-row-reverse justify-end' : 'justify-center'}`}>
              <span className="w-8 h-0.5 bg-gold-500" />
              <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">{t('contact.getInTouch')}</span>
              <span className="w-8 h-0.5 bg-gold-500" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4 tracking-tight">
              {t('contact.title')}
            </h2>
            <p className="max-w-xl text-slate-500 mx-auto text-sm">{t('contact.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact info sidebar */}
            <div className="lg:col-span-1 space-y-4">
              <div className={`bg-navy-900 rounded-xl p-6 text-white ${isRTL ? 'text-right' : ''}`}>
                <h3 className="font-bold text-base mb-5 text-white">{t('contact.contactInformation')}</h3>
                <div className="space-y-4">
                  <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm leading-relaxed">Duvarci Sokak No1 D3 34347 Ortakoy ISTANBUL / Turkey</span>
                  </div>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                    <a href="tel:+902123373744" className="text-slate-300 hover:text-gold-400 text-sm transition-colors">+90 212 337 37 44</a>
                  </div>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                    <a href="mailto:info@porttc.com" className="text-slate-300 hover:text-gold-400 text-sm transition-colors">info@porttc.com</a>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-700">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {t('contact.responseTime')}
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className={`block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide ${isRTL ? 'text-right' : ''}`}>
                      {t('contact.companyName')}
                    </label>
                    <div className="relative">
                      <Building2 className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                      <input
                        type="text" name="company_name" required value={form.company_name} onChange={handleChange}
                        className={`w-full py-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all text-sm ${isRTL ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'}`}
                        placeholder={t('contact.companyNamePlaceholder')}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide ${isRTL ? 'text-right' : ''}`}>
                      {t('contact.fullName')}
                    </label>
                    <div className="relative">
                      <User className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                      <input
                        type="text" name="name" required value={form.name} onChange={handleChange}
                        className={`w-full py-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all text-sm ${isRTL ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'}`}
                        placeholder={t('contact.fullNamePlaceholder')}
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-5">
                  <label className={`block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide ${isRTL ? 'text-right' : ''}`}>
                    {t('contact.email')}
                  </label>
                  <div className="relative">
                    <Mail className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      className={`w-full py-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all text-sm ${isRTL ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'}`}
                      placeholder={t('contact.emailPlaceholder')}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className={`block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide ${isRTL ? 'text-right' : ''}`}>
                    {t('contact.message')}
                  </label>
                  <div className="relative">
                    <MessageSquare className={`absolute top-3 w-4 h-4 text-slate-400 ${isRTL ? 'right-3' : 'left-3'}`} />
                    <textarea
                      name="message" required rows={5} value={form.message} onChange={handleChange}
                      className={`w-full py-2.5 rounded-md bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all resize-none text-sm ${isRTL ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4'}`}
                      placeholder={t('contact.messagePlaceholder')}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-navy-900 hover:bg-navy-800 border-2 border-transparent hover:border-gold-500/30 text-white font-bold tracking-wider uppercase text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed rounded-md"
                >
                  {status === 'loading' ? (
                    <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>{t('contact.submitting')}</>
                  ) : status === 'success' ? (
                    <><CheckCircle className="w-4 h-4" />{t('contact.success')}</>
                  ) : (
                    <><Send className="w-4 h-4" />{t('contact.submit')}</>
                  )}
                </button>

                {status === 'success' && (
                  <div className="mt-4 p-4 rounded-md bg-green-50 border border-green-200 flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <p className="text-green-700 text-sm">{t('contact.successMessage')}</p>
                  </div>
                )}
                {status === 'error' && (
                  <div className="mt-4 p-4 rounded-md bg-red-50 border border-red-200 flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-red-700 text-sm">{errorMsg}</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
