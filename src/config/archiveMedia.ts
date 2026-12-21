import mediaManifest from './archive-media.json' with { type: 'json' };
import type { ArchiveGalleryImage } from '../types/conference';

type MediaType =
  | 'photos'
  | 'covers-posters'
  | 'online-session-screenshots'
  | 'certificate-ceremony-13-oct';

interface MediaManifestRecord {
  path: string;
  event: string;
  type: string;
  caption: string;
  width: number;
  height: number;
}

const manifestRecords: MediaManifestRecord[] = mediaManifest;

const categoryLabels: Record<MediaType, string> = {
  photos: 'Event photographs',
  'covers-posters': 'Conference covers and posters',
  'online-session-screenshots': 'Online-session screenshots',
  'certificate-ceremony-13-oct': 'Certificate ceremony · 13 October 2023',
};

function isMediaType(type: string): type is MediaType {
  return Object.prototype.hasOwnProperty.call(categoryLabels, type);
}

export function archiveMediaFor(...events: string[]): ArchiveGalleryImage[] {
  return manifestRecords
    .filter((asset) => events.includes(asset.event))
    .map((asset) => {
      if (!isMediaType(asset.type)) {
        throw new Error(`Unknown archive media category "${asset.type}" for "${asset.path}".`);
      }

      return {
        id: asset.path,
        src: `/images/past-conferences/${asset.path}`,
        alt: asset.caption,
        caption: asset.caption,
        category: categoryLabels[asset.type],
        width: asset.width,
        height: asset.height,
      };
    });
}
