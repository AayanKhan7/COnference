import { ArrowUpRight, Award, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function AboutTaePage() {
  const { institution, venue } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="About TAE & KJEI"
        description="Institutional profile of KJ's Educational Institutes (KJEI) and Trinity Academy of Engineering (TAE), Pune."
      />
      <PageHeader
        title="About Trinity Academy of Engineering & KJEI"
        subtitle="The college, its history and the facilities you'll find on campus."
        breadcrumbs={[{ label: 'About' }, { label: 'About TAE & KJEI' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-16">
        {/* About KJEI */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Educational Trust</span>
            </div>
            <h2 className="section-heading">
              KJ&apos;s Educational Institutes (KJEI), Pune
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
              KJ&apos;s Educational Institutes (KJEI), established in {institution.establishedKjei},
              is committed to empowering youth through skills, creativity, ethical values, and
              experiential learning for national socio-economic development.
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
              KJEI&apos;s 125-acre green campus sits near the Sahyadri Hills along Kondhwa-Saswad
              Road.
            </p>
          </div>

          <div className="lg:col-span-5 min-w-0 bg-surface border border-border rounded-md p-6 sm:p-7 space-y-4">
            <h3 className="font-display text-base font-bold text-secondary">
              KJEI Institutional Snapshot
            </h3>
            <dl className="grid grid-cols-2 gap-3.5 text-sm">
              {[
                ['KJEI Established', institution.establishedKjei],
                ['Campus Area', '125 Acres'],
                ['DTE Institute Code', institution.dteCode],
                ['TAE Founded', institution.establishedTae],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-md border border-border bg-white p-4 space-y-1"
                >
                  <dt className="text-xs text-text-subtle">{label}</dt>
                  <dd className="font-display text-lg font-bold text-secondary tabular-nums">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <hr className="border-border" />

        {/* About TAE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 min-w-0 order-2 lg:order-1">
            <div className="border border-border rounded-md overflow-hidden bg-white">
              <img
                src="/images/banner1.jpg"
                alt="Trinity Academy of Engineering campus and Sahyadri hills"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover campus-album-photo"
              />
              <div className="p-4 bg-surface border-t border-border flex flex-wrap items-center justify-between gap-3">
                <img
                  src="/images/naac-logo.png"
                  alt="NAAC A+ Grade"
                  className="h-8 w-auto object-contain"
                />
                <img
                  src="/images/sppu.png"
                  alt="Savitribai Phule Pune University"
                  className="h-8 w-auto object-contain"
                />
                <img
                  src="/images/aicte.jpg"
                  alt="AICTE Approved"
                  className="h-7 w-auto object-contain"
                />
                <img
                  src="/images/iic.jpg"
                  alt="Institution Innovation Council"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 space-y-4 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Host Institute</span>
            </div>
            <h2 className="section-heading">
              Trinity Academy of Engineering (TAE), Pune
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
              Founded in {institution.establishedTae}, {venue.institutionName} provides modern
              laboratories, libraries, hostels, sports facilities, and learning infrastructure.
              Dedicated faculty support application-oriented teaching, research, certification, and
              industry interaction.
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[66ch]">
              Accredited with <strong className="text-secondary">{institution.naacGrade}</strong>,{' '}
              {institution.approvals}, and affiliated to {institution.affiliation}.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={institution.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
              >
                <span>Visit Official TAE Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/organizing-committee"
                className="text-sm font-semibold text-secondary hover:text-primary transition-colors"
              >
                View Leadership &amp; Patrons →
              </Link>
            </div>
          </div>
        </section>

        <hr className="border-border" />

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-surface border border-border rounded-md p-7 space-y-3">
            <p className="text-xs font-semibold text-primary">Institutional Vision</p>
            <h2 className="font-display text-2xl font-bold text-secondary">Vision</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              To be a premier knowledge center of the nation for socio-economic development.
            </p>
          </article>

          <article className="bg-surface border border-border rounded-md p-7 space-y-3">
            <p className="text-xs font-semibold text-primary">Institutional Mission</p>
            <h2 className="font-display text-2xl font-bold text-secondary">Mission</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              To provide education that combines rigorous academics with joy of discovery through
              sustained efforts and dynamic strategies in building innovative, participatory,
              problem-based learning practices and research that leads to capacity building of the
              students.
            </p>
          </article>
        </section>
      </div>
    </>
  );
}
