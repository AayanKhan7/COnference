import { useState } from 'react';
import { ArrowUpRight, ChevronDown, HelpCircle, Mail, MapPin, Phone } from 'lucide-react';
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
        description="Official contact details, conference secretariat information, and frequently asked questions for TECHTONIC 2027 at TAE Pune."
      />
      <PageHeader
        eyebrow="Support & Inquiries"
        title="Contact & Frequently Asked Questions"
        subtitle="Official institutional communication channels and answers to common questions from prospective authors and delegates."
        breadcrumbs={[{ label: 'Contact & FAQ' }]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <div className="border border-border rounded-lg p-6 bg-white space-y-5">
              <h2 className="font-display text-xl font-bold text-secondary">
                Institutional Contact
              </h2>

              <div className="space-y-4 text-sm text-text-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-secondary">{venue.institutionName}</p>
                    <p className="mt-0.5 leading-relaxed">
                      {venue.trustName}
                      <br />
                      {venue.addressLine1}, {venue.addressLine2}
                      <br />
                      {venue.cityStatePin}, {venue.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-secondary">Telephone</p>
                    <p className="mt-0.5">{institution.phones.join(' / ')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 min-w-0">
                    <p className="font-semibold text-secondary">Official Email</p>
                    <p className="break-all">
                      Principal Office:{' '}
                      <a
                        href={`mailto:${institution.principalEmail}`}
                        className="text-primary font-medium hover:underline"
                      >
                        {institution.principalEmail}
                      </a>
                    </p>
                    <p className="break-all">
                      Administrative Office:{' '}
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
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <a
                  href={institution.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-secondary hover:bg-secondary-light text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Visit kjei.edu.in/trinityacademy</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" aria-hidden="true" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {conferenceFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border rounded-lg bg-white transition-colors ${
                      isOpen ? 'border-primary/50' : 'border-border'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-answer`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-sm sm:text-base font-bold text-secondary">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-text-subtle shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-primary' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`${faq.id}-answer`}
                        className="px-5 pb-4 pt-2 border-t border-border bg-surface/60 text-sm text-text-muted leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    )}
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
