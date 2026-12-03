// Accommodation listings supplied from the 99 Crib test catalogue on 13 November 2026.
// Photos and the mini-flat tour are stored locally in public/images/listings.

export type ListingImage = { url: string; caption: string };
// width/height are the video's real pixel size, so portrait phone tours keep their shape.
export type ListingVideo = { src: string; poster: string; width: number; height: number };
// A stay length a renter can pick on the listing page. The first plan is the default and
// should match `price`, which cards, sorting and filters keep using.
export type ListingPlan = { id: string; label: string; period: string; unitLine: string; amount: string; value: number };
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
  fees?: ListingFee[];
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
      "This rate provides the standard shared-bathroom arrangement; other flexible lengths (30 days, three or six months) are also offered for standard spaces."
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
        "label": "Property fees at booking",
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
        "label": "Property fees at booking",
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
        "label": "Property fees at booking",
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
        "label": "Property fees at booking",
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
        "label": "Property fees at booking",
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
        "label": "Property fees at booking",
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
  }
];

export function getListing(slug: string) {
  return listings.find((listing) => listing.slug === slug);
}

// Short price periods for tight spaces like listing cards ("/yr" instead of "/year").
// `spoken` is read by screen readers in place of the abbreviation.
const periodLabels: Record<string, { short: string; spoken: string }> = {
  "/year": { short: "/yr", spoken: "per year" },
  "/session": { short: "/sess", spoken: "per session" },
  "/semester": { short: "/sem", spoken: "per semester" },
  "/month": { short: "/mo", spoken: "per month" },
  "/11 months": { short: "/11mo", spoken: "per 11 months" },
  "/week": { short: "/wk", spoken: "per week" },
};

export function shortPeriod(period: string) {
  return periodLabels[period] ?? { short: period, spoken: period.replace(/^\//, "per ") };
}
