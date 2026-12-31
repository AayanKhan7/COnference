import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building,
  CalendarDays,
  Layers,
  MapPin,
} from 'lucide-react';
import {
  brochureUrl,
  conferenceConfig,
  conferenceLeadership,
  galleryPhotos,
  importantDates,
  institutionalLeadership,
  submissionDeadline,
  submissionUrl,
  tracksConfirmed,
} from '../config/conference';
import { AnnouncementsBar } from '../components/AnnouncementsBar';
import { ConferenceArchive } from '../components/ConferenceArchive';
import { CountdownStrip } from '../components/CountdownStrip';
import { LeadershipPortraitCard } from '../components/LeadershipPortraitCard';
import { PageMeta } from '../components/PageMeta';
import { ResearchIndexShowcase } from '../components/ResearchIndexShowcase';
import { Reveal } from '../hooks/useScrollMotion';

const photographs = [
  { id: 'gal-1', caption: 'Trinity Academy of Engineering campus' },
  { id: 'gal-2', caption: 'Inside the central library' },
  { id: 'gal-4', caption: 'A study group on the campus grounds' },
  { id: 'gal-3', caption: 'In the computing laboratory' },
].flatMap(({ id, caption }) => {
  const photo = galleryPhotos.find((item) => item.id === id);
  return photo ? [{ ...photo, caption }] : [];
});

function CampusAlbum() {
  const [index, setIndex] = useState(0);
  const photo = photographs[index];
  if (!photo) return null;
  const turn = (step: number) =>
    setIndex((i) => (i + step + photographs.length) % photographs.length);

  return (
    <figure className="space-y-2.5">
      <Link
        to="/gallery"
        aria-label="Explore the campus gallery"
        className="group block overflow-hidden rounded-md border border-white/20 bg-[#0b1624] aspect-[4/3]"
      >
        <img
          key={photo.id}
          src={photo.src}
          alt={
            photo.id === 'gal-1'
              ? 'Trinity Academy of Engineering campus and surrounding hills'
              : photo.alt
          }
          className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] soft-swap ${
            photo.id === 'gal-1' ? 'campus-photo-grade object-[53%_center]' : ''
          }`}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      </Link>

      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span aria-live="polite" className="text-xs sm:text-sm text-white/85">
          {photo.caption}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-white/55 tabular-nums mr-1">
            {index + 1} / {photographs.length}
          </span>
          <button
            type="button"
            aria-label="Previous campus photograph"
            onClick={() => turn(-1)}
            className="btn-press grid place-items-center w-8 h-8 rounded border border-white/25 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next campus photograph"
            onClick={() => turn(1)}
            className="btn-press grid place-items-center w-8 h-8 rounded border border-white/25 text-white hover:bg-white/10"
          >
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

const leadershipTabs = [
  {
    id: 'chief-patrons',
    label: 'Chief Patrons',
    members: institutionalLeadership[0]?.members ?? [],
    variant: 'patron' as const,
  },
  {
    id: 'patrons',
    label: 'Patrons',
    members: institutionalLeadership[1]?.members ?? [],
    variant: 'patron' as const,
  },
  {
    id: 'conference-leadership',
    label: 'Conference Leadership',
    members: conferenceLeadership[0]?.members ?? [],
    variant: 'conference' as const,
  },
];

const authorJourneySteps = [
  {
    step: '01',
    title: 'Select a research domain',
    body: 'Align your manuscript with one of the five indicative multidisciplinary areas.',
    to: '/tracks',
  },
  {
    step: '02',
    title: 'Prepare your manuscript',
    body: 'Review originality standards, formatting, and author instructions ahead of submission.',
    to: '/author-guidelines',
  },
  {
    step: '03',
    title: 'Submit via official portal',
    body: `Proposed full paper deadline: ${submissionDeadline} (pending committee approval).`,
    to: '/paper-submission',
  },
  {
    step: '04',
    title: 'Register & present',
    body: 'Attend in person at Trinity Academy of Engineering, Pune or online via Hybrid Mode.',
    to: '/registration',
  },
];

export function HomePage() {
  const { venue, institution, dates, participationMode, year, fullTitle, theme } =
    conferenceConfig;
  const university = conferenceConfig.proposedAssociations.find(
    (assoc) => assoc.id === 'assoc-langbustech'
  );
  const [activeLeaderTab, setActiveLeaderTab] = useState<string>(leadershipTabs[0].id);

  const currentLeaderGroup =
    leadershipTabs.find((tab) => tab.id === activeLeaderTab) ?? leadershipTabs[0];

  return (
    <>
      <PageMeta
        title="Home"
        description={`${fullTitle} at ${venue.institutionName}, ${dates.displayText}.`}
        includeEventSchema
      />

      {/* 1. Hero — Full-bleed graded campus photography, clean architectural typography */}
      <section className="relative overflow-hidden bg-secondary text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/images/banner1.jpg"
            alt=""
            className="w-full h-full object-cover object-center campus-photo-grade opacity-40"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(11, 22, 36, 0.94) 0%, rgba(16, 32, 51, 0.84) 55%, rgba(16, 32, 51, 0.66) 100%)',
            }}
          />
        </div>

        <div className="relative container-wide py-12 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 hero-enter">
              <div className="space-y-3">
                <h1 className="font-display text-[clamp(2.85rem,6vw,4.75rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
                  ImCReTE <span className="text-accent-light">{year}</span>
                </h1>
                <p className="text-lg sm:text-xl lg:text-[1.35rem] font-normal text-white/90 leading-[1.38] max-w-[40ch]">
                  {fullTitle}
                </p>
                {theme && (
                  <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                    {theme}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-white/88 pt-1">
                <Link
                  to="/important-dates"
                  className="inline-flex items-center gap-2 hover:text-accent-light transition-colors"
                >
                  <CalendarDays className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>{dates.displayText}</span>
                </Link>
                <span className="inline-flex items-center gap-2">
                  <Layers className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>{participationMode.displayText}</span>
                </span>
                <Link
                  to="/venue"
                  className="inline-flex items-center gap-2 hover:text-accent-light transition-colors"
                >
                  <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>{venue.institutionName}</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/call-for-papers"
                  className="btn-press group inline-flex items-center gap-2.5 rounded-md bg-primary hover:bg-primary-light px-6 py-3 text-sm font-semibold text-white"
                >
                  <span>Call for Papers</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/tracks"
                  className="btn-press inline-flex items-center gap-2 rounded-md border border-white/35 hover:border-white hover:bg-white/10 px-5 py-3 text-sm font-semibold text-white"
                >
                  <span>Explore Tracks</span>
                </Link>
                {brochureUrl && (
                  <a
                    href={brochureUrl}
                    download
                    className="btn-press inline-flex items-center gap-2 rounded-md border border-white/25 hover:border-white px-5 py-3 text-sm font-semibold text-white/90"
                  >
                    <span>Brochure</span>
                  </a>
                )}
              </div>

              {university && (
                <div className="flex items-center gap-3.5 pt-5 border-t border-white/15 max-w-lg">
                  <div className="rounded bg-white p-1 shrink-0">
                    <img
                      src="/images/langbustech-crest.jpg"
                      alt="Langbustech University emblem"
                      className="size-10 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {university.name}
                    </p>
                    <p className="text-xs text-white/70">
                      {university.locationOrScope} · {university.status} Academic Partner
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <CampusAlbum />
            </div>
          </div>
        </div>
      </section>

      {/* WARM PAPER STATUS RIBBON: COUNTDOWN + ANNOUNCEMENTS */}
      <div className="bg-surface border-b border-border">
        <div className="container-wide py-7 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
          <CountdownStrip />
          <div className="hidden lg:block self-stretch w-px bg-border-strong" aria-hidden="true" />
          <div className="block lg:hidden h-px w-full bg-border-strong" aria-hidden="true" />
          <AnnouncementsBar />
        </div>
      </div>

      {/* § 01 — EDITORIAL MANIFESTO & INSTITUTIONAL ACCREDITATION */}
      <section className="container-wide py-[var(--space-section)]">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="editorial-index">01 · Convening</p>
              <h2 className="section-display">
                Scholarship across disciplines, hosted in Pune.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-[1.08rem] text-text leading-[1.72] max-w-[64ch]">
                On <strong className="font-semibold text-secondary">{dates.displayText}</strong>,
                Trinity Academy of Engineering welcomes researchers, faculty, students, and
                practising engineers — both on campus and online — for the fourth ImCReTE. The
                conference is jointly organized by the Department of Computer Engineering and the
                Research &amp; Development Cell.
              </p>
              <p className="text-base text-text-muted leading-[1.72] max-w-[64ch]">
                Original, unpublished contributions are invited across computing, electronics,
                mechanical, civil, environmental, and applied sciences. Explore the indicative
                research domains below to align your work before submissions open.
              </p>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1">
                {[
                  ['About the conference', '/about-conference'],
                  ['About Trinity', '/about-tae'],
                  ['Venue & travel', '/venue'],
                ].map(([label, to]) => (
                  <Link
                    key={to}
                    to={to}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>{label}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Quiet Institutional Accreditation Strip */}
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <img
                src="/images/naac-logo.png"
                alt="NAAC A+ Grade"
                width="80"
                height="40"
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
              <img
                src="/images/sppu.png"
                alt="Savitribai Phule Pune University"
                width="44"
                height="40"
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
              <img
                src="/images/aicte.jpg"
                alt="AICTE Approved"
                width="40"
                height="36"
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
              <img
                src="/images/iic.jpg"
                alt="Institution Innovation Council"
                width="76"
                height="36"
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-medium text-text-subtle max-w-sm md:text-right">
              {institution.naacGrade} · Affiliated to {institution.affiliation} · DTE Code{' '}
              <span className="tabular-nums">{institution.dteCode}</span>
            </p>
          </div>
        </Reveal>
      </section>

      {/* § 02 — CALL FOR PAPERS & AUTHOR DOSSIER */}
      <section className="bg-surface border-y border-border py-[var(--space-section)]">
        <div className="container-wide">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <p className="editorial-index">02 · For Authors</p>
                  <h2 className="section-display">Path to publication &amp; presentation</h2>
                  <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[60ch]">
                    Follow the conference submission lifecycle below. Only official portal links
                    published on this site should be used for submissions or fees.
                  </p>
                </div>

                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 border-t border-border-strong pt-7">
                  {authorJourneySteps.map((item) => (
                    <li key={item.step} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display italic text-xl font-semibold text-primary tabular-nums">
                          {item.step}
                        </span>
                        <Link
                          to={item.to}
                          className="text-xs font-semibold text-text-subtle hover:text-primary transition-colors"
                        >
                          Details →
                        </Link>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-secondary">
                        {item.title}
                      </h3>
                      <p className="text-sm text-text-muted leading-relaxed">{item.body}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <aside className="lg:col-span-5 bg-white border border-border-strong/70 rounded-[3px] p-7 sm:p-9 space-y-6">
                <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-border">
                  <h3 className="font-display text-2xl font-semibold text-secondary">
                    Author Dossier
                  </h3>
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5 rounded-[2px] border ${
                      submissionUrl
                        ? 'text-success border-success/30 bg-success/5'
                        : 'text-primary border-primary/25 bg-primary-tint'
                    }`}
                  >
                    {submissionUrl ? 'Portal Open' : 'Opening Soon'}
                  </span>
                </div>

                <p className="text-sm text-text-muted leading-relaxed">
                  {submissionUrl
                    ? 'Submissions are open through the official conference portal.'
                    : 'The submission portal is not open yet.'}{' '}
                  Proposed full paper deadline:{' '}
                  <strong className="font-semibold text-secondary tabular-nums">
                    {submissionDeadline}
                  </strong>{' '}
                  (pending approval).
                </p>

                <nav
                  aria-label="Author quick links"
                  className="divide-y divide-border border-t border-border"
                >
                  {[
                    ['Prepare your manuscript', '/author-guidelines'],
                    ['Paper submission', '/paper-submission'],
                    ['Publication & review', '/publication'],
                    ['Registration & proposed fees', '/registration'],
                    ['Downloads & resources', '/downloads'],
                  ].map(([label, to]) => (
                    <Link
                      key={to}
                      to={to}
                      className="group flex items-center justify-between py-3.5 text-sm font-semibold text-secondary hover:text-primary transition-colors"
                    >
                      <span>{label}</span>
                      <ArrowRight
                        className="w-4 h-4 text-text-subtle group-hover:text-primary transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </nav>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      {/* § 03 — SCROLL-LINKED RESEARCH AREAS INDEX */}
      <section className="container-wide py-[var(--space-section)] space-y-10">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
            <div className="space-y-2.5 max-w-2xl">
              <p className="editorial-index">03 · Multidisciplinary Scope</p>
              <h2 className="section-display">Research areas</h2>
              {!tracksConfirmed && (
                <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                  These five domains serve as an indicative guide while the committee finalizes the
                  official tracks.
                </p>
              )}
            </div>
            <Link
              to="/tracks"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
            >
              <span>Search all topics</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <ResearchIndexShowcase />
        </Reveal>
      </section>

      {/* § 04 — IMPORTANT DATES & PROPOSED ASSOCIATIONS */}
      <section className="bg-surface border-y border-border py-[var(--space-section)]">
        <div className="container-wide">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-7">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="space-y-2.5">
                    <p className="editorial-index">04 · Schedule &amp; Deadlines</p>
                    <h2 className="section-display">Important dates</h2>
                  </div>
                  <Link
                    to="/important-dates"
                    className="text-sm font-semibold text-primary hover:underline shrink-0"
                  >
                    All dates &amp; calendar
                  </Link>
                </div>

                <ol className="relative divide-y divide-border border-y border-border-strong/70">
                  {importantDates.map((item) => {
                    const isConfirmed = item.status === 'upcoming' || item.status === 'active';
                    return (
                      <li
                        key={item.id}
                        className={`py-4 sm:py-5 px-4 -mx-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6 ${
                          isConfirmed
                            ? 'bg-primary-tint border-l-2 border-l-primary pl-[14px]'
                            : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline gap-2.5 min-w-0">
                          <span className="text-sm sm:text-[0.98rem] font-semibold text-secondary">
                            {item.milestone}
                          </span>
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-[0.05em] ${
                              isConfirmed ? 'text-primary' : 'text-accent-ink'
                            }`}
                          >
                            {isConfirmed ? 'Confirmed' : 'Proposed'}
                          </span>
                        </div>
                        <time
                          className={`text-sm font-bold tabular-nums sm:text-right shrink-0 ${
                            isConfirmed ? 'text-primary' : 'text-secondary'
                          }`}
                        >
                          {item.dateDisplay}
                        </time>
                      </li>
                    );
                  })}
                </ol>

                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold">
                  <Link
                    to="/schedule"
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    Conference schedule →
                  </Link>
                  <Link
                    to="/speakers"
                    className="text-secondary hover:text-primary transition-colors"
                  >
                    Keynote speakers →
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-5 bg-white border border-border-strong/70 rounded-[3px] p-7 sm:p-9 space-y-6">
                <div className="space-y-1 pb-4 border-b border-border">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-ink">
                    Pending Formal Confirmation
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-secondary">
                    Proposed associations
                  </h3>
                </div>

                <div className="divide-y divide-border">
                  {conferenceConfig.proposedAssociations.map((assoc) => (
                    <div className="py-4 flex items-center gap-3.5 first:pt-0" key={assoc.id}>
                      {assoc.id === 'assoc-langbustech' ? (
                        <div className="w-11 h-11 rounded-[2px] bg-white border border-border p-1 shrink-0 grid place-items-center">
                          <img
                            src="/images/langbustech-crest.jpg"
                            alt="Langbustech University emblem"
                            width="34"
                            height="34"
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-11 h-11 rounded-[2px] bg-surface border border-border text-secondary grid place-items-center shrink-0">
                          <Building className="w-4 h-4" aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-secondary">{assoc.name}</p>
                        <p className="text-xs text-text-subtle">
                          {assoc.locationOrScope} (Proposed)
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="py-4 flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-text-subtle shrink-0">Mode</span>
                    <span className="font-medium text-secondary text-right">
                      {participationMode.displayText} ({participationMode.detailText})
                    </span>
                  </div>

                  <div className="pt-4 flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-text-subtle shrink-0">Venue</span>
                    <span className="font-medium text-secondary text-right">
                      {venue.institutionName}, {venue.country}
                    </span>
                  </div>
                </div>

                <Link
                  to="/publication"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline pt-1"
                >
                  <span>Publication &amp; associations</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      {/* § 05 — PATRONS & CONFERENCE LEADERSHIP */}
      <section id="leadership" className="container-wide py-[var(--space-section)] space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="editorial-index">05 · Governance</p>
              <h2 className="section-display">Patrons &amp; conference leadership</h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                Guided by KJ&apos;s Educational Institutes and Trinity Academy of Engineering, Pune,
                and led by the appointed convener, coordinator, and co-conveners.
              </p>
            </div>

            <div
              className="flex flex-nowrap overflow-x-auto gap-5 sm:gap-7 border-b border-border-strong [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0"
              role="tablist"
              aria-label="Leadership groups"
            >
              {leadershipTabs.map((tab, idx) => {
                const active = tab.id === activeLeaderTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLeaderTab(tab.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        setActiveLeaderTab(leadershipTabs[(idx + 1) % leadershipTabs.length].id);
                      } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        setActiveLeaderTab(
                          leadershipTabs[(idx - 1 + leadershipTabs.length) % leadershipTabs.length]
                            .id
                        );
                      }
                    }}
                    className={`whitespace-nowrap shrink-0 pb-3 text-sm font-semibold border-b-2 transition-colors ${
                      active
                        ? 'border-primary text-secondary'
                        : 'border-transparent text-text-subtle hover:text-secondary'
                    }`}
                  >
                    {tab.id === 'conference-leadership' ? (
                      <>
                        <span className="sm:hidden">Leadership</span>
                        <span className="hidden sm:inline">{tab.label}</span>
                      </>
                    ) : (
                      tab.label
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div
          key={currentLeaderGroup.id}
          role="tabpanel"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9 soft-swap"
        >
          {currentLeaderGroup.members.map((member) => (
            <LeadershipPortraitCard
              key={member.name}
              member={member}
              variant={currentLeaderGroup.variant}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1">
          <Link
            to="/organizing-committee"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>All Chief Patrons, Patrons &amp; Organizing Committee</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/advisory-committee"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary"
          >
            <span>Advisory Committees</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* § 06 — INTERACTIVE PAST CONFERENCES EXHIBITION */}
      <section
        id="legacy"
        className="bg-surface border-t border-border py-[var(--space-section)]"
      >
        <div className="container-wide space-y-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2.5 max-w-2xl">
                <p className="editorial-index">06 · Institutional Archive</p>
                <h2 className="section-display">Past conferences</h2>
                <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                  Step through verified proceedings, ISBN records, and event photography across our
                  previous editions.
                </p>
              </div>
              <Link
                to="/previous-conferences"
                className="text-sm font-semibold text-primary hover:underline shrink-0"
              >
                Open full archive →
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <ConferenceArchive defaultMode="axis" />
          </Reveal>
        </div>
      </section>

      {/* EDITORIAL CLOSING CALL TO ACTION */}
      <section className="relative overflow-hidden bg-secondary text-white border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-monograph-grid opacity-55"
        />
        <div className="relative container-wide py-16 lg:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="editorial-index editorial-index-light">{dates.displayText} · Pune</p>
            <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.025em] text-white">
              Ready to take part in ImCReTE{' '}
              <span className="italic font-normal text-accent">{year}</span>?
            </h2>
            <p className="text-sm sm:text-base text-white/76 leading-relaxed">
              Review the Call for Papers, explore our multidisciplinary domains, or reach the
              Trinity Academy of Engineering secretariat for conference enquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/call-for-papers"
              className="btn-press group inline-flex items-center gap-2 rounded-[3px] bg-primary hover:bg-primary-light px-6 py-3.5 text-sm font-semibold text-white"
            >
              <span>Call for Papers</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/contact"
              className="btn-press inline-flex items-center gap-2 rounded-[3px] border border-white/30 hover:border-white hover:bg-white/10 px-6 py-3.5 text-sm font-semibold text-white"
            >
              <span>Contact &amp; FAQ</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
