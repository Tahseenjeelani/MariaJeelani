'use client';

import { Suspense, useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  Send,
} from 'lucide-react';
import { projectCategories, enquirySchema } from '@/lib/validation';
import { Reveal, SectionLabel } from '@/components/ui/Reveal';

const empty = {
  name: '',
  business: '',
  email: '',
  category: '',
  description: '',
  budget: '',
  timeline: '',
  website: '',
};

export function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState('');
  const [success, setSuccess] = useState<{ reference: string; delivery: string } | null>(null);
  const startedAt = useRef(Date.now());
  const nameRef = useRef<HTMLInputElement>(null);

  const syncCategory = useCallback((category: string) => {
    if (projectCategories.some((item) => item.value === category))
      setForm((previous) =>
        previous.category === category ? previous : { ...previous, category },
      );
  }, []);

  function update(name: keyof typeof empty, value: string) {
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: '' }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setFailure('');
    const parsed = enquirySchema.safeParse({ ...form, startedAt: startedAt.current });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      });
      setErrors(next);
      const first = Object.keys(next)[0];
      document.getElementById(`enquiry-${first}`)?.focus();
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();
      if (!response.ok) {
        if (result.errors) setErrors(result.errors);
        setFailure(result.error || 'Something went wrong. Please try again.');
        return;
      }
      setSuccess({ reference: result.reference, delivery: result.delivery });
    } catch {
      setFailure(
        'We couldn’t connect. Your message has not been sent. Please check your connection and try again.',
      );
    } finally {
      setPending(false);
    }
  }

  function reset() {
    setSuccess(null);
    setForm(empty);
    startedAt.current = Date.now();
    window.setTimeout(() => nameRef.current?.focus(), 0);
  }

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <Suspense fallback={null}>
        <CategorySync onCategory={syncCategory} />
      </Suspense>
      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <SectionLabel number="06">START A PROJECT</SectionLabel>
          <h2 id="contact-heading">
            Start your project.
            <br />
            <span className="hero-gradient">Request a quote</span>
            <span className="contact-star" aria-hidden="true">
              ✳
            </span>
          </h2>
          <p>
            Tell us what you are building, who will use it and what problem it should solve. Use the
            form to request a quotation or discuss an idea — no polished brief required.
          </p>
          <div className="contact-note">
            <span className="status-dot" />
            <span>
              GOOD CONVERSATIONS.
              <br />
              <strong>GREAT POSSIBILITIES.</strong>
            </span>
          </div>
          <div className="contact-detail">
            <span>WHAT HAPPENS NEXT</span>
            <p>
              1. Share a few details about your project.
              <br />
              2. We review your requirements and reply with sensible next steps.
              <br />
              3. Together we agree scope, timeline and budget before any work begins.
            </p>
          </div>
        </Reveal>
        <Reveal className="contact-form-panel" delay={0.1}>
          {success ? (
            <div className="form-success" role="status">
              <div>
                <CheckCircle2 size={35} />
              </div>
              <span>ENQUIRY RECEIVED</span>
              <h3>Good things start here.</h3>
              <p>Thank you, {form.name.split(' ')[0]}. Your enquiry has been received.</p>
              <div className="success-reference">
                YOUR REFERENCE <strong>{success.reference}</strong>
              </div>
              <p className="success-note">
                {success.delivery === 'webhook'
                  ? 'Your enquiry has been forwarded to the configured project channel.'
                  : 'Your enquiry is saved on this website’s server. Email notifications are not connected in this deployment.'}
              </p>
              <button type="button" className="button button-primary" onClick={reset}>
                Send another enquiry <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="enquiry-form">
              <div className="form-heading">
                <h3>
                  Tell us about your project<span>.</span>
                </h3>
                <span>
                  <ArrowUpRight size={22} />
                </span>
              </div>
              <p className="form-intro">
                Fields marked <span>*</span> are required. We only use your details to reply to this
                enquiry — see our <Link href="/privacy">privacy policy</Link>.
              </p>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="enquiry-name">
                    Full name <span>*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="enquiry-name"
                    name="name"
                    autoComplete="name"
                    placeholder="e.g. Alex Morgan"
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    maxLength={100}
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <small id="error-name" className="field-error">
                      {errors.name}
                    </small>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="enquiry-business">
                    Business name <span className="optional">optional</span>
                  </label>
                  <input
                    id="enquiry-business"
                    name="business"
                    autoComplete="organization"
                    placeholder="Your company or brand"
                    value={form.business}
                    onChange={(event) => update('business', event.target.value)}
                    maxLength={150}
                  />
                </div>
                <div className="field">
                  <label htmlFor="enquiry-email">
                    Email address <span>*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(event) => update('email', event.target.value)}
                    maxLength={254}
                    required
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <small id="error-email" className="field-error">
                      {errors.email}
                    </small>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="enquiry-category">
                    Service required <span>*</span>
                  </label>
                  <div className="select-wrap">
                    <select
                      id="enquiry-category"
                      name="category"
                      value={form.category}
                      onChange={(event) => update('category', event.target.value)}
                      required
                      aria-invalid={!!errors.category}
                      aria-describedby={errors.category ? 'error-category' : undefined}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {projectCategories.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} />
                  </div>
                  {errors.category && (
                    <small id="error-category" className="field-error">
                      {errors.category}
                    </small>
                  )}
                </div>
                <div className="field field-full">
                  <label htmlFor="enquiry-description">
                    Project description <span>*</span>
                  </label>
                  <textarea
                    id="enquiry-description"
                    name="description"
                    placeholder="What would you like to build, who will use it, and what problem should it solve?"
                    rows={4}
                    value={form.description}
                    onChange={(event) => update('description', event.target.value)}
                    maxLength={4000}
                    required
                    aria-invalid={!!errors.description}
                    aria-describedby={errors.description ? 'error-description' : 'hint-description'}
                  />
                  <small id="hint-description" className="field-hint">
                    A few sentences is plenty — at least 20 characters.
                  </small>
                  {errors.description && (
                    <small id="error-description" className="field-error">
                      {errors.description}
                    </small>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="enquiry-budget">
                    Approximate budget <span className="optional">optional</span>
                  </label>
                  <div className="select-wrap">
                    <select
                      id="enquiry-budget"
                      name="budget"
                      value={form.budget}
                      onChange={(event) => update('budget', event.target.value)}
                    >
                      <option value="">Select a range</option>
                      <option value="Under $1,000">Under $1,000</option>
                      <option value="$1,000–$5,000">$1,000–$5,000</option>
                      <option value="$5,000–$10,000">$5,000–$10,000</option>
                      <option value="$10,000+">$10,000+</option>
                      <option value="Let’s discuss">Let’s discuss</option>
                    </select>
                    <ChevronDown size={16} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="enquiry-timeline">
                    Expected timeline <span className="optional">optional</span>
                  </label>
                  <div className="select-wrap">
                    <select
                      id="enquiry-timeline"
                      name="timeline"
                      value={form.timeline}
                      onChange={(event) => update('timeline', event.target.value)}
                    >
                      <option value="">Select a timeline</option>
                      <option value="As soon as possible">As soon as possible</option>
                      <option value="1–3 months">1–3 months</option>
                      <option value="3–6 months">3–6 months</option>
                      <option value="6+ months">6+ months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                    <ChevronDown size={16} />
                  </div>
                </div>
              </div>
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="enquiry-website">Leave this field empty</label>
                <input
                  id="enquiry-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) => update('website', event.target.value)}
                />
              </div>
              {failure && (
                <p className="form-error" role="alert">
                  {failure}
                </p>
              )}
              <div className="form-submit">
                <p>
                  By submitting, you agree to our <Link href="/privacy">privacy policy</Link>.<br />
                  Your information stays private.
                </p>
                <button type="submit" className="button button-primary" disabled={pending}>
                  {pending ? (
                    <>
                      Sending <LoaderCircle size={18} className="spin" />
                    </>
                  ) : (
                    <>
                      Send enquiry <Send size={17} />
                    </>
                  )}
                </button>
              </div>
              <div className="form-footer">
                <Check size={13} /> No obligation — just a conversation about your project.
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function CategorySync({ onCategory }: { onCategory: (category: string) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    const category = params.get('category');
    if (category) onCategory(category);
  }, [params, onCategory]);
  return null;
}
