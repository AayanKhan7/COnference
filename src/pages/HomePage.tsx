import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  FileDown,
  FileText,
  Info,
  MapPin,
  Mic2,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  conferenceConfig,
  conferenceLeadership,
  importantDates,
  keynoteSpeakers,
  previousEditions,
  researchTracks,
} from '../config/conference';
import { AnnouncementsBar } from '../components/AnnouncementsBar';
import { CountdownStrip } from '../components/CountdownStrip';
import { ImportantDatesTimeline } from '../components/ImportantDatesTimeline';
import { PageMeta } from '../components/PageMeta';
import { TrackIcon } from '../components/TrackIcon';

export function HomePage() {
  const [brochureNotice, setBrochureNotice] = useState(false);

  const { venue, institution, brochure, submissionPortal, proposedAssociations, organizers } =
    conferenceConfig;
  const previewTracks = researchTracks.slice(0, 6);
  const leaders = conferenceLeadership[0]?.members ?? [];

  return (
    <>
      <PageMeta
        title="Home"
        description={`${conferenceConfig.shortName} — ${conferenceConfig.fullTitle} (${conferenceConfig.dates.displayText}, ${conferenceConfig.participationMode.displayText}) hosted by ${venue.institutionName}.`}
        includeEventSchema
      />

      {/* 1. HERO SECTION — Typographic ImCReTE 2027 Identity + TAE Institutional Framing */}
      <section className="relative bg-white bg-engineering-grid border-b border-border overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Typographic Masthead */}
            <div className="lg:col-span-7 min-w-0 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center px-2.5 py-1 rounded bg-primary-tint border border-primary/20 text-[11px] font-bold uppercase tracking-wider text-primary">
                  {conferenceConfig.edition}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded bg-surface border border-border text-[11px] font-semibold text-secondary">
                  {conferenceConfig.dates.displayText} &bull; {conferenceConfig.participationMode.displayText}
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-medium text-text-subtle">
                  Jointly organized by <span className="text-secondary font-semibold">{organizers}</span>
                </p>

                {/* Pure Typographic Wordmark — No Invented Conference Logo */}
                <h1 className="font-display text-[36px] sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.03em] text-secondary leading-[1.03]">
                  ImCReTE <span className="text-primary">2027</span>
                </h1>

                <div className="flex items-center gap-2.5 pt-0.5" aria-hidden="true">
                  <span className="w-10 h-[2px] bg-primary" />
                  <span className="w-4 h-[2px] bg-accent" />
                </div>

                <p className="font-display text-lg sm:text-xl lg:text-[23px] font-semibold text-text leading-snug max-w-2xl">
                  {conferenceConfig.fullTitle}
                </p>

                {conferenceConfig.theme ? (
                  <p className="text-sm sm:text-base font-semibold text-primary">
                    Theme: {conferenceConfig.theme}
                  </p>
                ) : (
                  <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-xl">
                    Convening international researchers, faculty, and industry practitioners for
                    the fourth edition at Trinity Academy of Engineering, Pune in Hybrid Mode
                    (online and offline participation).
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
                <Link
                  to="/paper-submission"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Research Paper</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    if (brochure.available && brochure.url) {
                      window.open(brochure.url, '_blank', 'noopener,noreferrer');
                    } else {
                      setBrochureNotice((prev) => !prev);
                    }
                  }}
                  aria-expanded={brochureNotice}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border-strong bg-white hover:bg-surface text-secondary text-sm font-semibold transition-colors"
                >
                  <FileDown className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>
                    {brochure.available ? 'Download Conference Brochure' : 'Brochure (TBA)'}
                  </span>
                </button>

                <Link
                  to="/organizing-committee"
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 text-sm font-semibold text-secondary hover:text-primary transition-colors"
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Leadership &amp; Committee</span>
                </Link>
              </div>

              {brochureNotice && !brochure.available && (
                <div
                  role="status"
                  className="max-w-xl bg-surface border border-border border-l-4 border-l-primary rounded-md p-3.5 text-xs sm:text-sm text-text-muted flex items-start gap-2.5"
                >
                  <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{brochure.unavailableReason}</span>
                </div>
              )}

              {/* Proposed Associations Strip */}
              <div className="pt-2 border-t border-border/80 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-text-muted">
                <span className="font-semibold uppercase tracking-wider text-secondary">
                  Proposed Associations:
                </span>
                {proposedAssociations.map((assoc) => (
                  <span
                    key={assoc.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-surface border border-border text-xs font-medium text-secondary"
                  >
                    <span>
                      {assoc.name}, {assoc.locationOrScope}
                    </span>
                    <span className="text-[10px] font-semibold text-primary uppercase">
                      (Proposed)
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Framed Campus & Institutional Recognition Card */}
            <div className="lg:col-span-5 min-w-0">
              <div className="border border-border rounded-lg overflow-hidden bg-white shadow-xs">
                <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
                <div className="relative aspect-[16/10] bg-surface">
                  <img
                    src="/images/banner1.jpg"
                    alt="Trinity Academy of Engineering campus nestled against Bopdev Ghat hills in Pune"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-secondary/90 via-secondary/45 to-transparent px-4 py-3">
                    <p className="text-xs font-medium text-white">
                      {venue.institutionName} &bull; Bopdev Ghat, Pune
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 bg-surface border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-text-subtle">
                      Host Recognition
                    </p>
                    <p className="text-xs font-semibold text-secondary mt-0.5">
                      {institution.naacGrade} &bull; SPPU &bull; DTE: {institution.dteCode}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <img
                      src="/images/naac-logo.png"
                      alt="NAAC A+ Accredited"
                      className="h-7 sm:h-8 w-auto object-contain"
                    />
                    <img
                      src="/images/sppu.png"
                      alt="Savitribai Phule Pune University"
                      className="h-7 sm:h-8 w-auto object-contain"
                    />
                    <img
                      src="/images/aicte.jpg"
                      alt="AICTE Approved"
                      className="h-6 sm:h-7 w-auto object-contain rounded-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EVENT INFO & LIVE IST COUNTDOWN TO 2ND APRIL 2027 */}
      <CountdownStrip />

      {/* 3. ANNOUNCEMENTS BAR */}
      <AnnouncementsBar />

      {/* 4. ABOUT & ORGANIZERS PREVIEW */}
      <section className="py-12 sm:py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  4th Edition &bull; Host &amp; Organizers
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Multidisciplinary Research, Technology &amp; Engineering
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                ImCReTE 2027 is jointly organized by the{' '}
                <strong>Department of Computer Engineering</strong> and the{' '}
                <strong>Research &amp; Development (R&amp;D) Cell</strong> at{' '}
                {venue.institutionName} ({venue.trustName}). Scheduled for{' '}
                <strong>2nd &amp; 3rd April 2027</strong> in <strong>Hybrid Mode</strong>, the
                conference supports both on-campus and virtual participation.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/about-conference"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-secondary hover:bg-secondary-light text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>About ImCReTE 2027</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about-tae"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface text-secondary text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Building2 className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>About TAE &amp; KJEI</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 grid grid-cols-2 gap-4">
              <div className="border border-border rounded-lg overflow-hidden bg-surface">
                <img
                  src="/images/learning1.jpg"
                  alt="TAE Central Library collaborative research area"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="border border-border rounded-lg overflow-hidden bg-surface">
                <img
                  src="/images/learning3.jpg"
                  alt="Computing laboratory at Trinity Academy of Engineering, Pune"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONFERENCE LEADERSHIP PREVIEW (From Official Notice) */}
      <section className="py-12 sm:py-16 bg-surface border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Official Appointments
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Conference Leadership
              </h2>
              <p className="text-sm text-text-muted mt-1">
                Convener, Coordinator, and Co-Conveners appointed per official notice dated{' '}
                {conferenceConfig.noticeDate}.
              </p>
            </div>
            <Link
              to="/organizing-committee"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark shrink-0"
            >
              <span>Full Department-Wise Committee</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {leaders.map((leader) => (
              <article
                key={leader.id}
                className="bg-white border border-border rounded-lg p-5 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-md bg-primary-tint text-primary flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {leader.designation}
                  </span>
                  <h3 className="font-display text-base font-bold text-secondary leading-snug mt-0.5 break-words">
                    {leader.name}
                  </h3>
                  {leader.department && (
                    <p className="text-xs text-text-muted mt-1">{leader.department}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL FOR PAPERS PREVIEW */}
      <section className="py-12 sm:py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface border border-border rounded-lg p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Call for Papers
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Invitation for Multidisciplinary Research Submissions
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                Researchers, faculty, doctoral scholars, and engineers are invited to prepare
                original, unpublished manuscripts for ImCReTE 2027. Official theme, track
                confirmations, and submission deadlines will be announced shortly.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-text-muted pt-1">
                {[
                  'Original, unpublished research papers',
                  'Hybrid presentation (online & offline)',
                  'Peer-reviewed evaluation & ethics check',
                  'Proposed Springer / ASME & Langbustech Univ. association',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 min-w-0 bg-white border border-border rounded-lg p-5 space-y-4">
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="text-text-subtle font-medium">Conference Dates</span>
                  <span className="font-semibold text-secondary">
                    {conferenceConfig.dates.displayText}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="text-text-subtle font-medium">Submission Deadline</span>
                  <span className="font-semibold text-primary">To be announced</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-subtle font-medium">Submission Portal</span>
                  <span className="font-semibold text-secondary">
                    {submissionPortal.available ? 'Open' : 'To be announced'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <Link
                  to="/call-for-papers"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Full Call for Papers</span>
                </Link>
                <Link
                  to="/author-guidelines"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-secondary text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Author Guidelines &amp; Downloads</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MULTIDISCIPLINARY DOMAINS PREVIEW */}
      <section className="py-12 sm:py-16 bg-surface border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Indicative Scope (Tracks TBA)
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Multidisciplinary Research Domains
              </h2>
              <p className="text-sm sm:text-base text-text-muted mt-1.5">
                Indicative engineering and computing domains aligned with participating TAE
                departments; official ImCReTE 2027 track titles will be confirmed separately.
              </p>
            </div>
            <Link
              to="/tracks"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark shrink-0"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Filter All Domains &rarr;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {previewTracks.map((track) => (
              <Link
                key={track.id}
                to="/tracks"
                className="group bg-white border border-border hover:border-primary/40 rounded-lg p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary tabular-nums">
                      Domain {track.number} &bull; {track.departmentTag}
                    </span>
                    <div className="w-8 h-8 rounded bg-surface border border-border text-secondary group-hover:text-primary flex items-center justify-center">
                      <TrackIcon name={track.icon} className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-display text-base font-bold text-secondary leading-snug">
                    {track.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-muted mt-1.5 leading-relaxed">
                    {track.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-secondary group-hover:text-primary">
                  <span>View subtopics</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. IMPORTANT DATES TIMELINE PREVIEW */}
      <section className="py-12 sm:py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Conference Calendar
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Important Dates
              </h2>
            </div>
            <Link
              to="/important-dates"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark shrink-0"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Full Timeline &amp; Details</span>
            </Link>
          </div>

          <ImportantDatesTimeline dates={importantDates} compact />
        </div>
      </section>

      {/* 9. OUR CONFERENCE LEGACY — Editorial Preview of Previous Conferences */}
      <section id="legacy" className="scroll-mt-24 py-12 sm:py-16 bg-surface border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Trinity Academy of Engineering
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Our Conference Legacy
              </h2>
              <p className="text-sm sm:text-base text-text-muted mt-1.5">
                Advancing research, innovation and academic collaboration through institutional
                international conferences hosted at TAE, Pune.
              </p>
            </div>
            <Link
              to="/previous-conferences"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark shrink-0"
            >
              <span>View All Previous Conferences</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-white border border-border rounded-lg divide-y divide-border">
            {previousEditions.map((item) => (
              <article
                key={item.id}
                className="p-5 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 min-w-0">
                  <div className="shrink-0 sm:w-32">
                    <span className="font-display text-lg font-extrabold text-primary tabular-nums">
                      {item.year}
                    </span>
                    <p className="text-xs text-text-subtle">{item.date}</p>
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base sm:text-lg font-bold text-secondary">
                        {item.name}
                      </h3>
                      {item.editionLabel && (
                        <span className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-semibold text-text-subtle">
                          {item.editionLabel}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-text-muted leading-snug">
                      {item.fullTitle}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/previous-conferences/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-secondary hover:text-primary whitespace-nowrap shrink-0"
                >
                  <span>View conference details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SPEAKERS, PUBLICATION & VENUE QUICK PORTALS */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="border border-border rounded-lg p-6 bg-surface flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Mic2 className="w-4 h-4" aria-hidden="true" />
                  Speakers &amp; Program
                </div>
                <h2 className="font-display text-xl font-bold text-secondary">
                  {keynoteSpeakers.length > 0 ? 'Keynote Speakers' : 'Keynote Speakers (TBA)'}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Invited keynote speakers and the two-day hybrid program for 2nd &amp; 3rd April
                  2027 will be updated upon confirmation.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs font-semibold">
                <Link to="/speakers" className="text-primary hover:text-primary-dark">
                  Speakers &rarr;
                </Link>
                <Link to="/schedule" className="text-secondary hover:text-primary">
                  Schedule &rarr;
                </Link>
              </div>
            </article>

            <article className="border border-border rounded-lg p-6 bg-surface flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  Proposed Associations
                </div>
                <h2 className="font-display text-xl font-bold text-secondary">
                  Publication &amp; Fees
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  View proposed university and publisher associations (Langbustech University, USA
                  &amp; Springer/ASME) and registration categories.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs font-semibold">
                <Link to="/publication" className="text-primary hover:text-primary-dark">
                  Publication &rarr;
                </Link>
                <Link to="/registration" className="text-secondary hover:text-primary">
                  Registration &rarr;
                </Link>
              </div>
            </article>

            <article className="border border-border rounded-lg p-6 bg-surface flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  Venue &amp; Contact
                </div>
                <h2 className="font-display text-xl font-bold text-secondary">
                  TAE Campus &amp; FAQs
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Directions to Trinity Academy of Engineering, Pune, nearby accommodation guidance,
                  and answers to author FAQs.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs font-semibold">
                <Link to="/venue" className="text-primary hover:text-primary-dark">
                  Venue &amp; Travel &rarr;
                </Link>
                <Link to="/contact" className="text-secondary hover:text-primary">
                  Contact &amp; FAQ &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
