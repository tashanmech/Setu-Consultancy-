import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { BRAND, SERVICE_OPTIONS } from '../data/siteData';
import { saveInquiryToSupabase } from '../lib/supabase';

interface ContactFormProps {
  initialService?: string;
  idPrefix?: string;
  onSuccess?: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm({
  initialService = SERVICE_OPTIONS[0],
  idPrefix = 'contact',
  onSuccess,
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      next.name = 'Please enter your full name.';
    } else if (trimmedName.length > 120) {
      next.name = 'Name must be 120 characters or fewer.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailPattern.test(trimmedEmail) || trimmedEmail.length > 254) {
      next.email = 'Please enter a valid company email address.';
    }

    if (trimmedMessage.length < 10) {
      next.message =
        'Please share a brief note about your requirement (at least 10 characters).';
    } else if (trimmedMessage.length > 2000) {
      next.message = 'Message must be 2,000 characters or fewer.';
    }

    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const result = await saveInquiryToSupabase({
        name,
        email,
        service,
        message,
        source: idPrefix === 'modal' ? 'website-modal' : 'website-contact-section',
      });

      if (!result.ok) {
        setSubmitError(
          result.errorMessage ||
            'Unable to send your inquiry right now. Please try again or reach out via WhatsApp or email.'
        );
        return;
      }

      setSubmitted(true);
      onSuccess?.();
    } catch {
      setSubmitError(
        'A network error occurred while sending your inquiry. Please try again or contact us via WhatsApp or email.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  const whatsappMessageUrl = `https://wa.me/917588620318?text=${encodeURIComponent(
    `Hello Setu Consultancy, I am ${name.trim()} (${email.trim()}). I am interested in ${service}. Details: ${message.trim()}`
  )}`;

  const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `SAP Inquiry: ${service} — ${name.trim()}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nService: ${service}\n\nMessage:\n${message.trim()}`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#0F172A]">Inquiry Received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Thank you, <span className="font-semibold text-[#0F172A]">{name}</span>. Your request for{' '}
          <span className="font-semibold text-[#0F172A]">{service}</span> has been saved. Our team will get back to you shortly—or connect directly below.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Email App
          </a>
        </div>

        <button
          type="button"
          onClick={resetForm}
          className="mt-5 text-xs font-medium text-slate-500 underline underline-offset-4 hover:text-[#0F172A] transition-colors"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-medium">{submitError}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <a
                href={whatsappMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-red-950"
              >
                Send on WhatsApp
              </a>
              <a
                href={mailtoUrl}
                className="underline underline-offset-2 hover:text-red-950"
              >
                Send via Email
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-sm font-medium text-[#0F172A]"
          >
            Name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            maxLength={120}
            disabled={isSubmitting}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your full name"
            className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]/40 transition-colors disabled:bg-slate-50 disabled:opacity-70 ${
              errors.name
                ? 'border-red-500 focus:border-red-500'
                : 'border-slate-300 focus:border-[#EA580C]'
            }`}
          />
          {errors.name && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-sm font-medium text-[#0F172A]"
          >
            Company Email
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            maxLength={254}
            disabled={isSubmitting}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="name@company.com"
            className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]/40 transition-colors disabled:bg-slate-50 disabled:opacity-70 ${
              errors.email
                ? 'border-red-500 focus:border-red-500'
                : 'border-slate-300 focus:border-[#EA580C]'
            }`}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-service`}
          className="block text-sm font-medium text-[#0F172A]"
        >
          Service Interested In
        </label>
        <select
          id={`${idPrefix}-service`}
          disabled={isSubmitting}
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#EA580C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]/40 transition-colors disabled:bg-slate-50 disabled:opacity-70"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-sm font-medium text-[#0F172A]"
        >
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          maxLength={2000}
          disabled={isSubmitting}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Tell us about your current SAP landscape, modules, timeline, or support needs."
          className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]/40 transition-colors resize-y disabled:bg-slate-50 disabled:opacity-70 ${
            errors.message
              ? 'border-red-500 focus:border-red-500'
              : 'border-slate-300 focus:border-[#EA580C]'
          }`}
        />
        {errors.message && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C2410C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting Inquiry...
          </>
        ) : (
          <>
            Request Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
