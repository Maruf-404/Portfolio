export interface Project {
  id: string;
  name: string;
  category: string;
  location: string;
  description: string;
  screenshots: string[];
  /** Carousel cover image (the app's home screen). Falls back to screenshots[0] when unset. */
  coverScreenshot?: string;
  stack: string[];
  link: string;
  featured: boolean;
}

// Screenshots are real app captures in /images/<project>-<screen>.jpeg.
// coverScreenshot is each app's home screen; it also falls back to screenshots[0] when unset.
export const projects: Project[] = [
  {
    id: "kittyhawk",
    name: "KittyHawk",
    category: "AVIATION",
    location: "USA",
    description:
      "An aviation-focused social network and agentic AI platform connecting pilots, mechanics, dispatchers, drone operators, and industry professionals to streamline communication, track jobs, source parts, and build community.",
    screenshots: [
      "/images/kittyhawk-boarding.jpeg",
      "/images/kittyhawk-home.jpeg",
      "/images/kittyhawk-orville.jpeg",
      "/images/kittyhawk-jobs.jpeg",
      "/images/kittyhawk-qa.jpeg",
      "/images/kittyhawk-profile.jpeg",
    ],
    coverScreenshot: "/images/kittyhawk-home.jpeg",
    stack: ["REACT NATIVE", "NODE.JS", "FIREBASE", "SUPABASE"],
    link: "https://kittyhawk.com",
    featured: true,
  },
  {
    id: "grodify",
    name: "Grodify",
    category: "E-COMMERCE",
    location: "USA",
    description:
      "A digital marketplace for flyer templates and custom flyer design services, available on both iOS and Android.",
    screenshots: [
      "/images/grodify-onboarding.jpeg",
      "/images/grodify-home.jpeg",
      "/images/grodify-flyers.jpeg",
      "/images/grodify-cart.jpeg",
      "/images/grodify-profile.jpeg",
    ],
    coverScreenshot: "/images/grodify-home.jpeg",
    stack: ["REACT NATIVE", "NODE.JS", "FIREBASE"],
    link: "https://grodify.com",
    featured: true,
  },
  {
    id: "digital-labours",
    name: "Digital Labours",
    category: "MARKETPLACE",
    location: "INDIA",
    description:
      "Uber-model home services marketplace. Users book nearby workers — masons, plumbers, electricians. Workers accept requests and arrive on the specified date. Premium engineering category on subscription. Separate worker and user apps.",
    screenshots: [
      "/images/digital-labours-home.jpeg",
      "/images/digital-labours-service.jpeg",
      "/images/digital-labours-bookings.jpeg",
      "/images/digital-labours-profile.jpeg",
    ],
    coverScreenshot: "/images/digital-labours-home.jpeg",
    stack: ["REACT NATIVE", "NODE.JS", "FIREBASE"],
    link: "#",
    featured: true,
  },
  {
    id: "solar-cleaning",
    name: "Solar Cleaning",
    category: "SERVICES",
    location: "INDIA",
    description:
      "Booking platform for solar-related services and materials. Showroom owners and users can schedule solar cleaning, maintenance, and purchase materials.",
    screenshots: [
      "/images/solar-cleaner-login.jpeg",
      "/images/solar-cleaner-1.jpeg",
      "/images/solar-cleaner-help.jpeg",
    ],
    coverScreenshot: "/images/solar-cleaner-1.jpeg",
    stack: ["REACT NATIVE", "PHP", "FIREBASE"],
    link: "#",
    featured: false,
  },
];
