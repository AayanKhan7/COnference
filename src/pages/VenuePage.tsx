import { ArrowUpRight, MapPin } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function VenuePage() {
  const { venue, institution } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Venue & Accommodation"
        description="Campus address, directions, Pune transit connectivity, and accommodation guidance for ImCReTE 2027 (Hybrid Mode) at TAE Pune."
      />
      <PageHeader
        title="Venue and accommodation"
        subtitle="How to reach the Trinity Academy of Engineering campus and where to stay nearby."
        breadcrumbs={[{ label: 'About' }, { label: 'Venue & Accommodation' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-16">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 min-w-0 flex flex-col border border-border rounded-md overflow-hidden bg-white">
            <img
              src="/images/banner1.jpg"
              alt="Trinity Academy of Engineering campus near Bopdeo Ghat, Pune"
              width="800"
              height="500"
              className="w-full aspect-[16/10] object-cover campus-photo-grade"
            />
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-lg font-bold text-secondary">
                    {venue.institutionName}
                  </h2>
                  <p className="text-xs text-text-subtle font-medium mt-0.5">{venue.trustName}</p>
                  <p className="text-sm text-text-muted mt-2.5 leading-relaxed">
                    {venue.addressLine1}
                    <br />
                    {venue.addressLine2}
                    <br />
                    {venue.cityStatePin}, {venue.country}
                  </p>
                </div>
              </div>

              <a
                href={venue.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold"
              >
                <span>Open directions in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 relative border border-border rounded-md overflow-hidden bg-surface min-h-[380px] lg:min-h-full">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-engineering-grid">
              <MapPin className="w-8 h-8 text-primary mb-2" aria-hidden="true" />
              <p className="font-display text-base font-bold text-secondary">
                {venue.institutionName}
              </p>
              <p className="text-xs sm:text-sm text-text-muted mt-1 max-w-sm">
                {venue.addressLine1}, {venue.addressLine2}, {venue.cityStatePin}
              </p>
              <a
                href={venue.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-border bg-white text-xs font-semibold text-primary hover:bg-surface-alt"
              >
                <span>View campus location in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Map showing Trinity Academy of Engineering, Pune"
              src={venue.mapEmbedUrl}
              className="relative z-10 w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="section-heading text-secondary pb-3 border-b border-border">
            Reaching the campus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'By air',
                text: 'Pune International Airport (Lohegaon) connects to major domestic and international routes. Direct cab services reach the campus via Kondhwa-Saswad Road.',
              },
              {
                title: 'By rail',
                text: 'Pune Junction Railway Station connects across India. Cabs, autorickshaws, and PMPML city buses operate towards Kondhwa and Khadimachine Chowk.',
              },
              {
                title: 'By road',
                text: 'Located near Khadimachine Chowk on Kondhwa-Saswad Road (Bopdeo Ghat approach), with convenient connectivity from Katraj Bypass and highway corridors.',
              },
            ].map(({ title, text }) => (
              <div key={title} className="space-y-2">
                <h3 className="font-display text-base font-bold text-secondary">{title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="accommodation" className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-border">
          <div className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-secondary">
              Nearby accommodation
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[58ch]">
              Outstation authors and delegates can choose from hotels and guesthouses across
              Kondhwa, Undri, NIBM Road, Wanowrie, and Katraj. Verified campus or partner
              accommodation advisories will be published once arrangements are confirmed.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-secondary">Conference helpdesk</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[58ch]">
              For campus entry or logistics assistance, reach the Trinity Academy of Engineering
              office at{' '}
              <strong className="text-secondary tabular-nums whitespace-nowrap">
                {institution.phones[0]}
              </strong>{' '}
              /{' '}
              <strong className="text-secondary tabular-nums whitespace-nowrap">
                {institution.phones[1]}
              </strong>{' '}
              or email{' '}
              <a
                href={`mailto:${institution.officeEmail}`}
                className="text-primary font-medium hover:underline"
              >
                {institution.officeEmail}
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
