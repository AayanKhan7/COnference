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
        title="Registration & Fees"
        subtitle="Review proposed fee categories and check whether registration is available."
        breadcrumbs={[
          { label: 'Authors' },
          { label: 'Registration & Fees' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <section className="border border-border border-l-4 border-l-primary rounded-lg p-6 bg-surface flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              <span>
                {registrationUrl
                  ? 'Registration Open'
                  : 'Registration Not Yet Open'}
              </span>
            </div>
            <h2 className="section-heading text-secondary">
              {registrationPortal.platformName}
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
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
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold shrink-0"
            >
              Register Now
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-border text-text-subtle text-sm font-semibold cursor-not-allowed shrink-0"
            >
              Registration Not Yet Available
            </button>
          )}
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="section-heading text-secondary">
              Registration Categories &amp; Fee Structure
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Proposed registration fees are shown for client review and require approval. No
              payment collection is enabled.
            </p>
          </div>

          <div className="border border-border rounded-lg overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[420px]">
                <thead>
                  <tr className="bg-secondary text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-semibold">Category</th>
                    <th className="py-3.5 px-4 font-semibold">Maximum Authors</th>
                    <th className="py-3.5 px-4 font-semibold">Proposed Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {registrationCategories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-surface/60 transition-colors">
                      <td className="py-4 px-4 font-semibold text-secondary">
                        {cat.category}
                      </td>
                      <td className="py-4 px-4 text-text-muted tabular-nums">
                        Up to {cat.maximumAuthors}
                      </td>
                      <td className="py-4 px-4 text-text-subtle tabular-nums whitespace-nowrap">
                        {cat.proposedFee}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="border border-border rounded-lg p-5 bg-white space-y-2">
            <CreditCard className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Payment Instructions
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Follow only the payment instructions issued by the organizers. Avoid sending
              funds to unverified third-party links.
            </p>
          </div>

          <div className="border border-border rounded-lg p-5 bg-white space-y-2">
            <ShieldCheck className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Registration Policies
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Registration requirements and eligibility rules are awaiting client confirmation.
            </p>
          </div>

          <div className="border border-border rounded-lg p-5 bg-white space-y-2">
            <Info className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Refund &amp; Cancellation Policy
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Refund and cancellation terms have not been supplied. They will be published with the
              approved fee schedule.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
