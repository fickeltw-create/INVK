import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE_CONTENT } from '../data/siteData';
import { Lang } from '../types';
import { PillButton } from './Reveal';

interface ContactFormProps {
  lang: Lang;
  prefillEmail?: string;
  prefillService?: string;
  idPrefix?: string;
}

export function ContactForm({
  lang,
  prefillEmail = '',
  prefillService = 'transport',
  idPrefix = 'contact',
}: ContactFormProps) {
  const f = SITE_CONTENT[lang].contactSection.form;

  const [name, setName] = useState('');
  const [email, setEmail] = useState(prefillEmail);
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(prefillService);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillEmail) setEmail(prefillEmail);
  }, [prefillEmail]);

  useEffect(() => {
    if (prefillService) setService(prefillService);
  }, [prefillService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name.trim() || !message.trim() || !consent) {
      setError(f.errorRequired);
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError(f.errorEmail);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[32px] border border-[#0B1BFF]/20 bg-white p-8 sm:p-10 space-y-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF2FF] text-[#0B1BFF]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-[24px] font-bold text-[#0E1629]">
          {f.successTitle}
        </h3>
        <p className="text-[15px] leading-relaxed text-[#475569]">{f.successBody}</p>
        <div className="pt-2">
          <PillButton
            variant="outlineDark"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setMessage('');
              setCompany('');
              setPhone('');
              setConsent(false);
            }}
          >
            {f.reset}
          </PillButton>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-full border border-[#0E1629]/14 bg-white px-5 py-3.5 text-[14px] text-[#0E1629] placeholder:text-[#8D9BB5] focus:border-[#0B1BFF] focus:outline-none focus:ring-2 focus:ring-[#0B1BFF]/15 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-[12px] font-semibold text-[#475569] mb-1.5 pl-3"
          >
            {f.nameLabel} *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={f.namePlaceholder}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-[12px] font-semibold text-[#475569] mb-1.5 pl-3"
          >
            {f.emailLabel} *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.emailPlaceholder}
            className={inputClass}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-company`}
            className="block text-[12px] font-semibold text-[#475569] mb-1.5 pl-3"
          >
            {f.companyLabel}
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={f.companyPlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-[12px] font-semibold text-[#475569] mb-1.5 pl-3"
          >
            {f.phoneLabel}
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-service`}
          className="block text-[12px] font-semibold text-[#475569] mb-1.5 pl-3"
        >
          {f.serviceLabel} *
        </label>
        <select
          id={`${idPrefix}-service`}
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={`${inputClass} appearance-none cursor-pointer`}
        >
          {f.serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-[12px] font-semibold text-[#475569] mb-1.5 pl-3"
        >
          {f.messageLabel} *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={f.messagePlaceholder}
          className="w-full rounded-[24px] border border-[#0E1629]/14 bg-white px-5 py-4 text-[14px] text-[#0E1629] placeholder:text-[#8D9BB5] focus:border-[#0B1BFF] focus:outline-none focus:ring-2 focus:ring-[#0B1BFF]/15 transition-colors resize-none"
          required
        />
      </div>

      <label className="flex items-start gap-3 pt-1 pl-1 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#0E1629]/25 text-[#0B1BFF] accent-[#0B1BFF] shrink-0"
        />
        <span className="text-[12px] leading-relaxed text-[#64748B]">{f.consent}</span>
      </label>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[13px] text-[#B91C1C]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="pt-2">
        <PillButton type="submit" variant="primary" className="w-full sm:w-auto">
          {f.submit}
        </PillButton>
      </div>
    </form>
  );
}
