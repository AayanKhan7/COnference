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
        breadcrumbs={[{ label: 'Explore' }, { label: 'Gallery' }]}
      />

      <div className="container-wide py-12 lg:py-16">
        <GalleryLightbox photos={galleryPhotos} />
      </div>
    </>
  );
}
