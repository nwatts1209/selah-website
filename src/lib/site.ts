// Fixed website settings that are not edited in the portal.
export const site = {
  url: "https://selahimpact.com",
  localPath: "/business-consultant-chattanooga-tn",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/business-consultant-chattanooga-tn", label: "Chattanooga" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
];

export const interestOptions = [
  "Operational Efficiency",
  "Bill & Vendor Costs",
  "Processes & SOPs",
  "Technology & Software",
  "Not Sure Yet",
];

export const sizeOptions = ["1–9", "10–24", "25–49", "50–149", "150+"];

// Homepage "leak meter" illustration: roughly this many dollars per person per year, for these team sizes.
export const leak = { perPersonYear: 1500, sizes: [10, 25, 50, 100] };

// Colored dots for the four cards floating around the lion (in order).
export const orbitColors = ["#FF7A6B", "#E7C27A", "#8E9BFF", "#3FD0C9"];
