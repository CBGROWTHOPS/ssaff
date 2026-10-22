export type Vertical = {
  id: string;
  name: string;
  line: string;
  tagline: string;
  count: number;
};

export const VERTICALS: Vertical[] = [
  {
    id: "media",
    tagline: "News · Music · Sports · Tech · Gaming · Finance · Travel",
    name: "Media & Publishing",
    line: "A network of auto-publishing news titles plus social-first brands across music, sports, tech, gaming, finance, travel and culture.",
    count: 13,
  },
  {
    id: "ads",
    tagline: "Self-serve · CPC · Geo targeting · Conversion tracking",
    name: "Advertising",
    line: "Self-serve placements across every title in the network, with CPC billing, geo targeting and conversion tracking.",
    count: 1,
  },
  {
    id: "software",
    tagline: "Distribution automation · Call tracking",
    name: "Software",
    line: "Platforms that put distribution on autopilot, from classifieds posting to call tracking.",
    count: 1,
  },
  {
    id: "leadgen",
    tagline: "Finance · Insurance · Health · Home services",
    name: "Lead Generation",
    line: "Consumer demand in finance, insurance, health and home services, captured and routed in real time.",
    count: 5,
  },
  {
    id: "consumer",
    tagline: "DTC · Deals · Rewards",
    name: "Consumer & Commerce",
    line: "Direct-to-consumer products, deals and rewards communities.",
    count: 3,
  },
  {
    id: "creators",
    tagline: "Creators · Drivers · Testers",
    name: "Creators & Gig Economy",
    line: "Paid opportunities for creators, drivers and testers, matched to the brands that need them.",
    count: 3,
  },
];

export const BRAND_COUNT = VERTICALS.reduce((n, v) => n + v.count, 0);

export const STATS = [
  { value: VERTICALS.length, suffix: "", label: "Verticals" },
  { value: BRAND_COUNT, suffix: "", label: "Owned brands" },
  { value: 12, suffix: "", label: "News titles" },
  { value: 130, suffix: "K+", label: "Community reach" },
];
