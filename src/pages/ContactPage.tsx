import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactForm } from '../components/contact/ContactForm';
import { SectionReveal } from '../components/motion/SectionReveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { profile } from '../data/profile';
import { useTranslation } from '../i18n/useTranslation';
import { AVAILABILITY_DOT_CLASS, getAvailability } from '../lib/availability';
import { fadeUpItem, sectionStaggerContainer } from '../lib/motion';
import { whatsappHref } from '../lib/whatsapp';

const contactMetaItems = [
  { key: 'availability', labelKey: 'availabilityLabel', valueKey: 'availabilityValue' },
  { key: 'response', labelKey: 'responseLabel', valueKey: 'responseValue' },
  { key: 'workMode', labelKey: 'workModeLabel', valueKey: 'workModeValue' },
] as const;

export function ContactPage() {
  const { t, currentLang } = useTranslation();
  const whatsapp = whatsappHref(t.whatsapp.scheduleMessage);
  const availability = getAvailability(t, currentLang);

  const details = [
    { icon: Mail, content: <a href={`mailto:${profile.email}`} className="transition-colors duration-300 hover:text-accent">{profile.email}</a> },
    { icon: MapPin, content: t.hero.metaBasedInValue },
    { icon: Globe, content: t.hero.metaServesValue },
    { icon: Clock, content: t.contactPage.responseValue },
  ];

  return (
    <div className="page-surface w-full">
      <div className="page-container pb-24 pt-12 lg:pb-32 lg:pt-16">
        <Link
          to="/"
          className="mb-12 inline-flex items-center gap-2 text-[14px] font-medium text-ink-secondary transition-colors duration-300 hover:text-white lg:mb-16"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          {t.contactPage.back}
        </Link>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <SectionReveal variants={sectionStaggerContainer} className="min-w-0 border-t border-line pt-8 lg:col-span-5">
            <SectionLabel animated>{t.contact.label}</SectionLabel>
            <motion.h1 variants={fadeUpItem} className="type-display mt-10 text-[clamp(52px,13vw,88px)] text-white sm:text-[clamp(64px,9vw,96px)] lg:text-[clamp(72px,5.4vw,110px)]">
              {t.contactPage.title}
            </motion.h1>
            <motion.p variants={fadeUpItem} className="mt-8 max-w-[520px] text-[17px] leading-[1.7] text-ink-body">
              {t.contactPage.subtitle}
            </motion.p>

            <motion.p
              variants={fadeUpItem}
              className="mt-8 inline-flex items-center gap-3 text-[13.5px] text-ink-secondary"
            >
              <span className={AVAILABILITY_DOT_CLASS[availability.status]} aria-hidden />
              <span className="font-medium text-ink-primary">{availability.label}</span>
              {availability.nextStart && <span>· {availability.nextStart}</span>}
            </motion.p>
            <motion.p variants={fadeUpItem} className="mt-3 text-[14.5px] text-ink-label">
              {t.availability.note}
            </motion.p>

            <motion.ul variants={fadeUpItem} className="mt-12 border-b border-line">
              {details.map(({ icon: Icon, content }, index) => (
                <li key={index} className="flex items-center gap-4 border-t border-line py-4 text-[16px] text-ink-primary">
                  <span className="flex shrink-0 items-center justify-center text-ink-label">
                    <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  </span>
                  {content}
                </li>
              ))}
            </motion.ul>

            {whatsapp && (
              <motion.div variants={fadeUpItem} className="mt-10">
                <p className="text-[14px] text-ink-secondary">{t.contactPage.whatsappLabel}</p>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="whatsapp-link type-button mt-3">
                  <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden />
                  {t.contactPage.whatsappCta}
                </a>
              </motion.div>
            )}

            <motion.dl variants={fadeUpItem} className="mt-8 grid gap-5 sm:grid-cols-2">
              {contactMetaItems
                .filter((item) => item.key !== 'response')
                .map((item) => (
                  <div key={item.key}>
                    <dt className="type-mono text-ink-label">
                      {t.contactPage[item.labelKey]}
                    </dt>
                    <dd className="mt-2 text-[14.5px] leading-relaxed text-ink-primary">{t.contactPage[item.valueKey]}</dd>
                  </div>
                ))}
            </motion.dl>
          </SectionReveal>

          <SectionReveal className="min-w-0 lg:col-span-6 lg:col-start-7">
            <motion.div variants={fadeUpItem} className="border-t border-line pt-8">
              <h2 className="text-[32px] font-light leading-[1.1] tracking-[-0.03em] text-ink-primary 2xl:text-[40px]">{t.contactPage.sendMessageLabel}</h2>
              <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-ink-body">{t.contactPage.formIntro}</p>
              <div className="mt-12">
                <ContactForm />
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </div>
  );
}
