import { useState, type FormEvent } from 'react';
import { Camera } from 'lucide-react';
import { SITE_LINKS } from '../../data/navigation';

interface FormErrors {
  name?: string;
  instagramId?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [instagramId, setInstagramId] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!instagramId.trim()) next.instagramId = 'Please enter your Instagram ID.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Please enter a valid 10+ digit phone number.';
    if (message.trim().length < 5) next.message = 'Please enter a short message.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // Frontend-only validation & state; backend webhook / Wix form endpoint can be wired here.
    setSubmitted(true);
    setName('');
    setInstagramId('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg">
      <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-primary">
              Get in Touch
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Let&apos;s Make Something Happen.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Whether you have questions about upcoming events, want to join a community group, or want to host with us, drop us a message and we&apos;ll get back to you soon.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>@tabletopsocials</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Name*</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-gutter-md py-3 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
            {errors.name && (
              <span className="font-body text-body-sm text-light-error">{errors.name}</span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Instagram ID*
            </span>
            <input
              type="text"
              required
              value={instagramId}
              onChange={(e) => setInstagramId(e.target.value)}
              placeholder="@yourhandle"
              className="w-full px-gutter-md py-3 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
            {errors.instagramId && (
              <span className="font-body text-body-sm text-light-error">
                {errors.instagramId}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs sm:col-span-2">
            <span className="font-label text-label-md text-light-on-surface">Phone*</span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full px-gutter-md py-3 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
            {errors.phone && (
              <span className="font-body text-body-sm text-light-error">{errors.phone}</span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs sm:col-span-2">
            <span className="font-label text-label-md text-light-on-surface">Message*</span>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you'd like to join or collaborate on..."
              className="w-full px-gutter-md py-3 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
            {errors.message && (
              <span className="font-body text-body-sm text-light-error">{errors.message}</span>
            )}
          </label>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span>Send Message</span>
            </button>
            {submitted && (
              <span role="status" className="font-body text-body-sm text-light-secondary">
                Message validated! To reach our team directly right now, DM us on Instagram @tabletopsocials or join our WhatsApp community.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
