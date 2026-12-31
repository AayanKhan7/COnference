import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { conferenceConfig, conferenceFaqs } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function ContactFaqPage() {
  const { institution, venue } = conferenceConfig;
  const [openFaqId, setOpenFaqId] = useState<string | null>(conferenceFaqs[0]?.id ?? null);

  return (
    <>
      <PageMeta
        title="Contact & FAQ"
        description="Official contact details, conference secretariat information, and frequently asked questions for ImCReTE 2027 at TAE Pune."
      />
      <PageHeader
        title="Contact and frequently asked questions"
        subtitle="Reach the host institution or browse answers on submissions, registration, and travel."
        breadcrumbs={[{ label: 'Contact & FAQ' }]}
      />

      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details */}
          <aside className="lg:col-span-5 min-w-0 lg:sticky lg:top-24">
            <div className="border border-border rounded-md p-6 sm:p-8 bg-surface space-y-6">
              <h2 className="font-display text-xl font-bold text-secondary pb-3 border-b border-border">
                Institutional contact
              </h2>

              <dl className="divide-y divide-border text-sm text-text-muted">
                <div className="pb-4 space-y-1">
                  <dt className="text-xs font-semibold text-text-subtle">Address</dt>
                  <dd className="leading-relaxed">
                    <span className="font-semibold text-secondary block">
                      {venue.institutionName}
                    </span>
                    {venue.trustName}
                    <br />
                    {venue.addressLine1}, {venue.addressLine2}
                    <br />
                    {venue.cityStatePin}, {venue.country}
                  </dd>
                </div>

                <div className="py-4 space-y-1">
                  <dt className="text-xs font-semibold text-text-subtle">Telephone</dt>
                  <dd className="space-y-1 tabular-nums">
                    {institution.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, '')}`}
                        className="block font-medium text-secondary hover:text-primary transition-colors"
                      >
                        {num}
                      </a>
                    ))}
                  </dd>
                </div>

                <div className="pt-4 space-y-1.5">
                  <dt className="text-xs font-semibold text-text-subtle">Official email</dt>
                  <dd className="space-y-1 min-w-0">
                    <p className="break-all">
                      Principal:{' '}
                      <a
                        href={`mailto:${institution.principalEmail}`}
                        className="text-primary font-medium hover:underline"
                      >
                        {institution.principalEmail}
                      </a>
                    </p>
                    <p className="break-all">
                      Office:{' '}
                      <a
                        href={`mailto:${institution.officeEmail}`}
                        className="text-primary font-medium hover:underline"
                      >
                        {institution.officeEmail}
                      </a>
                    </p>
                    <p className="text-xs text-text-subtle pt-1">
                      {institution.conferenceEmailStatus}.
                    </p>
                  </dd>
                </div>
              </dl>

              <a
                href={institution.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-md bg-secondary hover:bg-secondary-light text-white text-sm font-semibold"
              >
                <span>Visit kjei.edu.in/trinityacademy</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>

          {/* Ruled Editorial FAQ Accordion */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            <h2 className="section-heading text-secondary pb-3 border-b border-border">
              Frequently asked questions
            </h2>

            <div className="divide-y divide-border-strong/70 border-b border-border-strong/70">
              {conferenceFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-answer`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    >
                      <span className="font-display text-base sm:text-[1.0625rem] font-semibold text-secondary group-hover:text-primary transition-colors">
                        {faq.question}
                      </span>
                      <span className="text-primary shrink-0" aria-hidden="true">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <div
                      id={`${faq.id}-answer`}
                      className="accordion-panel"
                      data-open={isOpen}
                    >
                      <div>
                        <p className="pb-5 pr-8 text-sm sm:text-[0.95rem] text-text-muted leading-relaxed max-w-[64ch]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
