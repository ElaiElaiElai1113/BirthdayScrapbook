import coverPhoto from "../assets/photos/cover.jpg";
import editorPortrait from "../assets/photos/photo1.jpg";
import featurePhoto from "../assets/photos/photo2.jpg";
import spreadPhotoA from "../assets/photos/photo3.jpg";
import spreadPhotoB from "../assets/photos/photo4.jpg";
import spreadPhotoC from "../assets/photos/photo5.jpg";

// Customization guide:
// 1) Replace imports above with your own images (or keep filenames and replace files).
// 2) Edit `MAGAZINE_ISSUE` and `magazinePages` below.
// 3) Optional scrapbook polish per page:
//    - `decorations`: floating tags/stamps
//    - `coverNameplate`: recipient badge on the cover
//    - `layout` on `photo_spread`: "collage_a" | "collage_b" | "polaroid_strip"

export type ScrapbookDecoration = {
  kind: "tag" | "stamp";
  text: string;
  position:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "center-left"
    | "center-right";
  tone?: "sepia" | "rose" | "olive";
  rotateDeg?: number;
};

type BasePageData = {
  decorations?: ScrapbookDecoration[];
};

export type CoverPageData = {
  type: "cover";
  title: string;
  subtitle?: string;
  coverImage: string;
  headlines: string[];
  issueLabel?: string;
  coverNameplate?: string;
} & BasePageData;

export type EditorsLetterPageData = {
  type: "editors_letter";
  heading: string;
  body: string;
  signature?: string;
  portrait?: string;
} & BasePageData;

export type FeatureArticlePageData = {
  type: "feature";
  kicker?: string;
  heading: string;
  subheading?: string;
  body: string;
  image?: string;
  caption?: string;
} & BasePageData;

export type PhotoSpreadPageData = {
  type: "photo_spread";
  heading: string;
  subheading?: string;
  layout?: "collage_a" | "collage_b" | "polaroid_strip";
  photos: { src: string; caption?: string }[];
} & BasePageData;

export type AlbumGalleryPageData = {
  type: "album_gallery";
  heading: string;
  subheading?: string;
  layout?: "rows" | "columns" | "masonry";
  photos: { src: string; width: number; height: number; alt?: string; caption?: string }[];
} & BasePageData;

export type QuotePageData = {
  type: "quote";
  quote: string;
  attribution?: string;
  backgroundImage?: string;
} & BasePageData;

export type TimelinePageData = {
  type: "timeline";
  heading: string;
  items: { yearOrLabel: string; text: string }[];
} & BasePageData;

export type ClosingPageData = {
  type: "closing";
  heading: string;
  body: string;
  footerNote?: string;
} & BasePageData;

export type MagazinePage =
  | CoverPageData
  | EditorsLetterPageData
  | FeatureArticlePageData
  | PhotoSpreadPageData
  | AlbumGalleryPageData
  | QuotePageData
  | TimelinePageData
  | ClosingPageData;

export type MagazineIssueMeta = {
  label: string;
  date: string;
  dedication: string;
};

export const DEFAULT_MAGAZINE_ISSUE: MagazineIssueMeta = {
  label: "Birthday Issue",
  date: "February 2026",
  dedication: "A special edition made with gratitude, joy, and good coffee.",
};

export const DEFAULT_MAGAZINE_PAGES: MagazinePage[] = [
  {
    type: "cover",
    title: "The Birthday Edition",
    subtitle: "A small magazine about your big impact",
    coverImage: coverPhoto,
    issueLabel: "Vol. 01 / Celebration Number",
    coverNameplate: "For Alex",
    decorations: [
      { kind: "tag", text: "Birthday 2026", position: "bottom-left", tone: "rose", rotateDeg: -3 },
      { kind: "stamp", text: "keepsake", position: "bottom-right", tone: "sepia", rotateDeg: 8 },
    ],
    headlines: [
      "Editor’s Letter: What this year taught all of us",
      "Feature: The quiet art of showing up for people",
      "Photo Spread: Favorite scenes, smiles, and moments",
      "Timeline: Highlights worth keeping forever",
    ],
  },
  {
    type: "editors_letter",
    heading: "Editor’s Letter",
    portrait: editorPortrait,
    signature: "With love, Your Editorial Team",
    decorations: [
      { kind: "tag", text: "From the desk", position: "top-right", tone: "olive", rotateDeg: 5 },
    ],
    body: `This issue is built around one idea: the best birthdays are less about spectacle and more about presence.\n\nYou have a way of making everyday moments feel intentional. A quick message becomes encouragement. A shared meal becomes a memory. A difficult week becomes lighter because you notice what others need.\n\nSo this magazine is our way of pausing to document the atmosphere you create around you: thoughtful, warm, and full of momentum.\n\nHappy birthday. We hope this year meets your kindness with new adventures, deep rest, and the kind of joy that lingers.`,
  },
  {
    type: "feature",
    kicker: "Feature Story",
    heading: "A Year Written in Small Wins",
    subheading:
      "The moments that mattered most were often the ones no one planned for.",
    image: featurePhoto,
    caption: "A reminder that the best days are usually built from simple scenes.",
    decorations: [
      { kind: "stamp", text: "featured", position: "top-right", tone: "sepia", rotateDeg: 6 },
    ],
    body: `There was no single headline moment that defined this year. Instead, it was shaped by a steady run of thoughtful choices: calling when someone needed support, staying patient when timelines shifted, and making room for laughter even on busy days.\n\nThat rhythm matters. It changes the people around you. Friends feel seen. Family feels grounded. Work gets done with a little more grace. In a world that celebrates dramatic breakthroughs, you made consistency look extraordinary.\n\nIf this next chapter follows the same pattern, it will be a strong one: curious mornings, brave decisions, meaningful conversations, and enough spontaneity to keep every month interesting.`,
  },
  {
    type: "feature",
    kicker: "Profile",
    heading: "Style Notes for the Year Ahead",
    subheading: "Move gently. Build boldly. Celebrate often.",
    decorations: [
      { kind: "tag", text: "notes", position: "top-left", tone: "sepia", rotateDeg: -5 },
    ],
    body: `If there is a theme for the coming year, it is this: protect what gives you energy. Keep the habits that help you feel clear. Say yes to projects that stretch you, and no to noise that drains your attention.\n\nMake space for new photos, longer walks, honest conversations, and the kind of celebrations that do not need perfect planning to feel beautiful.\n\nThis issue predicts a strong season of momentum, with generous amounts of joy, excellent meals, and stories worth retelling.`,
  },
  {
    type: "photo_spread",
    heading: "Photo Spread",
    subheading: "Replace these with your favorite images from the year.",
    layout: "collage_b",
    decorations: [
      { kind: "stamp", text: "film roll", position: "top-right", tone: "olive", rotateDeg: 8 },
    ],
    photos: [
      { src: spreadPhotoA, caption: "Weekend light and unplanned laughter." },
      { src: spreadPhotoB, caption: "A candid moment worth framing." },
      { src: spreadPhotoC, caption: "Another memory that still feels fresh." },
    ],
  },
  {
    type: "album_gallery",
    heading: "Contact Sheet",
    subheading: "A quiet collection of moments from the year, arranged like a keepsake contact sheet.",
    layout: "rows",
    decorations: [
      { kind: "stamp", text: "contact sheet", position: "top-left", tone: "sepia", rotateDeg: -5 },
    ],
    photos: [
      {
        src: spreadPhotoA,
        width: 1200,
        height: 900,
        caption: "Golden hour and quiet joy.",
        alt: "Golden hour moment",
      },
      {
        src: spreadPhotoB,
        width: 1200,
        height: 900,
        caption: "A candid laugh worth keeping.",
        alt: "Candid laugh",
      },
      {
        src: spreadPhotoC,
        width: 1200,
        height: 900,
        caption: "A memory with the right kind of noise.",
        alt: "Memory snapshot",
      },
      {
        src: featurePhoto,
        width: 900,
        height: 1200,
        caption: "Portrait detail for the archive.",
        alt: "Portrait detail",
      },
    ],
  },
  {
    type: "quote",
    quote:
      "A well-lived year is not measured only by milestones, but by the people who feel more at home because you were there.",
    attribution: "Birthday Issue, Editorial Desk",
    backgroundImage: coverPhoto,
    decorations: [
      { kind: "tag", text: "favorite line", position: "top-left", tone: "rose", rotateDeg: -4 },
    ],
  },
  {
    type: "timeline",
    heading: "Highlights Timeline",
    decorations: [
      { kind: "stamp", text: "archive", position: "top-right", tone: "sepia", rotateDeg: 6 },
    ],
    items: [
      {
        yearOrLabel: "Jan",
        text: "Started the year with clear goals and a calmer pace.",
      },
      {
        yearOrLabel: "Apr",
        text: "Made time for friends and built stronger routines.",
      },
      {
        yearOrLabel: "Jul",
        text: "Said yes to a new challenge and handled it with grace.",
      },
      {
        yearOrLabel: "Oct",
        text: "Collected stories, photos, and quiet wins worth keeping.",
      },
      {
        yearOrLabel: "Today",
        text: "Celebrated another year of growth, warmth, and good taste.",
      },
    ],
  },
  {
    type: "closing",
    heading: "To the Next Chapter",
    body: "Happy birthday. May the year ahead be spacious enough for rest, ambitious enough to excite you, and full of the people and places that make life feel rich.",
    footerNote: "End of issue • Keep flipping back whenever you need a reminder of how loved you are.",
    decorations: [
      { kind: "tag", text: "save this page", position: "top-left", tone: "olive", rotateDeg: -6 },
    ],
  },
];

// Backward-compatible aliases
export const MAGAZINE_ISSUE = DEFAULT_MAGAZINE_ISSUE;
export const magazinePages = DEFAULT_MAGAZINE_PAGES;
