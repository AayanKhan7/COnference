import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { ConferenceWordmark } from './ConferenceWordmark';

export function Footer() {
  const { institution, venue, shortName, organizers, proposedAssociations } = conferenceConfig;

  return (
    <footer className="bg-secondary text-white border-t-4 border-primary mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Institutional & Conference Identity */}
          <div className="lg:col-span-4 min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-white rounded-md p-1.5 shrink-0">
                <img
                  src="/images/trinity-logo.png"
                  alt="Trinity Academy of Engineering Crest"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <ConferenceWordmark size="sm" variant="light" />
            </div>

            <p className="text-xs text-white/80 leading-relaxed">
              {conferenceConfig.fullTitle}. Jointly organized by {organizers}.
            </p>

            <div className="rounded-md bg-white/5 border border-white/10 p-3 space-y-2">
              <p className="text-label font-semibold uppercase tracking-wider text-accent">
                Proposed Associations
              </p>
              <img
                src="/images/langbustech-wordmark-light.png"
                alt="Langbustech University"
                loading="lazy"
                className="h-7 w-auto object-contain"
              />
              <p className="text-xs text-white/80 leading-relaxed">
                {proposedAssociations.map((a) => `${a.name} (${a.locationOrScope})`).join(' • ')}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['Facebook', institution.socialLinks.facebook],
                  ['LinkedIn', institution.socialLinks.linkedin],
                  ['Instagram', institution.socialLinks.instagram],
                  ['YouTube', institution.socialLinks.youtube],
                  ['X', institution.socialLinks.twitter],
                ] as const
              ).map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded border border-white/15 text-label font-medium text-white/80 hover:text-white hover:border-white/40 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Conference & Program */}
          <div className="lg:col-span-2 min-w-0 space-y-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-accent">
              Conference
            </h2>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <Link to="/about-conference" className="hover:text-white transition-colors">
                  About ImCReTE 2027
                </Link>
              </li>
              <li>
                <Link to="/about-tae" className="hover:text-white transition-colors">
                  About TAE &amp; KJEI
                </Link>
              </li>
              <li>
                <Link to="/call-for-papers" className="hover:text-white transition-colors">
                  Call for Papers
                </Link>
              </li>
              <li>
                <Link to="/tracks" className="hover:text-white transition-colors">
                  Research Tracks
                </Link>
              </li>
              <li>
                <Link to="/important-dates" className="hover:text-white transition-colors">
                  Important Dates
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="hover:text-white transition-colors">
                  Schedule
                </Link>
              </li>
              <li>
                <Link to="/speakers" className="hover:text-white transition-colors">
                  Keynote Speakers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Authors & Governance */}
          <div className="lg:col-span-3 min-w-0 space-y-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-accent">
              Authors &amp; Committees
            </h2>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <Link to="/author-guidelines" className="hover:text-white transition-colors">
                  Author Guidelines
                </Link>
              </li>
              <li>
                <Link to="/paper-submission" className="hover:text-white transition-colors">
                  Paper Submission
                </Link>
              </li>
              <li>
                <Link to="/registration" className="hover:text-white transition-colors">
                  Registration &amp; Fees
                </Link>
              </li>
              <li>
                <Link to="/downloads" className="hover:text-white transition-colors">
                  Downloads &amp; Resources
                </Link>
              </li>
              <li>
                <Link to="/publication" className="hover:text-white transition-colors">
                  Publication &amp; Associations
                </Link>
              </li>
              <li>
                <Link to="/organizing-committee" className="hover:text-white transition-colors">
                  Organizing Committee
                </Link>
              </li>
              <li>
                <Link to="/previous-conferences" className="hover:text-white transition-colors">
                  Previous Conferences
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Campus Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Host Venue & Contact */}
          <div className="lg:col-span-3 min-w-0 space-y-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-accent">
              Host Venue &amp; Contact
            </h2>
            <div className="space-y-2.5 text-xs text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  {venue.institutionName}
                  <br />
                  {venue.addressLine1}, {venue.addressLine2}
                  <br />
                  {venue.cityStatePin}, {venue.country}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{institution.phones.join(' / ')}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-0.5 min-w-0">
                  <a
                    href={`mailto:${institution.principalEmail}`}
                    className="block hover:text-white transition-colors break-all"
                  >
                    {institution.principalEmail}
                  </a>
                  <a
                    href={`mailto:${institution.officeEmail}`}
                    className="block hover:text-white transition-colors break-all"
                  >
                    {institution.officeEmail}
                  </a>
                </div>
              </div>
              <div className="pt-1">
                <a
                  href={institution.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-accent transition-colors"
                >
                  <span>kjei.edu.in/trinityacademy</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>
            &copy; {conferenceConfig.year} {shortName} ({conferenceConfig.edition}) &mdash;{' '}
            {venue.institutionName}, {venue.trustName}.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact &amp; FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
