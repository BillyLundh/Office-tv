/**
 * Add files under public/media/images or public/media/videos and list them here.
 * Paths are relative to the site root. order is ascending; duration is seconds for slideshow playback.
 */
export type MediaItem = { filename: string; type: 'image' | 'video'; title?: string; duration?: number; order?: number };
export const MEDIA_ITEMS: MediaItem[] = [
  // { filename: 'welcome.jpg', type: 'image', title: 'Welcome', duration: 12 },
  // { filename: 'team.mp4', type: 'video', title: 'Team film', order: 2 },
];

export const SLIDESHOW_DEFAULT_SECONDS = 12;
