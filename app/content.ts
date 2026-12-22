// All the words on the site live here, so they can be edited in one place.

export const couple = {
  bride: "Adaeze",
  groom: "Akorede",
  hashtag: "#AA4ever",
};

// Saturday, 20 February 2027. The countdown runs to midnight West Africa Time
// (UTC+1). Change the time part if you want it to count to the ceremony start.
export const wedding = {
  isoStart: "2027-02-20T00:00:00+01:00",
  weekday: "Saturday",
  longDate: "20 February 2027",
  shortDate: "20 · 02 · 2027",
  location: "Asaba, Delta State",
};

export const toast =
  "To friendship, to a commitment that doesn't weaken with time, and two hearts that keep choosing each other.";

export const story = [
  {
    year: "2025",
    title: "First Hello",
    text: "We met at church in 2025 and crossed paths a few times before reconnecting in 2026.",
  },
  {
    year: "2026",
    title: "Something Beautiful",
    text: "What began as casual conversations gradually grew into a meaningful connection, built on shared values, understanding and genuine affection.",
  },
  {
    year: "2027",
    title: "Forever Begins",
    text: "February 20th, 2027, we seal the final deal as we begin our journey to forever.",
  },
];

export const storyClosing =
  "A beautiful connection, a deliberate choice, and a lifetime of bliss.";

// The couple's wishlist. `note` and `link` are optional.
export const wishlist: { item: string; note?: string; link?: string }[] = [
  { item: "Gas Cooker", note: "Maxi or Hisense, 60\u00a0×\u00a060" },
  { item: "Microwave" },
  { item: "Washing Machine" },
  { item: "Air Fryer" },
  { item: "Deep Freezer" },
  { item: "Vacuum Cleaner" },
]

// RSVP. `tel` is the number in international form, used for the tap-to-call link.
export const rsvp = {
  text: "Kindly RSVP to confirm your attendance and reserve your accommodation slot.",
  phones: [
    { display: "0814 854 7234", tel: "+2348148547234" },
    { display: "0704 480 3073", tel: "+2347044803073" },
  ],
  // Pre-filled in the WhatsApp chat when a guest picks "WhatsApp".
  whatsappMessage: "Hello! I would like to RSVP for Adaeze & Akorede's wedding on 20 February 2027.",
};

export const account = {
  bankName: "Fidelity Bank",
  accountName: "Ruth Onyeogi O.",
  accountNumber: "6237561182",
};

// "Colours of the Day". Leave the list empty to show the "revealed soon" state.
// When the colours are ready, add them like: { name: "Navy", hex: "#1F2A44" }.
// `group` is optional, e.g. "Ladies" / "Gentlemen" to show two rows.
export const colours: { name: string; hex: string; group?: string }[] = [
  { name: "Champagne Gold", hex: "#CFAF74" },
  { name: "Ivory Grace", hex: "#F6F0E1" },
  { name: "Navy", hex: "#1F2A44" },
  { name: "Sage Green", hex: "#9CAF88" },
];
export const coloursNote =
  "We would love for you to celebrate with us dressed in the colours of our day.";

// Photo albums. Paste each Google Drive share link into `link` when it is ready;
// until then the button shows "Coming soon" and can't be clicked.
export const galleries: { label: string; link: string }[] = [
  { label: "Proposal", link: "https://drive.google.com/drive/folders/1SHn8FEUXnuLxnPQGUfr2MW7Yt1oaEN06" },
  { label: "Introduction", link: "https://drive.google.com/drive/folders/1TaAmM6lI8yq7jyzFbUnHEKt-tImF5lhp" },
  { label: "Traditional Marriage", link: "" },
  { label: "White Wedding", link: "" },
];
