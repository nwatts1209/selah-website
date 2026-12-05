// Default website content. The live site reads the same shapes from the `site_content` table
// (edited in the Selah Portal → Website). These defaults are the seed and the fallback if the database is unreachable.

export type IconName = "ops" | "bills" | "process" | "tech" | "implement" | "compass" | "shield" | "trend";
export type Faq = { q: string; a: string };
export type Tile = { title: string; text: string; icon?: IconName; href?: string };

export type SiteSettings = {
  businessName: string;
  tagline: string;
  email: string;
  phone: string;
  portalUrl: string; // client portal login (second web address on the contact card)
  contactName: string; // person on the contact card
  contactTitle: string;
  contactNote: string; // description saved with the contact card (header Save Contact button)
  streetAddress: string; // blank unless Company Profile says to show it
  postalCode: string;
  city: string;
  region: string;
  regionName: string;
  serviceAreas: string[];
  bookingUrl: string;
  linkedinUrl: string;
  googleBusinessUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

export type HomeContent = {
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroText: string;
  heroButton: string;
  heroBullets: string[];
  painsEyebrow: string;
  painsTitle: string;
  painsText: string;
  pains: string[];
  pillarsEyebrow: string;
  pillarsTitle: string;
  pillarsText: string;
  pillars: Tile[];
  stepsEyebrow: string;
  stepsTitle: string;
  stepsText: string;
  steps: Tile[];
  whyEyebrow: string;
  whyTitle: string;
  why: Tile[];
  faqTitle: string;
  faqs: Faq[];
  tickerWords: string[]; // the slow scrolling band under the hero
  orbit: Tile[]; // the four cards floating around the lion (title + short detail)
};

export type Service = {
  slug: string;
  visible: boolean;
  name: string;
  icon: IconName;
  summary: string;
  bestFor: string;
  tag: string; // short label on the photo, e.g. "On-site · 4–6 weeks"
  photo: string; // photo path, e.g. /photos/efficiency.jpg
  lookAt: string[]; // "What we look at"
  howItWorks: string[]; // "How it works"
  outcomes: string[];
  deliverables: string[];
  duration: string;
  pricing: string;
  body: string; // Markdown, shown on the service's own page
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
};

export type AboutContent = {
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroText: string;
  storyEyebrow: string;
  storyTitle: string;
  story: string; // Markdown
  founderName: string;
  founderTitle: string;
  founderBio: string; // Markdown; section hidden when empty
  whoTitle: string;
  whoText: string;
  whoList: string[];
  valuesTitle: string;
  values: Tile[];
};

export type LocalContent = {
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroText: string;
  body: string; // Markdown
  industriesTitle: string;
  industriesText: string;
  industries: Tile[];
  faqs: Faq[];
};

export const defaultSettings: SiteSettings = {
  businessName: "Selah Consulting",
  tagline: "Turn insight into action.",
  email: "nathan@selahimpact.com",
  phone: "",
  portalUrl: "",
  contactName: "Nathan Watts",
  contactTitle: "Founder",
  contactNote: "Selah Consulting helps small businesses in Chattanooga and beyond find the time and money leaking out of their operations: efficiency audits, process consulting, and vendor and bill cost audits. Vendor-neutral, no referral fees. Turn insight into action.",
  streetAddress: "",
  postalCode: "",
  city: "Chattanooga",
  region: "TN",
  regionName: "Tennessee",
  serviceAreas: [
    "Chattanooga", "Hamilton County", "East Ridge", "Red Bank", "Signal Mountain", "Lookout Mountain",
    "Hixson", "Ooltewah", "Collegedale", "Soddy-Daisy", "Cleveland, TN", "Dalton, GA", "Ringgold, GA",
    "Fort Oglethorpe, GA", "North Georgia", "Northeast Alabama",
  ],
  bookingUrl: "",
  linkedinUrl: "",
  googleBusinessUrl: "",
  facebookUrl: "",
  instagramUrl: "",
  ctaEyebrow: "Free Consultation",
  ctaTitle: "Let's Find Out If We Can Help",
  ctaText: "Book a free, no-pressure 30-minute consultation. We'll look at where your business is losing time and money, and tell you honestly whether we're the right fit.",
  ctaButton: "Schedule My Free Consultation",
};

export const defaultHome: HomeContent = {
  seoTitle: "Chattanooga Business Consultant | Selah Consulting",
  seoDescription: "Selah Consulting helps Chattanooga businesses cut costs, fix inefficient operations and grow profit margins. Bill audits, efficiency audits. Free consultation.",
  heroEyebrow: "Chattanooga Business Consulting",
  heroTitle: "Find the profit hiding in",
  heroAccent: "your operations.",
  heroText: "Selah helps struggling and growing businesses in Chattanooga and beyond uncover the inefficiencies and overcharges eating their margins, then builds a clear plan to fix them. Turn insight into action.",
  heroButton: "Book a Free Consultation",
  heroBullets: ["Locally owned in Chattanooga", "Vendor-neutral, no referral fees", "Bill audits: we only earn when you save"],
  painsEyebrow: "Sound Familiar?",
  painsTitle: "Working harder isn't fixing the bottom line.",
  painsText: "Most margin problems aren't effort problems. They come from small leaks in processes, bills and systems that nobody has had time to look at. That's what we look at.",
  pains: [
    "Revenue is up, but profit isn't keeping pace",
    "Your team is always busy, yet work still slips through the cracks",
    "Bills and vendor contracts keep creeping up and nobody has time to check them",
    "Processes live in people's heads instead of on paper",
    "You pay for software that overlaps, or that nobody really uses",
    "You know something needs to change, but not where to start",
  ],
  pillarsEyebrow: "What We Do",
  pillarsTitle: "Clarity first. Then action.",
  pillarsText: "Three ways we help you protect and grow your margins.",
  pillars: [
    { icon: "ops", title: "Find the Inefficiencies", text: "We spend time inside your operation: shadowing your team, mapping workflows and following the money, to pinpoint where time and margin are leaking.", href: "/services/operational-efficiency-audit" },
    { icon: "bills", title: "Cut Costs Without Cutting Corners", text: "We review your recurring bills and vendor contracts line by line to catch errors, overcharges and better options, often improving service at the same time.", href: "/services/bill-vendor-cost-audit" },
    { icon: "compass", title: "Get a Clear Plan Forward", text: "You get prioritized, costed recommendations and a 30/60/90-day action plan. If you'd like, we stay on to help you put them in place.", href: "/services/implementation-support" },
  ],
  stepsEyebrow: "How It Works",
  stepsTitle: "A simple, proven process.",
  stepsText: "No jargon, no 200-page binders. Just a clear look at your business and a plan you can act on.",
  steps: [
    { title: "Listen", text: "A free conversation about your business, your goals, and what's keeping you up at night." },
    { title: "Discover", text: "We gather the data: bills, contracts, workflows, and time with the people doing the work." },
    { title: "Analyze", text: "We benchmark, quantify every finding, and separate quick wins from bigger moves." },
    { title: "Act", text: "You get a clear, prioritized plan. We can help you carry it out and make it stick." },
  ],
  whyEyebrow: "Why Selah",
  whyTitle: "On your side of the table.",
  why: [
    { icon: "shield", title: "Vendor-Neutral", text: "We don't sell software or take referral fees, so every recommendation is about what's best for you." },
    { icon: "trend", title: "Results You Can Measure", text: "Every finding comes with an estimated dollar impact, so you know exactly what's worth doing first." },
    { icon: "bills", title: "Aligned Incentives", text: "Bill audits start with a small review fee per bill. Beyond that, we only earn when you save." },
  ],
  faqTitle: "Common Questions",
  faqs: [
    { q: "What does a business consultant actually do?", a: "We take an outside, objective look at how your business runs and where the money goes, find the inefficiencies and overcharges that are hurting your margins, and give you a clear, prioritized plan to fix them. If you want, we also help you put the plan into action." },
    { q: "What kinds of businesses do you work with?", a: "Owner-led businesses across many industries, typically with 10 to 150 employees. We don't specialize in one industry. We specialize in finding waste, cutting costs and improving profit margins wherever they hide." },
    { q: "Do you only work with businesses in Chattanooga?", a: "We're based in Chattanooga, TN and focus on the greater Chattanooga area, including North Georgia and Northeast Alabama. Much of our work can also be done remotely, so we're glad to talk with businesses outside the area." },
    { q: "How much does it cost?", a: "The first consultation is free. Bill and vendor cost audits have a review fee for each bill we review, plus a share of the savings we verify for a set period, so most of what we earn depends on saving you money. Other services are quoted as a fixed fee up front, so there are no surprises." },
    { q: "How long does an engagement take?", a: "Most engagements run between two and ten weeks depending on the service and the size of your business. You'll get quick wins along the way, not just at the end." },
  ],
  tickerWords: ["Merchant Processing", "Telecom", "Software Seats", "Workflows", "Handoffs", "Vendor Contracts", "Job Costing", "Waste & Recycling", "SOPs", "Utilities"],
  orbit: [
    { title: "Overlapping software", text: "3 tools doing 1 job" },
    { title: "Card processing", text: "Fees creeping up" },
    { title: "Double data entry", text: "Hours every week" },
    { title: "Clear 30/60/90 plan", text: "Quick wins first" },
  ],
};

export const defaultServices: Service[] = [
  {
    slug: "operational-efficiency-audit",
    visible: true,
    name: "Operational Efficiency Audit",
    icon: "ops",
    summary: "An on-site look at how your business actually runs, with a prioritized plan to save time and money.",
    bestFor: "Owner-led businesses with 10–150 employees that feel busy but not efficient: field service, trades, multi-location offices and more.",
    tag: "On-site · 4–6 weeks",
    photo: "/photos/efficiency.jpg",
    lookAt: ["Workflows & handoffs", "Where time goes", "Job & customer margins", "Systems & tools"],
    howItWorks: ["Kickoff & intake", "1–2 days on site", "Staff interviews", "Analysis & report"],
    outcomes: ["A clear picture of where time and money leak", "Prioritized, costed recommendations", "Quick wins you can act on in 30 days"],
    deliverables: ["Findings report", "Recommendations with savings estimates", "30/60/90-day action plan", "Findings presentation"],
    duration: "4–6 Weeks",
    pricing: "Fixed fee, set by company size",
    body: `When a business grows, the way work gets done rarely keeps up. Steps get added, workarounds become habits, and nobody has time to step back and ask whether there's a better way. The result is a team that's always busy and margins that keep shrinking.

Our **Operational Efficiency Audit** is an objective, on-site look at how your business really runs, not how it's supposed to run on paper.

## What We Look At
- **Workflows and handoffs**: quoting, scheduling, dispatch, job tracking, invoicing and collections
- **Where time goes**: rework, duplicate data entry, waiting, and tasks that only one person knows how to do
- **Costs and margins**: which jobs, customers and services actually make money
- **Systems and tools**: whether your software helps your team or slows it down

## How It Works
1. **Kickoff and intake.** We meet with you and your key people, agree on goals, and collect the documents we need.
2. **On-site observation.** We spend time with your office and field teams and interview the people doing the work.
3. **Analysis.** We map your current workflows, benchmark them, and estimate the dollar impact of every finding.
4. **Findings and plan.** You get a written report, a presentation, and a 30/60/90-day action plan with quick wins first.

## Why Chattanooga Businesses Choose Selah
We're local, independent and vendor-neutral. We don't sell software and we don't take referral fees, so our recommendations are about what's best for your business, nothing else.`,
    faqs: [
      { q: "How disruptive is an operational audit to my team?", a: "Very little. Site visits are usually one or two days, and staff interviews take about 30–45 minutes each. We work around your schedule." },
      { q: "What do I get at the end?", a: "A written findings report, prioritized recommendations with estimated savings, a 30/60/90-day action plan, and a presentation where we walk you through everything and answer questions." },
      { q: "Do you help implement the recommendations?", a: "Yes, if you'd like. Many clients continue with our Implementation Support service to make sure the changes stick." },
    ],
    seoTitle: "Operational Efficiency Audit in Chattanooga, TN",
    seoDescription: "On-site operational efficiency audit for Chattanooga businesses. Find where time and money leak and get a costed 30/60/90-day action plan.",
  },
  {
    slug: "bill-vendor-cost-audit",
    visible: true,
    name: "Bill & Vendor Cost Audit",
    icon: "bills",
    summary: "We review every recurring bill and vendor contract, find errors and overcharges, and negotiate better rates and service.",
    bestFor: "Businesses spending $5k+ a month across telecom, merchant processing, software, waste, utilities, insurance and leases.",
    tag: "Bills & contracts",
    photo: "/photos/bills.jpg",
    lookAt: ["Merchant processing", "Telecom & internet", "Software & SaaS", "Waste, utilities, leases"],
    howItWorks: ["Share 3 months of bills", "Line-by-line review", "Negotiate (your OK)", "Verify on new bills"],
    outcomes: ["Lower recurring costs", "Better service for the same or less money", "Cleaned-up contracts and auto-renewals"],
    deliverables: ["Vendor and contract inventory", "Savings summary report", "Renewal calendar"],
    duration: "6–10 Weeks",
    pricing: "Review fee per bill + a share of verified savings",
    body: `Most businesses overpay on at least a few recurring bills. Not because anyone did anything wrong, but because nobody has time to read every statement, track every contract renewal, and compare every rate to the market.

Our **Bill & Vendor Cost Audit** does exactly that. You pay a flat fee for the review, and beyond that we only earn when you actually save.

## Bills and Contracts We Review
- **Merchant / credit card processing**
- **Telecom**: phone lines, internet, cell plans and circuits
- **Software and SaaS subscriptions**
- **Waste and recycling**
- **Utilities**
- **Insurance**
- **Equipment and copier leases**
- **Shipping, fuel and other recurring vendors**

## How It Works
1. **Collect.** You share about three months of bills and any contracts. We handle the rest.
2. **Analyze and benchmark.** We review every line item, compare rates to the market, and flag errors and unused services.
3. **Negotiate.** With your approval, we work with your vendors to lower rates, cancel what you don't need, and recover billing errors.
4. **Verify.** We confirm the new rates on your next bills and give you a savings summary and a renewal calendar.

## How Pricing Works
- **Review fee:** a set fee for each bill or service we review. You'll know the total before we start.
- **Savings share:** a percentage of the savings we verify on your actual bills, for a set period. You keep the rest from day one, and 100% after that period ends.
- **How to pay the savings share:** spread out monthly, every few months, or all up front at a discount. You choose.

We never switch a vendor without your approval.`,
    faqs: [
      { q: "How much can a bill audit save?", a: "It depends on your spend and how long it's been since your contracts were reviewed. Merchant processing, telecom and waste services are often where we find the most." },
      { q: "Will you switch my vendors?", a: "Only with your approval. In many cases we're able to lower your costs with your current vendors." },
      { q: "What does it cost?", a: "A review fee for each bill we review, plus a share of the savings we verify on your actual bills for a set period. Pay that share monthly, every few months, or up front at a discount. We'll give you exact numbers before we start." },
    ],
    seoTitle: "Bill Audit & Vendor Cost Reduction in Chattanooga, TN",
    seoDescription: "Cut recurring business costs: merchant processing, telecom, software, waste, utilities and more. Chattanooga-based bill audits: a review fee per bill plus a share of verified savings.",
  },
  {
    slug: "process-mapping-sops",
    visible: true,
    name: "Process Mapping & SOPs",
    icon: "process",
    summary: "We map how work really gets done, fix the bottlenecks, and write the procedures your team follows.",
    bestFor: "Teams with inconsistent results, tribal knowledge, or a growth push coming.",
    tag: "Process",
    photo: "/photos/process.jpg",
    lookAt: ["Who does what", "Handoffs & bottlenecks", "Repeat mistakes", "Training gaps"],
    howItWorks: ["Shadow the work", "Map it", "Write it", "Train the team"],
    outcomes: ["Documented, repeatable processes", "Faster onboarding of new hires", "Fewer handoff mistakes"],
    deliverables: ["Current and future-state process maps", "Written SOPs", "Rollout checklist"],
    duration: "3–5 Weeks",
    pricing: "Fixed fee",
    body: `If the business slows down every time a key person is out, or new hires take months to get up to speed, the problem is usually that your processes live in people's heads.

Our **Process Mapping & SOPs** service turns the way your best people work into clear, repeatable standard operating procedures, and fixes the bottlenecks along the way.

## What You Get
- **Current-state maps** showing how work actually flows today, including the workarounds
- **Future-state maps** with the bottlenecks and duplicate steps removed
- **Written SOPs** your team can follow, in plain language
- **A rollout checklist** so the new way of working actually sticks

## How It Works
1. **Pick the processes.** We start with the ones that touch money or customers most, such as quoting, scheduling, onboarding or invoicing.
2. **Mapping workshops.** Short, facilitated sessions with the people who do the work.
3. **Write the SOPs.** We draft them, you review, and we revise.

## Good Places to Start
Quoting and estimating, job scheduling and dispatch, customer onboarding, purchasing and receiving, invoicing and collections, and new-hire onboarding.`,
    faqs: [
      { q: "What is an SOP?", a: "A standard operating procedure is a clear, written set of steps for how a recurring task gets done, so it's done the same way every time, by anyone." },
      { q: "How many processes can we document?", a: "Most projects cover up to three processes and five SOPs. More can be added." },
    ],
    seoTitle: "Process Mapping & SOP Writing in Chattanooga, TN",
    seoDescription: "Process mapping workshops and plain-language standard operating procedures (SOPs) for Chattanooga-area businesses. Make your work repeatable.",
  },
  {
    slug: "technology-software-review",
    visible: true,
    name: "Technology & Software Review",
    icon: "tech",
    summary: "A vendor-neutral review of the software you pay for: what overlaps, what is missing, and what to do next.",
    bestFor: "Businesses with 5+ software subscriptions or a system that no longer fits.",
    tag: "Software",
    photo: "/photos/software.jpg",
    lookAt: ["Every subscription", "Seats vs. real users", "Overlap", "Fit for how you work"],
    howItWorks: ["Collect logins & bills", "Usage check", "Team input", "Recommendations"],
    outcomes: ["Fewer, better-fit tools", "Lower software spend", "A clear roadmap"],
    deliverables: ["Software inventory", "Recommendations", "12-month roadmap"],
    duration: "2–4 Weeks",
    pricing: "Fixed fee",
    body: `Software is supposed to save time. But it's common for a growing business to end up with a dozen subscriptions, three tools that do the same thing, and critical work still happening in spreadsheets.

Our **Technology & Software Review** gives you an independent, vendor-neutral answer to a simple question: are your systems helping, or getting in the way?

## What We Review
- Every tool, seat and subscription you pay for
- Where tools overlap, and where there are gaps
- How data moves (or doesn't) between systems
- What your team actually uses, and what they work around

## What You Get
- A complete **software inventory** with costs
- **Recommendations** to consolidate, replace, or better use what you have
- A **12-month roadmap** you can follow at your own pace

We don't resell software or take referral fees from vendors, so our advice is unbiased.`,
    faqs: [
      { q: "Do you sell or resell software?", a: "No. We are completely vendor-neutral and don't take referral fees, so our recommendations are based only on what fits your business." },
    ],
    seoTitle: "Business Software & Technology Review in Chattanooga, TN",
    seoDescription: "Vendor-neutral review of your business software. Cut overlapping subscriptions, fill gaps and get a 12-month technology roadmap. Chattanooga, TN.",
  },
  {
    slug: "implementation-support",
    visible: true,
    name: "Implementation Support",
    icon: "implement",
    summary: "Hands-on help putting recommendations into place, so the changes actually stick.",
    bestFor: "Clients who finished an audit and want help making changes happen.",
    tag: "Follow-through",
    photo: "/photos/implement.jpg",
    lookAt: ["Rollout plan", "Owners & deadlines", "Adoption", "Results"],
    howItWorks: ["Prioritize", "Roll out", "Train", "Measure"],
    outcomes: ["Recommendations actually implemented", "Accountability and regular check-ins"],
    deliverables: ["Weekly check-ins", "Vendor and staff coordination", "Monthly progress report"],
    duration: "1–3 Months",
    pricing: "Monthly retainer or hourly",
    body: `A great plan only matters if it gets done. **Implementation Support** gives you an experienced partner to keep improvements moving while you keep running the business.

## How We Help
- **Prioritize** the work so the biggest wins come first
- **Coordinate** with your team and vendors
- **Weekly check-ins** to keep things on track and remove roadblocks
- **Monthly progress reports** showing what's done and what it's worth

Available as a monthly retainer or by the hour for one-off help.`,
    faqs: [
      { q: "Do I need to do an audit first?", a: "It helps, but it isn't required. If you already know what needs to change, we can help you make it happen." },
    ],
    seoTitle: "Implementation Support for Businesses | Chattanooga, TN",
    seoDescription: "Hands-on help putting business improvements in place, with weekly check-ins and progress reports. Chattanooga-based consulting.",
  },
];

export const defaultAbout: AboutContent = {
  seoTitle: "About Selah Consulting | Chattanooga Business Consultant",
  seoDescription: "Selah Consulting is a Chattanooga-based, vendor-neutral consulting firm helping owner-led businesses cut costs, fix operations and act with confidence.",
  heroTitle: "Pause. See clearly. Then act.",
  heroText: "Selah is a Chattanooga-based diagnostic business consulting firm. We help owner-led companies step back from the daily rush, see exactly where time and money are going, and make confident changes.",
  storyEyebrow: "Why “Selah”",
  storyTitle: "A word that means pause and reflect.",
  story: "“Selah” is an ancient word, found throughout the Psalms, that is often understood as a call to pause and reflect before moving on.\n\nThat's what most business owners never get to do. They're too busy running the business to step back and look at it. We do the stepping back for you, and turn what we find into action.",
  founderName: "",
  founderTitle: "Founder",
  founderBio: "",
  whoTitle: "Owner-led businesses that feel busy, but not profitable enough.",
  whoText: "We work across industries with companies of roughly 10–150 employees. Our specialty isn't one industry. It's finding the inefficiencies and costs that hold any business back.",
  whoList: [
    "Owners who suspect they're overpaying but don't have time to dig in",
    "Businesses whose growth has outpaced their processes",
    "Teams relying on tribal knowledge instead of documented systems",
    "Companies going through a tough stretch and needing a clear plan to turn it around",
  ],
  valuesTitle: "How we work.",
  values: [
    { icon: "shield", title: "Independent", text: "We're vendor-neutral and take no referral fees. Our only incentive is your result." },
    { icon: "compass", title: "Honest", text: "If we don't think we can help, we'll tell you, and point you to someone who can." },
    { icon: "trend", title: "Practical", text: "Recommendations you can actually act on, prioritized by impact and effort." },
  ],
};

export const defaultLocal: LocalContent = {
  seoTitle: "Business Consultant in Chattanooga, TN | Selah Consulting",
  seoDescription: "Chattanooga business consultant helping local companies cut costs, fix inefficient operations and improve margins. Serving Hamilton County and North Georgia.",
  heroTitle: "Consulting for Chattanooga businesses.",
  heroText: "Locally based, independent and vendor-neutral. We help Chattanooga-area business owners find the inefficiencies and overcharges eating their margins, and build a clear plan to fix them.",
  body: `Chattanooga has a strong community of owner-led businesses: contractors and trades, manufacturers, logistics companies, medical and professional offices, restaurants, and family businesses that have grown over generations. Many have grown faster than their processes, systems and vendor contracts.

**Selah Consulting** is a Chattanooga business consultant focused on one thing: helping local businesses keep more of what they earn.

## How We Help Local Businesses
- **Cost reduction:** we audit recurring bills and vendor contracts, from merchant processing and telecom to waste, utilities and software, and negotiate better rates. A review fee per bill, then we only earn when you save.
- **Operational efficiency:** we spend time on-site, learn how work really gets done, and find where time and money are leaking.
- **Process improvement:** we map and document your key processes so your business runs the same way every time.
- **Clear recommendations:** every engagement ends with a prioritized, costed plan, and we can help you carry it out.

## Why Work With a Local Consultant
Being local means we can be on-site, meet your team face to face, and understand the Chattanooga market, from the vendors who serve the area to the labor market you hire from. We're glad to work remotely with businesses outside the region, too.`,
  industriesTitle: "Industries we work with",
  industriesText: "We're not specialists in one industry. We're specialists in finding waste, cutting costs and improving margins, wherever they hide.",
  industries: [
    { title: "Contractors & Trades", text: "HVAC, plumbing, electrical, roofing, construction and specialty trades." },
    { title: "Field Service", text: "Companies running crews, dispatch and service calls." },
    { title: "Manufacturing & Distribution", text: "Small and mid-sized manufacturers, warehouses and distributors." },
    { title: "Transportation & Logistics", text: "Trucking, delivery and logistics operations." },
    { title: "Professional & Medical Offices", text: "Law, accounting, medical, dental and other professional practices." },
    { title: "Multi-Location Businesses", text: "Retail, restaurants, franchises and businesses with more than one location." },
    { title: "Property & Real Estate", text: "Property management, real estate and related services." },
    { title: "Nonprofits & Ministries", text: "Organizations that need every dollar to go further." },
  ],
  faqs: [
    { q: "Where in the Chattanooga area do you work?", a: "All of Hamilton County, including Chattanooga, East Ridge, Red Bank, Hixson, Ooltewah, Collegedale, Signal Mountain and Soddy-Daisy, plus Cleveland, TN, North Georgia (Dalton, Ringgold, Fort Oglethorpe) and Northeast Alabama." },
    { q: "Can you work with businesses outside Chattanooga?", a: "Yes. Bill and vendor audits and many other services can be done remotely, and we travel for on-site work when it makes sense." },
    { q: "How do I get started?", a: "Book a free 30-minute consultation. We'll talk about your business and tell you honestly whether we can help." },
  ],
};

export const defaults = {
  settings: defaultSettings,
  home: defaultHome,
  services: defaultServices,
  about: defaultAbout,
  local: defaultLocal,
};
export type ContentKey = keyof typeof defaults;
