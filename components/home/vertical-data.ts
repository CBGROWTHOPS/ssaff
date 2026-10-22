export type Vertical = {
  id: string;
  name: string;
  line: string;
  brands: string[];
};

export const VERTICALS: Vertical[] = [
  {
    id: "media",
    name: "Media & Publishing",
    line: "A network of auto-publishing news titles plus social-first brands across music, sports, tech, gaming, finance, travel and culture.",
    brands: ["Rotation", "Baseline", "Marquee", "Mainframe", "Checkpoint", "NetWorthy", "Vitals", "Simmer", "Layover", "Redline", "Hemline", "BDN News", "Kame House"],
  },
  {
    id: "ads",
    name: "Advertising",
    line: "Self-serve placements across every title in the network, with CPC billing, geo targeting and conversion tracking.",
    brands: ["SSAFF Ads"],
  },
  {
    id: "software",
    name: "Software",
    line: "Platforms that put distribution on autopilot, from classifieds posting to call tracking.",
    brands: ["Scale Classifieds"],
  },
  {
    id: "leadgen",
    name: "Lead Generation",
    line: "Consumer demand in finance, insurance, health and home services, captured and routed in real time.",
    brands: ["QuickCash Fund", "AutoApprove Now", "Vera", "CoverCompass", "Porch Digest"],
  },
  {
    id: "consumer",
    name: "Consumer & Commerce",
    line: "Direct-to-consumer products, deals and rewards communities.",
    brands: ["Capmaxxer", "Baby Deals Network", "GameFlow Labs"],
  },
  {
    id: "creators",
    name: "Creators & Gig Economy",
    line: "Paid opportunities for creators, drivers and testers, matched to the brands that need them.",
    brands: ["Loopteam Creators", "DriverStart", "App Tester"],
  },
];

export const BRAND_COUNT = VERTICALS.reduce((n, v) => n + v.brands.length, 0);

export const STATS = [
  { value: VERTICALS.length, suffix: "", label: "Verticals" },
  { value: BRAND_COUNT, suffix: "", label: "Owned brands" },
  { value: 12, suffix: "", label: "News titles" },
  { value: 130, suffix: "K+", label: "Community reach" },
];
