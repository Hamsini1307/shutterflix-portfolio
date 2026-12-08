export const CONTACT_CONFIG = {
  phoneDisplay: "+91 91082 26354",
  phoneHref: "tel:+919108226354",
  email: "shutterflix22@gmail.com",
  emailHref:
    "mailto:shutterflix22@gmail.com?subject=Shoot%20Enquiry%20from%20Shutterflix%20Website",
  instagramHref: "https://www.instagram.com/shutterflix_/",
  instagramHandle: "@shutterflix_",
  whatsappNumber: "919108226354",
  liveSiteUrl: "", // Optional: set once deployed (e.g. "https://shutterflix.in")
  defaultWhatsAppMessage:
    "Hi Arjun, I found you on your Shutterflix website and I want to book a shoot.",
};

export function getWhatsAppUrl(customMessage) {
  const msg = customMessage || CONTACT_CONFIG.defaultWhatsAppMessage;
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export const WHAT_CAN_I_DO = [
  {
    id: "commercial-shoots",
    title: "Commercial Shoots",
    subtitle: "Brand films, product spotlights & ads",
    route: "/commercial",
    tilt: -6,
    gradient: "from-[#4d0c10] via-[#2b090b] to-[#170b09]",
    textClass: "text-[#f2e4d6]",
    borderClass: "border-[#d71920]/45",
    icon: "clapperboard",
  },
  {
    id: "event-shoots",
    title: "Event Shoots",
    subtitle: "Weddings, celebrations & live event films",
    route: "/events",
    tilt: -2,
    gradient: "from-[#d9c3b0] via-[#cbb099] to-[#b2947b]",
    textClass: "text-[#140d0a]",
    borderClass: "border-[#f2e4d6]/60",
    icon: "camera",
  },
  {
    id: "video-editing",
    title: "Video Editing",
    subtitle: "Narrative assembly, VFX & color grading",
    route: "/edits",
    tilt: 3,
    gradient: "from-[#4d240f] via-[#2d1509] to-[#180d07]",
    textClass: "text-[#f2e4d6]",
    borderClass: "border-[#d9c3b0]/30",
    icon: "sliders",
  },
  {
    id: "reels",
    title: "Reels",
    subtitle: "Beat-synced vertical cuts built to hook",
    route: "/edits",
    tilt: 7,
    gradient: "from-[#221510] via-[#1a100c] to-[#140d0a]",
    textClass: "text-[#d9c3b0]",
    borderClass: "border-[#d9c3b0]/35",
    icon: "film",
  },
];

export const CREATIVE_APP_TOOLS = [
  {
    id: "camera-rig",
    name: "Sony + iPhone 17 Pro",
    code: "FX",
    bg: "#1f120e",
    border: "#d71920",
    text: "#f2e4d6",
    caption: "4K Camera Rig",
    tilt: -3.5,
    isCameraRig: true,
  },
  {
    id: "premiere",
    name: "Premiere Pro",
    code: "Pr",
    bg: "#00005B",
    border: "#9999FF",
    text: "#9999FF",
    caption: "Narrative Assembly",
    tilt: 2.5,
  },
  {
    id: "after-effects",
    name: "After Effects",
    code: "Ae",
    bg: "#00005B",
    border: "#9999FF",
    text: "#9999FF",
    caption: "Motion & VFX",
    tilt: -2,
  },
  {
    id: "lightroom",
    name: "Lightroom",
    code: "Lr",
    bg: "#001E36",
    border: "#31A8FF",
    text: "#31A8FF",
    caption: "Photo Color",
    tilt: 3,
  },
  {
    id: "capcut",
    name: "CapCut",
    code: "CC",
    bg: "#111111",
    border: "#d9c3b0",
    text: "#ffffff",
    caption: "Quick Reels",
    tilt: -3,
    isCapCut: true,
  },
];

export const TIMELINE_CLIPS = [
  {
    id: "plan",
    number: "01",
    label: "PLAN",
    title: "01 PLAN",
    description: "Brief, concept, storyboard and shot list.",
    color: "#d71920",
    bgClass: "bg-[#d71920]/85 border-[#ff5a5f]/50 text-white",
    startPct: 0,
    endPct: 25,
  },
  {
    id: "shoot",
    number: "02",
    label: "SHOOT",
    title: "02 SHOOT",
    description: "Sony camera + iPhone 17 Pro, lighting and direction on set.",
    color: "#b45309",
    bgClass: "bg-[#7c2d12]/85 border-[#f59e0b]/45 text-[#f2e4d6]",
    startPct: 25,
    endPct: 50,
  },
  {
    id: "edit",
    number: "03",
    label: "EDIT",
    title: "03 EDIT",
    description:
      "Cut in Premiere Pro, motion in After Effects, photos graded in Lightroom, quick reels in CapCut.",
    color: "#d9c3b0",
    bgClass: "bg-[#b0957e]/85 border-[#f2e4d6]/60 text-[#140d0a]",
    startPct: 50,
    endPct: 75,
  },
  {
    id: "deliver",
    number: "04",
    label: "DELIVER",
    title: "04 DELIVER",
    description: "Final film, reels and photos, ready to post.",
    color: "#2b1b15",
    bgClass: "bg-[#2b1b15]/95 border-[#d9c3b0]/35 text-[#f2e4d6]",
    startPct: 75,
    endPct: 100,
  },
];

export const ASK_SHUTTERFLIX_FAQS = [
  {
    id: "services",
    label: "Services",
    answer:
      "Shutterflix specializes in Commercial Shoots (brand films, product ads), Event Shoots (weddings, celebrations & live reels), high-retention Reels, and full Video Editing & Color Grading.",
  },
  {
    id: "pricing",
    label: "Pricing",
    answer: "Contact for a quote",
  },
  {
    id: "location",
    label: "Location",
    answer: "Bijai, Mangalore",
  },
  {
    id: "book",
    label: "Book a shoot",
    answer:
      "Tap 'Chat on WhatsApp' below or call +91 91082 26354 to lock in your shoot dates with Arjun directly.",
  },
];
