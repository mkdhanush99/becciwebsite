// Photographs on the homepage BECCI cards. They are illustrative images created with AI image generation
// (Figma AI, Nov 2026) for this website. They do not show real BECCI members, staff or events.
export interface Photo { src: string; alt: string }

const img = (n: string) => `/images/home/${n}`;

export const photos = {
  // The BECCI story: one entrepreneur at five stages of his journey (client-supplied, Dec 2026).
  beginning: { src: img('story-1-beginning'), alt: 'A young entrepreneur sketching his first business plan at a desk by a window overlooking a highway flyover' },
  enterprise: { src: img('story-2-enterprise'), alt: 'The entrepreneur with a tablet beside a container truck at his new logistics yard' },
  collaboration: { src: img('story-3-collaboration'), alt: 'The entrepreneur in a suit planning routes on a map of India in a boardroom' },
  commerce: { src: img('story-4-commerce'), alt: 'The entrepreneur in a hard hat signing off cargo at a port with cranes and container trucks' },
  impact: { src: img('story-5-impact'), alt: 'The entrepreneur walking through his glass office above a fleet of container trucks' },
} satisfies Record<string, Photo>;

export const PHOTO_NOTE = 'The photographs on the homepage cards are illustrative images created with AI. They do not show real BECCI members, staff or events.';

export const srcset = (p: Photo) => `${p.src}-640.webp 640w, ${p.src}-1024.webp 1024w`;
