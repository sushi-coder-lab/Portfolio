import { useState } from 'react';
import {
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../utils/constants';
import { validateContactForm } from '../utils/validation';
import { submitContactForm } from '../services/api';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);

    const { isValid, errors, sanitized } = validateContactForm(formData);
    if (!isValid) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});

    try {
      const response = await submitContactForm(sanitized);
      setStatusMessage({
        type: 'success',
        text:
          response?.message ||
          'Your message has been saved. Thank you for reaching out!',
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      const apiDetails = err?.response?.data?.details;
      if (Array.isArray(apiDetails)) {
        const mapped = {};
        apiDetails.forEach((item) => {
          if (item.field) mapped[item.field] = item.message;
        });
        setFieldErrors(mapped);
      }

      setStatusMessage({
        type: 'error',
        text:
          err?.response?.data?.message ||
          'Failed to send your message. Please verify the backend server is running and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#101827] py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Have an opportunity or an interesting idea? Let's connect."
          subtitle="Open to Frontend Developer roles, internships, and collaborative engineering projects. Send a message directly—it goes straight to my backend database."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[#263449] bg-[#131F32] p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#263449] bg-[#080D18] text-[#38BDF8]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                      Email
                    </p>
                    {PROFILE.isEmailPlaceholder && (
                      <span className="rounded border border-dashed border-[#263449] bg-[#080D18] px-1.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                        Placeholder
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-[#F8FAFC]">
                    {PROFILE.emailPlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Update with actual email in constants.js, or use the live form.
                  </p>
                </div>
              </div>
            </div>

            <a
              href={PROFILE.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-[#263449] bg-[#131F32] p-5 transition-colors hover:border-[#4F8CFF]/60"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#263449] bg-[#080D18] text-[#4F8CFF]">
                  <Linkedin className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                    LinkedIn
                  </p>
                  <p className="mt-1 truncate text-sm font-medium text-[#F8FAFC]">
                    {PROFILE.socials.linkedin.handle}
                  </p>
                  <p className="mt-1 text-xs text-[#38BDF8]">
                    Connect professionally →
                  </p>
                </div>
              </div>
            </a>

            <a
              href={PROFILE.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-[#263449] bg-[#131F32] p-5 transition-colors hover:border-[#4F8CFF]/60"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#263449] bg-[#080D18] text-[#F8FAFC]">
                  <Github className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                    GitHub
                  </p>
                  <p className="mt-1 truncate text-sm font-medium text-[#F8FAFC]">
                    {PROFILE.socials.github.handle}
                  </p>
                  <p className="mt-1 text-xs text-[#38BDF8]">
                    Explore repositories →
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="rounded-xl border border-[#263449] bg-[#131F32] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full rounded-lg border border-[#263449] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 transition-colors focus:border-[#4F8CFF] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full rounded-lg border border-[#263449] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 transition-colors focus:border-[#4F8CFF] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Frontend Developer Opportunity / Collaboration"
                  required
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="w-full rounded-lg border border-[#263449] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 transition-colors focus:border-[#4F8CFF] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about the role, project, or idea..."
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full resize-y rounded-lg border border-[#263449] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#94A3B8]/60 transition-colors focus:border-[#4F8CFF] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-xs leading-relaxed ${
                    statusMessage.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {statusMessage.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4F8CFF] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-all hover:bg-[#3b7bf5] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
