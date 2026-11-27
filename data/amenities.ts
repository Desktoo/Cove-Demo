export type VibeModeId = "work" | "date" | "squad";
export type WorkspaceZoneId = "indoor" | "bar" | "rooftop";

export interface AmenityItem {
  id: string;
  title: string;
  shortDesc: string;
  usageBadge?: string;
  icon: "wifi" | "plug" | "sofa" | "camera" | "bag" | "accessibility";
  mostUsed?: boolean;
}

export interface VibePreset {
  id: VibeModeId;
  label: string;
  bestHours: string;
  energyLevel: number;
  energyLabel: string;
  bestSpot: string;
  pairing: string;
  perks: string[];
}

export interface WorkspaceZone {
  id: WorkspaceZoneId;
  name: string;
  shortTab: string;
  tag: string;
  seats: string;
  outlets: string;
  noise: string;
  bestFor: string;
  bestWindow: string;
  image: string;
  highlights: string[];
}

export const COWORKING_OVERVIEW = {
  eyebrow: "Coffee House + Coworking Space",
  title: "Built to work. Styled to unwind.",
  subtitle:
    "Alwar's cozy coffee-house coworking hub — quiet AC indoor lounge, specialty brew refills, and an Aravali-view rooftop.",
  quietWindow: "12:00 PM – 5:30 PM",
  spendRule: "Zero desk fee · Fuel up on specialty coffee & fresh plates",
  honestNote:
    "Open-seating cafe coworking lounge (indoor AC cane lounge + open rooftop). Message on WhatsApp to reserve tables for 4+ remote work or study teams.",
  quickSpecs: [
    { label: "Official Format", value: "Cafe + Coworking" },
    { label: "Prime Work Hours", value: "12:00 – 5:30 PM" },
    { label: "Power & Seating", value: "AC Lounge + Rooftop" },
    { label: "Accessibility", value: "Step-Free & Parking" },
  ],
} as const;

export const WORKSPACE_ZONES: WorkspaceZone[] = [
  {
    id: "indoor",
    name: "Indoor Rattan Lounge",
    shortTab: "AC Lounge",
    tag: "Most Used · Focus",
    seats: "Cushioned window bench & cane chairs",
    outlets: "Wall sockets along perimeter",
    noise: "Calm & cool AC",
    bestFor: "Deep work, coding, writing, solo laptop hours",
    bestWindow: "12:00 PM – 5:30 PM",
    image: "/images/cove-interior.jpg",
    highlights: [
      "Backlit emerald cove wall",
      "Soft warm lighting",
      "Zero rush afternoon vibe",
    ],
  },
  {
    id: "bar",
    name: "Espresso Bar Tables",
    shortTab: "Brew Bar",
    tag: "Quick Refills · Solo",
    seats: "Warm timber 2 & 4-seaters",
    outlets: "Near wall-side tables",
    noise: "Gentle espresso buzz",
    bestFor: "Study sprints, calls, 18-hour cold brew sessions",
    bestWindow: "12:00 PM – 6:00 PM",
    image: "/images/cove-espresso-bar.jpg",
    highlights: [
      "Steps from specialty brew bar",
      "Fresh pastry & bottle counter",
      "Ideal for 1-on-1 syncs",
    ],
  },
  {
    id: "rooftop",
    name: "Aravali Hills Rooftop",
    shortTab: "Rooftop",
    tag: "Most Loved · Sunset",
    seats: "Open-air terrace wicker tables",
    outlets: "Best for charged laptops & sunset hangouts",
    noise: "Breezy & scenic",
    bestFor: "Golden-hour brainstorms, coffee dates & evening squads",
    bestWindow: "4:30 PM – 11:00 PM",
    image: "/images/cove-rooftop-hills.jpg",
    highlights: [
      "Direct Aravali mountain views",
      "Warm hanging Edison bulbs",
      "Alwar's favorite sunset spot",
    ],
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: "work-corners",
    title: "Dedicated Coworking Lounge",
    shortDesc: "Rattan seating, window bench, cool AC & wall plug points.",
    usageBadge: "Most Used · Day",
    icon: "plug",
    mostUsed: true,
  },
  {
    id: "cozy-seating",
    title: "Aravali-View Rooftop",
    shortDesc: "Open-air terrace with warm lights overlooking the hills.",
    usageBadge: "Most Loved",
    icon: "sofa",
    mostUsed: true,
  },
  {
    id: "photo-corners",
    title: "Emerald Wall & Arch Mirror",
    shortDesc: "Signature glowing THE COVE wall made for golden-hour snaps.",
    usageBadge: "Most Tagged",
    icon: "camera",
    mostUsed: true,
  },
  {
    id: "guest-wifi",
    title: "Wi-Fi & Calm Playlists",
    shortDesc: "Ask at the espresso bar for guest Wi-Fi; mellow acoustic tunes.",
    usageBadge: "Ask Staff",
    icon: "wifi",
  },
  {
    id: "accessible",
    title: "Verified Accessibility",
    shortDesc: "Wheelchair-friendly entrance, seating, parking & hearing loop.",
    usageBadge: "Inclusive",
    icon: "accessibility",
  },
  {
    id: "takeaway",
    title: "Bottled Cold Brews & Takeaway",
    shortDesc: "18-hour cold brew bottles to go, pure-veg kitchen & delivery.",
    icon: "bag",
  },
];

export const VIBE_PRESETS: VibePreset[] = [
  {
    id: "work",
    label: "Work & Sip",
    bestHours: "12:00 PM – 5:30 PM",
    energyLevel: 2,
    energyLabel: "Calm & focused",
    bestSpot: "Indoor window bench & rattan lounge tables",
    pairing: "Classic 18-Hour Cold Brew + Avocado Sourdough Toast",
    perks: ["Cool quiet AC", "Wall plug access", "Specialty brew refills"],
  },
  {
    id: "date",
    label: "Golden Hour",
    bestHours: "5:00 PM – 8:00 PM",
    energyLevel: 3,
    energyLabel: "Warm & scenic",
    bestSpot: "Aravali Hills rooftop under hanging Edison lamps",
    pairing: "Brewed-With-Care Cappuccino + House Tiramisu",
    perks: ["Mountain sunset view", "Warm terrace lights", "Cozy 2-seaters"],
  },
  {
    id: "squad",
    label: "Evening Squad",
    bestHours: "7:30 PM – 11:00 PM",
    energyLevel: 5,
    energyLabel: "Lively & social",
    bestSpot: "Rooftop group tables or backlit Cove wall lounge",
    pairing: "Creamy Pesto Penne + Veg Burger & Fries + Thick Shakes",
    perks: ["Shareable plates", "Open till 11 PM", "Photo-ready corners"],
  },
];
