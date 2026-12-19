export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export type MenuBadge = "Must Have" | "Popular";

export interface MenuItem {
  name: string;
  price: string;
  badge?: MenuBadge;
  note?: string;
}

export interface MenuCategory {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export interface Outlet {
  area: string;
  detail: string;
  landmark?: string;
  badge?: string;
  featured?: boolean;
  mapsUrl: string;
}

export interface CraftHighlight {
  number: string;
  title: string;
  description: string;
  meta: string;
}

export const SITE_DATA = {
  brand: {
    name: "B Ten Cafe",
    shortMark: "B TEN",
    subtitle: "Beaten Coffee & Handi Chai",
    tagline: "Hand-Beaten Coffee & Handi Wali Kadak Chai",
    demoBanner:
      "Demo Website — Sample Concept built for B Ten Cafe (Sector 4, Gurugram)",
  },

  seo: {
    title: "B Ten Cafe — Hand-Beaten Coffee & Handi Chai | Sector 4, Gurugram",
    description:
      "Visit B Ten Cafe at Shop No. 9, HUDA Market, Sector 4, Gurugram (and 6 more outlets). Famous for hand-beaten cold coffee, smoky kulhad chai, sandwiches, and momos. Open daily until 11 PM.",
    locale: "en_IN",
    city: "Gurugram",
    region: "IN-HR",
    themeColor: "#231712",
  },

  featuredOutlet: {
    label: "Sector 4, Gurugram",
    shortLocation: "Sector 4 · HUDA Market",
    address:
      "Shop No. 9, HUDA Market, Sector 4 (In front of Reliance Fresh), Gurugram, Haryana 122006",
    landmark: "In front of Reliance Fresh",
    hours: "Open Daily · Until 11:00 PM",
    rating: "4.1★ on Google (168+ Reviews)",
    priceRange: "₹40 – ₹200",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Shop+No.+9+HUDA+Market+Sector+4+Gurugram+Haryana+122006",
  },

  contact: {
    phoneDisplay: "+91 99999 00000 (Demo)",
    phoneHref: "tel:+919999900000",
    whatsappUrl:
      "https://wa.me/919999900000?text=Hi%20B%20Ten%20Cafe%2C%20I%20saw%20your%20website%20demo",
    instagram: "@btencoffeehandichai",
    instagramUrl: "https://instagram.com/btencoffeehandichai",
  },

  navLinks: [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#story" },
    { label: "7 Outlets", href: "#outlets" },
    { label: "Visit Sector 4", href: "#visit" },
  ] satisfies NavLink[],

  hero: {
    eyebrow: "Sector 4, HUDA Market · Gurugram",
    headline: "Gurugram's Favourite Hand-Beaten Coffee & Handi Chai.",
    subheadline:
      "Freshly whipped beaten coffee, smoky kulhad chai, and crisp evening snacks poured hot and cold at HUDA Market Sector 4 — and 6 more neighbourhood outlets across Gurugram.",
    primaryCta: {
      label: "Explore Menu",
      href: "#menu",
    },
    secondaryCta: {
      label: "Get Directions to Sector 4",
      href: "https://www.google.com/maps/search/?api=1&query=Shop+No.+9+HUDA+Market+Sector+4+Gurugram+Haryana+122006",
    },
    primaryCard: {
      image: "/images/hero-beaten-coffee.jpg",
      alt: "Hand-beaten iced coffee with thick velvety foam in a tall glass on a dark espresso wood counter",
      eyebrow: "House Signature",
      title: "Hand-Beaten Cold Coffee",
      price: "₹119",
      note: "Thick foam · Whipped fresh",
    },
    secondaryCard: {
      image: "/images/hero-kulhad-chai.jpg",
      alt: "Steaming handi wali kadak masala chai in a rustic terracotta kulhad cup with saffron and cardamom",
      eyebrow: "From the Handi",
      title: "Kadak Kulhad Chai",
      price: "₹39",
    },
  },

  proofStats: [
    {
      value: "7",
      label: "Outlets Across Gurugram",
      detail: "Sec 4, 7, 14, 56 & 82",
    },
    {
      value: "4.1★",
      label: "Google Rated (Sector 4)",
      detail: "168+ local reviews",
    },
    {
      value: "₹39",
      label: "Starting at ₹39",
      detail: "Pocket-friendly daily sips",
    },
    {
      value: "11 PM",
      label: "Open Till 11 PM Daily",
      detail: "Morning chai to late-night hangs",
    },
  ] satisfies StatItem[],

  menu: {
    eyebrow: "From the Handi & Shaker",
    title: "Crafted for Every Craving",
    subtitle:
      "Every cup of coffee is hand-beaten to order for thick crema, paired with slow-simmered handi chai and hot vegetarian bites.",
    footnote: "Indicative menu prices — confirm at outlet",
    categories: [
      {
        id: "handi-chai",
        tabLabel: "Handi Chai & Hot",
        title: "Handi Chai & Hot Classics",
        subtitle: "Slow-brewed earthen-pot chai and frothy hand-beaten hot brews.",
        items: [
          { name: "Kadak Chai", price: "₹39" },
          { name: "Kesar Chai", price: "₹49" },
          { name: "Hand Beaten Hot Coffee", price: "₹79" },
          { name: "Kulhad Beaten Hot Coffee", price: "₹79" },
          {
            name: "Strong Hand Beaten Hot Coffee",
            price: "₹89",
            badge: "Popular",
          },
          { name: "Hazelnut Beaten Hot Coffee", price: "₹99" },
          { name: "Hot Chocolate", price: "₹99" },
        ],
      },
      {
        id: "cold-coffee",
        tabLabel: "Cold Coffee",
        title: "Cold Coffee & Coolers",
        subtitle: "Thick, chilled, and vigorously whipped for signature café foam.",
        items: [
          {
            name: "Hand Beaten Cold Coffee",
            price: "₹119",
            badge: "Popular",
          },
          {
            name: "Hazelnut Cold Coffee",
            price: "₹129",
            badge: "Must Have",
          },
          { name: "Strong Hand Beaten Cold Coffee", price: "₹139" },
          {
            name: "Flavour Cold Coffee – Chocolate/Caramel",
            price: "₹129",
          },
          { name: "Caramel Cold Coffee", price: "₹179" },
        ],
      },
      {
        id: "sandwiches",
        tabLabel: "Sandwiches",
        title: "Sandwiches & Bites",
        subtitle: "Toasted vegetarian favourites made to pair with your evening cup.",
        items: [
          {
            name: "Bun Maska",
            price: "Classic Pairing",
            note: "Best enjoyed with Kadak Chai",
          },
          { name: "Vegetable Cheese Sandwich", price: "₹149" },
          {
            name: "Vegetable Paneer Mix Sandwich",
            price: "₹159",
            badge: "Must Have",
          },
          {
            name: "Veg Paneer Tikka Sandwich",
            price: "₹199",
            badge: "Must Have",
          },
          { name: "Veg Chipotle Paneer Sandwich", price: "₹199" },
        ],
      },
      {
        id: "momos",
        tabLabel: "Momos & Snacks",
        title: "Momos & Evening Snacks",
        subtitle: "Crispy kurkure, fiery Punjabi gravy, and golden-fried plates.",
        items: [
          {
            name: "Fried Paneer Momos",
            price: "₹149",
            badge: "Must Have",
          },
          { name: "Punjabi Gravy Veg Momos", price: "₹149" },
          { name: "Punjabi Gravy Paneer Momos", price: "₹159" },
          { name: "Kurkure Veg Momos", price: "₹159" },
          { name: "Kurkure Paneer Momos", price: "₹169" },
        ],
      },
    ] satisfies MenuCategory[],
  },

  story: {
    eyebrow: "The B Ten Craft",
    title: "Slow-Simmered Chai. Freshly Whipped Coffee.",
    subtitle:
      "Built for Gurugram's daily chai-coffee crowd — whether it's a quick morning kadak cup, a thick cold coffee after work, or plates of hot momos with friends at HUDA Market.",
    highlights: [
      {
        number: "01",
        title: "Hand-Beaten to Order",
        description:
          "Every hot and cold beaten coffee is whipped fresh for that unmistakable thick, velvety crema — strong, frothy, and never premixed.",
        meta: "Hot & Cold · From ₹79",
      },
      {
        number: "02",
        title: "Handi Wali Kadak Chai",
        description:
          "Brewed slowly in earthen pots with balanced spice and aroma, then poured piping hot into rustic kulhads for a classic smoky finish.",
        meta: "Kadak & Kesar · From ₹39",
      },
      {
        number: "03",
        title: "Fresh Evening Bites",
        description:
          "100% vegetarian paneer sandwiches, crispy kurkure momos, and comforting bun maska served hot alongside your favourite cup.",
        meta: "Pocket-friendly · ₹40 – ₹200",
      },
    ] satisfies CraftHighlight[],
  },

  outletsEyebrow: "Across the City",
  outletsTitle: "7 Outlets Across Gurugram",
  outletsSubtitle:
    "Drop by our featured Sector 4 HUDA Market counter or visit the B Ten Cafe closest to your commute, market run, or evening hangout.",

  outlets: [
    {
      area: "Sector 4 — HUDA Market",
      detail: "Shop No. 9, HUDA Market, Sector 4, Gurugram, Haryana 122006",
      landmark: "In front of Reliance Fresh",
      badge: "Featured Outlet",
      featured: true,
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Shop+No.+9+HUDA+Market+Sector+4+Gurugram+Haryana+122006",
    },
    {
      area: "Sector 7",
      detail: "HUDA Market, Old Railway Rd, Gurugram",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=B+Ten+Cafe+HUDA+Market+Sector+7+Old+Railway+Road+Gurugram",
    },
    {
      area: "Sector 14",
      detail: "Gurugram",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=B+Ten+Cafe+Sector+14+Gurugram",
    },
    {
      area: "Sector 56",
      detail: "Shop 99, Main HUDA Market, Gurugram",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=B+Ten+Cafe+Shop+99+HUDA+Market+Sector+56+Gurugram",
    },
    {
      area: "Sector 56",
      detail: "Metro World Mall, Gurugram",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=B+Ten+Cafe+Metro+World+Mall+Sector+56+Gurugram",
    },
    {
      area: "Sector 56",
      detail: "Cart, Sector 56, Gurugram",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=B+Ten+Cafe+Cart+Sector+56+Gurugram",
    },
    {
      area: "Sector 82",
      detail: "Vista Square Mall, Gurugram",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=B+Ten+Cafe+Vista+Square+Mall+Sector+82+Gurugram",
    },
  ] satisfies Outlet[],

  visit: {
    eyebrow: "Drop By or Reach Out",
    title: "Visit Sector 4 & Bulk Enquiries",
    subtitle:
      "Swing by HUDA Market Sector 4 for your daily cup, or send us a quick note for office chai deliveries, college/party orders, or franchise conversations.",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=HUDA+Market+Sector+4+Gurugram+Haryana+122006&t=&z=16&ie=UTF8&iwloc=&output=embed",
    formAction: "https://formspree.io/f/REPLACE_WITH_FORM_ID",
    demoMode: true,
    formTitle: "Bulk Orders, Office Chai & Franchise Enquiry",
    formSubtitle:
      "Share your event date, headcount, or location interest and we'll follow up quickly.",
    enquiryTypes: [
      "Party / Office Order",
      "Franchise",
      "General",
    ] as const,
    demoSuccessMessage:
      "Demo enquiry received! In the live site, this submits directly to B Ten Cafe's team via Formspree.",
  },
} as const;
