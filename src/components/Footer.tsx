import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { ConferenceWordmark } from './ConferenceWordmark';

export function Footer() {
  const { institution, venue, shortName, organizers, proposedAssociations, dates } =
    conferenceConfig;

  return (
    <footer className="relative overflow-hidden bg-ink-deep text-white mt-auto border-t border-accent/30">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary via-accent/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative container-wide pt-16 lg:pt-20 pb-10">
        {/* Top Masthead Row */}
        <div className="pb-12 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="bg-white rounded-[3px] p-2 shrink-0 w-fit">
              <img
                src="/images/trinity-logo.png"
                alt="Trinity Academy of Engineering Crest"
                className="h-12 w-auto object-contain"
              />
            </div>
            <div className="space-y-2">
              <ConferenceWordmark size="md" variant="light" />
              <p className="text-sm text-white/70 leading-relaxed max-w-xl">
                {conferenceConfig.fullTitle}. Jointly organized by {organizers}.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-white/70">
            <span className="tabular-nums text-accent-light font-semibold">{dates.displayText}</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">|</span>
            <span>{conferenceConfig.participationMode.displayText}</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">|</span>
            <span>{venue.cityStatePin}</span>
          </div>
        </div>

        {/* Multi-column Sitemap */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Proposed Associations & Social */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-accent-light">
                Proposed Associations
              </p>
              <img
                src="/images/langbustech-wordmark-light.png"
                alt="Langbustech University"
                width="180"
                height="28"
                className="h-7 w-auto object-contain opacity-95"
              />
              <p className="text-xs text-white/65 leading-relaxed max-w-sm">
                {proposedAssociations.map((a) => `${a.name} (${a.locationOrScope})`).join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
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
                  className="btn-press px-3 py-1.5 rounded-[3px] border border-white/18 text-xs font-medium text-white/80 hover:text-white hover:border-accent/60 hover:bg-white/5"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Conference & Program */}
          <div className="lg:col-span-2 min-w-0 space-y-4">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.09em] text-white/90 pb-2.5 border-b border-white/12">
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

          {/* Authors & Governance */}
          <div className="lg:col-span-3 min-w-0 space-y-4">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.09em] text-white/90 pb-2.5 border-b border-white/12">
              Authors &amp; Governance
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

          {/* Host Venue & Contact */}
          <div className="lg:col-span-3 min-w-0 space-y-4">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.09em] text-white/90 pb-2.5 border-b border-white/12">
              Host Venue &amp; Secretariat
            </h2>
            <div className="space-y-3.5 text-sm text-white/74">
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

        {/* Understated Monumental Edition Folio Watermark */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none overflow-hidden py-2 border-t border-white/10"
        >
          <p className="font-display font-semibold tracking-[-0.04em] leading-[0.88] text-[clamp(3.2rem,11vw,9.5rem)] text-white/[0.045] whitespace-nowrap">
            ImCReTE 2027
          </p>
        </div>

        {/* Legal Bottom Rail */}
        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <p>
            &copy; {conferenceConfig.year} {shortName} ({conferenceConfig.edition}) —{' '}
            {venue.institutionName}, {venue.trustName}.
          </p>
          <div className="flex items-center gap-6">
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
