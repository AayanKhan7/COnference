import {
  ArrowUpRight,
  BedDouble,
  Bus,
  HelpCircle,
  MapPin,
  Plane,
  Train,
} from 'lucide-react';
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
        eyebrow="Travel & Campus Guide"
        title="Venue & Accommodation"
        subtitle="Directions to Trinity Academy of Engineering, Pune, travel connectivity, and nearby delegate accommodation guidance."
        breadcrumbs={[
          { label: 'Explore' },
          { label: 'Venue & Accommodation' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <div className="border border-border rounded-lg overflow-hidden bg-white">
              <img
                src="/images/banner1.jpg"
                alt="Trinity Academy of Engineering campus, Bopdev Ghat, Pune"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-lg font-bold text-secondary">
                      {venue.institutionName}
                    </h2>
                    <p className="text-xs text-text-subtle font-medium">{venue.trustName}</p>
                    <p className="text-sm text-text-muted mt-2 leading-relaxed">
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
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
                >
                  <span>Open Directions in Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 relative border border-border rounded-lg overflow-hidden bg-surface h-[380px] sm:h-[440px]">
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
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-white text-xs font-semibold text-primary hover:bg-surface-alt"
              >
                <span>View Campus Location in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Map showing Trinity Academy of Engineering, Pune"
              src={venue.mapEmbedUrl}
              className="relative z-10 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
            Reaching the Campus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border border-border rounded-lg p-5 bg-white space-y-2">
              <Plane className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-secondary">By Air</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Pune International Airport (Lohegaon) connects to major domestic and international
                routes. Direct cab services reach the campus via Kondhwa-Saswad Road.
              </p>
            </div>
            <div className="border border-border rounded-lg p-5 bg-white space-y-2">
              <Train className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-secondary">By Rail</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Pune Junction Railway Station connects across India. Cabs, autorickshaws, and PMPML
                city buses operate towards Kondhwa and Khadimachine Chowk.
              </p>
            </div>
            <div className="border border-border rounded-lg p-5 bg-white space-y-2">
              <Bus className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-secondary">By Road</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Located near Khadimachine Chowk on Kondhwa-Saswad Road (Bopdev Ghat approach), with
                convenient connectivity from Katraj Bypass and highway corridors.
              </p>
            </div>
          </div>
        </section>

        <section id="accommodation" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-border rounded-lg p-6 bg-surface space-y-2.5">
            <BedDouble className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-secondary">
              Nearby Accommodation Guidance
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              Outstation authors and delegates can choose from hotels and guesthouses across
              Kondhwa, Undri, NIBM Road, Wanowrie, and Katraj. Verified campus/partner
              accommodation advisories will be published once conference dates are announced.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-surface space-y-2.5">
            <HelpCircle className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-secondary">Conference Helpdesk</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              For campus entry or logistics assistance, reach the Trinity Academy of Engineering
              office at{' '}
              <strong className="text-secondary">{institution.phones.join(' / ')}</strong> or
              email{' '}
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
