import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  GitBranch,
  ShieldAlert,
} from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function CallForPapersPage() {
  const { submissionPortal, dates, participationMode, organizers } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Call for Papers"
        description={`Call for Papers for ${conferenceConfig.shortName} (${dates.displayText}) at Trinity Academy of Engineering, Pune.`}
      />
      <PageHeader
        eyebrow="Author Invitation"
        title={`Call for Papers — ${conferenceConfig.shortName}`}
        subtitle={`Submit original multidisciplinary research for the 4th edition (${dates.displayText}, ${participationMode.displayText}), jointly organized by ${organizers}.`}
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Call for Papers' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 min-w-0 space-y-8">
            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
                Invitation to Researchers &amp; Academicians
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                {conferenceConfig.venue.institutionName} invites original, unpublished full
                manuscripts for <strong>{conferenceConfig.shortName}</strong> (
                {conferenceConfig.fullTitle}). Official conference theme and confirmed research
                tracks will be released shortly; authors may review indicative multidisciplinary
                domains in the meantime.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-secondary">
                Eligible Submission Categories
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Full Research Papers',
                    desc: 'Complete theoretical, empirical, or experimental engineering studies.',
                  },
                  {
                    title: 'Applied & Industry Case Studies',
                    desc: 'Real-world deployments, architectural evaluations, and industrial engineering solutions.',
                  },
                  {
                    title: 'Systematic Technical Reviews',
                    desc: 'Rigorous comparative analyses synthesizing emerging methods and open challenges.',
                  },
                  {
                    title: 'Multidisciplinary Innovations',
                    desc: 'Cross-departmental research integrating computing, hardware, and core engineering.',
                  },
                ].map((cat) => (
                  <div
                    key={cat.title}
                    className="border border-border rounded-lg p-4 bg-surface space-y-1.5"
                  >
                    <h3 className="font-display text-sm font-bold text-secondary">{cat.title}</h3>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">{cat.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-secondary flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" aria-hidden="true" />
                Originality &amp; Manuscript Preparation
              </h2>
              <ul className="space-y-2.5 text-sm text-text-muted">
                {[
                  'Manuscripts must be written in clear academic English and formatted using the official conference template once published.',
                  'All submissions undergo similarity screening prior to review; high similarity or duplicate submissions are rejected.',
                  'Figures, tables, and equations must be sharp, sequentially numbered, and properly cited.',
                  'At least one author of each accepted manuscript must register and present (online or offline in Hybrid Mode).',
                ].map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-xl font-bold text-secondary flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-primary" aria-hidden="true" />
                Peer-Review Workflow
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {[
                  { step: '01', title: 'Screening', text: 'Scope alignment, formatting, and similarity check.' },
                  { step: '02', title: 'Peer Review', text: 'Technical evaluation by domain reviewers.' },
                  { step: '03', title: 'Decision', text: 'Acceptance, revision, or decline notification.' },
                  { step: '04', title: 'Camera-Ready', text: 'Final revised manuscript & author registration.' },
                ].map((item) => (
                  <div key={item.step} className="border border-border rounded-lg p-4 bg-white">
                    <span className="text-xs font-bold text-primary tabular-nums">
                      Step {item.step}
                    </span>
                    <h3 className="font-display text-sm font-bold text-secondary mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-28">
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
                  <dd className="font-semibold text-primary mt-0.5">To be announced</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-subtle">Submission Platform</dt>
                  <dd className="font-semibold text-secondary mt-0.5">
                    {submissionPortal.platformName}
                  </dd>
                </div>
              </dl>

              {submissionPortal.available && submissionPortal.url ? (
                <a
                  href={submissionPortal.url}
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
                  <span>Explore Indicative Domains</span>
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
