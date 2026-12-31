import { AlertCircle, CreditCard, Info, ShieldCheck } from 'lucide-react';
import { registrationUrl, conferenceConfig, registrationCategories } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function RegistrationPage() {
  const { registrationPortal } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Registration & Fees"
        description="Registration categories, fee schedule, eligibility, and policies for ImCReTE 2027 at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        eyebrow="Authors & Delegates"
        title="Registration & Fees"
        subtitle="Review proposed fee categories and verify registration portal status before making any payment."
        breadcrumbs={[{ label: 'Authors' }, { label: 'Registration & Fees' }]}
      />

      <div className="container-page py-[var(--space-section-sm)] space-y-12">
        <section className="border border-primary/25 border-l-2 border-l-primary rounded-[3px] p-6 sm:p-8 bg-primary-tint flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-primary">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              <span>{registrationUrl ? 'Registration Open' : 'Registration Not Yet Open'}</span>
            </div>
            <h2 className="section-heading text-secondary">{registrationPortal.platformName}</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              {registrationUrl
                ? 'Use the registration portal to complete your enrollment.'
                : registrationPortal.unavailableReason}
            </p>
          </div>

          {registrationUrl ? (
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center px-6 py-3.5 rounded-[3px] bg-primary hover:bg-primary-dark text-white text-sm font-semibold shrink-0"
            >
              Register Now
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center px-5 py-3 rounded-[3px] bg-white border border-border-strong text-text-subtle text-sm font-semibold cursor-not-allowed shrink-0"
            >
              Registration Not Yet Available
            </button>
          )}
        </section>

        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5">
              <h2 className="section-heading">Registration Categories &amp; Fee Structure</h2>
              <p className="text-sm sm:text-base text-text-muted">
                Proposed fees are listed for committee review only. No payment collection is active.
              </p>
            </div>
            <span className="self-start sm:self-auto text-[11px] font-semibold uppercase tracking-[0.07em] text-accent-ink border border-accent-ink/30 bg-accent-tint px-2.5 py-1 rounded-[2px]">
              Proposed · Pending Approval
            </span>
          </div>

          <div className="border border-border-strong/70 rounded-[3px] overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[440px]">
                <thead>
                  <tr className="bg-secondary text-white text-[11px] uppercase tracking-[0.07em] font-semibold">
                    <th className="py-4 px-5 sm:px-6">Category</th>
                    <th className="py-4 px-5 sm:px-6">Maximum Authors</th>
                    <th className="py-4 px-5 sm:px-6 text-right">Proposed Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {registrationCategories.map((cat) => (
                    <tr key={cat.id}>
                      <td className="py-4 sm:py-5 px-5 sm:px-6 font-display text-base font-semibold text-secondary">
                        {cat.category}
                      </td>
                      <td className="py-4 sm:py-5 px-5 sm:px-6 text-text-muted tabular-nums">
                        Up to {cat.maximumAuthors}
                      </td>
                      <td className="py-4 sm:py-5 px-5 sm:px-6 text-right font-display text-lg font-semibold text-secondary tabular-nums whitespace-nowrap">
                        {cat.proposedFee}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: CreditCard,
              title: 'Payment Instructions',
              text: 'Follow only the payment instructions issued by the organizers. Avoid sending funds to unverified third-party links.',
            },
            {
              icon: ShieldCheck,
              title: 'Registration Policies',
              text: 'Registration requirements and eligibility rules are awaiting committee confirmation.',
            },
            {
              icon: Info,
              title: 'Refund & Cancellation Policy',
              text: 'Refund and cancellation terms have not been supplied. They will be published with the approved fee schedule.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="border border-border-strong/60 rounded-[3px] p-6 bg-surface space-y-2.5"
            >
              <div className="w-10 h-10 rounded-[3px] bg-white border border-border text-primary grid place-items-center">
                <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-secondary pt-1">{title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
