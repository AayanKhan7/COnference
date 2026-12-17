import { Link } from 'react-router-dom';
import { Award, Building2, Compass, GraduationCap } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function AboutConferencePage() {
  return (
    <>
      <PageMeta
        title="About the Conference"
        description={`Learn about the vision, objectives, scope, and academic outcomes of ${conferenceConfig.shortName} at Trinity Academy of Engineering, Pune.`}
      />
      <PageHeader
        eyebrow="Conference Overview"
        title={`About ${conferenceConfig.shortName}`}
        subtitle={conferenceConfig.fullTitle}
        breadcrumbs={[
          { label: 'About' },
          { label: 'About the Conference' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary">
              Scholarly Vision &amp; Purpose
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              <strong>{conferenceConfig.shortName}</strong> is designed as a rigorous international
              forum hosted by {conferenceConfig.venue.institutionName} under{' '}
              {conferenceConfig.venue.trustName}, Pune, in association with{' '}
              {conferenceConfig.association.partnerName}. The conference addresses the convergence
              of transformative engineering systems and cognitive technologies.
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              By bringing together researchers from computer science, artificial intelligence,
              electronics, robotics, mechanical, civil, and sustainable energy domains, TECHTONIC
              2027 seeks to catalyze reproducible scientific methodologies and translational
              engineering impact.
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
              Facilitate rigorous peer-reviewed knowledge exchange bridging foundational theory,
              experimental benchmarking, and deployable engineering systems.
            </p>
          </div>
          <div className="bg-surface border border-border rounded-lg p-6 space-y-2">
            <Compass className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-secondary">Multidisciplinary Scope</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Span twelve specialized tracks covering cognitive computing, cybersecurity, embedded
              hardware, industrial automation, smart infrastructure, and green energy.
            </p>
          </div>
          <div className="bg-surface border border-border rounded-lg p-6 space-y-2">
            <Award className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-secondary">Academic Outcomes</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Cultivate international academic partnerships, mentored doctoral research dialogue,
              and high-integrity scholarly proceedings.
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
            to="/call-for-papers"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface text-secondary text-sm font-semibold transition-colors"
          >
            <span>View Call for Papers</span>
          </Link>
        </div>
      </div>
    </>
  );
}
