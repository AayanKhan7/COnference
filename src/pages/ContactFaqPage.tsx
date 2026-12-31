import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { conferenceConfig, conferenceFaqs } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function ContactFaqPage() {
  const { institution, venue } = conferenceConfig;
  const [openFaqId, setOpenFaqId] = useState<string | null>(conferenceFaqs[0]?.id ?? null);

  const mid = Math.ceil(conferenceFaqs.length / 2);
  const leftFaqs = conferenceFaqs.slice(0, mid);
  const rightFaqs = conferenceFaqs.slice(mid);

  const renderFaqList = (items: typeof conferenceFaqs) => (
    <div className="divide-y divide-border-strong/70 border-y border-border-strong/70">
      {items.map((faq) => {
        const isOpen = openFaqId === faq.id;
        return (
          <div key={faq.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${faq.id}-answer`}
              onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
              className="w-full py-5 flex items-start justify-between gap-4 text-left group min-h-[44px]"
            >
              <span className="font-display text-base sm:text-[1.08rem] font-semibold text-secondary group-hover:text-primary transition-colors leading-snug">
                {faq.question}
              </span>
              <span className="text-primary shrink-0 pt-1" aria-hidden="true">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            <div id={`${faq.id}-answer`} className="accordion-panel" data-open={isOpen}>
              <div>
                <p className="pb-5 pr-6 text-sm sm:text-[0.95rem] text-text-muted leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <PageMeta
        title="Contact & FAQ"
        description="Official contact details, conference secretariat information, and frequently asked questions for ImCReTE 2027 at TAE Pune."
      />
      <PageHeader
        eyebrow="Secretariat"
        title="Contact & Frequently Asked Questions"
        subtitle="Reach the host institution or browse answers on submissions, registration, and travel."
        breadcrumbs={[{ label: 'Contact & FAQ' }]}
      />

      <div className="container-page py-[var(--space-section-sm)] space-y-14">
        {/* Top Secretariat Contact Dossier */}
        <section className="bg-white border border-border-strong/70 rounded-[3px] p-6 sm:p-9">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                Host Institution
              </p>
              <h2 className="section-heading text-secondary">{venue.institutionName}</h2>
            </div>
            <a
              href={institution.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[3px] bg-secondary hover:bg-secondary-light text-white text-sm font-semibold shrink-0"
            >
              <span>kjei.edu.in/trinityacademy</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-text-muted">
            <div className="space-y-1.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.07em] text-text-subtle">
                Address
              </dt>
              <dd className="leading-relaxed">
                {venue.trustName}
                <br />
                {venue.addressLine1}, {venue.addressLine2}
                <br />
                {venue.cityStatePin}, {venue.country}
              </dd>
            </div>

            <div className="space-y-1.5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.07em] text-text-subtle">
                Telephone
              </dt>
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

            <div className="space-y-1.5 min-w-0">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.07em] text-text-subtle">
                Official Email
              </dt>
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
        </section>

        {/* Dual-Column Editorial FAQ */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="editorial-index">Quick Answers</p>
            <h2 className="section-heading text-secondary">Frequently asked questions</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-6 items-start">
            {renderFaqList(leftFaqs)}
            {renderFaqList(rightFaqs)}
          </div>
        </section>
      </div>
    </>
  );
}
