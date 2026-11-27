export interface RouteLandmark {
  step: string;
  title: string;
  hint: string;
  time: string;
}

export const CAFE_INFO = {
  name: "the cove.",
  displayName: "The Cove",
  subtitle: "Coffee House + Coworking Space · Estd. 2024",
  handle: "@_thecove._",
  instagramUrl:
    "https://www.instagram.com/_thecove._?igsh=aXh5aXVoaHZ0dXVu&utm_source=qr",
  tagline: "Slow brews. Warm corners. Space to discover you.",
  wallQuote: "What is your version of Cove?",
  shortSubline:
    "Specialty coffee house, coworking space & Aravali-view rooftop in Kala Kuan, Alwar.",
  rating: "4.7",
  reviewCount: "530+",
  costForTwo: "₹500 for two",
  dietary: "100% Pure Veg",
  hours: {
    daily: "12:00 PM – 11:00 PM",
    bestForWork: "12:00 PM – 5:30 PM",
    bestForHangout: "6:00 PM – 11:00 PM",
  },
  contact: {
    phoneDisplay: "+91 92160 16060",
    phoneHref: "tel:+919216016060",
    whatsappNumber: "919216016060",
  },
  location: {
    short: "Kala Kuan, Alwar",
    landmark: "Near Chetan Enclave & Gardenia Nursery",
    fullAddress:
      "5 Chetan Enclave, Near Gardenia Nursery, Kala Kuan, Aravali Vihar, Alwar, Rajasthan 301001",
    coords: {
      lat: 27.5474,
      lng: 76.5935,
      label: "27.5474° N, 76.5935° E",
    },
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=27.5474,76.5935&travelmode=driving",
    googleMapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=The+Cove+Chetan+Enclave+Kala+Kuan+Alwar",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=27.5474,76.5935+(The+Cove+Alwar)&z=16&output=embed",
  },
  routeSteps: [
    {
      step: "01",
      title: "Jaipur Road",
      hint: "Head toward Aravali Vihar / Kala Kuan",
      time: "Start",
    },
    {
      step: "02",
      title: "Gardenia Nursery Rd",
      hint: "Turn onto the leafy nursery lane",
      time: "2 min",
    },
    {
      step: "03",
      title: "5 Chetan Enclave",
      hint: "Spot the emerald green The COVE storefront",
      time: "Arrive",
    },
  ] as RouteLandmark[],
  marqueeItems: [
    "COFFEE HOUSE + COWORKING SPACE",
    "18-HOUR COLD BREW",
    "ARAVALI HILLS ROOFTOP",
    "100% PURE VEG",
    "AVOCADO TOAST & PESTO PASTA",
    "RATTAN WORK LOUNGE",
    "ESTD 2024 · ALWAR",
    "OPEN DAILY 12–11 PM",
  ],
} as const;
