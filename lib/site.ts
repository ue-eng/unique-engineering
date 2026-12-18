// Single source of truth for company details used across the site.
// Anything marked CONFIRM must be checked with Siraj bhai before launch.

export const site = {
  name: "Unique Engineers",
  tagline: "Procurement & Engineering Services",
  // CONFIRM: positioning line (brief section 4)
  positioning:
    "Fabrication, precision machining, heatsinks and special-purpose machines for power, heat exchange and process industries. Made to your drawing in Vadodara, India.",
  url: "https://www.uniqueengineers.co",
  email: "info@uniqueengineers.co",
  phoneDisplay: "+91 94281 67818",
  phoneE164: "+919428167818",
  whatsapp: "919428167818",
  owner: "Siraj Diwan",
  ownerTitle: "Sole Proprietor",
  address: {
    street: "492/A/1, GIDC Makarpura",
    city: "Vadodara",
    region: "Gujarat",
    postalCode: "390010",
    country: "India",
    countryCode: "IN",
  },
  // CONFIRM: working hours and reply time
  hours: "Mon–Sat, 9:30–18:30 IST (UTC+5:30)",
  replyPromise: "We reply to every enquiry within one working day.",
} as const;

/**
 * Home-only preview while the client approves the new theme (Dec 2026).
 * true: every other page redirects to the home page (proxy.ts) and the header/footer page links are hidden.
 * Set to false to bring the whole site back.
 */
export const homeOnlyPreview = true;

export const whatsappLink = (text = "Hello Unique Engineers, I would like a quote for a part. I can share the drawing.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailtoQuote = `mailto:${site.email}?subject=${encodeURIComponent(
  "Request for quotation",
)}&body=${encodeURIComponent(
  "Hello,\n\nPlease quote for the attached drawing.\n\nPart / description:\nMaterial:\nQuantity:\nRequired by:\nDelivery country:\n\nRegards,",
)}`;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Industries", href: "/industries" },
  { label: "Heatsinks", href: "/heatsinks" },
  { label: "Crusher Machine", href: "/crusher-machines" },
  { label: "HVAC", href: "/hvac" },
  { label: "Our work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

/** While only the home page is open, the menu jumps to its sections instead. */
export const homeNav = [
  { label: "About", href: "#who-we-are" },
  { label: "What we make", href: "#segments" },
  { label: "Heatsinks", href: "#heatsinks" },
  { label: "Industries", href: "#industries" },
  { label: "Export", href: "#export" },
  { label: "Our work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

/** Secondary pages: footer, mobile menu and in-page links. */
export const moreNav = [
  { label: "Special machines", href: "/special-machines" },
  { label: "Inspection services", href: "/inspection" },
  { label: "Quality", href: "/quality" },
  { label: "Infrastructure", href: "/infrastructure" },
] as const;
