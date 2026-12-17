import { Link } from 'react-router-dom';
import { Archive, ArrowRight, Info } from 'lucide-react';
import { previousEditions } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PreviousConferencesPage() {
  return (
    <>
      <PageMeta
        title="Previous Conferences"
        description="Archive of earlier ImCReTE conference editions associated with Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        eyebrow="Conference Archive"
        title="Previous Conferences"
        subtitle="Historical archive for the 1st–3rd ImCReTE editions leading up to the 4th edition in April 2027."
        breadcrumbs={[
          { label: 'Explore' },
          { label: 'Previous Conferences' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary flex items-center gap-2">
            <Archive className="w-5 h-5 text-primary" aria-hidden="true" />
            Editions Archive
          </h2>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            <span>Explore Campus Gallery</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {previousEditions.length === 0 ? (
          <div className="border border-border rounded-lg p-6 sm:p-8 bg-surface flex items-start gap-3.5">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <h3 className="font-display text-lg font-bold text-secondary">
                4th International Edition — ImCReTE 2027 (2nd &amp; 3rd April 2027)
              </h3>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-3xl">
                ImCReTE 2027 marks the 4th edition of the International Multidisciplinary
                Conference on Research, Technology &amp; Engineering. Verified proceedings links,
                brochures, and archival records from earlier editions will be published here once
                compiled by the organizing committee.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {previousEditions.map((edition) => (
              <article
                key={edition.year}
                className="border border-border rounded-lg p-6 bg-white space-y-3"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {edition.year} Edition
                </span>
                <h3 className="font-display text-lg font-bold text-secondary">{edition.title}</h3>
                <p className="text-xs text-text-subtle">{edition.dates}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
