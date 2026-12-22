import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CalendarDays, MapPin, Layers } from 'lucide-react';
import {
  brochureUrl, conferenceConfig, conferenceLeadership, galleryPhotos, importantDates,
  institutionalLeadership, researchTracks, submissionDeadline, submissionUrl,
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
  const turn = (step: number) => setIndex((i) => (i + step + photographs.length) % photographs.length);
  return (
    <figure className="campus-album">
      <Link to="/gallery" aria-label="Explore the campus gallery">
        <img
          src={photo.src}
          alt={photo.id === 'gal-1' ? 'Trinity Academy of Engineering campus and surrounding hills' : photo.alt}
          className={photo.id === 'gal-1' ? 'panorama' : ''}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      </Link>
      <figcaption>
        <span aria-live="polite">{photo.caption}</span>
        <button aria-label="Previous campus photograph" onClick={() => turn(-1)}><ArrowLeft /></button>
        <button aria-label="Next campus photograph" onClick={() => turn(1)}><ArrowRight /></button>
      </figcaption>
    </figure>
  );
}

export function HomePage() {
  const { venue, institution, dates, participationMode, year, fullTitle, theme } = conferenceConfig;
  const university = conferenceConfig.proposedAssociations.find((assoc) => assoc.id === 'assoc-langbustech');
  const deadlines = importantDates;
  return (
    <>
      <PageMeta title="Home" description={`${fullTitle} at ${venue.institutionName}, ${dates.displayText}.`} includeEventSchema />
      <div className="programme">
        <section className="summit">
          <div className="paper-width summit-layout">
            <div>
              <div className="edition">International conference</div>
              <h1>ImCReTE <span>{year}</span></h1>
              <p className="summit-title">{fullTitle}</p>
              {theme && <p>{theme}</p>}
              <div className="event-facts">
                <Link to="/important-dates"><CalendarDays />{dates.displayText}</Link>
                <span><Layers />{participationMode.displayText}</span>
                <Link to="/venue"><MapPin />{venue.institutionName}</Link>
              </div>
              {university && (
                <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                  <img
                    src="/images/langbustech-crest.jpg"
                    alt=""
                    className="size-12 shrink-0 rounded object-contain"
                  />
                  <p className="text-xs text-text-muted">
                    <strong className="block font-display text-lg leading-tight text-secondary sm:text-xl">
                      {university.name}
                    </strong>
                    {university.locationOrScope} <span className="font-medium text-primary">({university.status})</span>
                  </p>
                </div>
              )}
              <div className="summit-links">
                <Link to="/call-for-papers">Call for Papers <ArrowRight size={18} /></Link>
                <Link to="/tracks">Explore Tracks</Link>
                {brochureUrl && <a href={brochureUrl} download>Brochure</a>}
              </div>
            </div>
            <CampusAlbum />
          </div>
        </section>
        <div className="event-bar">
          <div className="paper-width">
            <CountdownStrip />
            <AnnouncementsBar />
          </div>
        </div>

        <section className="paper-width spread">
          <div>
            <h2>Join us in Pune</h2>
            <p>On 2ⁿᵈ and 3ʳᵈ April, we’ll meet at Trinity Academy of Engineering and online for the fourth ImCReTE. The Department of Computer Engineering and the Research &amp; Development Cell are hosting this year’s conference.</p>
            <p>We welcome original, unpublished work across engineering and technology. If your paper spans more than one discipline, start with the research areas below.</p>
            <div className="text-links">
              <Link to="/about-conference">About the conference</Link>
              <Link to="/about-tae">About Trinity</Link>
              <Link to="/venue">Venue</Link>
            </div>
            <p className="text-xs text-text-subtle mt-2">
              {institution.naacGrade} · Affiliated to {institution.affiliation}
            </p>
          </div>
          <aside>
            <h2>For authors</h2>
            <p>
              {submissionUrl ? 'Submissions are open.' : 'The submission portal is not open yet.'}{' '}
              Proposed full paper deadline: {submissionDeadline} (pending approval).
            </p>
            <Link to="/author-guidelines">Prepare your manuscript <ArrowRight /></Link>
            <Link to="/paper-submission">Paper submission <ArrowRight /></Link>
            <Link to="/publication">Publication &amp; review <ArrowRight /></Link>
            <Link to="/registration">Registration &amp; fees <ArrowRight /></Link>
          </aside>
        </section>

        <section className="paper-width chapter">
          <h2>Research areas</h2>
          {!tracksConfirmed && <p>These areas are a guide. The committee hasn’t confirmed the final tracks yet.</p>}
          <div className="subject-index">
            {researchTracks.map((track) => (
              <details key={track.id}>
                <summary><span>{track.number}</span>{track.title}</summary>
                <ul>{track.subtopics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
              </details>
            ))}
          </div>
          <Link to="/tracks" className="endnote">Search all topics <ArrowRight /></Link>
        </section>

        <section className="paper-width spread">
          <div>
            <h2>Important dates</h2>
            <dl className="divide-y divide-border border-y border-border mt-2">
              {deadlines.map((item) => (
                <div
                  key={item.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                >
                  <dt className="text-sm font-medium text-secondary">
                    {item.milestone}
                    {item.status === 'tentative' && (
                      <span className="ml-2 text-xs font-semibold text-text-subtle">(Proposed)</span>
                    )}
                  </dt>
                  <dd className="text-sm font-semibold text-primary tabular-nums sm:text-right shrink-0">
                    {item.dateDisplay}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="text-links">
              <Link to="/important-dates">All dates &amp; calendar</Link>
              <Link to="/schedule">Conference schedule</Link>
              <Link to="/speakers">Speakers</Link>
            </div>
          </div>
          <aside>
            <h2>Proposed associations</h2>
            {conferenceConfig.proposedAssociations.map((assoc) => (
              <div className="credit" key={assoc.id}>
                <div className="flex items-center gap-2.5 min-w-0">
                  {assoc.id === 'assoc-langbustech' && (
                    <img
                      src="/images/langbustech-crest.jpg"
                      alt="Langbustech University emblem"
                      loading="lazy"
                      className="h-8 w-8 rounded object-cover shrink-0"
                    />
                  )}
                  <strong className="truncate">{assoc.name}</strong>
                </div>
                <span>{assoc.locationOrScope} (Proposed)</span>
              </div>
            ))}
            <div className="credit">
              <strong>Participation Mode</strong>
              <span>{participationMode.displayText} ({participationMode.detailText})</span>
            </div>
            <div className="credit">
              <strong>Conference Venue</strong>
              <span>{venue.institutionName}, {venue.country}</span>
            </div>
            <Link to="/publication">Publication &amp; associations <ArrowRight /></Link>
          </aside>
        </section>

        <section id="leadership" className="w-[min(1440px,91%)] mx-auto chapter space-y-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              Institutional &amp; Conference Governance
            </p>
            <h2>Patrons &amp; Conference Leadership</h2>
            <p>
              ImCReTE 2027 is guided by the institutional patronage of KJ&apos;s Educational
              Institutes and Trinity Academy of Engineering, Pune, and led by the appointed
              convener, coordinator, and co-conveners.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-text-subtle mb-3">
                Chief Patrons
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
                {institutionalLeadership[0]?.members.map((member) => (
                  <LeadershipPortraitCard key={member.name} member={member} variant="patron" />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-text-subtle mb-3">
                Patrons
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
                {institutionalLeadership[1]?.members.map((member) => (
                  <LeadershipPortraitCard key={member.name} member={member} variant="patron" />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-text-subtle mb-3">
                Conference Leadership
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
                {conferenceLeadership[0]?.members.map((leader) => (
                  <LeadershipPortraitCard key={leader.name} member={leader} variant="conference" />
                ))}
              </div>
            </div>
          </div>

          <div className="text-links">
            <Link to="/organizing-committee">
              All Chief Patrons, Patrons &amp; Organizing Committee <ArrowRight size={16} />
            </Link>
            <Link to="/advisory-committee">
              Advisory Committees <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section id="legacy" className="paper-width chapter archive-section">
          <h2>Past Conferences</h2>
          <p>Celebrating research, innovation and academic collaboration.</p>
          <ConferenceArchive />
        </section>
      </div>
    </>
  );
}
