/**
 * Editable configuration for availability, stats, testimonials, and FAQ.
 */

export const AVAILABILITY_BADGE = {
  enabled: true,
  text: "Available for bookings",
};

// replace with real numbers
export const SITE_STATS = [
  {
    id: "projects",
    value: 45,
    suffix: "+",
    label: "Projects Delivered",
  },
  {
    id: "experience",
    value: 3,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    id: "clients",
    value: 30,
    suffix: "+",
    label: "Happy Clients",
  },
];

// replace with real client reviews
export const TESTIMONIALS = [
  {
    id: "review-1",
    quote:
      "Placeholder review: Clean visuals, crisp pacing, and fast delivery for our commercial campaign in Mangalore.",
    name: "Client Review 01",
    role: "Commercial Shoot Client",
  },
  {
    id: "review-2",
    quote:
      "Placeholder review: Arjun captured every key moment of our event with natural color and cinematic energy.",
    name: "Client Review 02",
    role: "Event Shoot Client",
  },
  {
    id: "review-3",
    quote:
      "Placeholder review: Sharp edits, balanced color grading, and seamless reel cuts that elevated our online presence.",
    name: "Client Review 03",
    role: "Video Editing & Reels Client",
  },
];

export const FAQ_ITEMS = [
  {
    id: "turnaround",
    question: "What is your typical turnaround time?",
    answer:
      "Most reels and photo edits are delivered within 1–2 days. Full commercial films and multi-day event highlights typically take 3–4 days depending on project scope.",
  },
  {
    id: "travel",
    question: "Do you travel outside Mangalore for shoots?",
    answer:
      "Yes! Shutterflix is based in Bijai, Mangalore and covers shoots across Udupi, Manipal, Bengaluru, and all over Karnataka.",
  },
  {
    id: "pricing",
    question: "How is pricing structured?",
    answer:
      "Every shoot is custom-quoted around locations, hours, deliverables, and post-production needs. Contact on WhatsApp for a tailored quote.",
  },
  {
    id: "formats",
    question: "What video and photo formats are delivered?",
    answer:
      "Deliverables include 4K / 1080p MP4 masters (16:9 widescreen and 9:16 vertical Reels) plus high-resolution color-graded JPEGs via Google Drive.",
  },
  {
    id: "booking",
    question: "How do I book a shoot with Shutterflix?",
    answer:
      "Use the Quick Quote Builder below or tap 'Let's roll' to message Arjun directly on WhatsApp (+91 91082 26354) with your preferred dates and shoot type.",
  },
];
