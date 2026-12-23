'use client';

import { Suspense, useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  Send,
} from 'lucide-react';
import { projectCategories, enquirySchema } from '@/lib/validation';
import { serviceCategoryForSlug } from '@/lib/services';
import { Reveal } from '@/components/ui/Reveal';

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

type FieldKey = keyof typeof empty;
type Errors = Partial<Record<FieldKey, string>>;

const stepLabels = ['Project type', 'Your details', 'Review & submit'] as const;

export function StartProjectForm() {
  return (
    <Suspense fallback={null}>
      <Wizard />
    </Suspense>
  );
}

function Wizard() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState('');
  const [success, setSuccess] = useState<{ reference: string; delivery: string } | null>(null);
  const startedAt = useRef(Date.now());
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const prefetched = useRef(false);

  const prefill = useCallback((value: string) => {
    const bySlug = serviceCategoryForSlug(value);
    const category = bySlug ?? value;
    if (projectCategories.some((item) => item.value === category)) {
      setForm((previous) =>
        previous.category === category ? previous : { ...previous, category },
      );
    }
  }, []);

  useEffect(() => {
    if (prefetched.current) return;
    prefetched.current = true;
    const service = params.get('service');
    const category = params.get('category');
    if (service) prefill(service);
    else if (category) prefill(category);
  }, [params, prefill]);

  useEffect(() => {
    stepHeadingRef.current?.focus({ preventScroll: true });
  }, [step, success]);

  function update(name: FieldKey, value: string) {
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  function validateStep(current: number): boolean {
    const stepOne = enquirySchema.pick({ category: true, description: true });
    const stepTwo = enquirySchema.pick({
      name: true,
      business: true,
      email: true,
      budget: true,
      timeline: true,
    });
    const parsed =
      current === 0
        ? stepOne.safeParse({ category: form.category, description: form.description })
        : stepTwo.safeParse({
            name: form.name,
            business: form.business,
            email: form.email,
            budget: form.budget,
            timeline: form.timeline,
          });
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const next: Errors = {};
    parsed.error.issues.forEach((issue) => {
      const key = String(issue.path[0]) as FieldKey;
      if (!next[key]) next[key] = issue.message;
    });
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first === 'category') {
      window.setTimeout(
        () => document.querySelector<HTMLInputElement>('input[name="category"]')?.focus(),
        0,
      );
    } else if (first) {
      window.setTimeout(() => document.getElementById(`start-${first}`)?.focus(), 0);
    }
    return false;
  }

  function nextStep() {
    setFailure('');
    if (validateStep(step)) setStep((previous) => Math.min(2, previous + 1));
  }

  function goToStep(target: number) {
    setFailure('');
    setErrors({});
    setStep(target);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = enquirySchema.safeParse({ ...form, startedAt: startedAt.current });
    if (!parsed.success) {
      const next: Errors = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0]) as FieldKey;
        if (!next[key]) next[key] = issue.message;
      });
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first === 'category' || first === 'description') setStep(0);
      else if (first) setStep(1);
      setFailure('Please check the highlighted fields and try again.');
      return;
    }
    setErrors({});
    setPending(true);
    setFailure('');
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();
      if (!response.ok) {
        if (result.errors) {
          setErrors(result.errors);
          const first = Object.keys(result.errors)[0];
          if (first === 'category' || first === 'description') setStep(0);
          else if (first) setStep(1);
        }
        setFailure(result.error || 'Something went wrong. Please try again.');
        return;
      }
      setSuccess({ reference: result.reference, delivery: result.delivery });
    } catch {
      setFailure(
        'We couldn’t connect. Your enquiry has not been sent. Please check your connection and try again.',
      );
    } finally {
      setPending(false);
    }
  }

  function reset() {
    setSuccess(null);
    setForm(empty);
    setErrors({});
    setStep(0);
    startedAt.current = Date.now();
    window.setTimeout(() => nameRef.current?.focus(), 0);
  }

  const selectedService = projectCategories.find((item) => item.value === form.category);

  if (success) {
    return (
      <Reveal className="start-panel">
        <div className="form-success" role="status">
          <div>
            <CheckCircle2 size={35} aria-hidden="true" />
          </div>
          <span>ENQUIRY RECEIVED</span>
          <h2>Thank you — your project brief is in.</h2>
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
            Start another project brief <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal className="start-panel">
      <ol className="start-steps" aria-label="Project brief progress">
        {stepLabels.map((label, index) => (
          <li key={label} className={index === step ? 'is-current' : index < step ? 'is-done' : ''}>
            {index < step ? (
              <button type="button" onClick={() => goToStep(index)}>
                <span aria-hidden="true">
                  <Check size={15} />
                </span>
                {label}
              </button>
            ) : (
              <span aria-current={index === step ? 'step' : undefined}>
                <span aria-hidden="true">{index + 1}</span> {label}
              </span>
            )}
          </li>
        ))}
      </ol>

      <form onSubmit={submit} noValidate>
        {step === 0 && (
          <div className="start-step" role="group" aria-label="Project type">
            <h2 tabIndex={-1} ref={stepHeadingRef}>
              What are we building?
            </h2>
            <p className="form-intro">
              Choose the closest service. Not sure yet? Pick “Not sure yet” and describe the problem
              — we will advise.
            </p>
            <div
              className="service-options"
              role="radiogroup"
              aria-label="Service required"
              aria-invalid={!!errors.category}
              aria-describedby={errors.category ? 'start-error-category' : undefined}
            >
              {projectCategories.map((item) => {
                const selected = form.category === item.value;
                return (
                  <label
                    key={item.value}
                    className={`service-option ${selected ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={item.value}
                      checked={selected}
                      onChange={() => update('category', item.value)}
                    />
                    <span className="service-option-label">{item.label}</span>
                    <span className="service-option-check" aria-hidden="true">
                      <Check size={16} />
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.category && (
              <small id="start-error-category" className="field-error" role="alert">
                {errors.category}
              </small>
            )}

            <div className="field">
              <label htmlFor="start-description">
                Project description <span>*</span>
              </label>
              <textarea
                id="start-description"
                name="description"
                rows={5}
                value={form.description}
                onChange={(event) => update('description', event.target.value)}
                placeholder="What problem should this solve, who will use it, and what does success look like?"
                maxLength={4000}
                required
                aria-invalid={!!errors.description}
                aria-describedby={
                  errors.description ? 'start-error-description' : 'start-hint-description'
                }
              />
              <small id="start-hint-description" className="field-hint">
                A few sentences is plenty — at least 20 characters.
              </small>
              {errors.description && (
                <small id="start-error-description" className="field-error" role="alert">
                  {errors.description}
                </small>
              )}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="start-step">
            <h2 tabIndex={-1} ref={stepHeadingRef}>
              How do we reach you?
            </h2>
            <p className="form-intro">
              Fields marked <span>*</span> are required. We only use your details to reply to this
              enquiry.
            </p>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="start-name">
                  Full name <span>*</span>
                </label>
                <input
                  ref={nameRef}
                  id="start-name"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Alex Morgan"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  maxLength={100}
                  required
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'start-error-name' : undefined}
                />
                {errors.name && (
                  <small id="start-error-name" className="field-error" role="alert">
                    {errors.name}
                  </small>
                )}
              </div>
              <div className="field">
                <label htmlFor="start-business">
                  Business name <span className="optional">optional</span>
                </label>
                <input
                  id="start-business"
                  name="business"
                  autoComplete="organization"
                  placeholder="Your company or brand"
                  value={form.business}
                  onChange={(event) => update('business', event.target.value)}
                  maxLength={150}
                />
              </div>
              <div className="field">
                <label htmlFor="start-email">
                  Email address <span>*</span>
                </label>
                <input
                  id="start-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  maxLength={254}
                  required
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'start-error-email' : undefined}
                />
                {errors.email && (
                  <small id="start-error-email" className="field-error" role="alert">
                    {errors.email}
                  </small>
                )}
              </div>
              <div className="field">
                <label htmlFor="start-budget">
                  Estimated budget <span className="optional">optional</span>
                </label>
                <div className="select-wrap">
                  <select
                    id="start-budget"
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
                  <ChevronDown size={16} aria-hidden="true" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="start-timeline">
                  Preferred timeline <span className="optional">optional</span>
                </label>
                <div className="select-wrap">
                  <select
                    id="start-timeline"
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
                  <ChevronDown size={16} aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="start-step">
            <h2 tabIndex={-1} ref={stepHeadingRef}>
              Review your project brief
            </h2>
            <p className="form-intro">
              Check everything looks right, then send your enquiry. Nothing is sent until you press
              the button.
            </p>
            <dl className="review-list">
              <div>
                <dt>Service required</dt>
                <dd>
                  {selectedService?.label ?? '—'}{' '}
                  <button type="button" className="review-edit" onClick={() => goToStep(0)}>
                    Edit
                  </button>
                </dd>
              </div>
              <div>
                <dt>Project description</dt>
                <dd>
                  {form.description || '—'}{' '}
                  <button type="button" className="review-edit" onClick={() => goToStep(0)}>
                    Edit
                  </button>
                </dd>
              </div>
              <div>
                <dt>Full name</dt>
                <dd>
                  {form.name || '—'}{' '}
                  <button type="button" className="review-edit" onClick={() => goToStep(1)}>
                    Edit
                  </button>
                </dd>
              </div>
              <div>
                <dt>Email address</dt>
                <dd>
                  {form.email || '—'}{' '}
                  <button type="button" className="review-edit" onClick={() => goToStep(1)}>
                    Edit
                  </button>
                </dd>
              </div>
              <div>
                <dt>Business name</dt>
                <dd>{form.business || 'Not provided'}</dd>
              </div>
              <div>
                <dt>Estimated budget</dt>
                <dd>{form.budget || 'Not provided'}</dd>
              </div>
              <div>
                <dt>Preferred timeline</dt>
                <dd>{form.timeline || 'Not provided'}</dd>
              </div>
            </dl>
          </div>
        )}

        <div className="honeypot" aria-hidden="true">
          <label htmlFor="start-website">Leave this field empty</label>
          <input
            id="start-website"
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

        <div className="start-actions">
          <p>
            By submitting, you agree to our <Link href="/privacy">privacy policy</Link>. Your
            information stays private.
          </p>
          <div className="start-action-buttons">
            {step > 0 && (
              <button
                type="button"
                className="button button-outline"
                onClick={() => goToStep(step - 1)}
                disabled={pending}
              >
                <ArrowLeft size={17} aria-hidden="true" /> Back
              </button>
            )}
            {step < 2 ? (
              <button type="button" className="button button-primary" onClick={nextStep}>
                Continue <ArrowRight size={17} aria-hidden="true" />
              </button>
            ) : (
              <button type="submit" className="button button-primary" disabled={pending}>
                {pending ? (
                  <>
                    Sending <LoaderCircle size={18} className="spin" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Send enquiry <Send size={17} aria-hidden="true" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </Reveal>
  );
}
