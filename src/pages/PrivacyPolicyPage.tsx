import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Privacy policy for the ImCReTE 2027 conference portal hosted by Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        title="Privacy Policy"
        subtitle="Information practices for visitors, authors, and participants of ImCReTE 2027."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <div className="container-wide py-12 lg:py-16">
        <div className="max-w-3xl space-y-6 text-sm sm:text-base text-text-muted leading-relaxed">
          {[
            {
              title: '1. Informational Portal Scope',
              body: `This portal provides official conference information for ${conferenceConfig.shortName}, hosted by ${conferenceConfig.venue.institutionName} under ${conferenceConfig.venue.trustName}, Pune. No tracking cookies or personal account registrations are collected by browsing this informational site.`,
            },
            {
              title: '2. Submission & Registration Platforms',
              body: 'When online manuscript submission or registration portals are activated, submitted author details are processed strictly for academic peer review, event administration, and proceedings publication.',
            },
          ].map(({ title, body }) => (
            <section key={title} className="rounded-md border border-border bg-white p-6 space-y-2.5">
              <h2 className="font-display text-xl font-bold text-secondary">{title}</h2>
              <p>{body}</p>
            </section>
          ))}

          <section className="rounded-md border border-border bg-white p-6 space-y-2.5">
            <h2 className="font-display text-xl font-bold text-secondary">3. Data Inquiries</h2>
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
