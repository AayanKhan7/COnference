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
        breadcrumbs={[{ label: 'Authors' }, { label: 'Registration & Fees' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-12">
        <section className="border border-primary/25 rounded-md p-6 sm:p-8 bg-primary-tint/55 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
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
              className="btn-press inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold shrink-0"
            >
              Register Now
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-white border border-border text-text-subtle text-sm font-semibold cursor-not-allowed shrink-0"
            >
              Registration Not Yet Available
            </button>
          )}
        </section>

        <section className="space-y-5">
          <div className="space-y-1.5">
            <h2 className="section-heading">
              Registration Categories &amp; Fee Structure
            </h2>
            <p className="text-sm sm:text-base text-text-muted">
              Proposed registration fees are shown for committee review and require approval. No
              payment collection is enabled.
            </p>
          </div>

          <div className="border border-border rounded-md overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[440px]">
                <thead>
                  <tr className="bg-secondary text-white text-xs font-semibold">
                    <th className="py-4 px-5 sm:px-6">Category</th>
                    <th className="py-4 px-5 sm:px-6">Maximum Authors</th>
                    <th className="py-4 px-5 sm:px-6">Proposed Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {registrationCategories.map((cat) => (
                    <tr key={cat.id}>
                      <td className="py-4 px-5 sm:px-6 font-semibold text-secondary">
                        {cat.category}
                      </td>
                      <td className="py-4 px-5 sm:px-6 text-text-muted tabular-nums">
                        Up to {cat.maximumAuthors}
                      </td>
                      <td className="py-4 px-5 sm:px-6 font-semibold text-secondary tabular-nums whitespace-nowrap">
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
              className="border border-border rounded-md p-6 bg-surface space-y-2.5"
            >
              <div className="w-10 h-10 rounded-md bg-white border border-border text-primary grid place-items-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-secondary pt-1">{title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
