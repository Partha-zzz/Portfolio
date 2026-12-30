/**
 * Public view counts, read from the channel pages on COUNTED_ON: every Instagram
 * reel added up, plus the YouTube channel total. Update all the numbers together.
 */
export const COUNTED_ON = "30 Dec 2026";
export const PLATFORM_VIEWS = { Instagram: "6.8M", YouTube: "2.6M" };
/** The two platforms together, rounded down */
export const TOTAL_VIEWS_MILLIONS = 9;

export interface AiVideo {
  id: string;
  title: string;
  platform: keyof typeof PLATFORM_VIEWS;
  views: string;
  href: string;
  poster: string;
  /** A few silent seconds, 9:16, under 5 seconds long */
  clip: string;
}

/** The three most watched */
export const AI_VIDEOS: AiVideo[] = [
  {
    id: "phone",
    title: "Uncle reads your phone on the bus",
    platform: "Instagram",
    views: "3M",
    href: "https://www.instagram.com/reel/DhZg2JUvqbb/",
    poster: "/ai-videos/phone.jpg",
    clip: "/ai-videos/phone.mp4",
  },
  {
    id: "onion",
    title: "Uncle has layers, like an onion",
    platform: "YouTube",
    views: "2.3M",
    href: "https://www.youtube.com/shorts/42vuvzP6Ldw",
    poster: "/ai-videos/onion.jpg",
    clip: "/ai-videos/onion.mp4",
  },
  {
    id: "marksheet",
    title: "Uncle asks your marks. You find his.",
    platform: "Instagram",
    views: "895K",
    href: "https://www.instagram.com/reel/DhhJnaFgHT7/",
    poster: "/ai-videos/marksheet.jpg",
    clip: "/ai-videos/marksheet.mp4",
  },
];
