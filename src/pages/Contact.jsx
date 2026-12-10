import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Seo from '../components/Seo';
import { Button, PageHeader, cx } from '../components/ui';
import { site, isPlaceholder } from '../config/site';
import { enquiryTopics } from '../data/content';

const details = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  ...site.offices.map((o) => ({ label: o.city, value: o.address })),
  { label: 'Website', value: site.website.replace(/^https?:\/\//, ''), href: site.website },
].filter((d) => !isPlaceholder(d.value)); // rows still waiting for real details stay hidden

export default function Contact() {
  const [topic, setTopic] = useState('');

  const pick = (t) => {
    setTopic(t);
    document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Seo
        title="Contact Us | Softech Infocom Pvt. Ltd."
        description="Have a project idea or want to explore our software products? Get in touch with Softech Infocom Pvt. Ltd."
      />
      <PageHeader
        label="Contact Softech Infocom"
        title="Let's Start a Conversation."
        text="Whether you have a project idea, want to explore our software products, or are looking for a technology development partner, we're here to help."
      >
        <p className="mt-5 text-lg font-semibold text-ink">We believe every great solution starts with a conversation.</p>
      </PageHeader>

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-x-8 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label">Get in Touch</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl">Softech Infocom Pvt. Ltd.</h2>
            <dl className="mt-8 border-b border-ink">
              {details.map((d) => (
                <div key={d.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-ink py-4">
                  <dt className="label pt-1">{d.label}</dt>
                  <dd className="font-medium text-ink">
                    {d.href ? (
                      <a href={d.href} className="underline-offset-4 hover:text-blue hover:underline">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-14 text-xl font-semibold">What Can We Help You With?</h3>
            <ul className="mt-5 border-b border-rule">
              {enquiryTopics.map((t) => (
                <li key={t} className="border-t border-rule">
                  <button
                    type="button"
                    onClick={() => pick(t)}
                    aria-pressed={topic === t}
                    className={cx(
                      'flex min-h-11 w-full items-center justify-between gap-4 py-2.5 text-left text-[15px] transition-colors hover:text-blue',
                      topic === t ? 'font-semibold text-blue' : 'font-medium text-ink',
                    )}
                  >
                    {t}
                    <span className="text-sm font-normal text-muted">{topic === t ? 'Selected' : 'Select'}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <EnquiryForm topic={topic} setTopic={setTopic} />
          </div>
        </div>
      </section>

      <section className="border-t border-ink">
        <div className="container-x py-20 sm:py-28">
          <h2 className="display max-w-[18ch] text-[clamp(2.25rem,5.4vw,4.5rem)]">Your Ideas Deserve the Right Technology.</h2>
          <p className="mt-8 max-w-xl text-lg">Connect with Softech Infocom Pvt. Ltd. and let&apos;s explore the possibilities together.</p>
        </div>
      </section>
    </>
  );
}

const empty = { name: '', company: '', email: '', phone: '', message: '', consent: false };

const inputCls = (err) =>
  cx(
    'h-12 w-full rounded-[2px] border bg-white px-3.5 text-ink outline-none placeholder:text-muted/70 focus:border-blue focus:ring-2 focus:ring-blue/25',
    err ? 'border-red-700' : 'border-ink',
  );

function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">
        {label}
        {!required && <span className="font-normal text-muted"> (optional)</span>}
      </span>
      <div className="mt-2">{children}</div>
      {error && <span className="mt-1.5 block text-sm font-medium text-red-700">{error}</span>}
    </label>
  );
}

function EnquiryForm({ topic, setTopic }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = 'Enter a valid email address.';
    if (values.phone && !/^[+\d][\d\s-]{6,}$/.test(values.phone)) e.phone = 'Enter a valid contact number.';
    if (!topic) e.topic = 'Choose a subject.';
    if (values.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).';
    if (!values.consent) e.consent = 'Accept the Privacy Policy to continue.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    if (ev.target.botcheck?.checked) return; // spam honeypot

    if (!site.web3formsKey) {
      setStatus('error');
      setErrorMsg('The enquiry form is not connected yet. Please email us directly in the meantime.');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `Website enquiry: ${topic}`,
          from_name: 'Softech Infocom Website',
          'Full Name': values.name,
          'Company Name': values.company || '—',
          email: values.email,
          'Contact Number': values.phone || '—',
          'Area of Interest': topic,
          Message: values.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Submission failed');
      setStatus('success');
      setValues(empty);
      setTopic('');
    } catch {
      setStatus('error');
      setErrorMsg('Your enquiry could not be sent. Please try again, or email us directly.');
    }
  };

  if (status === 'success')
    return (
      <div id="enquiry-form" role="status" className="scroll-mt-28 border-t border-ink pt-6">
        <p className="label">Enquiry sent</p>
        <h2 className="display mt-4 text-3xl sm:text-4xl">Thank you. We have your enquiry.</h2>
        <p className="mt-5 text-lg">Our team will get back to you shortly.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-8 font-semibold text-ink underline decoration-1 underline-offset-[5px] hover:text-blue"
        >
          Send another enquiry
        </button>
      </div>
    );

  return (
    <form id="enquiry-form" onSubmit={onSubmit} noValidate className="scroll-mt-28 border-t border-ink pt-6">
      <p className="label">Send Us an Enquiry</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <input className={inputCls(errors.name)} value={values.name} onChange={set('name')} autoComplete="name" />
        </Field>
        <Field label="Company Name" error={errors.company}>
          <input className={inputCls()} value={values.company} onChange={set('company')} autoComplete="organization" />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <input type="email" className={inputCls(errors.email)} value={values.email} onChange={set('email')} autoComplete="email" />
        </Field>
        <Field label="Contact Number" error={errors.phone}>
          <input type="tel" className={inputCls(errors.phone)} value={values.phone} onChange={set('phone')} autoComplete="tel" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Subject / Area of Interest" required error={errors.topic}>
            <select className={inputCls(errors.topic)} value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="" disabled>
                Select a subject
              </option>
              {enquiryTopics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Message" required error={errors.message}>
            <textarea rows={6} className={cx(inputCls(errors.message), 'h-auto resize-y py-3')} value={values.message} onChange={set('message')} />
          </Field>
        </div>
      </div>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <label className="mt-6 flex items-start gap-3 text-[15px]">
        <input type="checkbox" checked={values.consent} onChange={set('consent')} className="mt-1 h-4 w-4 accent-ink" />
        <span>
          I agree to the processing of my information as described in the{' '}
          <Link to="/privacy-policy" className="font-semibold text-ink underline underline-offset-4 hover:text-blue">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {errors.consent && <p className="mt-1.5 text-sm font-medium text-red-700">{errors.consent}</p>}

      {status === 'error' && (
        <p role="alert" className="mt-6 border border-red-700 p-4 text-[15px] font-medium text-red-700">
          {errorMsg}
        </p>
      )}

      {status === 'sending' ? (
        <button type="button" disabled className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-[2px] bg-ink px-6 text-[15px] font-semibold text-white opacity-70">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
        </button>
      ) : (
        <Button type="submit" className="mt-8">
          Send Enquiry
        </Button>
      )}
    </form>
  );
}
