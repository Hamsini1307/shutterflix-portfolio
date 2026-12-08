/**
 * Single source of truth for all Shutterflix video works.
 * Categories: "commercial" | "event" | "edit" | "director"
 */

export const SHOWREEL_ITEMS = [
  {
    id: "showreel-sangeet",
    key: "showreel",
    isShowreel: true,
    episode: "REEL 01",
    title: "Sangeet Night",
    category: "event",
    categoryLabel: "Sangeet & Celebration",
    duration: "00:50",
    thumbnail: "/media/posters/showreel-sangeet.jpg",
    previewLoop: "/media/showreel-sangeet.mp4",
    videoUrl: "/media/showreel-sangeet.mp4",
    description:
      "High-energy Sangeet Night dance, lights, and celebration reel filmed by Shutterflix.",
  },
  {
    id: "showreel-model",
    key: "showreel",
    isShowreel: true,
    episode: "REEL 02",
    title: "Model Shoot",
    category: "event",
    categoryLabel: "Model Shoot",
    duration: "00:48",
    thumbnail: "/media/posters/showreel.jpg",
    previewLoop: "/media/showreel.mp4",
    videoUrl: "/media/showreel.mp4",
    description:
      "Portraits, movement, and styled visuals directed, shot, and edited by Arjun in Mangalore.",
  },
  {
    id: "showreel-commercial",
    key: "showreel",
    isShowreel: true,
    episode: "REEL 03",
    title: "Commercial Shoot",
    category: "commercial",
    categoryLabel: "Commercial Shoot",
    duration: "00:38",
    thumbnail: "/media/posters/showreel-commercial.jpg",
    previewLoop: "/media/showreel-commercial.mp4",
    videoUrl: "/media/showreel-commercial.mp4",
    description:
      "Brand production and dynamic commercial showcase directed and color-graded by Arjun.",
  },
];

export const SHOWREEL_WORK = SHOWREEL_ITEMS[0];

export const WORKS_BY_KEY = {
  showreel: SHOWREEL_WORK,
  showreelSangeet: SHOWREEL_ITEMS[0],
  showreelModel: SHOWREEL_ITEMS[1],
  showreelCommercial: SHOWREEL_ITEMS[2],
};

export const WORKS = [
  // ================= 01 / COMMERCIAL (5 films) =================
  {
    id: "comm-01",
    episode: "EP 01",
    title: "Boat Inauguration",
    category: "commercial",
    categoryLabel: "Commercial",
    duration: "00:49",
    thumbnail: "/media/posters/C1.jpg",
    previewLoop: "/media/C1.mp4",
    videoUrl: "/media/C1.mp4",
    visualStyle: "amber-macro",
    description:
      "Commercial boat launch film shot and edited by Arjun in Mangalore.",
  },
  {
    id: "comm-02",
    episode: "EP 02",
    title: "Car Delivery",
    category: "commercial",
    categoryLabel: "Commercial",
    duration: "00:45",
    thumbnail: "/media/posters/C2.jpg",
    previewLoop: "/media/C2.mp4",
    videoUrl: "/media/C2.mp4",
    visualStyle: "crimson-streak",
    description:
      "Showroom car delivery film crafted with dynamic pacing and crisp color.",
  },
  {
    id: "comm-03",
    episode: "EP 03",
    title: "Wedding Hall Showcase",
    category: "commercial",
    categoryLabel: "Commercial",
    duration: "00:46",
    thumbnail: "/media/posters/C3.jpg",
    previewLoop: "/media/C3.mp4",
    videoUrl: "/media/C3.mp4",
    visualStyle: "gold-bokeh",
    description:
      "Architectural venue and wedding hall showcase filmed in Mangalore.",
  },
  {
    id: "comm-04",
    episode: "EP 04",
    title: "Traditional Attire",
    category: "commercial",
    categoryLabel: "Commercial",
    duration: "00:19",
    thumbnail: "/media/posters/C4.jpg",
    previewLoop: "/media/C4.mp4",
    videoUrl: "/media/C4.mp4",
    visualStyle: "urban-grid",
    description:
      "Traditional wear campaign reel with warm tones and detail framing.",
  },
  {
    id: "comm-05",
    episode: "EP 05",
    title: "Team Spotlight",
    category: "commercial",
    categoryLabel: "Commercial",
    duration: "00:39",
    thumbnail: "/media/posters/C5.jpg",
    previewLoop: "/media/C5.mp4",
    videoUrl: "/media/C5.mp4",
    visualStyle: "ember-flame",
    description:
      "High-impact team feature cut engineered for digital campaigns.",
  },

  // ================= 02 / EVENT SHOOTS (5 films) =================
  {
    id: "event-01",
    episode: "EP 01",
    title: "Birthday Celebration",
    category: "event",
    categoryLabel: "Event Shoots",
    duration: "00:53",
    thumbnail: "/media/posters/E1.jpg",
    previewLoop: "/media/E1.mp4",
    videoUrl: "/media/E1.mp4",
    visualStyle: "dusk-silhouette",
    description:
      "Candid birthday moments, warm ambient lighting, and cinematic coverage.",
  },
  {
    id: "event-02",
    episode: "EP 02",
    title: "Car Pooja",
    category: "event",
    categoryLabel: "Event Shoots",
    duration: "00:42",
    thumbnail: "/media/posters/E2.jpg",
    previewLoop: "/media/E2.mp4",
    videoUrl: "/media/E2.mp4",
    visualStyle: "crimson-studio",
    description:
      "Traditional vehicle pooja highlights captured with rhythm and clean color.",
  },
  {
    id: "event-03",
    episode: "EP 03",
    title: "Engagement Celebration",
    category: "event",
    categoryLabel: "Event Shoots",
    duration: "00:41",
    thumbnail: "/media/posters/E3.jpg",
    previewLoop: "/media/E3.mp4",
    videoUrl: "/media/E3.mp4",
    visualStyle: "monsoon-mood",
    description:
      "Story-driven engagement film crafted with expressive color and fluid motion.",
  },
  {
    id: "event-04",
    episode: "EP 04",
    title: "Ganesh Chaturthi",
    category: "event",
    categoryLabel: "Event Shoots",
    duration: "01:24",
    thumbnail: "/media/posters/E4.jpg",
    previewLoop: "/media/E4.mp4",
    videoUrl: "/media/E4.mp4",
    visualStyle: "aperture-ring",
    description:
      "Atmospheric Ganesh Chaturthi festival coverage filmed on location.",
  },
  {
    id: "event-05",
    episode: "EP 05",
    title: "Wedding Day",
    category: "event",
    categoryLabel: "Event Shoots",
    duration: "01:02",
    thumbnail: "/media/posters/E5.jpg",
    previewLoop: "/media/E5.mp4",
    videoUrl: "/media/E5.mp4",
    visualStyle: "noir-beam",
    description:
      "Full wedding day highlights edited for timeless replay.",
  },

  // ================= 03 / EDITS (5 films) =================
  {
    id: "edit-01",
    episode: "EP 01",
    title: "Krishna Janmashtami",
    category: "edit",
    categoryLabel: "Edits",
    duration: "01:01",
    thumbnail: "/media/posters/R1.jpg",
    previewLoop: "/media/R1.mp4",
    videoUrl: "/media/R1.mp4",
    visualStyle: "speed-ramp",
    description:
      "High-energy Mosaru Kudike & Krishna Janmashtami cut with precision pacing.",
  },
  {
    id: "edit-02",
    episode: "EP 02",
    title: "Theyyam",
    category: "edit",
    categoryLabel: "Edits",
    duration: "00:21",
    thumbnail: "/media/posters/R2.jpg",
    previewLoop: "/media/R2.mp4",
    videoUrl: "/media/R2.mp4",
    visualStyle: "waveform-red",
    description:
      "High-contrast Theyyam flame & ritual edit with atmospheric depth.",
  },
  {
    id: "edit-03",
    episode: "EP 03",
    title: "Ganesh Chaturthi",
    category: "edit",
    categoryLabel: "Edits",
    duration: "00:46",
    thumbnail: "/media/posters/R3.jpg",
    previewLoop: "/media/R3.mp4",
    videoUrl: "/media/R3.mp4",
    visualStyle: "viewfinder-hud",
    description:
      "Beat-synced Ganesh Chaturthi social reel crafted with Premiere Pro and After Effects.",
  },
  {
    id: "edit-04",
    episode: "EP 04",
    title: "Team Spotlight",
    category: "edit",
    categoryLabel: "Edits",
    duration: "00:39",
    thumbnail: "/media/posters/R4.jpg",
    previewLoop: "/media/R4.mp4",
    videoUrl: "/media/R4.mp4",
    visualStyle: "amber-macro",
    description:
      "Short-form vertical team story designed for instant scroll-stopping hooks.",
  },
  {
    id: "edit-05",
    episode: "EP 05",
    title: "Clips of Guruvayur Temple",
    category: "edit",
    categoryLabel: "Edits",
    duration: "00:35",
    thumbnail: "/media/posters/R5.jpg",
    previewLoop: "/media/R5.mp4",
    videoUrl: "/media/R5.mp4",
    visualStyle: "crimson-anamorphic",
    description:
      "Morning atmosphere and graded visual reel filmed at Guruvayur Temple.",
  },

  // ================= 04 / DIRECTOR'S CUTS (5 films) =================
  {
    id: "dir-03",
    episode: "CUT 01",
    title: "Live Event Atmosphere",
    category: "director",
    categoryLabel: "Director's Cut",
    duration: "00:50",
    thumbnail: "/media/posters/event-shoot.jpg",
    previewLoop: "/media/event-shoot.mp4",
    videoUrl: "/media/event-shoot.mp4",
    visualStyle: "crimson-studio",
    description:
      "Low-light event storytelling driven by sound design and rhythm.",
  },
  {
    id: "dir-04",
    episode: "CUT 02",
    title: "Theyyam Glimpse",
    category: "director",
    categoryLabel: "Director's Cut",
    duration: "00:21",
    thumbnail: "/media/posters/R2.jpg",
    previewLoop: "/media/R2.mp4",
    videoUrl: "/media/R2.mp4",
    visualStyle: "ember-flame",
    description:
      "High-contrast Theyyam flame, ritual energy, and atmospheric coastal texture.",
  },
  {
    id: "dir-02",
    episode: "CUT 03",
    title: "Commercial Feature Cut",
    category: "director",
    categoryLabel: "Director's Cut",
    duration: "00:38",
    thumbnail: "/media/posters/commercial-shoot.jpg",
    previewLoop: "/media/commercial-shoot.mp4",
    videoUrl: "/media/commercial-shoot.mp4",
    visualStyle: "crimson-streak",
    description:
      "Flagship commercial production filmed and finished in Mangalore.",
  },
  {
    id: "dir-05",
    episode: "CUT 04",
    title: "Hall Showcase",
    category: "director",
    categoryLabel: "Director's Cut",
    duration: "00:46",
    thumbnail: "/media/posters/C3.jpg",
    previewLoop: "/media/C3.mp4",
    videoUrl: "/media/C3.mp4",
    visualStyle: "noir-beam",
    description:
      "Architectural venue and wedding hall film capturing light, depth, and scale.",
  },
  {
    id: "dir-01",
    episode: "CUT 05",
    title: "Shutterflix Showreel — 2026",
    category: "director",
    categoryLabel: "Director's Cut",
    duration: "00:48",
    thumbnail: "/media/posters/showreel.jpg",
    previewLoop: "/media/showreel.mp4",
    videoUrl: "/media/showreel.mp4",
    visualStyle: "crimson-anamorphic",
    description:
      "Arjun's signature montage spanning commercial spots, events, and custom grades.",
  },
];

export const COLOR_GRADE_COMPARISONS = [
  {
    id: "grade-01",
    title: "Original Capture → Shutterflix Warm Grade",
    beforeImage: "/media/before.jpg",
    afterImage: "/media/after.jpg",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    description:
      "Drag the slider across this Mangalore frame to compare the original capture against Shutterflix's warm cinematic color finish.",
  },
];
