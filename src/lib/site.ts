// All website wording that appears in more than one place lives here.
export const site = {
  name: "Selah Consulting",
  shortName: "Selah",
  url: "https://selahimpact.com",
  tagline: "Turn insight into action.",
  description:
    "Selah Consulting helps owner-led businesses find the inefficiencies and overcharges eating their margins, then builds a clear plan to fix them. Operational audits, bill and vendor cost reviews, and practical recommendations.",
  email: "nathan@selahimpact.com",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
];

export type Service = {
  slug: string;
  name: string;
  summary: string;
  bestFor: string;
  outcomes: string[];
  deliverables: string[];
  duration: string;
  pricing: string;
  icon: "ops" | "bills" | "process" | "tech" | "implement";
};

export const services: Service[] = [
  {
    slug: "operational-efficiency-audit",
    name: "Operational Efficiency Audit",
    summary:
      "An on-site look at how your business actually runs, with a prioritized plan to save time and money.",
    bestFor:
      "Owner-led businesses with 10–150 employees that feel busy but not efficient: field service, trades, multi-location offices.",
    outcomes: [
      "A clear picture of where time and money leak",
      "Prioritized, costed recommendations",
      "Quick wins you can act on in 30 days",
    ],
    deliverables: [
      "Findings report",
      "Recommendations with savings estimates",
      "30/60/90-day action plan",
      "Findings presentation",
    ],
    duration: "4–6 Weeks",
    pricing: "Fixed fee, set by company size",
    icon: "ops",
  },
  {
    slug: "bill-vendor-cost-audit",
    name: "Bill & Vendor Cost Audit",
    summary:
      "We review every recurring bill and vendor contract, find errors and overcharges, and negotiate better rates and service.",
    bestFor:
      "Businesses spending $5k+ a month across telecom, merchant processing, software, waste, utilities and insurance.",
    outcomes: [
      "Lower recurring costs",
      "Better service for the same or less money",
      "Cleaned-up contracts and auto-renewals",
    ],
    deliverables: ["Vendor and contract inventory", "Savings summary report", "Renewal calendar"],
    duration: "6–10 Weeks",
    pricing: "No savings, no fee: paid only from verified savings",
    icon: "bills",
  },
  {
    slug: "process-mapping-sops",
    name: "Process Mapping & SOPs",
    summary:
      "We map how work really gets done, fix the bottlenecks, and write the procedures your team follows.",
    bestFor: "Teams with inconsistent results, tribal knowledge, or a growth push coming.",
    outcomes: [
      "Documented, repeatable processes",
      "Faster onboarding of new hires",
      "Fewer handoff mistakes",
    ],
    deliverables: ["Current and future-state process maps", "Written SOPs", "Rollout checklist"],
    duration: "3–5 Weeks",
    pricing: "Fixed fee",
    icon: "process",
  },
  {
    slug: "technology-software-review",
    name: "Technology & Software Review",
    summary:
      "A vendor-neutral review of the software you pay for: what overlaps, what is missing, and what to do next.",
    bestFor: "Businesses with 5+ software subscriptions or a system that no longer fits.",
    outcomes: ["Fewer, better-fit tools", "Lower software spend", "A clear roadmap"],
    deliverables: ["Software inventory", "Recommendations", "12-month roadmap"],
    duration: "2–4 Weeks",
    pricing: "Fixed fee",
    icon: "tech",
  },
  {
    slug: "implementation-support",
    name: "Implementation Support",
    summary:
      "Hands-on help putting recommendations into place, so the changes actually stick.",
    bestFor: "Clients who finished an audit and want help making changes happen.",
    outcomes: ["Recommendations actually implemented", "Accountability and regular check-ins"],
    deliverables: ["Weekly check-ins", "Vendor and staff coordination", "Monthly progress report"],
    duration: "1–3 Months",
    pricing: "Monthly retainer or hourly",
    icon: "implement",
  },
];

export const interestOptions = [
  "Operational Efficiency",
  "Bill & Vendor Costs",
  "Processes & SOPs",
  "Technology & Software",
  "Not Sure Yet",
];

export const sizeOptions = ["1–9", "10–24", "25–49", "50–149", "150+"];
