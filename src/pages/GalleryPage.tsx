import { galleryPhotos } from '../config/conference';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function GalleryPage() {
  return (
    <>
      <PageMeta
        title="Campus & Academic Gallery"
        description="Verified photographs of Trinity Academy of Engineering campus, central library, and academic facilities in Pune."
      />
      <PageHeader
        eyebrow="Visual Showcase"
        title="Campus & Academic Gallery"
        subtitle="Verified photography of Trinity Academy of Engineering, Pune. Filter by category or open any photograph in full view."
        breadcrumbs={[
          { label: 'Explore' },
          { label: 'Gallery' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <GalleryLightbox photos={galleryPhotos} />
      </div>
    </>
  );
}
