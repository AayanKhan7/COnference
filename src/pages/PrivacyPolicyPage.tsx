import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Privacy policy for the TECHTONIC 2027 conference portal hosted by Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        subtitle="Information practices for visitors, authors, and participants of TECHTONIC 2027."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl space-y-6 text-sm sm:text-base text-text-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-secondary">
              1. Informational Portal Scope
            </h2>
            <p>
              This portal provides official conference information for {conferenceConfig.shortName},
              hosted by {conferenceConfig.venue.institutionName} under{' '}
              {conferenceConfig.venue.trustName}, Pune. No tracking cookies or personal account
              registrations are collected by browsing this informational site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-secondary">
              2. Submission &amp; Registration Platforms
            </h2>
            <p>
              When online manuscript submission or registration portals are activated, submitted
              author details are processed strictly for academic peer review, event administration,
              and proceedings publication.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-secondary">
              3. Data Inquiries
            </h2>
            <p>
              Inquiries regarding institutional data handling may be directed to{' '}
              <a
                href={`mailto:${conferenceConfig.institution.officeEmail}`}
                className="text-primary font-medium hover:underline"
              >
                {conferenceConfig.institution.officeEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
