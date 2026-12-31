import { Link } from 'react-router-dom';
import { Award, Building2, Compass, GraduationCap } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function AboutConferencePage() {
  return (
    <>
      <PageMeta
        title="About ImCReTE 2027"
        description={`Learn about ${conferenceConfig.shortName} (${conferenceConfig.fullTitle}), scheduled for ${conferenceConfig.dates.displayText} in ${conferenceConfig.participationMode.displayText}.`}
      />
      <PageHeader
        title={`About ${conferenceConfig.shortName}`}
        subtitle={conferenceConfig.fullTitle}
        breadcrumbs={[{ label: 'About' }, { label: 'About ImCReTE 2027' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <h2 className="section-heading">
              4ᵗʰ Edition — Vision &amp; Organization
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
              <strong>{conferenceConfig.shortName}</strong> is the{' '}
              {conferenceConfig.edition.toLowerCase()} hosted by{' '}
              {conferenceConfig.venue.institutionName} ({conferenceConfig.venue.trustName}). Jointly
              organized by the{' '}
              <strong className="text-secondary">
                Department of Computer Engineering and Research &amp; Development (R&amp;D) Cell
              </strong>
              , the conference takes place on{' '}
              <strong className="text-secondary">{conferenceConfig.dates.displayText}</strong> (
              {conferenceConfig.dates.daysText}) in{' '}
              <strong className="text-secondary">
                {conferenceConfig.participationMode.displayText}
              </strong>{' '}
              (online and offline participation).
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
              Designed as a truly multidisciplinary forum, ImCReTE 2027 connects Computer, IT,
              Electronics &amp; Telecommunication, Mechanical, Civil, MCA, and Applied Sciences
              researchers to share advances in research, technology, and engineering.
            </p>
          </div>

          <div className="lg:col-span-5 min-w-0 border border-border rounded-md overflow-hidden bg-white">
            <img
              src="/images/learning2.jpg"
              alt="Student researchers collaborating on the TAE Pune campus"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: GraduationCap,
              title: 'Research Objectives',
              text: 'Promote peer-reviewed scientific inquiry across engineering, computing, and applied technologies, bridging academic research and practical deployment.',
            },
            {
              icon: Compass,
              title: 'Hybrid Global Access',
              text: 'Conducted in Hybrid Mode so researchers can present in person at TAE Pune or join virtually from international institutions.',
            },
            {
              icon: Award,
              title: 'Proposed Collaborations',
              text: 'Proposed academic and publishing associations include Langbustech University (New Jersey, USA) and Springer / ASME Publisher, subject to formal confirmation.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-surface border border-border rounded-md p-6 space-y-3">
              <div className="w-10 h-10 rounded-md bg-white border border-border text-primary grid place-items-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-secondary">{title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/about-tae"
            className="btn-press inline-flex items-center gap-2 px-5 py-3 rounded-md bg-secondary hover:bg-secondary-light text-white text-sm font-semibold"
          >
            <Building2 className="w-4 h-4" aria-hidden="true" />
            <span>Explore Host Institution (TAE &amp; KJEI)</span>
          </Link>
          <Link
            to="/organizing-committee"
            className="btn-press inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border-strong bg-white hover:border-primary hover:text-primary text-secondary text-sm font-semibold"
          >
            <span>View Conference Leadership</span>
          </Link>
        </div>
      </div>
    </>
  );
}
