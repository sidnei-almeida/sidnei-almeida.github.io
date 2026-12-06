import { ArrowRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { profile } from '../../data/profile';
import { useTranslation } from '../../i18n/useTranslation';
import { Select } from '../ui/Select';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<FormStatus>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(profile.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      setStatus('success');
      form.reset();
      window.setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 4000);
    }
  }

  const busy = status === 'sending';

  return (
    <form onSubmit={handleSubmit} className="contact-x1-form grid gap-x-10 gap-y-9 sm:grid-cols-2">
      <div className="contact-x1-form__group">
        <label htmlFor="contact-name" className="contact-x1-form__label">
          {t.contactForm.name}
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder={t.contactForm.namePlaceholder}
          className="contact-x1-form__field"
          disabled={busy}
        />
      </div>

      <div className="contact-x1-form__group">
        <label htmlFor="contact-email" className="contact-x1-form__label">
          {t.contactForm.email}
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder={t.contactForm.emailPlaceholder}
          className="contact-x1-form__field"
          disabled={busy}
        />
      </div>

      <div className="contact-x1-form__group">
        <label htmlFor="contact-phone" className="contact-x1-form__label">
          {t.contactForm.phone}
        </label>
        <input
          id="contact-phone"
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          placeholder={t.contactForm.phonePlaceholder}
          className="contact-x1-form__field"
          disabled={busy}
        />
      </div>

      <div className="contact-x1-form__group">
        <label htmlFor="contact-service" className="contact-x1-form__label">
          {t.contactForm.service}
        </label>
        <Select
          id="contact-service"
          name="service"
          required
          placeholder={t.contactForm.servicePlaceholder}
          // Submitted as the visible label, so the Formspree e-mail reads naturally
          options={[...t.contactForm.serviceOptions, t.contactForm.serviceOther].map((option) => ({ value: option, label: option }))}
          className="contact-x1-form__field"
          disabled={busy}
        />
      </div>

      <div className="contact-x1-form__group sm:col-span-2">
        <label htmlFor="contact-message" className="contact-x1-form__label">
          {t.contactForm.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder={t.contactForm.messagePlaceholder}
          className="contact-x1-form__field contact-x1-form__field--textarea"
          disabled={busy}
        />
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:gap-8">
        <button type="submit" className="contact-x1-form__submit group h-12 w-full sm:w-auto" disabled={busy} aria-busy={busy}>
          {busy && <span className="contact-x1-form__pending" aria-hidden />}
          {busy ? t.contactForm.sending : t.contactForm.submit}
          {!busy && (
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
          )}
        </button>

        {status === 'success' && (
          <p className="contact-x1-form__status" role="status">
            {t.contactForm.success}
          </p>
        )}
        {status === 'error' && (
          <p className="contact-x1-form__status contact-x1-form__status--error" role="alert">
            {t.contactForm.error}
          </p>
        )}
      </div>
    </form>
  );
}
