import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  brochureUrl, conferenceConfig, conferenceLeadership, galleryPhotos, importantDates,
  previousEditions, researchTracks, submissionDeadline, submissionUrl, tracksConfirmed,
} from '../config/conference';
import { AnnouncementsBar } from '../components/AnnouncementsBar';
import { CountdownStrip } from '../components/CountdownStrip';
import { PageMeta } from '../components/PageMeta';

const photographs = [
  { id: 'gal-1', caption: 'The campus at Bopdev Ghat, Pune' },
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
        <img src={photo.src} alt={photo.alt} className={photo.id === 'gal-1' ? 'panorama' : ''} />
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
  const { venue, dates, participationMode, year, fullTitle, theme } = conferenceConfig;
  const deadlines = importantDates.filter((item) => item.status !== 'tba');
  return (
    <>
      <PageMeta title="Home" description={`${fullTitle} at ${venue.institutionName}, ${dates.displayText}.`} includeEventSchema />
      <div className="programme">
        <section className="cover">
          <div className="paper-width cover-spread">
            <div>
              <p className="dateline"><Link to="/important-dates">{dates.displayText}</Link> <i /> {participationMode.displayText}</p>
              <h1>ImCReTE <em>{year}</em></h1>
              <p className="conference-title">{fullTitle}</p>
              {theme && <p className="mt-3">{theme}</p>}
              <Link className="venue-line" to="/venue">{venue.institutionName} <ArrowUpRight size={16} /></Link>
              <div className="cover-actions">
                <Link to="/call-for-papers">Call for papers <ArrowRight size={18} /></Link>
                <Link to="/important-dates">Important dates</Link>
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
            </div>
          </div>
          <aside>
            <h2>For authors</h2>
            <p>{submissionUrl ? 'Submissions are open.' : 'The submission portal is not open yet.'} Deadline: {submissionDeadline}.</p>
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
            <h2>Conference dates</h2>
            {deadlines.map((item) => <p key={item.id}><strong>{item.dateDisplay}</strong><br />{item.description}</p>)}
            <div className="text-links">
              <Link to="/important-dates">All dates &amp; calendar</Link>
              <Link to="/schedule">Schedule</Link>
              <Link to="/speakers">Speakers</Link>
            </div>
          </div>
          <aside>
            <h2>Organising team</h2>
            {conferenceLeadership[0]?.members.map((leader) => (
              <div className="credit" key={leader.id}><strong>{leader.name}</strong> <span>{leader.designation}</span></div>
            ))}
            <Link to="/organizing-committee">Full committee <ArrowRight /></Link>
          </aside>
        </section>

        <section id="legacy" className="paper-width chapter">
          <h2>Past conferences at Trinity</h2>
          {previousEditions.map((item) => (
            <Link key={item.id} className="archive-entry" to={`/previous-conferences/${item.slug}`}>
              <em>{item.year}</em><strong>{item.name}</strong><span>{item.fullTitle}</span><ArrowUpRight />
            </Link>
          ))}
          <Link className="endnote" to="/previous-conferences">Browse the archive <ArrowRight /></Link>
        </section>
      </div>
    </>
  );
}
