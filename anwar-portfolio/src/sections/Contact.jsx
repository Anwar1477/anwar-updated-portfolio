import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { personal } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from '../components/SectionHeading';
import SocialLinks from '../components/SocialLinks';

const contactDetails = [
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}`, Icon: FiMail },
  { label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/[^\d+]/g, '')}`, Icon: FiPhone },
  { label: 'Location', value: personal.location, href: null, Icon: FiMapPin },
];

export default function Contact() {
  const containerRef = useScrollReveal({ selector: '.reveal' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-white dark:bg-surface-dark py-24 sm:py-32">
      <div ref={containerRef} className="section-container">
        <SectionHeading
          kicker="Contact"
          title="Let's build something together"
          description="Have a project in mind or just want to say hi? My inbox is open."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal flex flex-col gap-4">
            {contactDetails.map(({ label, value, href, Icon }) => {
              const content = (
                <div className="card flex items-center gap-4 p-5">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{value}</p>
                  </div>
                </div>
              );

              return href ? (
                <a key={label} href={href} className="card-hover rounded-2xl">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}

            <div className="card flex items-center justify-between p-5">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Find me elsewhere</p>
              <SocialLinks
                exclude={['Email']}
                className="gap-3"
                iconClassName="h-4 w-4"
                linkClassName="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-accent-600 dark:hover:text-accent-400 hover:border-accent-500 transition-colors duration-300"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="reveal card flex flex-col gap-5 p-6 sm:p-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent-500/60"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent-500/60"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about your project..."
                className="resize-none rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent-500/60"
              />
            </div>

            <button type="submit" className="btn-primary mt-2 w-full sm:w-auto">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
