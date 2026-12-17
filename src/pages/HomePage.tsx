import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  FileDown,
  FileText,
  Info,
  MapPin,
  Mic2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  conferenceConfig,
  importantDates,
  keynoteSpeakers,
  researchTracks,
} from '../config/conference';
import { AnnouncementsBar } from '../components/AnnouncementsBar';
import { CountdownStrip } from '../components/CountdownStrip';
import { ImportantDatesTimeline } from '../components/ImportantDatesTimeline';
import { PageMeta } from '../components/PageMeta';
import { TechtonicLogo } from '../components/TechtonicLogo';
import { TrackIcon } from '../components/TrackIcon';

export function HomePage() {
  const [brochureNotice, setBrochureNotice] = useState(false);

  const { venue, institution, association, brochure, submissionPortal } = conferenceConfig;
  const previewTracks = researchTracks.slice(0, 6);

  return (
    <>
      <PageMeta
        title="Home"
        description={`${conferenceConfig.shortName} — ${conferenceConfig.fullTitle}, hosted by Trinity Academy of Engineering, Pune.`}
        includeEventSchema
      />

      {/* 1. ORIGINAL EDITORIAL HERO — TAE Institutional Identity */}
      <section className="relative bg-white bg-engineering-grid border-b border-border overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Masthead */}
            <div className="lg:col-span-7 min-w-0 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center px-2.5 py-1 rounded bg-primary-tint border border-primary/20 text-[11px] font-bold uppercase tracking-wider text-primary">
                  {conferenceConfig.edition}
                </span>
                {association.enabled && (
                  <a
                    href={association.partnerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white border border-[#00629B]/25 hover:border-[#00629B]/50 transition-colors"
                  >
                    <img
                      src="/images/ieee-logo.svg"
                      alt="IEEE"
                      className="h-3.5 w-auto object-contain"
                    />
                    <span className="text-[11px] font-semibold text-[#005587]">
                      {association.label} {association.partnerName}
                    </span>
                  </a>
                )}
              </div>

              <p className="text-xs sm:text-sm font-medium text-text-subtle">
                Hosted by <span className="text-secondary font-semibold">{venue.institutionName}</span>{' '}
                &bull; {venue.trustName}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0 hidden sm:block">
                    <TechtonicLogo size="lg" showWordmark={false} />
                  </div>
                  <div className="shrink-0 sm:hidden">
                    <TechtonicLogo size="sm" showWordmark={false} />
                  </div>
                  <h1 className="font-display text-[30px] sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.025em] text-secondary leading-[1.05]">
                    TECHTONIC <span className="text-primary">2027</span>
                  </h1>
                </div>

                <div className="flex items-center gap-2.5 pt-0.5" aria-hidden="true">
                  <span className="w-8 h-[2px] bg-primary" />
                  <span className="w-3 h-[2px] bg-accent" />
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
                    An international scholarly platform uniting academicians, doctoral researchers,
                    and engineering practitioners across intelligent computing and core engineering
                    disciplines.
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
                  to="/tracks"
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 text-sm font-semibold text-secondary hover:text-primary transition-colors"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Explore Conference Tracks</span>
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
            </div>

            {/* Right Framed Campus & Accreditations Showcase */}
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
                      Recognition &amp; Association
                    </p>
                    <p className="text-xs font-semibold text-secondary mt-0.5">
                      {institution.naacGrade} &bull; DTE: {institution.dteCode}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {association.enabled && (
                      <a
                        href={association.partnerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={association.partnerName}
                        className="bg-white border border-border rounded px-1.5 py-1"
                      >
                        <img
                          src="/images/ieee-pune-section.png"
                          alt="IEEE Pune Section"
                          className="h-5 sm:h-6 w-auto object-contain"
                        />
                      </a>
                    )}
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

      {/* 2. COMPACT EVENT & CONDITIONAL COUNTDOWN STRIP */}
      <CountdownStrip />

      {/* 3. ANNOUNCEMENTS BAR */}
      <AnnouncementsBar />

      {/* 4. ABOUT PREVIEW */}
      <section className="py-12 sm:py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  About the Conference
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Bridging Engineering Rigor &amp; Cognitive Innovation
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                TECHTONIC 2027 is organized by {venue.institutionName} ({venue.trustName}), Pune.
                It convenes researchers, academicians, and industry leaders to advance peer-reviewed
                engineering methodologies across intelligent software, electronics, robotics, and
                resilient physical infrastructure.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/about-conference"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-secondary hover:bg-secondary-light text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>About Conference</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about-tae"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface text-secondary text-xs sm:text-sm font-semibold transition-colors"
                >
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

      {/* 5. CALL FOR PAPERS & AUTHOR WORKFLOW PREVIEW */}
      <section className="py-12 sm:py-16 bg-surface border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-border rounded-lg p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Call for Papers
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Invitation for Original Research Contributions
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                Authors are invited to prepare original, unpublished manuscripts across our twelve
                interdisciplinary tracks. Submissions undergo similarity screening and peer review.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-text-muted pt-1">
                {[
                  'Full papers, case studies & reviews',
                  'Strict plagiarism & ethics compliance',
                  'Structured peer-review workflow',
                  'Dedicated author templates & checklists',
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

            <div className="lg:col-span-5 min-w-0 bg-surface border border-border rounded-lg p-5 space-y-4">
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="text-text-subtle font-medium">Submission Portal</span>
                  <span className="font-semibold text-secondary">
                    {submissionPortal.available ? 'Open' : 'Opening Soon (TBA)'}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="text-text-subtle font-medium">Submission Deadline</span>
                  <span className="font-semibold text-secondary">To be announced</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-subtle font-medium">Proceedings &amp; Indexing</span>
                  <span className="font-semibold text-secondary">To be announced</span>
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

      {/* 6. RESEARCH TRACKS PREVIEW */}
      <section className="py-12 sm:py-16 bg-white border-b border-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-6 h-[2px] bg-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Technical Domains
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary tracking-tight">
                Twelve Interdisciplinary Research Tracks
              </h2>
              <p className="text-sm sm:text-base text-text-muted mt-1.5">
                Preview of proposed research domains spanning AI, electronics, robotics, and core
                sustainable engineering.
              </p>
            </div>
            <Link
              to="/tracks"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark shrink-0"
            >
              <span>Filter All 12 Tracks &amp; Subtopics</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {previewTracks.map((track) => (
              <Link
                key={track.id}
                to="/tracks"
                className="group bg-surface hover:bg-white border border-border hover:border-primary/40 rounded-lg p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary tabular-nums">
                      Track {track.number} &bull; {track.departmentTag}
                    </span>
                    <div className="w-8 h-8 rounded bg-white border border-border text-secondary group-hover:text-primary flex items-center justify-center">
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
                  <span>Inspect subtopics</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. IMPORTANT DATES TIMELINE PREVIEW */}
      <section className="py-12 sm:py-16 bg-surface border-b border-border">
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

      {/* 8. SPEAKERS, COMMITTEES, PUBLICATION & VENUE PORTAL CARDS */}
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
                  {keynoteSpeakers.length > 0
                    ? 'Keynote Speakers'
                    : 'Keynote Speakers (TBA)'}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Distinguished plenary speakers and the two-day technical program schedule will be
                  published once finalized.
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
                  Publication &amp; Registration
                </div>
                <h2 className="font-display text-xl font-bold text-secondary">
                  Proceedings &amp; Fee Structure
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Review our peer-review policies, IEEE Pune Section association details, and
                  author registration categories.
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
                  <Users className="w-4 h-4" aria-hidden="true" />
                  Governance &amp; Venue
                </div>
                <h2 className="font-display text-xl font-bold text-secondary">
                  Committees &amp; TAE Campus
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Explore institutional leadership, advisory boards, directions to Bopdev Ghat
                  campus, and conference FAQs.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs font-semibold">
                <Link to="/organizing-committee" className="text-primary hover:text-primary-dark">
                  Committees &rarr;
                </Link>
                <Link to="/venue" className="text-secondary hover:text-primary inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Venue &rarr;</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
