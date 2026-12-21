import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  GitBranch,
  ShieldAlert,
} from 'lucide-react';
import { submissionUrl, submissionDeadline, tracksConfirmed, conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function CallForPapersPage() {
  const { submissionPortal, dates, participationMode } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Call for Papers"
        description={`Call for Papers for ${conferenceConfig.shortName} (${dates.displayText}) at Trinity Academy of Engineering, Pune.`}
      />
      <PageHeader
        title="Call for Papers"
        subtitle="We welcome original, unpublished papers from researchers, students and practising engineers."
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Call for Papers' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 min-w-0 space-y-8">
            <section className="space-y-3">
              <h2 className="section-heading text-secondary">
                What to submit
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                Original research contributions are invited from faculty, researchers, industry
                professionals, and students across computing, electronics, mechanical, civil,
                applied science, and interdisciplinary engineering domains.
                {conferenceConfig.theme && <> Conference theme: {conferenceConfig.theme}</>}
              </p>
              {!tracksConfirmed && (
                <p className="text-sm text-text-subtle">
                  The research areas below are proposed and remain subject to client approval.
                </p>
              )}
              <ul className="space-y-2 text-sm text-text-muted pt-1">
                {[
                  'Computer Science, IT, AI/ML, Data Science, Computer Applications, and Cybersecurity',
                  'Electronics, Communication, Instrumentation, VLSI, and Embedded Systems',
                  'Mechanical, Mechatronics, Robotics, Automation, Production, Automobile, and Thermal Engineering',
                  'Civil, Environmental, and Geotechnical Engineering',
                  'Applied Science, Sustainability, and Interdisciplinary Research',
                ].map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{area}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border border-border rounded-lg p-5 bg-surface space-y-2">
              <h2 className="section-heading text-secondary">Submission Requirements</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Accepted paper types, page limits, and formatting requirements have not been
                provided. These details will be added when the official Call for Papers is approved.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="section-heading text-secondary flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" aria-hidden="true" />
                Originality &amp; Manuscript Preparation
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Originality, similarity review, ethics, and author obligations will be specified
                in the approved submission guidelines.
              </p>
            </section>

            <section className="border border-border rounded-lg p-5 bg-surface space-y-2">
              <h2 className="section-heading text-secondary flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-primary" aria-hidden="true" />
                Review Process
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Review stages and decision procedures have not been confirmed. No peer-review
                process is described here until the organizers approve those details.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-32">
            <div className="border border-border rounded-lg p-5 bg-surface space-y-4">
              <h2 className="font-display text-lg font-bold text-secondary">Submission Summary</h2>
              <dl className="space-y-3 text-sm">
                <div className="border-b border-border pb-2.5">
                  <dt className="text-xs text-text-subtle">Conference Dates</dt>
                  <dd className="font-semibold text-secondary mt-0.5">
                    {dates.displayText} ({dates.daysText})
                  </dd>
                </div>
                <div className="border-b border-border pb-2.5">
                  <dt className="text-xs text-text-subtle">Participation Mode</dt>
                  <dd className="font-semibold text-secondary mt-0.5">
                    {participationMode.displayText} ({participationMode.detailText})
                  </dd>
                </div>
                <div className="border-b border-border pb-2.5">
                  <dt className="text-xs text-text-subtle">Submission Deadline</dt>
                  <dd className="font-semibold text-primary mt-0.5">{submissionDeadline}</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-subtle">Submission Platform</dt>
                  <dd className="font-semibold text-secondary mt-0.5">
                    {submissionPortal.platformName}
                  </dd>
                </div>
              </dl>

              {submissionUrl ? (
                <a
                  href={submissionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Open Submission Portal</span>
                </a>
              ) : (
                <div className="rounded-md bg-white border border-border p-3.5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Portal Opening Soon</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {submissionPortal.unavailableReason}
                  </p>
                  <Link
                    to="/paper-submission"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:text-primary"
                  >
                    <span>Paper Submission Page</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}

              <div className="pt-2 space-y-2">
                <Link
                  to="/tracks"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-xs font-semibold text-secondary"
                >
                  <span>{tracksConfirmed ? 'Explore Research Tracks' : 'Explore Indicative Domains'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/author-guidelines"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-xs font-semibold text-secondary"
                >
                  <span>Author Guidelines</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/downloads"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-xs font-semibold text-secondary"
                >
                  <span>Templates &amp; Downloads</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
