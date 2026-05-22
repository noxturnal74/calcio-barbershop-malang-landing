export const brandConfig = {
  "slug": "calcio-barbershop-malang",
  "repo": "calcio-barbershop-malang-landing",
  "brandName": "Calcio Barbershop Malang",
  "monogram": "CB",
  "category": "Barbershop",
  "location": "Kesatrian grooming route",
  "address": "Jl. Mayjen Wiyono No.1, Kesatrian, Malang",
  "contact": "WhatsApp via Linktree",
  "publicLink": "https://linktr.ee/calciobarbershopmalang",
  "instagram": "https://www.instagram.com/calciobarbershopmalang",
  "designConcept": "Glassmorphism premium grooming landing",
  "conversionGoal": "Sell Calcio's all-in ritual as one polished chair experience, then push visitors to WhatsApp booking.",
  "proofPoints": [
    "Public profile describes an all-in offer: cut, shaving, wash, hot towel, massage, coffee, and tea.",
    "Mayjen Wiyono address gives a clear neighborhood anchor for map-led conversion.",
    "The hospitality detail deserves a glassy premium treatment instead of a plain barbershop template."
  ],
  "sourceLinks": [
    {
      "label": "Calcio Linktree",
      "url": "https://linktr.ee/calciobarbershopmalang"
    },
    {
      "label": "Calcio Instagram",
      "url": "https://www.instagram.com/calciobarbershopmalang"
    }
  ],
  "theme": {
    "bg": "#101010",
    "accent": "#d2a94a",
    "accent2": "#fff0c8",
    "paper": "#fffaf0"
  },
  "nav": [
    "All-In",
    "Ritual",
    "Prices",
    "Book"
  ],
  "hero": {
    "eyebrow": "All-in barbershop experience",
    "title": "Cut, wash, hot towel, massage, coffee, and tea in one ritual.",
    "body": "A premium grooming page centered on Calcio's all-in experience. It sells the ritual, not just the haircut.",
    "cta": "Reserve Chair"
  },
  "sections": [
    {
      "id": "all-in",
      "kicker": "All-In Service",
      "title": "One package with cut, shaving, wash, hot towel, and massage.",
      "items": [
        "Cut and wash",
        "Hot towel",
        "Relaxing massage"
      ]
    },
    {
      "id": "hospitality",
      "kicker": "Hospitality Detail",
      "title": "Coffee and tea become part of the value, not a footnote.",
      "items": [
        "Free flow coffee",
        "Tea service",
        "Comfort waiting"
      ]
    },
    {
      "id": "price-list",
      "kicker": "Grooming Packages",
      "title": "Service tiers built around time and finish.",
      "items": [
        "Express Cut",
        "All-In Grooming",
        "Weekend Refresh"
      ]
    }
  ],
  "layout": "barber-gold"
} as const;

export type BrandConfig = typeof brandConfig;
