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
        eyebrow={`${conferenceConfig.edition} • ${conferenceConfig.dates.displayText}`}
        title={`About ${conferenceConfig.shortName}`}
        subtitle={conferenceConfig.fullTitle}
        breadcrumbs={[
          { label: 'About' },
          { label: 'About ImCReTE 2027' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary">
              4th Edition — Vision &amp; Organization
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              <strong>{conferenceConfig.shortName}</strong> is the{' '}
              {conferenceConfig.edition.toLowerCase()} hosted by{' '}
              {conferenceConfig.venue.institutionName} ({conferenceConfig.venue.trustName}). Jointly
              organized by the{' '}
              <strong>
                Department of Computer Engineering and Research &amp; Development (R&amp;D) Cell
              </strong>
              , the conference takes place on{' '}
              <strong>{conferenceConfig.dates.displayText}</strong> ({conferenceConfig.dates.daysText}
              ) in <strong>{conferenceConfig.participationMode.displayText}</strong> (online and
              offline participation).
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Designed as a truly multidisciplinary forum, ImCReTE 2027 connects Computer, IT,
              Electronics &amp; Telecommunication, Mechanical, Civil, MCA, and Applied Sciences
              researchers to share advances in research, technology, and engineering.
            </p>
          </div>

          <div className="lg:col-span-5 min-w-0 border border-border rounded-lg overflow-hidden bg-white">
            <img
              src="/images/learning2.jpg"
              alt="Student researchers collaborating on the TAE Pune campus"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-surface border border-border rounded-lg p-6 space-y-2">
            <GraduationCap className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-secondary">Research Objectives</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Promote peer-reviewed scientific inquiry across engineering, computing, and applied
              technologies, bridging academic research and practical deployment.
            </p>
          </div>
          <div className="bg-surface border border-border rounded-lg p-6 space-y-2">
            <Compass className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-secondary">
              Hybrid Global Access
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Conducted in Hybrid Mode so researchers can present in person at TAE Pune or join
              virtually from international institutions.
            </p>
          </div>
          <div className="bg-surface border border-border rounded-lg p-6 space-y-2">
            <Award className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-secondary">
              Proposed Collaborations
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Proposed academic and publishing associations include Langbustech University (New
              Jersey, USA) and Springer / ASME Publisher, subject to formal confirmation.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/about-tae"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-secondary hover:bg-secondary-light text-white text-sm font-semibold transition-colors"
          >
            <Building2 className="w-4 h-4" aria-hidden="true" />
            <span>Explore Host Institution (TAE &amp; KJEI)</span>
          </Link>
          <Link
            to="/organizing-committee"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface text-secondary text-sm font-semibold transition-colors"
          >
            <span>View Conference Leadership</span>
          </Link>
        </div>
      </div>
    </>
  );
}
