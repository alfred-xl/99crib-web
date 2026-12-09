// Accommodation listings supplied from the 99 Crib test catalogue on 13 November 2026.
// Photos and the mini-flat tour are stored locally in public/images/listings.

// `fit: "contain"` shows the whole photo (e.g. portrait phone shots) instead of cropping it to the gallery frame.
export type ListingImage = { url: string; caption: string; fit?: "contain" };
// width/height are the video's real pixel size, so portrait phone tours keep their shape.
export type ListingVideo = { src: string; poster: string; width: number; height: number };
// A stay length a renter can pick on the listing page. The first plan is the default and
// should match `price`, which cards, sorting and filters keep using.
// `forUniversity` ties a plan to one university's rate; `rentLabel` and `bookingNote` override
// the default "Rent (<label>)" line and "for <label>" in the WhatsApp message.
export type ListingPlan = {
  id: string;
  label: string;
  period: string;
  unitLine: string;
  amount: string;
  value: number;
  forUniversity?: string;
  rentLabel?: string;
  bookingNote?: string;
};
// Fees added on top of the chosen plan's rent: a share of the rent (`rate`) or a fixed `amount`.
export type ListingFee = { label: string; rate?: number; amount?: number };

export type Listing = {
  id: number;
  slug: string;
  property: string;
  room: string;
  roomType: string;
  tags: string[];
  verified: boolean;
  university: string;
  universityShort: string;
  locationLine: string;
  address: string;
  area: string;
  locationNote?: string;
  mapQuery: string;
  images: ListingImage[];
  noPhotoNote?: string;
  // Shown on cards and link previews when a listing has no photos yet.
  cover?: ListingImage;
  video?: ListingVideo;
  facts: { label: string; value: string }[];
  lead: string;
  paragraphs: string[];
  amenities: string[];
  chips: string[];
  landlord: { name: string; image: string; subtitle: string; verified: boolean };
  price: { amount: string; period: string; value: number } | null;
  plans?: ListingPlan[];
  // Heading for the plan toggle, e.g. "Price for" when plans are per university. Defaults to "Stay length".
  planLegend?: string;
  fees?: ListingFee[];
  // Further universities the listing serves, beyond `university`. It shows under each in the filters.
  otherUniversities?: { name: string; short: string }[];
  // Practical points a renter should know before booking, shown as "Good to know".
  notes?: string[];
  unitLine: string;
  summary: { label: string; value: string }[];
  estimatedTotal: string | null;
  metaTitle: string;
  metaDescription: string;
};

export const listings: Listing[] = [
  {
    "id": 1,
    "slug": "rilwan-ajala-homes-bed-space-standard-shared-2-persons",
    "property": "Rilwan AJALA Homes",
    "room": "Bed space, standard shared, 2 persons",
    "roomType": "Bed Space",
    "tags": [],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "Eletu Odibo Street, Abule Oja, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "area": "Yaba, Lagos",
    "locationNote": "Near UNILAG. Open to students of any institution.",
    "mapQuery": "Rilwan AJALA Homes, Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/rilwan-ajala/bedspace-1.jpg",
        "caption": "Two-person shared room"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-2.jpg",
        "caption": "Two-person room - additional angle"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-3.jpg",
        "caption": "Shared two-bed room with blinds"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-4.jpg",
        "caption": "Shared room with two separate beds"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-5.jpg",
        "caption": "Two beds with bright window"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-6.jpg",
        "caption": "Shared room wardrobe and beds"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-7.jpg",
        "caption": "Two beds with floral bedding"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-8.jpg",
        "caption": "Two beds with decorative walls"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Tenancy",
        "value": "30 days to 1 year"
      },
      {
        "label": "Billing",
        "value": "Paid per stay"
      },
      {
        "label": "Area",
        "value": "Yaba, Lagos"
      }
    ],
    "lead": "Furnished, air-conditioned rooms minutes from UNILAG, with evening power backup and cleaned common areas.",
    "paragraphs": [
      "Furnished place in a two-person shared room with two separate beds and space for both occupants to store their belongings. Each resident has a personal bed, while the table, chair and shared facilities are used jointly.",
      "This is the standard shared-bathroom arrangement. Choose a stay of 1 year, 6 months, 3 months or 30 days; the price updates for each."
    ],
    "amenities": [
      "Air conditioning",
      "Study desk",
      "Power backup",
      "Common-area cleaning"
    ],
    "chips": [
      "2 people",
      "Air con"
    ],
    "landlord": {
      "name": "Rahmon Ogunkunle",
      "image": "/images/team/Rahmon.png",
      "subtitle": "Landlord on 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦950,000",
      "period": "/year",
      "value": 950000
    },
    "plans": [
      {
        "id": "1-year",
        "label": "1 year",
        "period": "/year",
        "unitLine": "Per bed space, per year",
        "amount": "₦950,000",
        "value": 950000
      },
      {
        "id": "6-months",
        "label": "6 months",
        "period": "/6 months",
        "unitLine": "Per bed space, for a 6-month stay",
        "amount": "₦650,000",
        "value": 650000
      },
      {
        "id": "3-months",
        "label": "3 months",
        "period": "/3 months",
        "unitLine": "Per bed space, for a 3-month stay",
        "amount": "₦450,000",
        "value": 450000
      },
      {
        "id": "30-days",
        "label": "30 days",
        "period": "/30 days",
        "unitLine": "Per bed space, for a 30-day stay",
        "amount": "₦180,000",
        "value": 180000
      }
    ],
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      },
      {
        "label": "Caution fee (Refundable)",
        "amount": 50000
      }
    ],
    "unitLine": "Per bed space, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦950,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦47,500"
      },
      {
        "label": "Caution fee (Refundable)",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦1,047,500",
    "metaTitle": "Rilwan AJALA Homes, Bed space, standard shared, 2 persons near University of Lagos",
    "metaDescription": "Bed space, standard shared, 2 persons at Rilwan AJALA Homes, Yaba, Lagos. From ₦950,000 per year. Amenities, fees and secure booking with escrow payments on 99 Crib."
  },
  {
    "id": 2,
    "slug": "rilwan-ajala-homes-bed-space-en-suite-shared-2-persons",
    "property": "Rilwan AJALA Homes",
    "room": "Bed space, en-suite shared, 2 persons",
    "roomType": "Bed Space",
    "tags": [
      "En-suite"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "Eletu Odibo Street, Abule Oja, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "area": "Yaba, Lagos",
    "locationNote": "Near UNILAG. Open to students of any institution.",
    "mapQuery": "Rilwan AJALA Homes, Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/rilwan-ajala/bedspace-1.jpg",
        "caption": "Two-person shared room"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-2.jpg",
        "caption": "Two-person room - additional angle"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-3.jpg",
        "caption": "Shared two-bed room with blinds"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-4.jpg",
        "caption": "Shared room with two separate beds"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-5.jpg",
        "caption": "Two beds with bright window"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-6.jpg",
        "caption": "Shared room wardrobe and beds"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-7.jpg",
        "caption": "Two beds with floral bedding"
      },
      {
        "url": "/images/listings/rilwan-ajala/bedspace-8.jpg",
        "caption": "Two beds with decorative walls"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Tenancy",
        "value": "12 months"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Yaba, Lagos"
      }
    ],
    "lead": "Furnished, air-conditioned rooms minutes from UNILAG, with evening power backup and cleaned common areas.",
    "paragraphs": [
      "Furnished place in a two-person shared room with two separate beds and space for both occupants to store their belongings. Each resident has a personal bed, while the table, chair and shared facilities are used jointly.",
      "This rate provides the private en-suite bathroom; other flexible lengths (30 days, three or six months) are also offered for standard spaces."
    ],
    "amenities": [
      "Air conditioning",
      "Study desk",
      "Power backup",
      "Common-area cleaning"
    ],
    "chips": [
      "En-suite",
      "2 people",
      "Air con"
    ],
    "landlord": {
      "name": "Rahmon Ogunkunle",
      "image": "/images/team/Rahmon.png",
      "subtitle": "Landlord on 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,050,000",
      "period": "/year",
      "value": 1050000
    },
    "unitLine": "Per bed space, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦1,050,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦52,500"
      },
      {
        "label": "Caution fee (Refundable)",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦1,152,500",
    "metaTitle": "Rilwan AJALA Homes, Bed space, en-suite shared, 2 persons near University of Lagos",
    "metaDescription": "Bed space, en-suite shared, 2 persons at Rilwan AJALA Homes, Yaba, Lagos. From ₦1,050,000 per year. Amenities, fees and secure booking with escrow payments on 99 Crib."
  },
  {
    "id": 3,
    "slug": "rilwan-ajala-homes-single-room-standard-no-en-suite",
    "property": "Rilwan AJALA Homes",
    "room": "Single room, standard (no en-suite)",
    "roomType": "Single Room",
    "tags": [],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "Eletu Odibo Street, Abule Oja, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "area": "Yaba, Lagos",
    "locationNote": "Near UNILAG. Open to students of any institution.",
    "mapQuery": "Rilwan AJALA Homes, Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/rilwan-ajala/single-1.jpg",
        "caption": "Single room with terracotta curtains"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-2.jpg",
        "caption": "Private bedroom with wall art"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-3.jpg",
        "caption": "Private room bed and desk"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-4.jpg",
        "caption": "Private room additional interior"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-5.jpg",
        "caption": "Private bedroom with window"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-6.jpg",
        "caption": "Single bed and workspace"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-7.jpg",
        "caption": "Private room storage and desk"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-8.jpg",
        "caption": "Single room sleeping area"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-9.jpg",
        "caption": "Single bedroom with shelving"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-10.jpg",
        "caption": "Private bedroom additional angle"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Tenancy",
        "value": "12 months"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Yaba, Lagos"
      }
    ],
    "lead": "Furnished, air-conditioned rooms minutes from UNILAG, with evening power backup and cleaned common areas.",
    "paragraphs": [
      "A private, single-occupancy bedroom with no roommate. The standard category (shared bathroom) includes a bed and mattress, wardrobe, mirror, 32-inch smart television, air conditioning, and a table with chair."
    ],
    "amenities": [
      "Air conditioning",
      "Study desk",
      "Wardrobe",
      "Smart TV",
      "Power backup",
      "Common-area cleaning"
    ],
    "chips": [
      "1 person",
      "Air con"
    ],
    "landlord": {
      "name": "Rahmon Ogunkunle",
      "image": "/images/team/Rahmon.png",
      "subtitle": "Landlord on 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,850,000",
      "period": "/year",
      "value": 1850000
    },
    "unitLine": "Per private room, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦1,850,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦92,500"
      },
      {
        "label": "Caution fee (Refundable)",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦1,992,500",
    "metaTitle": "Rilwan AJALA Homes, Single room, standard (no en-suite) near University of Lagos",
    "metaDescription": "Single room, standard (no en-suite) at Rilwan AJALA Homes, Yaba, Lagos. From ₦1,850,000 per year. Amenities, fees and secure booking with escrow payments on 99 Crib."
  },
  {
    "id": 4,
    "slug": "rilwan-ajala-homes-single-room-mid-tier",
    "property": "Rilwan AJALA Homes",
    "room": "Single room, mid-tier",
    "roomType": "Single Room",
    "tags": [],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "Eletu Odibo Street, Abule Oja, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "area": "Yaba, Lagos",
    "locationNote": "Near UNILAG. Open to students of any institution.",
    "mapQuery": "Rilwan AJALA Homes, Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/rilwan-ajala/single-1.jpg",
        "caption": "Single room with terracotta curtains"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-2.jpg",
        "caption": "Private bedroom with wall art"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-3.jpg",
        "caption": "Private room bed and desk"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-4.jpg",
        "caption": "Private room additional interior"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-5.jpg",
        "caption": "Private bedroom with window"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-6.jpg",
        "caption": "Single bed and workspace"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-7.jpg",
        "caption": "Private room storage and desk"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-8.jpg",
        "caption": "Single room sleeping area"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-9.jpg",
        "caption": "Single bedroom with shelving"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-10.jpg",
        "caption": "Private bedroom additional angle"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "To be confirmed"
      },
      {
        "label": "Tenancy",
        "value": "12 months"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Yaba, Lagos"
      }
    ],
    "lead": "Furnished, air-conditioned rooms minutes from UNILAG, with evening power backup and cleaned common areas.",
    "paragraphs": [
      "A private, single-occupancy bedroom with no roommate. The mid-tier category includes a bed and mattress, wardrobe, mirror, 32-inch smart television, air conditioning, and a table with chair."
    ],
    "amenities": [
      "Air conditioning",
      "Study desk",
      "Wardrobe",
      "Smart TV",
      "Power backup",
      "Common-area cleaning"
    ],
    "chips": [
      "1 person",
      "Air con"
    ],
    "landlord": {
      "name": "Rahmon Ogunkunle",
      "image": "/images/team/Rahmon.png",
      "subtitle": "Landlord on 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,950,000",
      "period": "/year",
      "value": 1950000
    },
    "unitLine": "Per private room, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦1,950,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦97,500"
      },
      {
        "label": "Caution fee (Refundable)",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦2,097,500",
    "metaTitle": "Rilwan AJALA Homes, Single room, mid-tier near University of Lagos",
    "metaDescription": "Single room, mid-tier at Rilwan AJALA Homes, Yaba, Lagos. From ₦1,950,000 per year. Amenities, fees and secure booking with escrow payments on 99 Crib."
  },
  {
    "id": 5,
    "slug": "rilwan-ajala-homes-single-room-en-suite",
    "property": "Rilwan AJALA Homes",
    "room": "Single room, en-suite",
    "roomType": "Single Room",
    "tags": [
      "En-suite"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "Eletu Odibo Street, Abule Oja, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "area": "Yaba, Lagos",
    "locationNote": "Near UNILAG. Open to students of any institution.",
    "mapQuery": "Rilwan AJALA Homes, Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/rilwan-ajala/single-1.jpg",
        "caption": "Single room with terracotta curtains"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-2.jpg",
        "caption": "Private bedroom with wall art"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-3.jpg",
        "caption": "Private room bed and desk"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-4.jpg",
        "caption": "Private room additional interior"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-5.jpg",
        "caption": "Private bedroom with window"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-6.jpg",
        "caption": "Single bed and workspace"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-7.jpg",
        "caption": "Private room storage and desk"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-8.jpg",
        "caption": "Single room sleeping area"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-9.jpg",
        "caption": "Single bedroom with shelving"
      },
      {
        "url": "/images/listings/rilwan-ajala/single-10.jpg",
        "caption": "Private bedroom additional angle"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Tenancy",
        "value": "12 months"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Yaba, Lagos"
      }
    ],
    "lead": "Furnished, air-conditioned rooms minutes from UNILAG, with evening power backup and cleaned common areas.",
    "paragraphs": [
      "A private, single-occupancy bedroom with no roommate. The en-suite category with a private bathroom includes a bed and mattress, wardrobe, mirror, 32-inch smart television, air conditioning, and a table with chair."
    ],
    "amenities": [
      "Air conditioning",
      "Study desk",
      "Wardrobe",
      "Smart TV",
      "Power backup",
      "Common-area cleaning"
    ],
    "chips": [
      "En-suite",
      "1 person",
      "Air con"
    ],
    "landlord": {
      "name": "Rahmon Ogunkunle",
      "image": "/images/team/Rahmon.png",
      "subtitle": "Landlord on 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦2,150,000",
      "period": "/year",
      "value": 2150000
    },
    "unitLine": "Per private room, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦2,150,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦107,500"
      },
      {
        "label": "Caution fee (Refundable)",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦2,307,500",
    "metaTitle": "Rilwan AJALA Homes, Single room, en-suite near University of Lagos",
    "metaDescription": "Single room, en-suite at Rilwan AJALA Homes, Yaba, Lagos. From ₦2,150,000 per year. Amenities, fees and secure booking with escrow payments on 99 Crib."
  },
  {
    "id": 6,
    "slug": "rilwan-ajala-homes-mini-flat-en-suite",
    "property": "Rilwan AJALA Homes",
    "room": "Mini flat, en-suite",
    "roomType": "Mini Flat",
    "tags": [
      "En-suite"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "Eletu Odibo Street, Abule Oja, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "area": "Yaba, Lagos",
    "locationNote": "Near UNILAG. Open to students of any institution.",
    "mapQuery": "Rilwan AJALA Homes, Eletu Odibo Street, Abule Oja, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/rilwan-ajala/selfcon-1.jpg",
        "caption": "Mini flat bedroom"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-2.jpg",
        "caption": "Mini flat interior and fridge"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-3.jpg",
        "caption": "Mini flat bed and desk"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-4.jpg",
        "caption": "Mini flat feature wall and workstation"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-5.jpg",
        "caption": "Mini flat private sleeping space"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-6.jpg",
        "caption": "Mini flat lounge / sitting room"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-7.jpg",
        "caption": "Mini flat shared living room additional view"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-8.jpg",
        "caption": "Mini flat lounge and seating"
      },
      {
        "url": "/images/listings/rilwan-ajala/selfcon-9.jpg",
        "caption": "Mini flat entertainment/lounge perspective"
      }
    ],
    "video": {
      "src": "/images/listings/rilwan-ajala/mini-flat-tour.mp4",
      "poster": "/images/listings/rilwan-ajala/selfcon-1.jpg",
      "width": 464,
      "height": 832
    },
    "facts": [
      {
        "label": "Room type",
        "value": "Mini Flat"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Tenancy",
        "value": "12 months"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Yaba, Lagos"
      }
    ],
    "lead": "Furnished, air-conditioned rooms minutes from UNILAG, with evening power backup and cleaned common areas.",
    "paragraphs": [
      "Private en-suite mini-flat accommodation with a bathroom for the sole use of the occupant. Furnishings listed by the operator include a fridge, 32-inch smart television, bed and mattress, wardrobe, mirror, air conditioning and a table and chair.",
      "Residents bring personal items, cooking equipment and a gas cooker; no built-in kitchen is described."
    ],
    "amenities": [
      "Air conditioning",
      "Study desk",
      "Wardrobe",
      "Smart TV",
      "Fridge",
      "Power backup",
      "Common-area cleaning"
    ],
    "chips": [
      "En-suite",
      "1 person",
      "Air con"
    ],
    "landlord": {
      "name": "Rahmon Ogunkunle",
      "image": "/images/team/Rahmon.png",
      "subtitle": "Landlord on 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦2,250,000",
      "period": "/year",
      "value": 2250000
    },
    "unitLine": "Per private room, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦2,250,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦112,500"
      },
      {
        "label": "Caution fee (Refundable)",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦2,412,500",
    "metaTitle": "Rilwan AJALA Homes, Mini flat, en-suite near University of Lagos",
    "metaDescription": "Mini flat, en-suite at Rilwan AJALA Homes, Yaba, Lagos. From ₦2,250,000 per year. Amenities, fees and secure booking with escrow payments on 99 Crib."
  },
  {
    "id": 7,
    "slug": "mirabelle-hostel-bed-space-4-person-shared-room",
    "property": "Mirabelle Hostel",
    "room": "Bed space, 4-person shared room",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "University Road, Akoka, Lagos · near University of Lagos (UNILAG)",
    "address": "University Road, Akoka, Lagos",
    "area": "Akoka, Lagos",
    "locationNote": "About one minute's walk from UNILAG First Gate.",
    "mapQuery": "Mirabelle Hostel, University Road, Akoka, Lagos",
    "images": [],
    "cover": {
      "url": "/images/listings/mirabelle-hostel/cover.jpg",
      "caption": "Mirabelle Hostel, listed by 99 Crib"
    },
    "video": {
      "src": "/images/listings/mirabelle-hostel/tour.mp4",
      "poster": "/images/listings/mirabelle-hostel/tour-poster.jpg",
      "width": 576,
      "height": 1024
    },
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "4 people"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Akoka, Lagos"
      }
    ],
    "lead": "A mixed student hostel about one minute's walk from UNILAG First Gate, with security, a regular water supply and constant electricity.",
    "paragraphs": [
      "A bed space in a room shared by four students, the most affordable option at Mirabelle Hostel. The hostel is mixed and open to male and female students.",
      "A cleaning fee of ₦50,000 is paid at booking on top of the rent. Watch the video tour above to see the rooms."
    ],
    "amenities": [
      "Security",
      "Regular water supply",
      "Constant electricity",
      "Near UNILAG First Gate"
    ],
    "chips": [
      "4 people",
      "Mixed"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦750,000",
      "period": "/year",
      "value": 750000
    },
    "unitLine": "Per bed space, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦750,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦37,500"
      },
      {
        "label": "Cleaning fee at booking",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦837,500",
    "metaTitle": "Mirabelle Hostel, Bed space, 4-person shared room near University of Lagos",
    "metaDescription": "Bed space, 4-person shared room at Mirabelle Hostel, Akoka, a minute from UNILAG First Gate. From ₦750,000 per year. Watch the video tour and book with 99 Crib."
  },
  {
    "id": 8,
    "slug": "mirabelle-hostel-bed-space-2-person-shared-room",
    "property": "Mirabelle Hostel",
    "room": "Bed space, 2-person shared room",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "University Road, Akoka, Lagos · near University of Lagos (UNILAG)",
    "address": "University Road, Akoka, Lagos",
    "area": "Akoka, Lagos",
    "locationNote": "About one minute's walk from UNILAG First Gate.",
    "mapQuery": "Mirabelle Hostel, University Road, Akoka, Lagos",
    "images": [],
    "cover": {
      "url": "/images/listings/mirabelle-hostel/cover.jpg",
      "caption": "Mirabelle Hostel, listed by 99 Crib"
    },
    "video": {
      "src": "/images/listings/mirabelle-hostel/tour.mp4",
      "poster": "/images/listings/mirabelle-hostel/tour-poster.jpg",
      "width": 576,
      "height": 1024
    },
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Akoka, Lagos"
      }
    ],
    "lead": "A mixed student hostel about one minute's walk from UNILAG First Gate, with security, a regular water supply and constant electricity.",
    "paragraphs": [
      "A bed space in a room shared by two students, with more personal space than the four-person rooms. The hostel is mixed and open to male and female students.",
      "A cleaning fee of ₦50,000 is paid at booking on top of the rent. Watch the video tour above to see the rooms."
    ],
    "amenities": [
      "Security",
      "Regular water supply",
      "Constant electricity",
      "Near UNILAG First Gate"
    ],
    "chips": [
      "2 people",
      "Mixed"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,200,000",
      "period": "/year",
      "value": 1200000
    },
    "unitLine": "Per bed space, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦1,200,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦60,000"
      },
      {
        "label": "Cleaning fee at booking",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦1,310,000",
    "metaTitle": "Mirabelle Hostel, Bed space, 2-person shared room near University of Lagos",
    "metaDescription": "Bed space, 2-person shared room at Mirabelle Hostel, Akoka, a minute from UNILAG First Gate. From ₦1,200,000 per year. Watch the video tour and book with 99 Crib."
  },
  {
    "id": 9,
    "slug": "mirabelle-hostel-single-room",
    "property": "Mirabelle Hostel",
    "room": "Single room",
    "roomType": "Single Room",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "University Road, Akoka, Lagos · near University of Lagos (UNILAG)",
    "address": "University Road, Akoka, Lagos",
    "area": "Akoka, Lagos",
    "locationNote": "About one minute's walk from UNILAG First Gate.",
    "mapQuery": "Mirabelle Hostel, University Road, Akoka, Lagos",
    "images": [],
    "cover": {
      "url": "/images/listings/mirabelle-hostel/cover.jpg",
      "caption": "Mirabelle Hostel, listed by 99 Crib"
    },
    "video": {
      "src": "/images/listings/mirabelle-hostel/tour.mp4",
      "poster": "/images/listings/mirabelle-hostel/tour-poster.jpg",
      "width": 576,
      "height": 1024
    },
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Billing",
        "value": "Per year"
      },
      {
        "label": "Area",
        "value": "Akoka, Lagos"
      }
    ],
    "lead": "A mixed student hostel about one minute's walk from UNILAG First Gate, with security, a regular water supply and constant electricity.",
    "paragraphs": [
      "A private room for one student, with no roommate. The hostel is mixed and open to male and female students.",
      "A cleaning fee of ₦50,000 is paid at booking on top of the rent. Watch the video tour above to see the rooms."
    ],
    "amenities": [
      "Security",
      "Regular water supply",
      "Constant electricity",
      "Near UNILAG First Gate"
    ],
    "chips": [
      "1 person",
      "Mixed"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦2,300,000",
      "period": "/year",
      "value": 2300000
    },
    "unitLine": "Per private room, per year",
    "summary": [
      {
        "label": "Rent",
        "value": "₦2,300,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦115,000"
      },
      {
        "label": "Cleaning fee at booking",
        "value": "₦50,000"
      }
    ],
    "estimatedTotal": "₦2,465,000",
    "metaTitle": "Mirabelle Hostel, Single room near University of Lagos",
    "metaDescription": "Single room at Mirabelle Hostel, Akoka, a minute from UNILAG First Gate. From ₦2,300,000 per year. Watch the video tour and book with 99 Crib."
  },
  {
    "id": 10,
    "slug": "algorithm-private-hostel-bed-space-4-person-shared-room",
    "property": "Algorithm Private Hostel",
    "room": "Bed space, 4-person shared room",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "44 Adeshina Street, Somolu, Lagos · near University of Lagos (UNILAG)",
    "address": "44 Adeshina Street, Somolu, Lagos",
    "area": "Somolu, Lagos",
    "locationNote": "In Somolu, close to UNILAG. Open to male and female students.",
    "mapQuery": "44 Adeshina Street, Somolu, Lagos",
    "images": [],
    "cover": {
      "url": "/images/listings/algorithm-private-hostel/cover.jpg",
      "caption": "Algorithm Private Hostel, listed by 99 Crib"
    },
    "video": {
      "src": "/images/listings/algorithm-private-hostel/tour.mp4",
      "poster": "/images/listings/algorithm-private-hostel/tour-poster.jpg",
      "width": 576,
      "height": 1024
    },
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "4 people"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Billing",
        "value": "Per month"
      },
      {
        "label": "Area",
        "value": "Somolu, Lagos"
      }
    ],
    "lead": "A private student hostel in Somolu, near UNILAG. Come with only your clothes and foodstuff; every other basic item is provided.",
    "paragraphs": [
      "A bed space in a room shared by four students. The hostel is mixed and open to male and female students.",
      "Rent is ₦50,000 a month. Watch the video tour above to see the building and rooms."
    ],
    "amenities": [
      "Basic items provided"
    ],
    "chips": [
      "4 people",
      "Mixed",
      "Monthly rent"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦50,000",
      "period": "/month",
      "value": 50000
    },
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "First month's rent",
        "value": "₦50,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦2,500"
      },
      {
        "label": "Service charge (one-time)",
        "value": "₦50,000"
      }
      
    ],
    "estimatedTotal": "₦52,500",
    "metaTitle": "Algorithm Private Hostel, Bed space, 4-person shared room near University of Lagos",
    "metaDescription": "Bed space in a 4-person room at Algorithm Private Hostel, Somolu, near UNILAG. ₦50,000 per month. Bring only clothes and food. Watch the video tour and book with 99 Crib."
  },
  {
    "id": 11,
    "slug": "algorithm-private-hostel-002-bed-space-shared-room",
    "property": "Algorithm Private Hostel 002",
    "room": "Bed space, shared room",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "5 Oloja Street, Somolu, Lagos · near University of Lagos (UNILAG)",
    "address": "5 Oloja Street, Somolu, Lagos",
    "area": "Somolu, Lagos",
    "locationNote": "In Somolu, close to UNILAG. Open to male and female students.",
    "mapQuery": "5 Oloja Street, Somolu, Lagos",
    "images": [],
    "cover": {
      "url": "/images/listings/algorithm-private-hostel-002/cover.jpg",
      "caption": "Algorithm Private Hostel 002, listed by 99 Crib"
    },
    "video": {
      "src": "/images/listings/algorithm-private-hostel-002/tour.mp4",
      "poster": "/images/listings/algorithm-private-hostel-002/tour-poster.jpg",
      "width": 576,
      "height": 1024
    },
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Billing",
        "value": "Per month"
      },
      {
        "label": "Area",
        "value": "Somolu, Lagos"
      }
    ],
    "lead": "A private student hostel in Somolu, near UNILAG. Come with only your clothes; management refills the gas every month.",
    "paragraphs": [
      "A bed space in a shared room. The hostel is mixed and open to male and female students.",
      "Rent is ₦60,000 a month per bed, with a one-time service charge of ₦60,000. Watch the video tour above to see the building and rooms."
    ],
    "amenities": [
      "Basic items provided",
      "Gas refilled monthly"
    ],
    "chips": [
      "Mixed",
      "Monthly rent",
      "Gas included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦60,000",
      "period": "/month",
      "value": 60000
    },
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "First month's rent",
        "value": "₦60,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦3,000"
      },
      {
        "label": "Service charge (one-time)",
        "value": "₦60,000"
      }
    ],
    "estimatedTotal": "₦123,000",
    "metaTitle": "Algorithm Private Hostel 002, Bed space near University of Lagos",
    "metaDescription": "Bed space at Algorithm Private Hostel 002, Somolu, near UNILAG. ₦60,000 per month, gas refilled monthly. Bring only your clothes. Watch the video tour and book with 99 Crib."
  },
  {
    "id": 12,
    "slug": "mack-24-hostel-bed-space-2-person-room",
    "property": "Mack 24 Hostel",
    "room": "Bed space, 2-person room",
    "roomType": "Bed Space",
    "tags": [
      "Female only"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "24 Majaro Street, Onike, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "24 Majaro Street, Onike, Yaba, Lagos",
    "area": "Onike, Yaba, Lagos",
    "locationNote": "Off UNILAG 2nd Gate, about a two-minute walk.",
    "mapQuery": "24 Majaro Street, Onike, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/mack-24-hostel/room-basil.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/room-sunflower.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/room-bluebird.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/room-tulip.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/building.jpg",
        "caption": "Mack 24 Hostel building"
      },
      {
        "url": "/images/listings/mack-24-hostel/entrance.jpg",
        "caption": "Entrance and front garden"
      },
      {
        "url": "/images/listings/mack-24-hostel/backyard.jpg",
        "caption": "Backyard with shaded seating"
      },
      {
        "url": "/images/listings/mack-24-hostel/guest-area.jpg",
        "caption": "Guest seating area"
      },
      {
        "url": "/images/listings/mack-24-hostel/bathroom.jpg",
        "caption": "Bathroom at Mack 24 Hostel"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "11, 6 or 3 months"
      },
      {
        "label": "Area",
        "value": "Onike, Yaba"
      }
    ],
    "lead": "A guarded, female-only hostel off UNILAG 2nd Gate, with a kitchen and dining area, laundry, a study area and a garden terrace.",
    "paragraphs": [
      "A quiet room shared by two, with one roommate and your own wardrobe. Stay for 11, 6 or 3 months.",
      "Air conditioning runs at night and every room has fans. The generator runs 7–12am daily, and there is no separate electricity fee."
    ],
    "notes": [
      "Only the bed space is provided. Bring your own bed and bedding.",
      "A one-time registration and caution fee of ₦30,000 is paid at booking.",
      "There is no separate electricity fee.",
      "Gas is not included. Residents contribute ₦4,000 a month towards cooking gas."
    ],
    "amenities": [
      "24-hour security",
      "Air conditioning at night",
      "Ceiling fans",
      "Wardrobe",
      "Kitchen and dining area",
      "Gas cooker",
      "Freezer",
      "Laundry facilities",
      "Cleaning service",
      "Reading and study area",
      "Garden and open terrace",
      "Generator, 7–12am daily",
      "Water supply"
    ],
    "chips": [
      "2 people",
      "Female only",
      "AC at night"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,200,000",
      "period": "/11 months",
      "value": 1200000
    },
    "plans": [
      {
        "id": "11-months",
        "label": "11 months",
        "period": "/11 months",
        "unitLine": "Per bed space, for an 11-month stay",
        "amount": "₦1,200,000",
        "value": 1200000
      },
      {
        "id": "6-months",
        "label": "6 months",
        "period": "/6 months",
        "unitLine": "Per bed space, for a 6-month stay",
        "amount": "₦764,000",
        "value": 764000
      },
      {
        "id": "3-months",
        "label": "3 months",
        "period": "/3 months",
        "unitLine": "Per bed space, for a 3-month stay",
        "amount": "₦436,000",
        "value": 436000
      }
    ],
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      },
      {
        "label": "Registration and caution fee",
        "amount": 30000
      }
    ],
    "unitLine": "Per bed space, for an 11-month stay",
    "summary": [
      {
        "label": "Rent (11 months)",
        "value": "₦1,200,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦60,000"
      },
      {
        "label": "Registration and caution fee",
        "value": "₦30,000"
      }
    ],
    "estimatedTotal": "₦1,290,000",
    "metaTitle": "Mack 24 Hostel, Bed space, 2-person room near University of Lagos",
    "metaDescription": "Bed space, 2-person room at Mack 24 Hostel, a female-only hostel off UNILAG 2nd Gate, Yaba. ₦1,200,000 for 11 months, with 6- and 3-month options. Book with 99 Crib."
  },
  {
    "id": 13,
    "slug": "mack-24-hostel-bed-space-2-person-room-best-value",
    "property": "Mack 24 Hostel",
    "room": "Bed space, 2-person room (best value)",
    "roomType": "Bed Space",
    "tags": [
      "Female only"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "24 Majaro Street, Onike, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "24 Majaro Street, Onike, Yaba, Lagos",
    "area": "Onike, Yaba, Lagos",
    "locationNote": "Off UNILAG 2nd Gate, about a two-minute walk.",
    "mapQuery": "24 Majaro Street, Onike, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/mack-24-hostel/room-lotus.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/room-basil.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/building.jpg",
        "caption": "Mack 24 Hostel building"
      },
      {
        "url": "/images/listings/mack-24-hostel/entrance.jpg",
        "caption": "Entrance and front garden"
      },
      {
        "url": "/images/listings/mack-24-hostel/backyard.jpg",
        "caption": "Backyard with shaded seating"
      },
      {
        "url": "/images/listings/mack-24-hostel/guest-area.jpg",
        "caption": "Guest seating area"
      },
      {
        "url": "/images/listings/mack-24-hostel/bathroom.jpg",
        "caption": "Bathroom at Mack 24 Hostel"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "11, 6 or 3 months"
      },
      {
        "label": "Area",
        "value": "Onike, Yaba"
      }
    ],
    "lead": "A guarded, female-only hostel off UNILAG 2nd Gate, with a kitchen and dining area, laundry, a study area and a garden terrace.",
    "paragraphs": [
      "The best-value two-person room at Mack 24: the same setup as the other two-person rooms at a lower price. Stay for 11, 6 or 3 months.",
      "Air conditioning runs at night and every room has fans. The generator runs 7–12am daily, and there is no separate electricity fee."
    ],
    "notes": [
      "Only the bed space is provided. Bring your own bed and bedding.",
      "A one-time registration and caution fee of ₦30,000 is paid at booking.",
      "There is no separate electricity fee.",
      "Gas is not included. Residents contribute ₦4,000 a month towards cooking gas."
    ],
    "amenities": [
      "24-hour security",
      "Air conditioning at night",
      "Ceiling fans",
      "Wardrobe",
      "Kitchen and dining area",
      "Gas cooker",
      "Freezer",
      "Laundry facilities",
      "Cleaning service",
      "Reading and study area",
      "Garden and open terrace",
      "Generator, 7–12am daily",
      "Water supply"
    ],
    "chips": [
      "2 people",
      "Female only",
      "Best value"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,100,000",
      "period": "/11 months",
      "value": 1100000
    },
    "plans": [
      {
        "id": "11-months",
        "label": "11 months",
        "period": "/11 months",
        "unitLine": "Per bed space, for an 11-month stay",
        "amount": "₦1,100,000",
        "value": 1100000
      },
      {
        "id": "6-months",
        "label": "6 months",
        "period": "/6 months",
        "unitLine": "Per bed space, for a 6-month stay",
        "amount": "₦700,000",
        "value": 700000
      },
      {
        "id": "3-months",
        "label": "3 months",
        "period": "/3 months",
        "unitLine": "Per bed space, for a 3-month stay",
        "amount": "₦400,000",
        "value": 400000
      }
    ],
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      },
      {
        "label": "Registration and caution fee",
        "amount": 30000
      }
    ],
    "unitLine": "Per bed space, for an 11-month stay",
    "summary": [
      {
        "label": "Rent (11 months)",
        "value": "₦1,100,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦55,000"
      },
      {
        "label": "Registration and caution fee",
        "value": "₦30,000"
      }
    ],
    "estimatedTotal": "₦1,185,000",
    "metaTitle": "Mack 24 Hostel, Bed space, 2-person room (best value) near University of Lagos",
    "metaDescription": "Bed space, 2-person room (best value) at Mack 24 Hostel, a female-only hostel off UNILAG 2nd Gate, Yaba. ₦1,100,000 for 11 months, with 6- and 3-month options. Book with 99 Crib."
  },
  {
    "id": 14,
    "slug": "mack-24-hostel-bed-space-4-person-room",
    "property": "Mack 24 Hostel",
    "room": "Bed space, 4-person room",
    "roomType": "Bed Space",
    "tags": [
      "Female only"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "24 Majaro Street, Onike, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "24 Majaro Street, Onike, Yaba, Lagos",
    "area": "Onike, Yaba, Lagos",
    "locationNote": "Off UNILAG 2nd Gate, about a two-minute walk.",
    "mapQuery": "24 Majaro Street, Onike, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/mack-24-hostel/room-lavender.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/room-bluebird.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/building.jpg",
        "caption": "Mack 24 Hostel building"
      },
      {
        "url": "/images/listings/mack-24-hostel/entrance.jpg",
        "caption": "Entrance and front garden"
      },
      {
        "url": "/images/listings/mack-24-hostel/backyard.jpg",
        "caption": "Backyard with shaded seating"
      },
      {
        "url": "/images/listings/mack-24-hostel/guest-area.jpg",
        "caption": "Guest seating area"
      },
      {
        "url": "/images/listings/mack-24-hostel/bathroom.jpg",
        "caption": "Bathroom at Mack 24 Hostel"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "4 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "11, 6 or 3 months"
      },
      {
        "label": "Area",
        "value": "Onike, Yaba"
      }
    ],
    "lead": "A guarded, female-only hostel off UNILAG 2nd Gate, with a kitchen and dining area, laundry, a study area and a garden terrace.",
    "paragraphs": [
      "A roomy four-person room with bunks and lavender walls. Stay for 11, 6 or 3 months.",
      "Air conditioning runs at night and every room has fans. The generator runs 7–12am daily, and there is no separate electricity fee."
    ],
    "notes": [
      "Only the bed space is provided. Bring your own bed and bedding.",
      "A one-time registration and caution fee of ₦30,000 is paid at booking.",
      "There is no separate electricity fee.",
      "Gas is not included. Residents contribute ₦4,000 a month towards cooking gas."
    ],
    "amenities": [
      "24-hour security",
      "Air conditioning at night",
      "Ceiling fans",
      "Wardrobe",
      "Kitchen and dining area",
      "Gas cooker",
      "Freezer",
      "Laundry facilities",
      "Cleaning service",
      "Reading and study area",
      "Garden and open terrace",
      "Generator, 7–12am daily",
      "Water supply"
    ],
    "chips": [
      "4 people",
      "Female only",
      "AC at night"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,050,000",
      "period": "/11 months",
      "value": 1050000
    },
    "plans": [
      {
        "id": "11-months",
        "label": "11 months",
        "period": "/11 months",
        "unitLine": "Per bed space, for an 11-month stay",
        "amount": "₦1,050,000",
        "value": 1050000
      },
      {
        "id": "6-months",
        "label": "6 months",
        "period": "/6 months",
        "unitLine": "Per bed space, for a 6-month stay",
        "amount": "₦668,000",
        "value": 668000
      },
      {
        "id": "3-months",
        "label": "3 months",
        "period": "/3 months",
        "unitLine": "Per bed space, for a 3-month stay",
        "amount": "₦382,000",
        "value": 382000
      }
    ],
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      },
      {
        "label": "Registration and caution fee",
        "amount": 30000
      }
    ],
    "unitLine": "Per bed space, for an 11-month stay",
    "summary": [
      {
        "label": "Rent (11 months)",
        "value": "₦1,050,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦52,500"
      },
      {
        "label": "Registration and caution fee",
        "value": "₦30,000"
      }
    ],
    "estimatedTotal": "₦1,132,500",
    "metaTitle": "Mack 24 Hostel, Bed space, 4-person room near University of Lagos",
    "metaDescription": "Bed space, 4-person room at Mack 24 Hostel, a female-only hostel off UNILAG 2nd Gate, Yaba. ₦1,050,000 for 11 months, with 6- and 3-month options. Book with 99 Crib."
  },
  {
    "id": 15,
    "slug": "mack-24-hostel-bed-space-6-person-room",
    "property": "Mack 24 Hostel",
    "room": "Bed space, 6-person room",
    "roomType": "Bed Space",
    "tags": [
      "Female only"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "24 Majaro Street, Onike, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "24 Majaro Street, Onike, Yaba, Lagos",
    "area": "Onike, Yaba, Lagos",
    "locationNote": "Off UNILAG 2nd Gate, about a two-minute walk.",
    "mapQuery": "24 Majaro Street, Onike, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/mack-24-hostel/room-sunflower.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/room-rose.jpg",
        "caption": "Bedroom at Mack 24 Hostel"
      },
      {
        "url": "/images/listings/mack-24-hostel/building.jpg",
        "caption": "Mack 24 Hostel building"
      },
      {
        "url": "/images/listings/mack-24-hostel/entrance.jpg",
        "caption": "Entrance and front garden"
      },
      {
        "url": "/images/listings/mack-24-hostel/backyard.jpg",
        "caption": "Backyard with shaded seating"
      },
      {
        "url": "/images/listings/mack-24-hostel/guest-area.jpg",
        "caption": "Guest seating area"
      },
      {
        "url": "/images/listings/mack-24-hostel/bathroom.jpg",
        "caption": "Bathroom at Mack 24 Hostel"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "6 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "11, 6 or 3 months"
      },
      {
        "label": "Area",
        "value": "Onike, Yaba"
      }
    ],
    "lead": "A guarded, female-only hostel off UNILAG 2nd Gate, with a kitchen and dining area, laundry, a study area and a garden terrace.",
    "paragraphs": [
      "The biggest shared room at Mack 24, with six beds and plenty of light. Stay for 11, 6 or 3 months.",
      "Air conditioning runs at night and every room has fans. The generator runs 7–12am daily, and there is no separate electricity fee."
    ],
    "notes": [
      "Only the bed space is provided. Bring your own bed and bedding.",
      "A one-time registration and caution fee of ₦30,000 is paid at booking.",
      "There is no separate electricity fee.",
      "Gas is not included. Residents contribute ₦4,000 a month towards cooking gas."
    ],
    "amenities": [
      "24-hour security",
      "Air conditioning at night",
      "Ceiling fans",
      "Wardrobe",
      "Kitchen and dining area",
      "Gas cooker",
      "Freezer",
      "Laundry facilities",
      "Cleaning service",
      "Reading and study area",
      "Garden and open terrace",
      "Generator, 7–12am daily",
      "Water supply"
    ],
    "chips": [
      "6 people",
      "Female only",
      "AC at night"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,000,000",
      "period": "/11 months",
      "value": 1000000
    },
    "plans": [
      {
        "id": "11-months",
        "label": "11 months",
        "period": "/11 months",
        "unitLine": "Per bed space, for an 11-month stay",
        "amount": "₦1,000,000",
        "value": 1000000
      },
      {
        "id": "6-months",
        "label": "6 months",
        "period": "/6 months",
        "unitLine": "Per bed space, for a 6-month stay",
        "amount": "₦636,000",
        "value": 636000
      },
      {
        "id": "3-months",
        "label": "3 months",
        "period": "/3 months",
        "unitLine": "Per bed space, for a 3-month stay",
        "amount": "₦364,000",
        "value": 364000
      }
    ],
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      },
      {
        "label": "Registration and caution fee",
        "amount": 30000
      }
    ],
    "unitLine": "Per bed space, for an 11-month stay",
    "summary": [
      {
        "label": "Rent (11 months)",
        "value": "₦1,000,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦50,000"
      },
      {
        "label": "Registration and caution fee",
        "value": "₦30,000"
      }
    ],
    "estimatedTotal": "₦1,080,000",
    "metaTitle": "Mack 24 Hostel, Bed space, 6-person room near University of Lagos",
    "metaDescription": "Bed space, 6-person room at Mack 24 Hostel, a female-only hostel off UNILAG 2nd Gate, Yaba. ₦1,000,000 for 11 months, with 6- and 3-month options. Book with 99 Crib."
  },
  {
    "id": 16,
    "slug": "mack-24-hostel-self-contain",
    "property": "Mack 24 Hostel",
    "room": "Self-contain, private bathroom",
    "roomType": "Single Room",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "University of Lagos (UNILAG)",
    "universityShort": "University of Lagos",
    "locationLine": "24 Majaro Street, Onike, Yaba, Lagos · near University of Lagos (UNILAG)",
    "address": "24 Majaro Street, Onike, Yaba, Lagos",
    "area": "Onike, Yaba, Lagos",
    "locationNote": "Off UNILAG 2nd Gate, about a two-minute walk.",
    "mapQuery": "24 Majaro Street, Onike, Yaba, Lagos",
    "images": [
      {
        "url": "/images/listings/mack-24-hostel/building.jpg",
        "caption": "Mack 24 Hostel building"
      },
      {
        "url": "/images/listings/mack-24-hostel/entrance.jpg",
        "caption": "Entrance and front garden"
      },
      {
        "url": "/images/listings/mack-24-hostel/backyard.jpg",
        "caption": "Backyard with shaded seating"
      },
      {
        "url": "/images/listings/mack-24-hostel/guest-area.jpg",
        "caption": "Guest seating area"
      },
      {
        "url": "/images/listings/mack-24-hostel/bathroom.jpg",
        "caption": "Bathroom at Mack 24 Hostel"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "Private bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "11, 6 or 3 months"
      },
      {
        "label": "Area",
        "value": "Onike, Yaba"
      }
    ],
    "lead": "A guarded, female-only hostel off UNILAG 2nd Gate, with a kitchen and dining area, laundry, a study area and a garden terrace.",
    "paragraphs": [
      "A private self-contain with its own bathroom, the most independent way to live at Mack 24. Stay for 11, 6 or 3 months.",
      "Air conditioning runs at night and every room has fans. The generator runs 7–12am daily, and there is no separate electricity fee."
    ],
    "notes": [
      "Only the bed space is provided. Bring your own bed and bedding.",
      "A one-time registration and caution fee of ₦30,000 is paid at booking.",
      "There is no separate electricity fee.",
      "Gas is not included. Residents contribute ₦4,000 a month towards cooking gas."
    ],
    "amenities": [
      "Private bathroom",
      "24-hour security",
      "Air conditioning at night",
      "Ceiling fans",
      "Wardrobe",
      "Kitchen and dining area",
      "Gas cooker",
      "Freezer",
      "Laundry facilities",
      "Cleaning service",
      "Reading and study area",
      "Garden and open terrace",
      "Generator, 7–12am daily",
      "Water supply"
    ],
    "chips": [
      "1 person",
      "Private bathroom",
      "Female only"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,500,000",
      "period": "/11 months",
      "value": 1500000
    },
    "plans": [
      {
        "id": "11-months",
        "label": "11 months",
        "period": "/11 months",
        "unitLine": "Per room, for an 11-month stay",
        "amount": "₦1,500,000",
        "value": 1500000
      },
      {
        "id": "6-months",
        "label": "6 months",
        "period": "/6 months",
        "unitLine": "Per room, for a 6-month stay",
        "amount": "₦955,000",
        "value": 955000
      },
      {
        "id": "3-months",
        "label": "3 months",
        "period": "/3 months",
        "unitLine": "Per room, for a 3-month stay",
        "amount": "₦545,000",
        "value": 545000
      }
    ],
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      },
      {
        "label": "Registration and caution fee",
        "amount": 30000
      }
    ],
    "unitLine": "Per room, for an 11-month stay",
    "summary": [
      {
        "label": "Rent (11 months)",
        "value": "₦1,500,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦75,000"
      },
      {
        "label": "Registration and caution fee",
        "value": "₦30,000"
      }
    ],
    "estimatedTotal": "₦1,605,000",
    "metaTitle": "Mack 24 Hostel, Self-contain, private bathroom near University of Lagos",
    "metaDescription": "Self-contain, private bathroom at Mack 24 Hostel, a female-only hostel off UNILAG 2nd Gate, Yaba. ₦1,500,000 for 11 months, with 6- and 3-month options. Book with 99 Crib."
  },
  {
    "id": 17,
    "slug": "forte-lugard-apartments-room-of-2-economy-nile-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 2 (Economy)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Nile University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Nile University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-2-economy.jpg",
        "caption": "Room of 2 (Economy)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Nile University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "The most affordable two-person room at Forte Lugard: two beds, study desks and a shared bathroom.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "2 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,150,000",
      "period": "/semester",
      "value": 1150000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,150,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦57,500"
      }
    ],
    "estimatedTotal": "₦1,207,500",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 2 (Economy) near Nile University",
    "metaDescription": "Bed space, room of 2 (Economy) at Forte Lugard Apartments, Jabi, Abuja. ₦1,150,000 per semester for Nile University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 18,
    "slug": "forte-lugard-apartments-room-of-2-standard-nile-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 2 (Standard)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Nile University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Nile University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-2-standard.jpg",
        "caption": "Room of 2 (Standard)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Nile University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A two-person room with two beds, study desks and a shared bathroom.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "2 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,250,000",
      "period": "/semester",
      "value": 1250000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,250,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦62,500"
      }
    ],
    "estimatedTotal": "₦1,312,500",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 2 (Standard) near Nile University",
    "metaDescription": "Bed space, room of 2 (Standard) at Forte Lugard Apartments, Jabi, Abuja. ₦1,250,000 per semester for Nile University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 19,
    "slug": "forte-lugard-apartments-room-of-2-deluxe-nile-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 2 (Deluxe)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Nile University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Nile University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-2-deluxe.jpg",
        "caption": "Room of 2 (Deluxe)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Nile University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A two-person deluxe room with its own en-suite bathroom and study desks.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "2 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,325,000",
      "period": "/semester",
      "value": 1325000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,325,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦66,250"
      }
    ],
    "estimatedTotal": "₦1,391,250",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 2 (Deluxe) near Nile University",
    "metaDescription": "Bed space, room of 2 (Deluxe) at Forte Lugard Apartments, Jabi, Abuja. ₦1,325,000 per semester for Nile University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 20,
    "slug": "forte-lugard-apartments-room-of-3-standard-nile-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 3 (Standard)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Nile University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Nile University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-3-standard.jpg",
        "caption": "Room of 3 (Standard)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Nile University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A three-person room with three beds, study desks and a shared bathroom.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "3 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,100,000",
      "period": "/semester",
      "value": 1100000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,100,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦55,000"
      }
    ],
    "estimatedTotal": "₦1,155,000",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 3 (Standard) near Nile University",
    "metaDescription": "Bed space, room of 3 (Standard) at Forte Lugard Apartments, Jabi, Abuja. ₦1,100,000 per semester for Nile University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 21,
    "slug": "forte-lugard-apartments-room-of-3-premium-nile-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 3 (Premium)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed",
      "Private bathroom"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Nile University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Nile University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-3-premium.jpg",
        "caption": "Room of 3 (Premium)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "Private bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Nile University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A three-person premium room with a private bathroom for the room and study desks.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "3 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,200,000",
      "period": "/semester",
      "value": 1200000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,200,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦60,000"
      }
    ],
    "estimatedTotal": "₦1,260,000",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 3 (Premium) near Nile University",
    "metaDescription": "Bed space, room of 3 (Premium) at Forte Lugard Apartments, Jabi, Abuja. ₦1,200,000 per semester for Nile University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 22,
    "slug": "forte-lugard-apartments-room-of-3-studio-nile-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 3 (Studio)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Nile University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Nile University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-3-studio.jpg",
        "caption": "Room of 3 (Studio)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Nile University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A three-person studio room with an en-suite bathroom and study desks.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "3 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,350,000",
      "period": "/semester",
      "value": 1350000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,350,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦67,500"
      }
    ],
    "estimatedTotal": "₦1,417,500",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 3 (Studio) near Nile University",
    "metaDescription": "Bed space, room of 3 (Studio) at Forte Lugard Apartments, Jabi, Abuja. ₦1,350,000 per semester for Nile University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 23,
    "slug": "forte-lugard-apartments-room-of-2-economy-baze-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 2 (Economy)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Baze University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Baze University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-2-economy.jpg",
        "caption": "Room of 2 (Economy)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Baze University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "The most affordable two-person room at Forte Lugard: two beds, study desks and a shared bathroom.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "2 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦941,666",
      "period": "/semester",
      "value": 941666
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦941,666"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦47,083"
      }
    ],
    "estimatedTotal": "₦988,749",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 2 (Economy) near Baze University",
    "metaDescription": "Bed space, room of 2 (Economy) at Forte Lugard Apartments, Jabi, Abuja. ₦941,666 per semester for Baze University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 24,
    "slug": "forte-lugard-apartments-room-of-2-standard-baze-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 2 (Standard)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Baze University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Baze University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-2-standard.jpg",
        "caption": "Room of 2 (Standard)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Baze University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A two-person room with two beds, study desks and a shared bathroom.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "2 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,016,666",
      "period": "/semester",
      "value": 1016666
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,016,666"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦50,833"
      }
    ],
    "estimatedTotal": "₦1,067,499",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 2 (Standard) near Baze University",
    "metaDescription": "Bed space, room of 2 (Standard) at Forte Lugard Apartments, Jabi, Abuja. ₦1,016,666 per semester for Baze University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 25,
    "slug": "forte-lugard-apartments-room-of-2-deluxe-baze-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 2 (Deluxe)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Baze University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Baze University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-2-deluxe.jpg",
        "caption": "Room of 2 (Deluxe)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Baze University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A two-person deluxe room with its own en-suite bathroom and study desks.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "2 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,075,000",
      "period": "/semester",
      "value": 1075000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,075,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦53,750"
      }
    ],
    "estimatedTotal": "₦1,128,750",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 2 (Deluxe) near Baze University",
    "metaDescription": "Bed space, room of 2 (Deluxe) at Forte Lugard Apartments, Jabi, Abuja. ₦1,075,000 per semester for Baze University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 26,
    "slug": "forte-lugard-apartments-room-of-3-standard-baze-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 3 (Standard)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Baze University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Baze University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-3-standard.jpg",
        "caption": "Room of 3 (Standard)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "Shared bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Baze University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A three-person room with three beds, study desks and a shared bathroom.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "3 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦895,000",
      "period": "/semester",
      "value": 895000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦895,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦44,750"
      }
    ],
    "estimatedTotal": "₦939,750",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 3 (Standard) near Baze University",
    "metaDescription": "Bed space, room of 3 (Standard) at Forte Lugard Apartments, Jabi, Abuja. ₦895,000 per semester for Baze University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 27,
    "slug": "forte-lugard-apartments-room-of-3-premium-baze-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 3 (Premium)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed",
      "Private bathroom"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Baze University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Baze University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-3-premium.jpg",
        "caption": "Room of 3 (Premium)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "Private bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Baze University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A three-person premium room with a private bathroom for the room and study desks.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "3 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦971,666",
      "period": "/semester",
      "value": 971666
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦971,666"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦48,583"
      }
    ],
    "estimatedTotal": "₦1,020,249",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 3 (Premium) near Baze University",
    "metaDescription": "Bed space, room of 3 (Premium) at Forte Lugard Apartments, Jabi, Abuja. ₦971,666 per semester for Baze University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 28,
    "slug": "forte-lugard-apartments-room-of-3-studio-baze-university",
    "property": "Forte Lugard Apartments",
    "room": "Bed space, room of 3 (Studio)",
    "roomType": "Bed Space",
    "tags": [
      "Mixed",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "King's Court Estate, Jabi, Abuja · near Baze University",
    "address": "King's Court Estate, Jabi, Abuja",
    "area": "Jabi, Abuja",
    "locationNote": "A daily shuttle runs to Baze University.",
    "mapQuery": "King's Court Estate, Jabi, Abuja",
    "images": [
      {
        "url": "/images/listings/forte-lugard-apartments/room-of-3-studio.jpg",
        "caption": "Room of 3 (Studio)"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-front.jpg",
        "caption": "Forte Lugard Apartments building and parking"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/building-exterior.jpg",
        "caption": "Forte Lugard Apartments exterior"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/lounge.jpg",
        "caption": "Residents' lounge with TV"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/study-area.jpg",
        "caption": "Study and sitting area"
      },
      {
        "url": "/images/listings/forte-lugard-apartments/campus-shuttle.jpg",
        "caption": "Campus shuttle to Nile and Baze universities"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male and female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester"
      },
      {
        "label": "Area",
        "value": "Jabi, Abuja"
      }
    ],
    "lead": "Furnished student housing in Jabi, Abuja for Baze University students, with a daily campus shuttle, fibre Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A three-person studio room with an en-suite bathroom and study desks.",
      "Utilities, water, Wi-Fi and all shared facilities are included in the rent. Male and female residents live in separate areas of the building."
    ],
    "notes": [
      "Utilities, water and Wi-Fi are included in the rent.",
      "A refundable deposit is collected at check-in and returned after check-out, subject to a room inspection.",
      "Male and female residents live in separate areas with their own bathroom facilities.",
      "Full academic-year stays are available at a better rate. Ask when you book."
    ],
    "amenities": [
      "Campus shuttle",
      "Wi-Fi",
      "Air conditioning",
      "Study desk",
      "24/7 power supply",
      "24-hour security",
      "CCTV and security",
      "Restaurant",
      "Laundry facilities",
      "Common lounge",
      "Intercom",
      "Free parking"
    ],
    "chips": [
      "3 people",
      "Mixed",
      "Wi-Fi"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,100,000",
      "period": "/semester",
      "value": 1100000
    },
    "unitLine": "Per bed space, per semester",
    "summary": [
      {
        "label": "Rent (1 semester)",
        "value": "₦1,100,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦55,000"
      }
    ],
    "estimatedTotal": "₦1,155,000",
    "metaTitle": "Forte Lugard Apartments, Bed space, room of 3 (Studio) near Baze University",
    "metaDescription": "Bed space, room of 3 (Studio) at Forte Lugard Apartments, Jabi, Abuja. ₦1,100,000 per semester for Baze University students. Shuttle, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 29,
    "slug": "the-vogue-space-6-person-bunk-room",
    "property": "The Vogue Space",
    "room": "Bed space, 6-person bunk room",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Lekki–Ajah, Lagos (no specific campus)",
    "universityShort": "Lekki–Ajah",
    "locationLine": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos · Lekki–Ajah",
    "address": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos",
    "area": "Sangotedo, Lagos",
    "locationNote": "On the Lekki–Ajah side of Lagos. Viewings Monday to Saturday, 10:00 am to 5:00 pm.",
    "mapQuery": "22 Marble Estate, Sangotedo, Lagos",
    "images": [
      {
        "url": "/images/listings/the-vogue-space/bunk-close.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/bunk-corner.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/bunk-room.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "6 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Women only"
      },
      {
        "label": "Tenancy",
        "value": "Daily, weekly or monthly"
      },
      {
        "label": "Area",
        "value": "Sangotedo, Lagos"
      }
    ],
    "lead": "A women-only hostel in Sangotedo, on the Lekki–Ajah side of Lagos, with air-conditioned en-suite rooms, free Wi-Fi, solar backup power and 24/7 security.",
    "paragraphs": [
      "Our best value: a bunk space in a room for six. Pay daily, weekly or monthly; pick your plan in the price box.",
      "Every room is air-conditioned, with its own toilet and bathroom and wardrobes, and every bed space has its own fan and charging socket. It suits working women, students, interns, corps members and young professionals."
    ],
    "notes": [
      "Women only. You fill a short form with your ID and an emergency contact, and sign the House Rules on your phone.",
      "After your first payment, each booking fee is due by 4:00 pm on your due date. Late payment attracts a fine.",
      "Some spaces ask for a refundable caution deposit, returned when you move out, less any fines or damage.",
      "Outside food and drinks are not allowed. The on-site kitchen serves meals, drinks and water daily; laundry is priced per job.",
      "Visitors stay outside the apartment. The gate locks at 11:00 pm; call security if you're back late.",
      "You can leave any time, but booking fees already paid are not refunded."
    ],
    "amenities": [
      "Air conditioning",
      "En-suite bathroom",
      "Wardrobe",
      "Fan and socket at every bed",
      "Wi-Fi",
      "Solar backup power",
      "24-hour security",
      "On-site kitchen",
      "Laundry service"
    ],
    "chips": [
      "6 people",
      "Bunk bed",
      "Best value"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦80,000",
      "period": "/month",
      "value": 80000
    },
    "plans": [
      {
        "id": "monthly",
        "label": "Monthly",
        "period": "/month",
        "unitLine": "Per bed space, per month",
        "amount": "₦80,000",
        "value": 80000,
        "rentLabel": "Rent (1 month)",
        "bookingNote": "on the monthly plan"
      },
      {
        "id": "weekly",
        "label": "Weekly",
        "period": "/week",
        "unitLine": "Per bed space, per week",
        "amount": "₦20,000",
        "value": 20000,
        "rentLabel": "Rent (1 week)",
        "bookingNote": "on the weekly plan"
      },
      {
        "id": "daily",
        "label": "Daily",
        "period": "/day",
        "unitLine": "Per bed space, per day",
        "amount": "₦4,000",
        "value": 4000,
        "rentLabel": "Rent (1 day)",
        "bookingNote": "on the daily plan"
      }
    ],
    "planLegend": "Payment plan",
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      }
    ],
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "Rent (1 month)",
        "value": "₦80,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦4,000"
      }
    ],
    "estimatedTotal": "₦84,000",
    "metaTitle": "The Vogue Space, Bed space, 6-person bunk room in Sangotedo, Lagos (women only)",
    "metaDescription": "Bed space, 6-person bunk room at The Vogue Space, a women-only hostel in Sangotedo, Lekki–Ajah. ₦80,000 a month, ₦20,000 a week or ₦4,000 a day. Air-conditioned and en-suite. Book with 99 Crib."
  },
  {
    "id": 30,
    "slug": "the-vogue-space-5-person-room",
    "property": "The Vogue Space",
    "room": "Bed space, 5-person room",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Lekki–Ajah, Lagos (no specific campus)",
    "universityShort": "Lekki–Ajah",
    "locationLine": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos · Lekki–Ajah",
    "address": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos",
    "area": "Sangotedo, Lagos",
    "locationNote": "On the Lekki–Ajah side of Lagos. Viewings Monday to Saturday, 10:00 am to 5:00 pm.",
    "mapQuery": "22 Marble Estate, Sangotedo, Lagos",
    "images": [
      {
        "url": "/images/listings/the-vogue-space/bunk-room.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/bunk-corner.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "5 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Women only"
      },
      {
        "label": "Tenancy",
        "value": "Daily, weekly or monthly"
      },
      {
        "label": "Area",
        "value": "Sangotedo, Lagos"
      }
    ],
    "lead": "A women-only hostel in Sangotedo, on the Lekki–Ajah side of Lagos, with air-conditioned en-suite rooms, free Wi-Fi, solar backup power and 24/7 security.",
    "paragraphs": [
      "A friendly room for five at the lowest price. Pay daily, weekly or monthly; pick your plan in the price box.",
      "Every room is air-conditioned, with its own toilet and bathroom and wardrobes, and every bed space has its own fan and charging socket. It suits working women, students, interns, corps members and young professionals."
    ],
    "notes": [
      "Women only. You fill a short form with your ID and an emergency contact, and sign the House Rules on your phone.",
      "After your first payment, each booking fee is due by 4:00 pm on your due date. Late payment attracts a fine.",
      "Some spaces ask for a refundable caution deposit, returned when you move out, less any fines or damage.",
      "Outside food and drinks are not allowed. The on-site kitchen serves meals, drinks and water daily; laundry is priced per job.",
      "Visitors stay outside the apartment. The gate locks at 11:00 pm; call security if you're back late.",
      "You can leave any time, but booking fees already paid are not refunded."
    ],
    "amenities": [
      "Air conditioning",
      "En-suite bathroom",
      "Wardrobe",
      "Fan and socket at every bed",
      "Wi-Fi",
      "Solar backup power",
      "24-hour security",
      "On-site kitchen",
      "Laundry service"
    ],
    "chips": [
      "5 people",
      "Best value"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦80,000",
      "period": "/month",
      "value": 80000
    },
    "plans": [
      {
        "id": "monthly",
        "label": "Monthly",
        "period": "/month",
        "unitLine": "Per bed space, per month",
        "amount": "₦80,000",
        "value": 80000,
        "rentLabel": "Rent (1 month)",
        "bookingNote": "on the monthly plan"
      },
      {
        "id": "weekly",
        "label": "Weekly",
        "period": "/week",
        "unitLine": "Per bed space, per week",
        "amount": "₦20,000",
        "value": 20000,
        "rentLabel": "Rent (1 week)",
        "bookingNote": "on the weekly plan"
      },
      {
        "id": "daily",
        "label": "Daily",
        "period": "/day",
        "unitLine": "Per bed space, per day",
        "amount": "₦4,000",
        "value": 4000,
        "rentLabel": "Rent (1 day)",
        "bookingNote": "on the daily plan"
      }
    ],
    "planLegend": "Payment plan",
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      }
    ],
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "Rent (1 month)",
        "value": "₦80,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦4,000"
      }
    ],
    "estimatedTotal": "₦84,000",
    "metaTitle": "The Vogue Space, Bed space, 5-person room in Sangotedo, Lagos (women only)",
    "metaDescription": "Bed space, 5-person room at The Vogue Space, a women-only hostel in Sangotedo, Lekki–Ajah. ₦80,000 a month, ₦20,000 a week or ₦4,000 a day. Air-conditioned and en-suite. Book with 99 Crib."
  },
  {
    "id": 31,
    "slug": "the-vogue-space-6-person-spacious-room",
    "property": "The Vogue Space",
    "room": "Bed space, 6-person spacious room",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Lekki–Ajah, Lagos (no specific campus)",
    "universityShort": "Lekki–Ajah",
    "locationLine": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos · Lekki–Ajah",
    "address": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos",
    "area": "Sangotedo, Lagos",
    "locationNote": "On the Lekki–Ajah side of Lagos. Viewings Monday to Saturday, 10:00 am to 5:00 pm.",
    "mapQuery": "22 Marble Estate, Sangotedo, Lagos",
    "images": [
      {
        "url": "/images/listings/the-vogue-space/bunk-room.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/bunk-close.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "6 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Women only"
      },
      {
        "label": "Tenancy",
        "value": "Daily, weekly or monthly"
      },
      {
        "label": "Area",
        "value": "Sangotedo, Lagos"
      }
    ],
    "lead": "A women-only hostel in Sangotedo, on the Lekki–Ajah side of Lagos, with air-conditioned en-suite rooms, free Wi-Fi, solar backup power and 24/7 security.",
    "paragraphs": [
      "A spacious room for six, with sturdy bunk beds and room to breathe. The guests' number one choice. Pay daily, weekly or monthly; pick your plan in the price box.",
      "Every room is air-conditioned, with its own toilet and bathroom and wardrobes, and every bed space has its own fan and charging socket. It suits working women, students, interns, corps members and young professionals."
    ],
    "notes": [
      "Women only. You fill a short form with your ID and an emergency contact, and sign the House Rules on your phone.",
      "After your first payment, each booking fee is due by 4:00 pm on your due date. Late payment attracts a fine.",
      "Some spaces ask for a refundable caution deposit, returned when you move out, less any fines or damage.",
      "Outside food and drinks are not allowed. The on-site kitchen serves meals, drinks and water daily; laundry is priced per job.",
      "Visitors stay outside the apartment. The gate locks at 11:00 pm; call security if you're back late.",
      "You can leave any time, but booking fees already paid are not refunded."
    ],
    "amenities": [
      "Air conditioning",
      "En-suite bathroom",
      "Wardrobe",
      "Fan and socket at every bed",
      "Wi-Fi",
      "Solar backup power",
      "24-hour security",
      "On-site kitchen",
      "Laundry service"
    ],
    "chips": [
      "6 people",
      "Bunk bed",
      "Spacious"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦100,000",
      "period": "/month",
      "value": 100000
    },
    "plans": [
      {
        "id": "monthly",
        "label": "Monthly",
        "period": "/month",
        "unitLine": "Per bed space, per month",
        "amount": "₦100,000",
        "value": 100000,
        "rentLabel": "Rent (1 month)",
        "bookingNote": "on the monthly plan"
      },
      {
        "id": "weekly",
        "label": "Weekly",
        "period": "/week",
        "unitLine": "Per bed space, per week",
        "amount": "₦25,000",
        "value": 25000,
        "rentLabel": "Rent (1 week)",
        "bookingNote": "on the weekly plan"
      },
      {
        "id": "daily",
        "label": "Daily",
        "period": "/day",
        "unitLine": "Per bed space, per day",
        "amount": "₦5,000",
        "value": 5000,
        "rentLabel": "Rent (1 day)",
        "bookingNote": "on the daily plan"
      }
    ],
    "planLegend": "Payment plan",
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      }
    ],
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "Rent (1 month)",
        "value": "₦100,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦5,000"
      }
    ],
    "estimatedTotal": "₦105,000",
    "metaTitle": "The Vogue Space, Bed space, 6-person spacious room in Sangotedo, Lagos (women only)",
    "metaDescription": "Bed space, 6-person spacious room at The Vogue Space, a women-only hostel in Sangotedo, Lekki–Ajah. ₦100,000 a month, ₦25,000 a week or ₦5,000 a day. Air-conditioned and en-suite. Book with 99 Crib."
  },
  {
    "id": 32,
    "slug": "the-vogue-space-8-person-extra-large-room",
    "property": "The Vogue Space",
    "room": "Bed space, 8-person extra-large room",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Lekki–Ajah, Lagos (no specific campus)",
    "universityShort": "Lekki–Ajah",
    "locationLine": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos · Lekki–Ajah",
    "address": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos",
    "area": "Sangotedo, Lagos",
    "locationNote": "On the Lekki–Ajah side of Lagos. Viewings Monday to Saturday, 10:00 am to 5:00 pm.",
    "mapQuery": "22 Marble Estate, Sangotedo, Lagos",
    "images": [
      {
        "url": "/images/listings/the-vogue-space/bunk-room.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/bunk-corner.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "8 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Women only"
      },
      {
        "label": "Tenancy",
        "value": "Daily, weekly or monthly"
      },
      {
        "label": "Area",
        "value": "Sangotedo, Lagos"
      }
    ],
    "lead": "A women-only hostel in Sangotedo, on the Lekki–Ajah side of Lagos, with air-conditioned en-suite rooms, free Wi-Fi, solar backup power and 24/7 security.",
    "paragraphs": [
      "The biggest rooms in the house: extra large and airy, for eight, with bunk beds. Pay daily, weekly or monthly; pick your plan in the price box.",
      "Every room is air-conditioned, with its own toilet and bathroom and wardrobes, and every bed space has its own fan and charging socket. It suits working women, students, interns, corps members and young professionals."
    ],
    "notes": [
      "Women only. You fill a short form with your ID and an emergency contact, and sign the House Rules on your phone.",
      "After your first payment, each booking fee is due by 4:00 pm on your due date. Late payment attracts a fine.",
      "Some spaces ask for a refundable caution deposit, returned when you move out, less any fines or damage.",
      "Outside food and drinks are not allowed. The on-site kitchen serves meals, drinks and water daily; laundry is priced per job.",
      "Visitors stay outside the apartment. The gate locks at 11:00 pm; call security if you're back late.",
      "You can leave any time, but booking fees already paid are not refunded."
    ],
    "amenities": [
      "Air conditioning",
      "En-suite bathroom",
      "Wardrobe",
      "Fan and socket at every bed",
      "Wi-Fi",
      "Solar backup power",
      "24-hour security",
      "On-site kitchen",
      "Laundry service"
    ],
    "chips": [
      "8 people",
      "Bunk bed",
      "Extra large"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦100,000",
      "period": "/month",
      "value": 100000
    },
    "plans": [
      {
        "id": "monthly",
        "label": "Monthly",
        "period": "/month",
        "unitLine": "Per bed space, per month",
        "amount": "₦100,000",
        "value": 100000,
        "rentLabel": "Rent (1 month)",
        "bookingNote": "on the monthly plan"
      },
      {
        "id": "weekly",
        "label": "Weekly",
        "period": "/week",
        "unitLine": "Per bed space, per week",
        "amount": "₦25,000",
        "value": 25000,
        "rentLabel": "Rent (1 week)",
        "bookingNote": "on the weekly plan"
      },
      {
        "id": "daily",
        "label": "Daily",
        "period": "/day",
        "unitLine": "Per bed space, per day",
        "amount": "₦5,000",
        "value": 5000,
        "rentLabel": "Rent (1 day)",
        "bookingNote": "on the daily plan"
      }
    ],
    "planLegend": "Payment plan",
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      }
    ],
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "Rent (1 month)",
        "value": "₦100,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦5,000"
      }
    ],
    "estimatedTotal": "₦105,000",
    "metaTitle": "The Vogue Space, Bed space, 8-person extra-large room in Sangotedo, Lagos (women only)",
    "metaDescription": "Bed space, 8-person extra-large room at The Vogue Space, a women-only hostel in Sangotedo, Lekki–Ajah. ₦100,000 a month, ₦25,000 a week or ₦5,000 a day. Air-conditioned and en-suite. Book with 99 Crib."
  },
  {
    "id": 33,
    "slug": "the-vogue-space-room-and-parlour",
    "property": "The Vogue Space",
    "room": "Bed space, room and parlour (4 people)",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Lekki–Ajah, Lagos (no specific campus)",
    "universityShort": "Lekki–Ajah",
    "locationLine": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos · Lekki–Ajah",
    "address": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos",
    "area": "Sangotedo, Lagos",
    "locationNote": "On the Lekki–Ajah side of Lagos. Viewings Monday to Saturday, 10:00 am to 5:00 pm.",
    "mapQuery": "22 Marble Estate, Sangotedo, Lagos",
    "images": [
      {
        "url": "/images/listings/the-vogue-space/bunk-corner.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/bunk-room.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "4 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Women only"
      },
      {
        "label": "Tenancy",
        "value": "Daily, weekly or monthly"
      },
      {
        "label": "Area",
        "value": "Sangotedo, Lagos"
      }
    ],
    "lead": "A women-only hostel in Sangotedo, on the Lekki–Ajah side of Lagos, with air-conditioned en-suite rooms, free Wi-Fi, solar backup power and 24/7 security.",
    "paragraphs": [
      "Your own living space: a room for four with a parlour just for you, fitted with sofas, a TV and a fridge. Pay daily, weekly or monthly; pick your plan in the price box.",
      "Every room is air-conditioned, with its own toilet and bathroom and wardrobes, and every bed space has its own fan and charging socket. It suits working women, students, interns, corps members and young professionals."
    ],
    "notes": [
      "Women only. You fill a short form with your ID and an emergency contact, and sign the House Rules on your phone.",
      "After your first payment, each booking fee is due by 4:00 pm on your due date. Late payment attracts a fine.",
      "Some spaces ask for a refundable caution deposit, returned when you move out, less any fines or damage.",
      "Outside food and drinks are not allowed. The on-site kitchen serves meals, drinks and water daily; laundry is priced per job.",
      "Visitors stay outside the apartment. The gate locks at 11:00 pm; call security if you're back late.",
      "You can leave any time, but booking fees already paid are not refunded."
    ],
    "amenities": [
      "Private parlour with sofas, TV and fridge",
      "Air conditioning",
      "En-suite bathroom",
      "Wardrobe",
      "Fan and socket at every bed",
      "Wi-Fi",
      "Solar backup power",
      "24-hour security",
      "On-site kitchen",
      "Laundry service"
    ],
    "chips": [
      "4 people",
      "Own parlour"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦120,000",
      "period": "/month",
      "value": 120000
    },
    "plans": [
      {
        "id": "monthly",
        "label": "Monthly",
        "period": "/month",
        "unitLine": "Per bed space, per month",
        "amount": "₦120,000",
        "value": 120000,
        "rentLabel": "Rent (1 month)",
        "bookingNote": "on the monthly plan"
      },
      {
        "id": "weekly",
        "label": "Weekly",
        "period": "/week",
        "unitLine": "Per bed space, per week",
        "amount": "₦30,000",
        "value": 30000,
        "rentLabel": "Rent (1 week)",
        "bookingNote": "on the weekly plan"
      },
      {
        "id": "daily",
        "label": "Daily",
        "period": "/day",
        "unitLine": "Per bed space, per day",
        "amount": "₦6,000",
        "value": 6000,
        "rentLabel": "Rent (1 day)",
        "bookingNote": "on the daily plan"
      }
    ],
    "planLegend": "Payment plan",
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      }
    ],
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "Rent (1 month)",
        "value": "₦120,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦6,000"
      }
    ],
    "estimatedTotal": "₦126,000",
    "metaTitle": "The Vogue Space, Bed space, room and parlour (4 people) in Sangotedo, Lagos (women only)",
    "metaDescription": "Bed space, room and parlour (4 people) at The Vogue Space, a women-only hostel in Sangotedo, Lekki–Ajah. ₦120,000 a month, ₦30,000 a week or ₦6,000 a day. Air-conditioned and en-suite. Book with 99 Crib."
  },
  {
    "id": 34,
    "slug": "the-vogue-space-2-person-bunk-room",
    "property": "The Vogue Space",
    "room": "Bed space, 2-person bunk room",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Lekki–Ajah, Lagos (no specific campus)",
    "universityShort": "Lekki–Ajah",
    "locationLine": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos · Lekki–Ajah",
    "address": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos",
    "area": "Sangotedo, Lagos",
    "locationNote": "On the Lekki–Ajah side of Lagos. Viewings Monday to Saturday, 10:00 am to 5:00 pm.",
    "mapQuery": "22 Marble Estate, Sangotedo, Lagos",
    "images": [
      {
        "url": "/images/listings/the-vogue-space/bunk-corner.jpg",
        "caption": "Bunk room at The Vogue Space",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/wardrobe.jpg",
        "caption": "Wardrobe in a two-person room",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/ensuite.jpg",
        "caption": "En-suite toilet and shower",
        "fit": "contain"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Women only"
      },
      {
        "label": "Tenancy",
        "value": "Daily, weekly or monthly"
      },
      {
        "label": "Area",
        "value": "Sangotedo, Lagos"
      }
    ],
    "lead": "A women-only hostel in Sangotedo, on the Lekki–Ajah side of Lagos, with air-conditioned en-suite rooms, free Wi-Fi, solar backup power and 24/7 security.",
    "paragraphs": [
      "Fewer roommates, more quiet: share a room with just one other person on a bunk. Pay daily, weekly or monthly; pick your plan in the price box.",
      "Every room is air-conditioned, with its own toilet and bathroom and wardrobes, and every bed space has its own fan and charging socket. It suits working women, students, interns, corps members and young professionals."
    ],
    "notes": [
      "Women only. You fill a short form with your ID and an emergency contact, and sign the House Rules on your phone.",
      "After your first payment, each booking fee is due by 4:00 pm on your due date. Late payment attracts a fine.",
      "Some spaces ask for a refundable caution deposit, returned when you move out, less any fines or damage.",
      "Outside food and drinks are not allowed. The on-site kitchen serves meals, drinks and water daily; laundry is priced per job.",
      "Visitors stay outside the apartment. The gate locks at 11:00 pm; call security if you're back late.",
      "You can leave any time, but booking fees already paid are not refunded."
    ],
    "amenities": [
      "Air conditioning",
      "En-suite bathroom",
      "Wardrobe",
      "Fan and socket at every bed",
      "Wi-Fi",
      "Solar backup power",
      "24-hour security",
      "On-site kitchen",
      "Laundry service"
    ],
    "chips": [
      "2 people",
      "Bunk bed",
      "Quiet"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦120,000",
      "period": "/month",
      "value": 120000
    },
    "plans": [
      {
        "id": "monthly",
        "label": "Monthly",
        "period": "/month",
        "unitLine": "Per bed space, per month",
        "amount": "₦120,000",
        "value": 120000,
        "rentLabel": "Rent (1 month)",
        "bookingNote": "on the monthly plan"
      },
      {
        "id": "weekly",
        "label": "Weekly",
        "period": "/week",
        "unitLine": "Per bed space, per week",
        "amount": "₦30,000",
        "value": 30000,
        "rentLabel": "Rent (1 week)",
        "bookingNote": "on the weekly plan"
      },
      {
        "id": "daily",
        "label": "Daily",
        "period": "/day",
        "unitLine": "Per bed space, per day",
        "amount": "₦6,000",
        "value": 6000,
        "rentLabel": "Rent (1 day)",
        "bookingNote": "on the daily plan"
      }
    ],
    "planLegend": "Payment plan",
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      }
    ],
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "Rent (1 month)",
        "value": "₦120,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦6,000"
      }
    ],
    "estimatedTotal": "₦126,000",
    "metaTitle": "The Vogue Space, Bed space, 2-person bunk room in Sangotedo, Lagos (women only)",
    "metaDescription": "Bed space, 2-person bunk room at The Vogue Space, a women-only hostel in Sangotedo, Lekki–Ajah. ₦120,000 a month, ₦30,000 a week or ₦6,000 a day. Air-conditioned and en-suite. Book with 99 Crib."
  },
  {
    "id": 35,
    "slug": "the-vogue-space-2-person-privacy-room",
    "property": "The Vogue Space",
    "room": "Bed space, 2-person privacy room",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Lekki–Ajah, Lagos (no specific campus)",
    "universityShort": "Lekki–Ajah",
    "locationLine": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos · Lekki–Ajah",
    "address": "22 Marble Estate, behind Jonaith Hotel, Sangotedo, Lagos",
    "area": "Sangotedo, Lagos",
    "locationNote": "On the Lekki–Ajah side of Lagos. Viewings Monday to Saturday, 10:00 am to 5:00 pm.",
    "mapQuery": "22 Marble Estate, Sangotedo, Lagos",
    "images": [
      {
        "url": "/images/listings/the-vogue-space/single-bed.jpg",
        "caption": "Two-person room with single beds",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/single-ceiling.jpg",
        "caption": "Two-person room with air conditioning",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/wardrobe.jpg",
        "caption": "Wardrobe in a two-person room",
        "fit": "contain"
      },
      {
        "url": "/images/listings/the-vogue-space/ensuite.jpg",
        "caption": "En-suite toilet and shower",
        "fit": "contain"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Women only"
      },
      {
        "label": "Tenancy",
        "value": "Daily, weekly or monthly"
      },
      {
        "label": "Area",
        "value": "Sangotedo, Lagos"
      }
    ],
    "lead": "A women-only hostel in Sangotedo, on the Lekki–Ajah side of Lagos, with air-conditioned en-suite rooms, free Wi-Fi, solar backup power and 24/7 security.",
    "paragraphs": [
      "A privacy room for just two of you, each on your own single bed. Want the room to yourself? Ask about the whole room for ₦50,000 a week. Pay daily, weekly or monthly; pick your plan in the price box.",
      "Every room is air-conditioned, with its own toilet and bathroom and wardrobes, and every bed space has its own fan and charging socket. It suits working women, students, interns, corps members and young professionals."
    ],
    "notes": [
      "Women only. You fill a short form with your ID and an emergency contact, and sign the House Rules on your phone.",
      "After your first payment, each booking fee is due by 4:00 pm on your due date. Late payment attracts a fine.",
      "Some spaces ask for a refundable caution deposit, returned when you move out, less any fines or damage.",
      "Outside food and drinks are not allowed. The on-site kitchen serves meals, drinks and water daily; laundry is priced per job.",
      "Visitors stay outside the apartment. The gate locks at 11:00 pm; call security if you're back late.",
      "You can leave any time, but booking fees already paid are not refunded."
    ],
    "amenities": [
      "Air conditioning",
      "En-suite bathroom",
      "Wardrobe",
      "Fan and socket at every bed",
      "Wi-Fi",
      "Solar backup power",
      "24-hour security",
      "On-site kitchen",
      "Laundry service"
    ],
    "chips": [
      "2 people",
      "Single beds",
      "Privacy"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦120,000",
      "period": "/month",
      "value": 120000
    },
    "plans": [
      {
        "id": "monthly",
        "label": "Monthly",
        "period": "/month",
        "unitLine": "Per bed space, per month",
        "amount": "₦120,000",
        "value": 120000,
        "rentLabel": "Rent (1 month)",
        "bookingNote": "on the monthly plan"
      },
      {
        "id": "weekly",
        "label": "Weekly",
        "period": "/week",
        "unitLine": "Per bed space, per week",
        "amount": "₦30,000",
        "value": 30000,
        "rentLabel": "Rent (1 week)",
        "bookingNote": "on the weekly plan"
      },
      {
        "id": "daily",
        "label": "Daily",
        "period": "/day",
        "unitLine": "Per bed space, per day",
        "amount": "₦6,000",
        "value": 6000,
        "rentLabel": "Rent (1 day)",
        "bookingNote": "on the daily plan"
      }
    ],
    "planLegend": "Payment plan",
    "fees": [
      {
        "label": "99 Crib fee (5%)",
        "rate": 0.05
      }
    ],
    "unitLine": "Per bed space, per month",
    "summary": [
      {
        "label": "Rent (1 month)",
        "value": "₦120,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦6,000"
      }
    ],
    "estimatedTotal": "₦126,000",
    "metaTitle": "The Vogue Space, Bed space, 2-person privacy room in Sangotedo, Lagos (women only)",
    "metaDescription": "Bed space, 2-person privacy room at The Vogue Space, a women-only hostel in Sangotedo, Lekki–Ajah. ₦120,000 a month, ₦30,000 a week or ₦6,000 a day. Air-conditioned and en-suite. Book with 99 Crib."
  },
  {
    "id": 36,
    "slug": "rkb-student-accommodation-male-room-of-2-nile-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Bed space, room of 2",
    "roomType": "Bed Space",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Nile University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Nile University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-2.jpg",
        "caption": "Room of 2"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Nile University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A shared room for two students, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦950,000",
      "period": "/semester",
      "value": 950000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦950,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦47,500"
      }
    ],
    "estimatedTotal": "₦997,500",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Bed space, room of 2 near Nile University",
    "metaDescription": "Bed space, room of 2 at RKB Student Accommodation (Male, Karmo), Abuja. ₦950,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 37,
    "slug": "rkb-student-accommodation-male-room-of-2-kitchenette-nile-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Bed space, room of 2 with private kitchenette",
    "roomType": "Bed Space",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Nile University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Nile University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-2-kitchenette.jpg",
        "caption": "Room of 2 with private kitchenette"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Nile University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A room for two with its own private kitchenette and en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Private kitchenette",
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,100,000",
      "period": "/semester",
      "value": 1100000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,100,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦55,000"
      }
    ],
    "estimatedTotal": "₦1,155,000",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Bed space, room of 2 with private kitchenette near Nile University",
    "metaDescription": "Bed space, room of 2 with private kitchenette at RKB Student Accommodation (Male, Karmo), Abuja. ₦1,100,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 38,
    "slug": "rkb-student-accommodation-male-room-of-1-nile-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Single room",
    "roomType": "Single Room",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Nile University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Nile University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-1.jpg",
        "caption": "Single room"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Nile University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one student, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,200,000",
      "period": "/semester",
      "value": 1200000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,200,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦60,000"
      }
    ],
    "estimatedTotal": "₦1,260,000",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Single room near Nile University",
    "metaDescription": "Single room at RKB Student Accommodation (Male, Karmo), Abuja. ₦1,200,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 39,
    "slug": "rkb-student-accommodation-male-room-of-1-balcony-nile-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Single room with private balcony",
    "roomType": "Single Room",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Nile University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Nile University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-1-balcony.jpg",
        "caption": "Single room with private balcony"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Nile University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one with its own balcony and en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Private balcony",
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,300,000",
      "period": "/semester",
      "value": 1300000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,300,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦65,000"
      }
    ],
    "estimatedTotal": "₦1,365,000",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Single room with private balcony near Nile University",
    "metaDescription": "Single room with private balcony at RKB Student Accommodation (Male, Karmo), Abuja. ₦1,300,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 40,
    "slug": "rkb-student-accommodation-male-room-of-1-kitchenette-nile-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Single room with private kitchenette",
    "roomType": "Single Room",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Nile University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Nile University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-1-kitchenette.jpg",
        "caption": "Single room with private kitchenette"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Nile University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one with its own kitchenette and en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Private kitchenette",
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,500,000",
      "period": "/semester",
      "value": 1500000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,500,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦75,000"
      }
    ],
    "estimatedTotal": "₦1,575,000",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Single room with private kitchenette near Nile University",
    "metaDescription": "Single room with private kitchenette at RKB Student Accommodation (Male, Karmo), Abuja. ₦1,500,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 41,
    "slug": "rkb-student-accommodation-male-room-of-2-baze-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Bed space, room of 2",
    "roomType": "Bed Space",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Baze University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Baze University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-2.jpg",
        "caption": "Room of 2"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Baze University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A shared room for two students, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦750,000",
      "period": "/trimester",
      "value": 750000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦750,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦37,500"
      }
    ],
    "estimatedTotal": "₦787,500",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Bed space, room of 2 near Baze University",
    "metaDescription": "Bed space, room of 2 at RKB Student Accommodation (Male, Karmo), Abuja. ₦750,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 42,
    "slug": "rkb-student-accommodation-male-room-of-2-kitchenette-baze-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Bed space, room of 2 with private kitchenette",
    "roomType": "Bed Space",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Baze University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Baze University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-2-kitchenette.jpg",
        "caption": "Room of 2 with private kitchenette"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Baze University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A room for two with its own private kitchenette and en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Private kitchenette",
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦850,000",
      "period": "/trimester",
      "value": 850000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦850,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦42,500"
      }
    ],
    "estimatedTotal": "₦892,500",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Bed space, room of 2 with private kitchenette near Baze University",
    "metaDescription": "Bed space, room of 2 with private kitchenette at RKB Student Accommodation (Male, Karmo), Abuja. ₦850,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 43,
    "slug": "rkb-student-accommodation-male-room-of-1-baze-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Single room",
    "roomType": "Single Room",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Baze University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Baze University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-1.jpg",
        "caption": "Single room"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Baze University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one student, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦950,000",
      "period": "/trimester",
      "value": 950000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦950,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦47,500"
      }
    ],
    "estimatedTotal": "₦997,500",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Single room near Baze University",
    "metaDescription": "Single room at RKB Student Accommodation (Male, Karmo), Abuja. ₦950,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 44,
    "slug": "rkb-student-accommodation-male-room-of-1-balcony-baze-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Single room with private balcony",
    "roomType": "Single Room",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Baze University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Baze University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-1-balcony.jpg",
        "caption": "Single room with private balcony"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Baze University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one with its own balcony and en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Private balcony",
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,050,000",
      "period": "/trimester",
      "value": 1050000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦1,050,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦52,500"
      }
    ],
    "estimatedTotal": "₦1,102,500",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Single room with private balcony near Baze University",
    "metaDescription": "Single room with private balcony at RKB Student Accommodation (Male, Karmo), Abuja. ₦1,050,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 45,
    "slug": "rkb-student-accommodation-male-room-of-1-kitchenette-baze-university",
    "property": "RKB Student Accommodation (Male, Karmo)",
    "room": "Single room with private kitchenette",
    "roomType": "Single Room",
    "tags": [
      "Male only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja · near Baze University",
    "address": "Ochacho Real Homes Estate, Karmo, after Nizamiye Turkish Hospital, Abuja",
    "area": "Karmo, Abuja",
    "locationNote": "About a 15-minute drive to Baze University, with a shuttle bus Monday to Friday.",
    "mapQuery": "Ochacho Real Homes Estate, Karmo, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/male-room-of-1-kitchenette.jpg",
        "caption": "Single room with private kitchenette"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Male students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Karmo, Abuja"
      }
    ],
    "lead": "All-inclusive male student accommodation in Karmo, Abuja for Baze University students, with a school shuttle, free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one with its own kitchenette and en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Private kitchenette",
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Male only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,200,000",
      "period": "/trimester",
      "value": 1200000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦1,200,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦60,000"
      }
    ],
    "estimatedTotal": "₦1,260,000",
    "metaTitle": "RKB Student Accommodation (Male, Karmo), Single room with private kitchenette near Baze University",
    "metaDescription": "Single room with private kitchenette at RKB Student Accommodation (Male, Karmo), Abuja. ₦1,200,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 46,
    "slug": "rkb-student-accommodation-female-room-of-4-bunk-nile-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, room of 4 (bunk beds)",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Nile University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-room-of-4-bunk.jpg",
        "caption": "Room of 4 (bunk beds)"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "4 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Nile University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A room for four students on bunk beds, with en-suite bathroom: the most affordable option.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "4 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦950,000",
      "period": "/semester",
      "value": 950000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦950,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦47,500"
      }
    ],
    "estimatedTotal": "₦997,500",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, room of 4 (bunk beds) near Nile University",
    "metaDescription": "Bed space, room of 4 (bunk beds) at RKB Student Accommodation (Female, Metroview), Abuja. ₦950,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 47,
    "slug": "rkb-student-accommodation-female-executive-room-of-3-nile-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, executive room of 3",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Nile University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Nile University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "An executive room shared by three students, with en-suite bathroom. Room photos are on the way.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "3 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,250,000",
      "period": "/semester",
      "value": 1250000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,250,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦62,500"
      }
    ],
    "estimatedTotal": "₦1,312,500",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, executive room of 3 near Nile University",
    "metaDescription": "Bed space, executive room of 3 at RKB Student Accommodation (Female, Metroview), Abuja. ₦1,250,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib.",
    "noPhotoNote": "Photos of this room are on the way."
  },
  {
    "id": 48,
    "slug": "rkb-student-accommodation-female-room-of-2-nile-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, room of 2",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Nile University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-room-of-2.jpg",
        "caption": "Room of 2"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Nile University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A shared room for two students, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,250,000",
      "period": "/semester",
      "value": 1250000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,250,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦62,500"
      }
    ],
    "estimatedTotal": "₦1,312,500",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, room of 2 near Nile University",
    "metaDescription": "Bed space, room of 2 at RKB Student Accommodation (Female, Metroview), Abuja. ₦1,250,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 49,
    "slug": "rkb-student-accommodation-female-executive-room-of-2-nile-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, executive room of 2",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Nile University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-executive-room-of-2.jpg",
        "caption": "Bed space, executive room of 2"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Nile University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "An executive room shared by two students, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,400,000",
      "period": "/semester",
      "value": 1400000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,400,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦70,000"
      }
    ],
    "estimatedTotal": "₦1,470,000",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, executive room of 2 near Nile University",
    "metaDescription": "Bed space, executive room of 2 at RKB Student Accommodation (Female, Metroview), Abuja. ₦1,400,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 50,
    "slug": "rkb-student-accommodation-female-room-of-1-nile-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Single room",
    "roomType": "Single Room",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Nile University of Nigeria",
    "universityShort": "Nile University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Nile University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-room-of-1.jpg",
        "caption": "Single room"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per semester (4 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Nile University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one student, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per semester (4 months), at the Nile University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,900,000",
      "period": "/semester",
      "value": 1900000
    },
    "unitLine": "Per student, per semester (4 months)",
    "summary": [
      {
        "label": "Rent (1 semester, 4 months)",
        "value": "₦1,900,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦95,000"
      }
    ],
    "estimatedTotal": "₦1,995,000",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Single room near Nile University",
    "metaDescription": "Single room at RKB Student Accommodation (Female, Metroview), Abuja. ₦1,900,000 per semester for Nile University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 51,
    "slug": "rkb-student-accommodation-female-room-of-4-bunk-baze-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, room of 4 (bunk beds)",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Baze University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-room-of-4-bunk.jpg",
        "caption": "Room of 4 (bunk beds)"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "4 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Baze University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A room for four students on bunk beds, with en-suite bathroom: the most affordable option.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "4 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦750,000",
      "period": "/trimester",
      "value": 750000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦750,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦37,500"
      }
    ],
    "estimatedTotal": "₦787,500",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, room of 4 (bunk beds) near Baze University",
    "metaDescription": "Bed space, room of 4 (bunk beds) at RKB Student Accommodation (Female, Metroview), Abuja. ₦750,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 52,
    "slug": "rkb-student-accommodation-female-executive-room-of-3-baze-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, executive room of 3",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Baze University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "3 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Baze University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "An executive room shared by three students, with en-suite bathroom. Room photos are on the way.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "3 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦950,000",
      "period": "/trimester",
      "value": 950000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦950,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦47,500"
      }
    ],
    "estimatedTotal": "₦997,500",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, executive room of 3 near Baze University",
    "metaDescription": "Bed space, executive room of 3 at RKB Student Accommodation (Female, Metroview), Abuja. ₦950,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib.",
    "noPhotoNote": "Photos of this room are on the way."
  },
  {
    "id": 53,
    "slug": "rkb-student-accommodation-female-room-of-2-baze-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, room of 2",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Baze University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-room-of-2.jpg",
        "caption": "Room of 2"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Baze University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A shared room for two students, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦950,000",
      "period": "/trimester",
      "value": 950000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦950,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦47,500"
      }
    ],
    "estimatedTotal": "₦997,500",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, room of 2 near Baze University",
    "metaDescription": "Bed space, room of 2 at RKB Student Accommodation (Female, Metroview), Abuja. ₦950,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 54,
    "slug": "rkb-student-accommodation-female-executive-room-of-2-baze-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Bed space, executive room of 2",
    "roomType": "Bed Space",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Baze University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-executive-room-of-2.jpg",
        "caption": "Bed space, executive room of 2"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Bed Space"
      },
      {
        "label": "Occupancy",
        "value": "2 people"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Baze University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "An executive room shared by two students, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "2 people",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,100,000",
      "period": "/trimester",
      "value": 1100000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦1,100,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦55,000"
      }
    ],
    "estimatedTotal": "₦1,155,000",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Bed space, executive room of 2 near Baze University",
    "metaDescription": "Bed space, executive room of 2 at RKB Student Accommodation (Female, Metroview), Abuja. ₦1,100,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  },
  {
    "id": 55,
    "slug": "rkb-student-accommodation-female-room-of-1-baze-university",
    "property": "RKB Student Accommodation (Female, Metroview)",
    "room": "Single room",
    "roomType": "Single Room",
    "tags": [
      "Female only",
      "En-suite"
    ],
    "verified": true,
    "university": "Baze University",
    "universityShort": "Baze University",
    "locationLine": "Metroview Estate, beside Nile University, Abuja · near Baze University",
    "address": "Metroview Estate, beside Nile University, Abuja",
    "area": "Metroview Estate, Abuja",
    "locationNote": "Right beside Nile University: a 5-minute walk or 1-minute drive. A shuttle bus runs Monday to Friday.",
    "mapQuery": "Metroview Estate, Nile University, Abuja",
    "images": [
      {
        "url": "/images/listings/rkb-student-accommodation/female-room-of-1.jpg",
        "caption": "Single room"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/female-terrace.jpg",
        "caption": "Terrace dining area at the female residence"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/desk-and-wardrobe.jpg",
        "caption": "Study desk and wardrobe at RKB"
      },
      {
        "url": "/images/listings/rkb-student-accommodation/en-suite-bathroom.jpg",
        "caption": "En-suite bathroom at RKB"
      }
    ],
    "facts": [
      {
        "label": "Room type",
        "value": "Single Room"
      },
      {
        "label": "Occupancy",
        "value": "1 person"
      },
      {
        "label": "Bathroom",
        "value": "En-suite bathroom"
      },
      {
        "label": "Open to",
        "value": "Female students"
      },
      {
        "label": "Tenancy",
        "value": "Per trimester (3 months)"
      },
      {
        "label": "Area",
        "value": "Metroview Estate, Abuja"
      }
    ],
    "lead": "All-inclusive female student accommodation right beside Nile University, Abuja, for Baze University students, with free breakfast, Starlink Wi-Fi and 24/7 power.",
    "paragraphs": [
      "A private room for one student, with en-suite bathroom.",
      "Your fee includes the school shuttle, breakfast, Wi-Fi, housekeeping and 24/7 power. The house has a kitchen, gym equipment, indoor games and an organic food garden."
    ],
    "notes": [
      "Prices are per student, per trimester (3 months), at the Baze University rate.",
      "Breakfast is complimentary, and a shuttle bus runs to and from school Monday to Friday.",
      "Power is 24/7 (solar inclusive), but air conditioning does not run 24 hours.",
      "Rooms are guaranteed on payment.",
      "Refunds: 70% if you cancel more than 14 days before resumption. From 14 days before to 14 days after resumption, 50%, only if the room is re-let that semester. No refund after that.",
      "Refunds are paid only to the account the payment came from and take 2 weeks to process."
    ],
    "amenities": [
      "Campus shuttle",
      "Complimentary breakfast",
      "En-suite bathroom",
      "Wi-Fi",
      "Kitchen",
      "Fridge",
      "Organic food garden",
      "Housekeeping",
      "Gym equipment",
      "Indoor games",
      "Water heater",
      "CCTV and security",
      "Fire alarm system",
      "24/7 power supply",
      "Air conditioning (not 24 hours)"
    ],
    "chips": [
      "1 person",
      "Female only",
      "Breakfast included"
    ],
    "landlord": {
      "name": "99 Crib",
      "image": "/images/brand/99crib-avatar.png",
      "subtitle": "Listed and managed by 99 Crib",
      "verified": true
    },
    "price": {
      "amount": "₦1,450,000",
      "period": "/trimester",
      "value": 1450000
    },
    "unitLine": "Per student, per trimester (3 months)",
    "summary": [
      {
        "label": "Rent (1 trimester, 3 months)",
        "value": "₦1,450,000"
      },
      {
        "label": "99 Crib fee (5%)",
        "value": "₦72,500"
      }
    ],
    "estimatedTotal": "₦1,522,500",
    "metaTitle": "RKB Student Accommodation (Female, Metroview), Single room near Baze University",
    "metaDescription": "Single room at RKB Student Accommodation (Female, Metroview), Abuja. ₦1,450,000 per trimester for Baze University students. Shuttle, breakfast, Wi-Fi and 24/7 power. Book with 99 Crib."
  }
];

export function universitiesOf(listing: Listing) {
  return [{ name: listing.university, short: listing.universityShort }, ...(listing.otherUniversities ?? [])];
}

// Card label: the full university name, or the short names joined when a listing serves several.
export function universityLabel(listing: Listing) {
  const all = universitiesOf(listing);
  return all.length > 1 ? all.map((item) => item.short).join(" · ") : listing.university;
}

// The plan matching a university filter, so cards show that university's rate and open on it.
export function planForUniversity(listing: Listing, university: string) {
  return university ? listing.plans?.find((plan) => plan.forUniversity === university) : undefined;
}

export function getListing(slug: string) {
  return listings.find((listing) => listing.slug === slug);
}

// Short price periods for tight spaces like listing cards ("/yr" instead of "/year").
// `spoken` is read by screen readers in place of the abbreviation.
const periodLabels: Record<string, { short: string; spoken: string }> = {
  "/year": { short: "/yr", spoken: "per year" },
  "/session": { short: "/sess", spoken: "per session" },
  "/semester": { short: "/sem", spoken: "per semester" },
  "/trimester": { short: "/tri", spoken: "per trimester" },
  "/month": { short: "/mo", spoken: "per month" },
  "/11 months": { short: "/11mo", spoken: "per 11 months" },
  "/week": { short: "/wk", spoken: "per week" },
  "/day": { short: "/day", spoken: "per day" },
};

export function shortPeriod(period: string) {
  return periodLabels[period] ?? { short: period, spoken: period.replace(/^\//, "per ") };
}
