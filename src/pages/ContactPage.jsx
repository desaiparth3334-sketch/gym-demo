import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import AnimatedSection from '../components/ui/AnimatedSection';
import Button from '../components/ui/Button';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl, formatINR } from '../utils/whatsapp';

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  plan: 'quarterly',
  message: '',
};

const EXTRA_PLAN_LABELS = {
  'personal-training': 'Personal Training Consultation',
  trial: 'Free Trial Visit / General Inquiry',
};

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedPhone = values.phone.trim();
  const digits = trimmedPhone.replace(/\D/g, '');
  const allowedChars = /^\+?[\d\s\-()]+$/;
  if (!trimmedPhone) {
    errors.phone = 'Please enter your phone number.';
  } else if (!allowedChars.test(trimmedPhone) || digits.length < 10 || digits.length > 13) {
    errors.phone = 'Enter a valid 10-digit mobile number (digits only, optional +country code).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.plan) {
    errors.plan = 'Please select a membership plan.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a brief message (at least 10 characters).';
  }

  return errors;
}

export default function ContactPage() {
  const { contact, membershipPlans, programs, brand } = siteConfig;
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [demoSubmission, setDemoSubmission] = useState(null);

  // Pre-fill membership plan or program from query parameters (?plan=yearly or ?program=hiit-workouts)
  useEffect(() => {
    const planParam = searchParams.get('plan');
    const programParam = searchParams.get('program');

    if (planParam && membershipPlans.some((p) => p.id === planParam)) {
      setForm((prev) => ({
        ...prev,
        plan: planParam,
      }));
    }

    if (programParam) {
      const matched = programs.find((p) => p.id === programParam);
      if (matched) {
        setForm((prev) => ({
          ...prev,
          message:
            prev.message ||
            `Hi, I am interested in joining the ${matched.title} program. Please share batch timings and trial pass details.`,
        }));
      }
    }
  }, [searchParams, membershipPlans, programs]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (touched[name]) {
      setErrors(validateForm(next));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(form));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      plan: true,
      message: true,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const selectedPlan = membershipPlans.find((p) => p.id === form.plan);
    setDemoSubmission({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      plan: form.plan,
      message: form.message.trim(),
      planLabel: selectedPlan
        ? `${selectedPlan.name} (${formatINR(selectedPlan.price)})`
        : EXTRA_PLAN_LABELS[form.plan] || form.plan,
      timestamp: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setDemoSubmission(null);
  };

  const inputBase =
    'w-full rounded-[2px] border bg-obsidian px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors focus:outline-none focus:ring-1';

  const getInputClass = (field) =>
    `${inputBase} ${
      touched[field] && errors[field]
        ? 'border-accent focus:border-accent focus:ring-accent'
        : 'border-white/15 focus:border-accent focus:ring-accent'
    }`;

  return (
    <PageTransition>
      <SEOHead
        title="Contact Us"
        description={`Contact ${brand.name} for gym tours, trial passes, personal training consultations, and membership inquiries.`}
      />

      <PageHero
        eyebrow="Get In Touch"
        title="START YOUR"
        highlight="CONVERSATION"
        description="Visit our facility, schedule a complimentary trial workout, or send an inquiry regarding memberships and personal coaching."
        breadcrumb="Contact"
        image="/images/facility-dumbbells.jpg"
      />

      <section className="section-padding bg-obsidian">
        <div className="container-luxury grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form Column */}
          <AnimatedSection className="lg:col-span-7">
            <div className="border border-white/10 bg-charcoal p-6 sm:p-10">
              <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="eyebrow mb-3">Membership Inquiry</span>
                  <h2 className="display-md">Send Us A Message</h2>
                </div>
                <span className="border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                  Demo Mode Form
                </span>
              </div>

              {demoSubmission ? (
                <div className="space-y-6 border border-amber-500/35 bg-obsidian p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-amber-400" />
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-white">
                        Demo Validation Passed — Not Sent To Server
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        This form is running in frontend <strong className="text-white">demo mode</strong> with no backend email API connected yet, so your inquiry has <strong className="text-white">not</strong> been transmitted or stored. Connect Formspree, EmailJS, or your client&apos;s backend endpoint before launch.
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-white/10 border border-white/10 bg-charcoal text-xs">
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <span className="uppercase tracking-wider text-text-secondary">Name</span>
                      <span className="font-medium text-white">{demoSubmission.fullName}</span>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <span className="uppercase tracking-wider text-text-secondary">Phone</span>
                      <span className="font-medium text-white">{demoSubmission.phone}</span>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <span className="uppercase tracking-wider text-text-secondary">Email</span>
                      <span className="font-medium text-white">{demoSubmission.email}</span>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <span className="uppercase tracking-wider text-text-secondary">Plan</span>
                      <span className="font-medium text-accent">{demoSubmission.planLabel}</span>
                    </div>
                    <div className="px-4 py-3">
                      <span className="block uppercase tracking-wider text-text-secondary">Message</span>
                      <p className="mt-1 text-white/90">{demoSubmission.message}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      href={buildWhatsAppUrl(
                        `Hi ${brand.name}, my name is ${demoSubmission.fullName} (${demoSubmission.phone}, ${demoSubmission.email}). I am interested in the ${demoSubmission.planLabel}.\n\nMessage: ${demoSubmission.message}`
                      )}
                      external
                      variant="primary"
                      icon={MessageCircle}
                      iconPosition="left"
                      className="flex-1"
                    >
                      Send via WhatsApp Instead
                    </Button>
                    <Button
                      type="button"
                      onClick={resetForm}
                      variant="ghost"
                      icon={RotateCcw}
                      iconPosition="left"
                    >
                      Edit / Reset
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
                      >
                        Full Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g., Arjun Sharma"
                        value={form.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(touched.fullName && errors.fullName)}
                        aria-describedby={touched.fullName && errors.fullName ? 'fullName-error' : undefined}
                        className={getInputClass('fullName')}
                      />
                      {touched.fullName && errors.fullName && (
                        <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-accent">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
                      >
                        Phone Number <span className="text-accent">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder={contact.phoneDisplay}
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(touched.phone && errors.phone)}
                        aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
                        className={getInputClass('phone')}
                      />
                      {touched.phone && errors.phone && (
                        <p id="phone-error" role="alert" className="mt-1.5 text-xs text-accent">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
                      >
                        Email Address <span className="text-accent">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                        className={getInputClass('email')}
                      />
                      {touched.email && errors.email && (
                        <p id="email-error" role="alert" className="mt-1.5 text-xs text-accent">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="plan"
                        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
                      >
                        Interested Membership Plan <span className="text-accent">*</span>
                      </label>
                      <select
                        id="plan"
                        name="plan"
                        value={form.plan}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getInputClass('plan')}
                      >
                        {membershipPlans.map((plan) => (
                          <option key={plan.id} value={plan.id} className="bg-obsidian text-white">
                            {plan.name} — {formatINR(plan.price)} / {plan.duration}
                          </option>
                        ))}
                        <option value="personal-training" className="bg-obsidian text-white">
                          Personal Training Consultation
                        </option>
                        <option value="trial" className="bg-obsidian text-white">
                          Free Trial Visit / General Inquiry
                        </option>
                      </select>
                      {touched.plan && errors.plan && (
                        <p className="mt-1.5 text-xs text-accent">{errors.plan}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
                    >
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us your fitness goals, preferred workout timing, or any questions..."
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
                      className={getInputClass('message')}
                    />
                    {touched.message && errors.message && (
                      <p id="message-error" role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-text-secondary">
                    Note: This template runs without a backend server. Submitting previews a validated demo confirmation and offers a direct WhatsApp handoff.
                  </p>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <Button type="submit" variant="primary" size="lg" icon={Send} className="flex-1">
                      Preview Inquiry
                    </Button>
                    <Button
                      href={buildWhatsAppUrl(
                        `Hi ${brand.name}, I would like to inquire about gym memberships.`
                      )}
                      external
                      variant="secondary"
                      size="lg"
                      icon={MessageCircle}
                      iconPosition="left"
                    >
                      WhatsApp Direct
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </AnimatedSection>

          {/* Info & Map Column */}
          <AnimatedSection delay={0.12} className="flex flex-col gap-6 lg:col-span-5">
            <div className="border border-white/10 bg-charcoal p-6 sm:p-8">
              <span className="eyebrow mb-3">Club Details</span>
              <h2 className="display-md mb-6">Visit {brand.name.split(/\s+/).slice(0, 2).join(' ')}</h2>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                      Address
                    </span>
                    <p className="mt-1 text-white">{contact.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                      Phone
                    </span>
                    <a
                      href={`tel:${contact.phoneRaw}`}
                      className="mt-1 inline-block text-white transition-colors hover:text-accent"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                      Email
                    </span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 inline-block break-all text-white transition-colors hover:text-accent"
                    >
                      {contact.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                      Opening Hours
                    </span>
                    <div className="mt-1 space-y-1 text-white">
                      {contact.hours.map((entry) => (
                        <p key={entry.days}>
                          <span className="text-text-secondary">{entry.days}:</span> {entry.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <Button
                  href={buildWhatsAppUrl(
                    `Hi ${brand.name}, I would like to visit the gym and ask about memberships.`
                  )}
                  external
                  variant="primary"
                  size="sm"
                  icon={MessageCircle}
                  iconPosition="left"
                >
                  WhatsApp
                </Button>
                <Button
                  href={contact.mapDirectionsUrl}
                  external
                  variant="ghost"
                  size="sm"
                  icon={ExternalLink}
                >
                  Directions
                </Button>
              </div>
            </div>

            {/* Map Embed Placeholder */}
            <div className="overflow-hidden border border-white/10 bg-charcoal">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                <span>Location Map (Replace With Google Maps Embed)</span>
                <span className="text-accent">{contact.city}</span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-obsidian">
                <iframe
                  title={`${brand.name} location map`}
                  src={contact.mapEmbedUrl}
                  loading="lazy"
                  className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
