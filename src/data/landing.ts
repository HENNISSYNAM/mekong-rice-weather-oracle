// Content for the landing page. Every number here comes from a named source (see `sources`);
// anything illustrative or planned is labelled as such where it is shown.
import metricsJson from "./metrics";
import replayJson from "./replay";
import stationsJson from "./stations-2026";
import yearlyJson from "./sondoc-yearly";

export type Replay = { t0: string; label: string; pred: number[]; obs: (number | null)[] };
export type YearRecord = {
  year: number;
  readings: number;
  first: string;
  last: string;
  days: number;
  peak: number;
  peakAt: string;
  daysOver4: number;
  daysOver1: number;
  mean: number;
};
export type Station = {
  station: string;
  river: string;
  province: string;
  km: string;
  smax: number | null;
};

export const replays = replayJson as unknown as Replay[];
export const yearly = yearlyJson as unknown as YearRecord[];
export const metrics = metricsJson as unknown as {
  horizons: { h: string; lgbm: number; persist: number; tide: number; r2: number; n: number }[];
  byYear: Record<string, number>;
  pairs: { hoc: number; chinh: number; kiem_tra: number };
  features: Record<string, number>;
  gate05: { ty_le_bao_mo_nhung_man: number; bat_duoc_luc_ngot: number };
};

const riverEn: Record<string, string> = {
  "(bản tin không ghi rõ)": "Not stated",
  "ven biển Tây": "West coast",
  Tiền: "Tiền",
  Hậu: "Hậu",
};
export const stations: Station[] = (stationsJson as unknown as Station[]).map((s) => ({
  ...s,
  river: riverEn[s.river] ?? s.river,
  km: s.km === "nội đồng" ? "Inland" : s.km,
}));
export const isPilot = (s: Station) => /Hàm Luông|Cổ Chiên/.test(s.river);

/** Forecast lead times used by the replay (hours). */
export const leads = Array.from({ length: 36 }, (_, i) => 2 + i * 2);

export const DEFAULT_REPLAY = Math.max(
  0,
  replays.findIndex((r) => r.t0.startsWith("2014-01-30")),
);

export const featureNames: Record<string, string> = {
  S_now: "Salinity now",
  h_mean: "Mean salinity, past 24 h",
  h_max: "Max salinity, past 24 h",
  h_min: "Min salinity, past 24 h",
  tg_M2_c: "M2 tide (12.4 h cycle)",
  tg_K1_c: "K1 tide (23.9 h cycle)",
  doy: "Day of year",
  Q_m1: "Mekong flow at Tân Châu, last month",
  Q_m2: "Mekong flow at Tân Châu, 2 months ago",
  tg_sn_c: "Spring–neap cycle (14.8 d)",
};

export type Delta = {
  id: string;
  name: string;
  country: string;
  pin: [number, number];
  fact: string;
  source: string;
  status: "Pilot" | "Next" | "Vision";
  side: "left" | "right";
  /** Real Copernicus Sentinel-2 true-colour view, processed by the team. */
  sat: { img: string; credit: string };
  /** Ground view: a licensed photo whose place is confirmed, or a team illustration (illus: true). */
  photo?: { img: string; caption: string; credit: string; illus?: boolean };
};

/** Asian rice deltas facing salt intrusion. Positions are % of the base map (Natural Earth, Mercator). */
export const deltas: Delta[] = [
  {
    id: "mekong",
    name: "Mekong",
    country: "Vietnam",
    pin: [80, 76.19],
    fact: "In Dec 2019 the 4 g/L salt line reached km 57 up the Hàm Luông and Cổ Chiên, 17–22 km deeper than in 2015.",
    source: "Southern Institute of Water Resources Research, bulletin 30 Dec 2019",
    status: "Pilot",
    side: "right",
    sat: {
      img: "/img/asia/mekong-s2.jpg",
      credit: "Hàm Luông and Cổ Chiên mouths · Sentinel-2 L2A, Feb 2020",
    },
    photo: {
      img: "/img/field-can-tho.jpg",
      caption: "Ripening rice beside a canal, Cần Thơ",
      credit: "Dragfyre, Wikimedia Commons, CC BY-SA 3.0",
    },
  },
  {
    id: "cambodia",
    name: "Cambodian coast",
    country: "Cambodia",
    pin: [70, 73.16],
    fact: "About 450 km of coast from Kep to Koh Kong. Farmers in Preah Sihanouk and Kampot lost rice to seawater, and the climate change department said there was no data on salt intrusion.",
    source: "VOA, 5 Nov 2021",
    status: "Next",
    side: "left",
    sat: { img: "/img/asia/cambodia-s2.jpg", credit: "Kampot coast · Sentinel-2 L2A, 7 Dec 2025" },
    photo: {
      img: "/img/asia/cambodia-illus.jpg",
      caption: "Sea dyke, salt-crusted and burnt paddies behind it",
      credit: "Illustration by the NUTRIX AI team, not a photo",
      illus: true,
    },
  },
  {
    id: "chao",
    name: "Chao Phraya",
    country: "Thailand",
    pin: [59.11, 61.58],
    fact: "Five extreme salinity events in the lower river between 2015 and 2021, including Dec 2019 – Jan 2020.",
    source: "Tomkratoke et al., Hydrology and Earth System Sciences 29, 2025",
    status: "Vision",
    side: "left",
    sat: {
      img: "/img/asia/chao-s2.jpg",
      credit: "Lower Chao Phraya, Samut Prakan · Sentinel-2 L2A, 1 Mar 2026",
    },
    photo: {
      img: "/img/asia/chao-illus.jpg",
      caption: "Paddies and an irrigation canal off the lower river",
      credit: "Illustration by the NUTRIX AI team, not a photo",
      illus: true,
    },
  },
  {
    id: "ayey",
    name: "Ayeyarwady",
    country: "Myanmar",
    pin: [40, 50.28],
    fact: "Salt reached about 80 km up the Pathein River by March; the 1 ppt line marked where rice was and was not grown, mapped with Sentinel-2.",
    source: "JIRCAS research result 2020",
    status: "Vision",
    side: "right",
    sat: {
      img: "/img/asia/ayey-s2.jpg",
      credit: "Ayeyarwady delta mouths · Sentinel-2 L2A, 29 Mar 2026",
    },
    photo: {
      img: "/img/asia/ayey-illus.jpg",
      caption: "Nipa palms on the estuary bank, fallow paddies in the dry season",
      credit: "Illustration by the NUTRIX AI team, not a photo",
      illus: true,
    },
  },
  {
    id: "ganges",
    name: "Ganges–Brahmaputra",
    country: "Bangladesh",
    pin: [20, 25.45],
    fact: "1.05 million ha of land in Khulna and Barisal divisions salt-affected in 2009, up from 0.83 million ha in 1973.",
    source: "SRDI 2010, cited in Salehin et al. 2018 (Springer)",
    status: "Vision",
    side: "right",
    sat: {
      img: "/img/asia/ganges-s2.jpg",
      credit: "Khulna coastal polders · Sentinel-2 L2A, 14 Feb 2026",
    },
    photo: {
      img: "/img/asia/ganges-photo.jpg",
      caption: "Rice planting beside the Brahmaputra, Chilmari (northern Bangladesh)",
      credit: "Kabiur Rahman Riyad, Unsplash License",
    },
  },
];

export const navItems = [
  { label: "Challenge", href: "#challenge" },
  { label: "Network", href: "#network" },
  { label: "Forecast", href: "#forecast" },
  { label: "Record", href: "#record" },
  { label: "Digital twin", href: "#twin" },
  { label: "Asia", href: "#asia" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Team", href: "#team" },
];

export const roadmap = [
  {
    phase: "01",
    name: "Model & phone demo",
    window: "Dec 2026",
    scope:
      "LightGBM trained on Sơn Đốc 1996–2016, tested on 2014–2016; phone demo with Sentinel-2 base map.",
    status: "Done",
    tone: "var(--fresh)",
  },
  {
    phase: "02",
    name: "Weather inputs",
    window: "Next",
    scope:
      "Add weather forecasts; use reanalysis for the historical years so the model can learn from them.",
    status: "Planned",
    tone: "var(--text-3)",
  },
  {
    phase: "03",
    name: "Hardware prototype",
    window: "Jan–Feb 2027",
    scope:
      "One salinity buoy and one sluice-gate station with a partner cooperative in the estuary.",
    status: "Planned",
    tone: "var(--text-3)",
  },
  {
    phase: "04",
    name: "Dry-season field run",
    window: "Mar–May 2027",
    scope:
      "Compare forecasts with buoy readings daily, retrain weekly, count fresh-water intakes gained.",
    status: "Target",
    tone: "var(--salt)",
  },
  {
    phase: "05",
    name: "Scale across Asia",
    window: "After pilot",
    scope:
      "More stations across the Mekong Delta, then the Cambodian coast, then the Chao Phraya, Ayeyarwady and Ganges–Brahmaputra deltas.",
    status: "Vision",
    tone: "var(--text-3)",
  },
];

export const team = [
  {
    initials: "ĐN",
    name: "Đinh Văn Nam",
    role: "Team lead",
    school: "Ho Chi Minh City University of Industry and Trade (HUIT), Financial Technology",
  },
  {
    initials: "LH",
    name: "Lê Thị Thanh Hải",
    role: "Legal and policy",
    school: "Diplomatic Academy of Vietnam, International Trade Law",
  },
  {
    initials: "PN",
    name: "Phạm Yến Nhi",
    role: "Business and market",
    school: "Foreign Trade University, High-quality Business Administration",
  },
];

export const REPO_URL = "https://github.com/HENNISSYNAM/mekong-rice-weather-oracle";
