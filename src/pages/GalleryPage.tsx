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
        title="Campus & Academic Gallery"
        subtitle="A look around the campus, library and laboratories at Trinity Academy of Engineering."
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
