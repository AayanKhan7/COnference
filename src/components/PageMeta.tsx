import { useEffect } from 'react';
import { conferenceConfig } from '../config/conference';

interface PageMetaProps {
  title: string;
  description: string;
  includeEventSchema?: boolean;
}

export function PageMeta({ title, description, includeEventSchema = false }: PageMetaProps) {
  useEffect(() => {
    document.title = `${title} | ${conferenceConfig.shortName} — TAE Pune`;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    const existingScript = document.getElementById('conference-event-schema');
    if (existingScript) {
      existingScript.remove();
    }

    // Only output Event structured data when conference dates are officially confirmed.
    if (
      includeEventSchema &&
      conferenceConfig.dates.confirmed &&
      conferenceConfig.dates.startDateISO
    ) {
      const script = document.createElement('script');
      script.id = 'conference-event-schema';
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: `${conferenceConfig.shortName}: ${conferenceConfig.fullTitle}`,
        startDate: conferenceConfig.dates.startDateISO,
        endDate: conferenceConfig.dates.endDateISO ?? conferenceConfig.dates.startDateISO,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: conferenceConfig.venue.institutionName,
          address: {
            '@type': 'PostalAddress',
            streetAddress: `${conferenceConfig.venue.addressLine1}, ${conferenceConfig.venue.addressLine2}`,
            addressLocality: 'Pune',
            postalCode: '411048',
            addressRegion: 'MH',
            addressCountry: 'IN',
          },
        },
        organizer: {
          '@type': 'EducationalOrganization',
          name: conferenceConfig.venue.institutionName,
          url: conferenceConfig.institution.officialWebsite,
        },
      });
      document.head.appendChild(script);
    }
  }, [title, description, includeEventSchema]);

  return null;
}
