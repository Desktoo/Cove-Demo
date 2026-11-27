export interface EventCollab {
  name: string;
  websiteUrl: string;
  note?: string;
}

export interface CafeEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  space: string;
  entry: string;
  description: string;
  image: string;
  featured?: boolean;
  collab?: EventCollab;
  createdAt: string;
}

export const EVENT_SPACE_OPTIONS = [
  "Aravali Hills Rooftop",
  "Indoor AC Coworking Lounge",
  "Specialty Brew Bar",
] as const;

export const EVENT_COVER_PRESETS = [
  {
    label: "Aravali Rooftop",
    src: "/images/cove-rooftop-hills.jpg",
  },
  {
    label: "Emerald Lounge",
    src: "/images/cove-interior.jpg",
  },
  {
    label: "Espresso Bar",
    src: "/images/cove-espresso-bar.jpg",
  },
  {
    label: "18h Cold Brew",
    src: "/images/cove-cold-brew.jpg",
  },
  {
    label: "Night Storefront",
    src: "/images/cove-storefront-night.jpg",
  },
] as const;

export const DEFAULT_EVENTS: CafeEvent[] = [
  {
    id: "manual-brew-lab",
    title: "Manual Brew & Pour-Over Lab",
    dateLabel: "Sat, 6 Dec",
    timeLabel: "4:30 PM – 6:30 PM",
    space: "Specialty Brew Bar",
    entry: "₹299 incl. tasting",
    description:
      "Taste our small-batch 18-hour cold brews and hand-pour single-origin Indian roasts with live barista tips.",
    image: "/images/cove-espresso-bar.jpg",
    featured: true,
    collab: {
      name: "Blue Tokai Coffee Roasters",
      websiteUrl: "https://bluetokaicoffee.com",
      note: "Bean & Roaster Collab",
    },
    createdAt: "2026-11-27T10:00:00.000Z",
  },
  {
    id: "aravali-sunset-acoustic",
    title: "Aravali Acoustic Sunset",
    dateLabel: "Sun, 14 Dec",
    timeLabel: "6:00 PM – 9:30 PM",
    space: "Aravali Hills Rooftop",
    entry: "Free Entry",
    description:
      "Unplugged indie sets under warm rooftop Edison lights with golden-hour mountain views and hot cappuccinos.",
    image: "/images/cove-rooftop-hills.jpg",
    featured: false,
    collab: {
      name: "The Cove Community",
      websiteUrl:
        "https://www.instagram.com/_thecove._?igsh=aXh5aXVoaHZ0dXVu&utm_source=qr",
      note: "Community Night",
    },
    createdAt: "2026-11-27T10:05:00.000Z",
  },
  {
    id: "cowork-builders-friday",
    title: "Creators & Founders Cowork Sprint",
    dateLabel: "Fri, 19 Dec",
    timeLabel: "1:00 PM – 5:30 PM",
    space: "Indoor AC Coworking Lounge",
    entry: "₹0 Desk Fee",
    description:
      "Bring your laptop for an afternoon deep-work sprint with Alwar freelancers, designers, and indie builders.",
    image: "/images/cove-interior.jpg",
    featured: false,
    createdAt: "2026-11-27T10:10:00.000Z",
  },
];

export function normalizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}
