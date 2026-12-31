import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building,
  CalendarDays,
  Layers,
  MapPin,
  Minus,
  Plus,
} from 'lucide-react';
import {
  brochureUrl,
  conferenceConfig,
  conferenceLeadership,
  galleryPhotos,
  importantDates,
  institutionalLeadership,
  researchTracks,
  submissionDeadline,
  submissionUrl,
  tracksConfirmed,
} from '../config/conference';
import { AnnouncementsBar } from '../components/AnnouncementsBar';
import { CountdownStrip } from '../components/CountdownStrip';
import { ConferenceArchive } from '../components/ConferenceArchive';
import { LeadershipPortraitCard } from '../components/LeadershipPortraitCard';
import { PageMeta } from '../components/PageMeta';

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

export function HomePage() {
  const { venue, institution, dates, participationMode, year, fullTitle, theme } = conferenceConfig;
  const university = conferenceConfig.proposedAssociations.find(
    (assoc) => assoc.id === 'assoc-langbustech'
  );
  const deadlines = importantDates;

  const [openTrackIds, setOpenTrackIds] = useState<string[]>([researchTracks[0]?.id ?? '']);
  const [activeLeaderTab, setActiveLeaderTab] = useState<string>(leadershipTabs[0].id);

  const currentLeaderGroup =
    leadershipTabs.find((tab) => tab.id === activeLeaderTab) ?? leadershipTabs[0];

  const toggleTrack = (id: string) => {
    setOpenTrackIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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

      {/* 2. Flush Countdown & Announcements Strip */}
      <div className="bg-white border-b border-border">
        <div className="container-wide py-7 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
          <CountdownStrip />
          <div className="hidden lg:block self-stretch w-px bg-border" aria-hidden="true" />
          <div className="block lg:hidden h-px w-full bg-border" aria-hidden="true" />
          <AnnouncementsBar />
        </div>
      </div>

      {/* 3. Conference Overview & Author Desk */}
      <section className="container-wide py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="section-display">Join us in Pune</h2>
            <p className="text-base sm:text-[1.0625rem] text-text-muted leading-relaxed max-w-[64ch]">
              On 2ⁿᵈ and 3ʳᵈ April, we&apos;ll meet at Trinity Academy of Engineering and online
              for the fourth ImCReTE. The Department of Computer Engineering and the Research &amp;
              Development Cell are hosting this year&apos;s conference.
            </p>
            <p className="text-base text-text-muted leading-relaxed max-w-[64ch]">
              We welcome original, unpublished work across engineering and technology. If your
              paper spans more than one discipline, start with the research areas below.
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2">
              {[
                ['About the conference', '/about-conference'],
                ['About Trinity', '/about-tae'],
                ['Venue', '/venue'],
              ].map(([label, to]) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  {label}
                </Link>
              ))}
            </div>

            <div className="pt-6 border-t border-border flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex flex-wrap items-center gap-5">
                <img
                  src="/images/naac-logo.png"
                  alt="NAAC A+ Grade"
                  width="80"
                  height="40"
                  className="h-10 w-auto object-contain"
                />
                <img
                  src="/images/sppu.png"
                  alt="Savitribai Phule Pune University"
                  width="44"
                  height="40"
                  className="h-10 w-auto object-contain"
                />
                <img
                  src="/images/aicte.jpg"
                  alt="AICTE Approved"
                  width="40"
                  height="36"
                  className="h-9 w-auto object-contain"
                />
                <img
                  src="/images/iic.jpg"
                  alt="Institution Innovation Council"
                  width="76"
                  height="36"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-xs text-text-subtle">
                {institution.naacGrade} · Affiliated to {institution.affiliation}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 self-start bg-surface border border-border rounded-md p-6 sm:p-8 space-y-5">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-secondary">
                For authors
              </h2>
              <span
                className={`text-xs font-semibold ${
                  submissionUrl ? 'text-success' : 'text-primary'
                }`}
              >
                {submissionUrl ? 'Portal Open' : 'Opening Soon'}
              </span>
            </div>

            <p className="text-sm text-text-muted leading-relaxed">
              {submissionUrl ? 'Submissions are open.' : 'The submission portal is not open yet.'}{' '}
              Proposed full paper deadline:{' '}
              <strong className="font-semibold text-secondary">{submissionDeadline}</strong>{' '}
              (pending approval).
            </p>

            <nav aria-label="Author quick links" className="divide-y divide-border border-t border-border">
              {[
                ['Prepare your manuscript', '/author-guidelines'],
                ['Paper submission', '/paper-submission'],
                ['Publication & review', '/publication'],
                ['Registration & fees', '/registration'],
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
      </section>

      {/* 4. Ruled Research Areas Index */}
      <section className="bg-surface border-y border-border py-16 lg:py-22">
        <div className="container-wide space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="section-display">Research areas</h2>
              {!tracksConfirmed && (
                <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                  These areas are a guide. The committee hasn&apos;t confirmed the final tracks yet.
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

          <div className="divide-y divide-border-strong/70 border-y border-border-strong/70">
            {researchTracks.map((track) => {
              const isOpen = openTrackIds.includes(track.id);
              return (
                <article key={track.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`home-${track.id}`}
                    onClick={() => toggleTrack(track.id)}
                    className="w-full py-5 sm:py-6 flex items-center gap-5 sm:gap-8 text-left group"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-primary tabular-nums w-8 shrink-0">
                      {track.number}
                    </span>
                    <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-secondary group-hover:text-primary transition-colors">
                        {track.title}
                      </h3>
                      <span className="text-xs sm:text-sm text-text-subtle shrink-0">
                        {track.subtopics.length} topics
                      </span>
                    </div>
                    <span
                      className="text-primary shrink-0 ml-1"
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </span>
                  </button>

                  <div
                    id={`home-${track.id}`}
                    className="accordion-panel"
                    data-open={isOpen}
                  >
                    <div>
                      <div className="pb-6 pl-13 sm:pl-16 pr-6">
                        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-muted">
                          {track.subtopics.map((topic) => (
                            <li key={topic} className="inline-flex items-center gap-2">
                              <span
                                className="w-1 h-1 rounded-full bg-primary/60 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Important Dates & Proposed Associations */}
      <section className="container-wide py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
              <h2 className="section-display">Important dates</h2>
              <Link
                to="/important-dates"
                className="text-sm font-semibold text-primary hover:underline"
              >
                All dates &amp; calendar
              </Link>
            </div>

            <dl className="divide-y divide-border border-y border-border">
              {deadlines.map((item) => {
                const isConfirmed = item.status === 'upcoming' || item.status === 'active';
                return (
                  <div
                    key={item.id}
                    className={`py-4 px-3 -mx-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 ${
                      isConfirmed ? 'bg-primary-tint/70' : ''
                    }`}
                  >
                    <dt className="text-sm sm:text-[0.96rem] font-semibold text-secondary">
                      {item.milestone}
                      <span
                        className={`ml-2.5 text-xs font-medium ${
                          isConfirmed ? 'text-primary' : 'text-text-subtle'
                        }`}
                      >
                        {isConfirmed ? 'Confirmed' : 'Proposed'}
                      </span>
                    </dt>
                    <dd
                      className={`text-sm font-bold tabular-nums sm:text-right shrink-0 ${
                        isConfirmed ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {item.dateDisplay}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1 text-sm font-semibold">
              <Link to="/schedule" className="text-secondary hover:text-primary transition-colors">
                Conference schedule
              </Link>
              <Link to="/speakers" className="text-secondary hover:text-primary transition-colors">
                Keynote speakers
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-surface border border-border rounded-md p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-secondary">
              Proposed associations
            </h2>

            <div className="divide-y divide-border border-t border-border">
              {conferenceConfig.proposedAssociations.map((assoc) => (
                <div
                  className="py-4 flex items-center gap-3.5"
                  key={assoc.id}
                >
                  {assoc.id === 'assoc-langbustech' ? (
                    <div className="w-10 h-10 rounded bg-white border border-border p-1 shrink-0 grid place-items-center">
                      <img
                        src="/images/langbustech-crest.jpg"
                        alt="Langbustech University emblem"
                        width="32"
                        height="32"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded bg-white border border-border text-secondary grid place-items-center shrink-0">
                      <Building className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-secondary">{assoc.name}</p>
                    <p className="text-xs text-text-subtle">{assoc.locationOrScope} (Proposed)</p>
                  </div>
                </div>
              ))}

              <div className="py-3.5 flex items-baseline justify-between gap-4 text-sm">
                <span className="text-text-subtle shrink-0">Mode</span>
                <span className="font-medium text-secondary text-right">
                  {participationMode.displayText} ({participationMode.detailText})
                </span>
              </div>

              <div className="py-3.5 flex items-baseline justify-between gap-4 text-sm">
                <span className="text-text-subtle shrink-0">Venue</span>
                <span className="font-medium text-secondary text-right">
                  {venue.institutionName}, {venue.country}
                </span>
              </div>
            </div>

            <Link
              to="/publication"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <span>Publication &amp; associations</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </aside>
        </div>
      </section>

      {/* 6. Tabbed Leadership Directory (Editorial Frameless Portraits) */}
      <section id="leadership" className="bg-surface border-y border-border py-16 lg:py-22">
        <div className="container-wide space-y-10">
          <div className="space-y-3 max-w-2xl">
            <h2 className="section-display">Patrons and conference leadership</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              ImCReTE 2027 is guided by the institutional patronage of KJ&apos;s Educational
              Institutes and Trinity Academy of Engineering, Pune, and led by the appointed
              convener, coordinator, and co-conveners.
            </p>
          </div>

          <div
            className="flex flex-nowrap overflow-x-auto overflow-y-hidden gap-5 sm:gap-8 border-b border-border-strong [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Leadership groups"
          >
            {leadershipTabs.map((tab) => {
              const active = tab.id === activeLeaderTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveLeaderTab(tab.id)}
                  className={`whitespace-nowrap shrink-0 pb-3.5 text-[0.875rem] sm:text-base font-semibold border-b-2 transition-colors ${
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

          <div
            key={currentLeaderGroup.id}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 soft-swap"
          >
            {currentLeaderGroup.members.map((member) => (
              <LeadershipPortraitCard
                key={member.name}
                member={member}
                variant={currentLeaderGroup.variant}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2">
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
        </div>
      </section>

      {/* 7. Past Conferences Ledger */}
      <section id="legacy" className="container-wide py-16 lg:py-22 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="section-display">Past conferences</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Celebrating research, innovation and academic collaboration across previous editions.
            </p>
          </div>
          <Link
            to="/previous-conferences"
            className="text-sm font-semibold text-primary hover:underline shrink-0"
          >
            Open full archive
          </Link>
        </div>

        <ConferenceArchive />
      </section>

      {/* 8. Quiet Architectural Closing CTA */}
      <section className="bg-secondary text-white border-t border-white/10">
        <div className="container-wide py-14 lg:py-18 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.028em] text-white">
              Ready to take part in ImCReTE {year}?
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Review the Call for Papers, explore our multidisciplinary tracks, or contact the
              Trinity Academy of Engineering secretariat for conference queries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/call-for-papers"
              className="btn-press group inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary-light px-6 py-3 text-sm font-semibold text-white"
            >
              <span>Call for Papers</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/contact"
              className="btn-press inline-flex items-center gap-2 rounded-md border border-white/30 hover:border-white hover:bg-white/10 px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Contact &amp; FAQ</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
