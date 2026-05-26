// Stripe hosted payment links (the original "we" config). Donating opens these
// in a new tab — no embedded checkout. Amounts/recurrence are set on Stripe.
export const give = {
  general: "https://donate.stripe.com/7sI8wA5oc0Kgf1CbJ4",
  mcdcDorm: "https://donate.stripe.com/3cs8wA3g478E06IdRb",
  mcdcFeeding: "https://donate.stripe.com/5kA7sw3g4boU5r2cN6",
  maasaiBush: "https://donate.stripe.com/fZe004aIw50w8DecNc",
  maasaiGirls: "https://donate.stripe.com/3cs4gkaIw2So5r27sT",
  serbia: "https://donate.stripe.com/14k5ko17WcsY6v67sW",
  pakistan: "https://donate.stripe.com/28o7swaIweB6aLm5kP",
  floodRelief: "https://donate.stripe.com/dR67sw8AoakQbPq9B6",
  sponsorElementary: "https://buy.stripe.com/8wM6oscQE78EbPq5kI",
  sponsorHighSchool: "https://buy.stripe.com/4gw7swdUI78E9Hi00p",
  sponsorFullDorm: "https://buy.stripe.com/4gM3cv3hyfGy2RDauAgIo0y",
} as const;

export const phones = {
  bob: { label: "(623) 680-2950", tel: "6236802950" },
  ruby: { label: "(623) 680-3191", tel: "6236803191" },
  lori: { label: "(330) 957-1795", tel: "3309571795" },
};

export const primaryNav = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Kenya — MCDC", path: "/kenya-mcdc" },
  { label: "Kenya — Maasai", path: "/kenya-maasai" },
  { label: "Global Outreach", path: "/global-outreach" },
  { label: "Give", path: "/give" },
  { label: "Sponsor", path: "/sponsor-a-child" },
  { label: "Contact", path: "/contact" },
];

export const secondaryNav = [
  { label: "Faith", path: "/faith" },
  { label: "Gospel", path: "/gospel" },
];
