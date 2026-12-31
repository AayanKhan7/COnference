import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { ConferenceWordmark } from './ConferenceWordmark';

export function Footer() {
  const { institution, venue, shortName, organizers, proposedAssociations } = conferenceConfig;

  return (
    <footer className="bg-[#0b1624] text-white mt-auto border-t-2 border-primary">
      <div className="container-wide py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Institutional & Conference Identity */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="bg-white rounded p-1.5 shrink-0">
                <img
                  src="/images/trinity-logo.png"
                  alt="Trinity Academy of Engineering Crest"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <ConferenceWordmark size="sm" variant="light" />
            </div>

            <p className="text-sm text-white/72 leading-relaxed max-w-sm">
              {conferenceConfig.fullTitle}. Jointly organized by {organizers}.
            </p>

            <div className="pt-4 border-t border-white/12 space-y-2">
              <p className="text-xs font-semibold text-accent-light">
                Proposed Associations
              </p>
              <img
                src="/images/langbustech-wordmark-light.png"
                alt="Langbustech University"
                width="180"
                height="28"
                className="h-7 w-auto object-contain opacity-95"
              />
              <p className="text-xs text-white/65 leading-relaxed">
                {proposedAssociations.map((a) => `${a.name} (${a.locationOrScope})`).join(' · ')}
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
                  className="btn-press px-2.5 py-1 rounded border border-white/18 text-xs font-medium text-white/80 hover:text-white hover:border-white/40"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Conference & Program */}
          <div className="lg:col-span-2 min-w-0 space-y-3.5">
            <h2 className="text-sm font-semibold text-white pb-2 border-b border-white/12">
              Conference
            </h2>
            <ul className="space-y-2.5 text-sm text-white/70">
              {[
                ['About ImCReTE 2027', '/about-conference'],
                ['About TAE & KJEI', '/about-tae'],
                ['Call for Papers', '/call-for-papers'],
                ['Research Tracks', '/tracks'],
                ['Important Dates', '/important-dates'],
                ['Schedule', '/schedule'],
                ['Keynote Speakers', '/speakers'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Authors & Governance */}
          <div className="lg:col-span-3 min-w-0 space-y-3.5">
            <h2 className="text-sm font-semibold text-white pb-2 border-b border-white/12">
              Authors &amp; Committees
            </h2>
            <ul className="space-y-2.5 text-sm text-white/70">
              {[
                ['Author Guidelines', '/author-guidelines'],
                ['Paper Submission', '/paper-submission'],
                ['Registration & Fees', '/registration'],
                ['Downloads & Resources', '/downloads'],
                ['Publication & Associations', '/publication'],
                ['Organizing Committee', '/organizing-committee'],
                ['Previous Conferences', '/previous-conferences'],
                ['Campus Gallery', '/gallery'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Host Venue & Contact */}
          <div className="lg:col-span-3 min-w-0 space-y-3.5">
            <h2 className="text-sm font-semibold text-white pb-2 border-b border-white/12">
              Host Venue &amp; Contact
            </h2>
            <div className="space-y-3 text-sm text-white/72">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <p className="leading-relaxed">
                  {venue.institutionName}
                  <br />
                  {venue.addressLine1}, {venue.addressLine2}
                  <br />
                  {venue.cityStatePin}, {venue.country}
                </p>
              </div>
              <div className="flex items-start gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  {institution.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="block whitespace-nowrap hover:text-white transition-colors"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1 min-w-0">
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
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light hover:text-white transition-colors"
                >
                  <span>kjei.edu.in/trinityacademy</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <p>
            &copy; {conferenceConfig.year} {shortName} ({conferenceConfig.edition}) —{' '}
            {venue.institutionName}, {venue.trustName}.
          </p>
          <div className="flex items-center gap-5">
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
