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
        eyebrow="Host Institution"
        title="About Trinity Academy of Engineering & KJEI"
        subtitle="Academic heritage, accreditation credentials, and campus infrastructure in Pune, India."
        breadcrumbs={[
          { label: 'About' },
          { label: 'About TAE & KJEI' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* About KJEI */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              Educational Trust
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary">
              KJ&apos;s Educational Institutes (KJEI), Pune
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Founded in {institution.establishedKjei} by Hon. Shri. Kalyan J. Jadhav, KJ&apos;s
              Educational Institutes (KJEI) was established with a mission to provide accessible,
              high-caliber technical education that fosters employment readiness, entrepreneurship,
              and nation-building.
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Occupying a scenic 125-acre green valley campus at the foothills of Bopdev Ghat along
              Kondhwa-Saswad Road, KJEI serves over 8,000 students in a serene academic setting.
            </p>
          </div>

          <div className="lg:col-span-5 min-w-0 bg-surface border border-border rounded-lg p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-secondary">
              KJEI Institutional Snapshot
            </h3>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div className="border-t border-border pt-3">
                <dt className="text-xs text-text-subtle">KJEI Established</dt>
                <dd className="font-display text-lg font-bold text-secondary mt-0.5">
                  {institution.establishedKjei}
                </dd>
              </div>
              <div className="border-t border-border pt-3">
                <dt className="text-xs text-text-subtle">Campus Area</dt>
                <dd className="font-display text-lg font-bold text-secondary mt-0.5">125 Acres</dd>
              </div>
              <div className="border-t border-border pt-3">
                <dt className="text-xs text-text-subtle">Student Community</dt>
                <dd className="font-display text-lg font-bold text-secondary mt-0.5">8,000+</dd>
              </div>
              <div className="border-t border-border pt-3">
                <dt className="text-xs text-text-subtle">DTE Institute Code</dt>
                <dd className="font-display text-lg font-bold text-secondary mt-0.5">
                  {institution.dteCode}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <hr className="border-border" />

        {/* About TAE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 min-w-0 order-2 lg:order-1">
            <div className="border border-border rounded-lg overflow-hidden bg-white">
              <img
                src="/images/banner1.jpg"
                alt="Trinity Academy of Engineering campus and Sahyadri hills"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-4 bg-surface border-t border-border flex flex-wrap items-center gap-3">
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
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Award className="w-4 h-4" aria-hidden="true" />
              Host Institute
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary">
              Trinity Academy of Engineering (TAE), Pune
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Established in {institution.establishedTae}, {venue.institutionName} spans 12 acres
              with 22,000 sq. m. of constructed academic facilities, specialized laboratories,
              central library, workshops, and seminar halls backed by the Sahyadri hills.
            </p>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Accredited with <strong>{institution.naacGrade}</strong>, {institution.approvals},
              and affiliated to {institution.affiliation}, TAE offers undergraduate, postgraduate
              (M.E., MCA), and doctoral (Ph.D.) programs across Computer, IT, AI &amp; ML, E&amp;TC,
              Mechanical, and Civil Engineering.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={institution.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
              >
                <span>Visit Official TAE Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/organizing-committee"
                className="text-sm font-semibold text-secondary hover:text-primary"
              >
                View Leadership &amp; Patrons &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
