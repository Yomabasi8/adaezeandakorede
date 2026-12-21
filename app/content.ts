// All the words on the site live here, so they can be edited in one place.

export const couple = {
  bride: "Adaeze",
  groom: "Akorede",
  hashtag: "#AandKForever",
};

// Saturday, 20 February 2027. The countdown runs to midnight West Africa Time
// (UTC+1). Change the time part if you want it to count to the ceremony start.
export const wedding = {
  isoStart: "2027-02-20T00:00:00+01:00",
  weekday: "Saturday",
  longDate: "20 February 2027",
  shortDate: "20 · 02 · 2027",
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

// PLACEHOLDER: replace with the couple's real wishlist.
// `link` is optional; leave it out if there is no shop link.
export const wishlist: { item: string; note: string; link?: string }[] = [
  { item: "Kitchen Essentials", note: "Cookware, blender and the little things that make a home" },
  { item: "Home Appliances", note: "Microwave, standing fan, washing machine" },
  { item: "Bed & Bath", note: "Quality linens, towels and duvets" },
  { item: "Dinnerware Set", note: "For many shared meals and Sunday lunches" },
  { item: "Honeymoon Fund", note: "Help us make our first memories as husband and wife" },
  { item: "Home Décor", note: "Art, frames and pieces to make our house a home" },
];

// PLACEHOLDER: replace with the couple's real account details before sharing the link.
export const account = {
  bankName: "Bank Name",
  accountName: "Account Name",
  accountNumber: "0000000000",
};

// "A Glimpse of Us" gallery. Add more photos to public/Images and list them here;
// the strip repeats them automatically so it always scrolls endlessly.
export const gallery: { src: string; width: number; height: number; alt: string }[] = [
  { src: "/Images/couples.jpeg", width: 736, height: 920, alt: "Adaeze and Akorede, smiling together" },
];

// "Colours of the Day". Leave the list empty to show the "revealed soon" state.
// When the colours are ready, add them like: { name: "Wine", hex: "#7A1B21" }.
// `group` is optional, e.g. "Ladies" / "Gentlemen" to show two rows.
export const colours: { name: string; hex: string; group?: string }[] = [
  { name: "Champagne Gold", hex: "#CFAF74" },
  { name: "Ivory Grace", hex: "#F6F0E1" },
  { name: "Navy", hex: "#1F2A44" },
  { name: "Sage Green", hex: "#9CAF88" },
];
export const coloursNote =
  "We would love for you to celebrate with us dressed in the colours of our day.";
