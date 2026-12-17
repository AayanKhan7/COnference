import { AlertCircle, CreditCard, Info, ShieldCheck } from 'lucide-react';
import { conferenceConfig, registrationCategories } from '../config/conference';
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
        eyebrow="Author & Delegate Enrollment"
        title="Registration & Fees"
        subtitle="Registration categories, fee schedule status, hybrid participation notes, and refund policies for ImCReTE 2027."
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
                {registrationPortal.available
                  ? 'Registration Open'
                  : 'Registration Not Yet Open'}
              </span>
            </div>
            <h2 className="font-display text-xl font-bold text-secondary">
              {registrationPortal.platformName}
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {registrationPortal.unavailableReason}
            </p>
          </div>

          {registrationPortal.available && registrationPortal.url ? (
            <a
              href={registrationPortal.url}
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
              Registration Closed / Upcoming
            </button>
          )}
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
              Registration Categories &amp; Fee Structure
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Fee amounts are configurable and will be announced following official approval.
            </p>
          </div>

          <div className="border border-border rounded-lg overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-secondary text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-4 font-semibold">Category</th>
                    <th className="py-3.5 px-4 font-semibold">Eligibility</th>
                    <th className="py-3.5 px-4 font-semibold">Early Bird (INR)</th>
                    <th className="py-3.5 px-4 font-semibold">Regular (INR)</th>
                    <th className="py-3.5 px-4 font-semibold">International (USD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {registrationCategories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-surface/60 transition-colors">
                      <td className="py-4 px-4 font-semibold text-secondary whitespace-nowrap">
                        {cat.category}
                      </td>
                      <td className="py-4 px-4 text-text-muted text-xs sm:text-sm">
                        {cat.eligibility}
                      </td>
                      <td className="py-4 px-4 text-text-subtle tabular-nums whitespace-nowrap">
                        {cat.earlyBirdINR}
                      </td>
                      <td className="py-4 px-4 text-text-subtle tabular-nums whitespace-nowrap">
                        {cat.regularINR}
                      </td>
                      <td className="py-4 px-4 text-text-subtle tabular-nums whitespace-nowrap">
                        {cat.internationalUSD}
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
              Verified institutional bank transfer or official payment instructions will be published
              here when registration opens. Avoid sending funds to unverified third-party links.
            </p>
          </div>

          <div className="border border-border rounded-lg p-5 bg-white space-y-2">
            <ShieldCheck className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Registration Policies
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              At least one author per accepted paper must complete full registration before the final
              registration deadline. Student delegates must provide valid institutional ID proof.
            </p>
          </div>

          <div className="border border-border rounded-lg p-5 bg-white space-y-2">
            <Info className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Refund &amp; Cancellation Policy
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Registration fees are non-refundable once camera-ready files are processed for
              proceedings. Full cancellation terms will accompany the final fee schedule.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
