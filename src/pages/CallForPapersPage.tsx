import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, FileText } from 'lucide-react';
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
        eyebrow="Call for Submissions"
        title="Call for Papers"
        subtitle="Original, unpublished contributions are invited from researchers, students, and practising engineers."
        breadcrumbs={[{ label: 'Program' }, { label: 'Call for Papers' }]}
      />

      <div className="container-page py-[var(--space-section-sm)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-8 min-w-0 space-y-10">
            <section className="space-y-4">
              <h2 className="section-heading text-secondary pb-3 border-b border-border">
                What to submit
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
                Original research contributions are invited from faculty, researchers, industry
                professionals, and students across computing, electronics, mechanical, civil,
                applied science, and interdisciplinary engineering domains.
                {conferenceConfig.theme && <> Conference theme: {conferenceConfig.theme}</>}
              </p>
              {!tracksConfirmed && (
                <p className="text-sm text-text-subtle">
                  The research areas below are proposed and remain subject to committee approval.
                </p>
              )}
              <ul className="divide-y divide-border border-y border-border">
                {[
                  'Computer Science, IT, AI/ML, Data Science, Computer Applications, and Cybersecurity',
                  'Electronics, Communication, Instrumentation, VLSI, and Embedded Systems',
                  'Mechanical, Mechatronics, Robotics, Automation, Production, Automobile, and Thermal Engineering',
                  'Civil, Environmental, and Geotechnical Engineering',
                  'Applied Science, Sustainability, and Interdisciplinary Research',
                ].map((area) => (
                  <li
                    key={area}
                    className="py-3.5 text-sm sm:text-[0.95rem] text-secondary leading-relaxed flex items-baseline gap-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 translate-y-[-1px]" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2.5 pb-8 border-b border-border">
              <h2 className="font-display text-xl font-bold text-secondary">
                Submission requirements
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
                Accepted paper categories, page limits, and formatting guidelines will be published
                here once finalized by the organizing committee.
              </p>
            </section>

            <section className="space-y-2.5 pb-8 border-b border-border">
              <h2 className="font-display text-xl font-bold text-secondary">
                Originality and manuscript preparation
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
                Originality, similarity review, ethics, and author obligations will be specified
                in the approved submission guidelines.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-display text-xl font-bold text-secondary">
                Review process
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
                Review stages and decision procedures are pending committee confirmation and will
                be posted ahead of submissions opening.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-24">
            <div className="border border-border-strong/70 rounded-[3px] p-6 sm:p-7 bg-white space-y-5">
              <h2 className="font-display text-lg font-bold text-secondary pb-3 border-b border-border">
                Submission summary
              </h2>
              <dl className="divide-y divide-border text-sm">
                <div className="pb-3">
                  <dt className="text-xs text-text-subtle">Conference dates</dt>
                  <dd className="font-semibold text-secondary mt-0.5 tabular-nums">
                    {dates.displayText} ({dates.daysText})
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-text-subtle">Participation mode</dt>
                  <dd className="font-semibold text-secondary mt-0.5">
                    {participationMode.displayText} ({participationMode.detailText})
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-text-subtle">Proposed submission deadline</dt>
                  <dd className="font-bold text-primary mt-0.5 tabular-nums">{submissionDeadline}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs text-text-subtle">Platform</dt>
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
                  className="btn-press w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Open Submission Portal</span>
                </a>
              ) : (
                <div className="border border-border bg-white rounded-md p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Portal opening soon</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {submissionPortal.unavailableReason}
                  </p>
                  <Link
                    to="/paper-submission"
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:text-primary pt-1"
                  >
                    <span>Paper submission details</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}

              <nav aria-label="Related author links" className="divide-y divide-border border-t border-border">
                {[
                  [
                    tracksConfirmed ? 'Explore research tracks' : 'Explore indicative domains',
                    '/tracks',
                  ],
                  ['Author guidelines', '/author-guidelines'],
                  ['Templates and downloads', '/downloads'],
                ].map(([label, to]) => (
                  <Link
                    key={to}
                    to={to}
                    className="group flex items-center justify-between py-3 text-sm font-semibold text-secondary hover:text-primary transition-colors"
                  >
                    <span>{label}</span>
                    <ArrowRight
                      className="w-4 h-4 text-text-subtle group-hover:text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
