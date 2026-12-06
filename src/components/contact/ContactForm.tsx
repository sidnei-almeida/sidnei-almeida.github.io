import { Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { profile } from '../../data/profile';
import { services } from '../../data/services';
import { useTranslation } from '../../i18n/useTranslation';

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

  return (
    <form onSubmit={handleSubmit} className="contact-x1-form flex flex-col gap-5">
      <div>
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
          disabled={status === 'sending'}
        />
      </div>

      <div>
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
          disabled={status === 'sending'}
        />
      </div>

      <div>
        <label htmlFor="contact-phone" className="contact-x1-form__label">
          {t.contactForm.phone}
        </label>
        <input
          id="contact-phone"
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder={t.contactForm.phonePlaceholder}
          className="contact-x1-form__field"
          disabled={status === 'sending'}
        />
      </div>

      <div>
        <label htmlFor="contact-service" className="contact-x1-form__label">
          {t.contactForm.service}
        </label>
        <select
          id="contact-service"
          name="service"
          required
          defaultValue=""
          className="contact-x1-form__field contact-x1-form__field--select"
          disabled={status === 'sending'}
        >
          <option value="" disabled>
            {t.contactForm.servicePlaceholder}
          </option>
          {services.map((service, index) => {
            const title = t.services.items[index]?.title ?? service.id;
            // Submitted as the visible label, so the Formspree e-mail reads naturally
            return (
              <option key={service.id} value={title}>
                {title}
              </option>
            );
          })}
          <option value={t.contactForm.serviceOther}>{t.contactForm.serviceOther}</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="contact-x1-form__label">
          {t.contactForm.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          placeholder={t.contactForm.messagePlaceholder}
          className="contact-x1-form__field contact-x1-form__field--textarea"
          disabled={status === 'sending'}
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="contact-x1-form__submit h-12 w-full sm:w-auto"
          disabled={status === 'sending'}
        >
          <Send className="h-4 w-4" strokeWidth={2} />
          {status === 'sending' ? t.contactForm.sending : t.contactForm.submit}
        </button>

        {status === 'success' && (
          <p className="text-[14px] font-medium text-[#15803D]" role="status">
            {t.contactForm.success}
          </p>
        )}
        {status === 'error' && (
          <p className="text-[14px] font-medium text-[#B91C1C]" role="alert">
            {t.contactForm.error}
          </p>
        )}
      </div>
    </form>
  );
}
