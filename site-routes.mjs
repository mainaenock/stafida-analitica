export const publicPages = ["index","about","services","packages","team","insights","contact"];

export const legacySections = {
  "company-overview": [
    "about",
    "overview",
    "Company Overview"
  ],
  "our-foundation": [
    "about",
    "foundation",
    "Our Foundation"
  ],
  "mission": [
    "about",
    "mission",
    "Mission"
  ],
  "objective": [
    "about",
    "objective",
    "Objective"
  ],
  "core-values": [
    "about",
    "core-values",
    "Core Values"
  ],
  "our-advantage": [
    "about",
    "why",
    "Our Advantage"
  ],
  "our-divisions": [
    "services",
    "divisions-intro",
    "Our Divisions"
  ],
  "research-intelligence": [
    "services",
    "division-research",
    "Research & Intelligence"
  ],
  "actuarial-insurance": [
    "services",
    "division-insurance",
    "Insurance & Actuarial"
  ],
  "education-training": [
    "services",
    "division-education",
    "Education & Training"
  ]
};

// These slugs also identify the original page sections in saved CMS documents.
export const subpages = [
  ...Object.entries(legacySections).map(([slug, [parent, anchor, label]]) => ({
    slug, parent, anchor, label
  })),
  { slug: "academic-support", parent: "services", anchor: "academic-support", label: "Academic Support" }
];

export function oldPageDestination(pathname) {
  const match = /^\/([a-z-]+)(?:\.html|\/)?$/.exec(pathname);
  if (!match || !Object.hasOwn(legacySections, match[1])) return null;
  const [page, anchor] = legacySections[match[1]];
  return {page: page + "/" + match[1], anchor};
}
