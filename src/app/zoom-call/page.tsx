'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  FaVideo,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCalendarAlt,
  FaDollarSign,
  FaChartLine,
  FaShieldAlt,
  FaHandshake,
  FaHome,
  FaClock,
} from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/analytics/track';

interface ZoomFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: 'morning' | 'afternoon' | 'evening' | 'flexible' | '';
  timezone: string;
  interest: 'studio' | '1-bedroom' | '2-bedroom' | 'penthouse' | 'investment' | 'undecided' | '';
  message: string;
  consent: boolean;
}

const initialState: ZoomFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  preferredDate: '',
  preferredTime: '',
  timezone: '',
  interest: '',
  message: '',
  consent: false,
};

const benefitIcons = [FaHome, FaDollarSign, FaCalendarAlt, FaChartLine, FaShieldAlt, FaHandshake];

export default function ZoomCallLandingPage() {
  const { t, language } = useLanguage();
  const [form, setForm] = useState<ZoomFormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const update = <K extends keyof ZoomFormState>(key: K, value: ZoomFormState[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setErrorMsg(null);

    if (!form.firstName || !form.lastName || !form.email || !form.phone || !form.consent) {
      setStatus('error');
      setErrorMsg(t.zoomCall.popup.error);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/zoom-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          preferredTime: form.preferredTime || undefined,
          preferredDate: form.preferredDate || undefined,
          interest: form.interest || undefined,
          timezone: form.timezone || undefined,
          message: form.message || undefined,
          language,
          source: 'landing:/zoom-call',
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed');
      }
      setStatus('success');
      trackEvent({ event: 'form_submit', label: 'zoom_landing_submit' });
      setForm(initialState);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error && err.message ? err.message : t.zoomCall.popup.error);
    } finally {
      setSubmitting(false);
    }
  };

  const benefitItems = t.zoomCall.landing.benefits.items;

  return (
    <div className="min-h-screen bg-luxury-white">
      {/* Hero */}
      <section className="relative h-[70vh] supports-[height:1dvh]:h-[70dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/zoom-call-hero.jpg"
            alt="Ocean Paradise — aerial view of beachfront condominiums in Uvero Alto, Punta Cana"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sophisticated-dark/55 via-ocean-900/45 to-ocean-900/70" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2 border border-white/20">
              <FaVideo className="text-ocean-200 text-sm" />
              <span className="text-xs uppercase tracking-widest font-medium text-white/90">
                {t.zoomCall.landing.hero.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-light leading-[1.05]">
              {t.zoomCall.landing.hero.title}
              <span className="block font-serif italic text-ocean-300 mt-2">
                {t.zoomCall.landing.hero.titleAccent}
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed">
              {t.zoomCall.landing.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href="#zoom-form"
                className="luxury-button-primary px-8 py-3.5"
              >
                {t.zoomCall.landing.hero.cta}
              </a>
              <div className="inline-flex items-center space-x-2 text-sm text-white/80">
                <FaClock className="text-ocean-200" />
                <span>{t.zoomCall.landing.hero.freeBadge}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24 bg-warm-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-light text-sophisticated-dark text-center mb-3"
          >
            {t.zoomCall.landing.benefits.title}
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-ocean-500 to-ocean-700 rounded-full mx-auto mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefitItems.map((item, i) => {
              const Icon = benefitIcons[i] || FaCheckCircle;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="bg-luxury-white rounded-2xl p-6 shadow-luxury border border-warm-gray-100 hover:border-ocean-200 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-ocean-100 text-ocean-600 flex items-center justify-center mb-4">
                    <Icon className="text-lg" />
                  </div>
                  <h3 className="text-lg font-medium text-sophisticated-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-warm-gray-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="zoom-form" className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-luxury-white rounded-2xl shadow-luxury border border-warm-gray-100 p-8 lg:p-10"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-light text-sophisticated-dark mb-3">
                {t.zoomCall.landing.form.title}
              </h2>
              <p className="text-sm text-warm-gray-600">{t.zoomCall.landing.form.subtitle}</p>
            </div>

            {status === 'success' ? (
              <div className="py-8 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                  <FaCheckCircle className="text-3xl" />
                </div>
                <h3 className="text-2xl font-medium text-sophisticated-dark mb-3">
                  {t.forms.thankYou}
                </h3>
                <p className="text-warm-gray-600 max-w-md mx-auto">
                  {t.zoomCall.popup.success}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.firstName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={e => update('firstName', e.target.value)}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.lastName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.lastName}
                      onChange={e => update('lastName', e.target.value)}
                      className="luxury-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => update('email', e.target.value)}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (809) 555-0123"
                      value={form.phone}
                      onChange={e => update('phone', e.target.value)}
                      className="luxury-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.preferredDate}
                    </label>
                    <input
                      type="date"
                      value={form.preferredDate}
                      onChange={e => update('preferredDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.preferredTime}
                    </label>
                    <select
                      value={form.preferredTime}
                      onChange={e => update('preferredTime', e.target.value as ZoomFormState['preferredTime'])}
                      className="luxury-select"
                    >
                      <option value="">—</option>
                      <option value="morning">{t.zoomCall.landing.form.timeOptions.morning}</option>
                      <option value="afternoon">{t.zoomCall.landing.form.timeOptions.afternoon}</option>
                      <option value="evening">{t.zoomCall.landing.form.timeOptions.evening}</option>
                      <option value="flexible">{t.zoomCall.landing.form.timeOptions.flexible}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.timezone}
                    </label>
                    <input
                      type="text"
                      placeholder={t.zoomCall.landing.form.timezonePlaceholder}
                      value={form.timezone}
                      onChange={e => update('timezone', e.target.value)}
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                      {t.zoomCall.landing.form.interest}
                    </label>
                    <select
                      value={form.interest}
                      onChange={e => update('interest', e.target.value as ZoomFormState['interest'])}
                      className="luxury-select"
                    >
                      <option value="">—</option>
                      <option value="studio">{t.zoomCall.landing.form.interestOptions.studio}</option>
                      <option value="1-bedroom">{t.zoomCall.landing.form.interestOptions['1-bedroom']}</option>
                      <option value="2-bedroom">{t.zoomCall.landing.form.interestOptions['2-bedroom']}</option>
                      <option value="penthouse">{t.zoomCall.landing.form.interestOptions.penthouse}</option>
                      <option value="investment">{t.zoomCall.landing.form.interestOptions.investment}</option>
                      <option value="undecided">{t.zoomCall.landing.form.interestOptions.undecided}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-sophisticated-dark mb-2">
                    {t.zoomCall.landing.form.message}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={t.zoomCall.landing.form.messagePlaceholder}
                    value={form.message}
                    onChange={e => update('message', e.target.value)}
                    className="luxury-textarea"
                  />
                </div>

                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={e => update('consent', e.target.checked)}
                    className="mt-1 w-4 h-4 text-ocean-500 focus:ring-ocean-500 border-warm-gray-300 rounded"
                  />
                  <span className="text-sm text-warm-gray-600 leading-relaxed">
                    {t.zoomCall.landing.form.consent} *
                  </span>
                </label>

                {status === 'error' && (
                  <div className="flex items-start space-x-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <FaExclamationTriangle className="text-red-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-red-700">{errorMsg || t.zoomCall.popup.error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="luxury-button-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center space-x-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{t.zoomCall.popup.sending}</span>
                    </span>
                  ) : (
                    t.zoomCall.landing.form.submit
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
