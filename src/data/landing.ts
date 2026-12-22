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

export const navItems = [
  { label: "Challenge", href: "#challenge" },
  { label: "Network", href: "#network" },
  { label: "Forecast", href: "#forecast" },
  { label: "Record", href: "#record" },
  { label: "Digital twin", href: "#twin" },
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
    name: "Scale",
    window: "After pilot",
    scope:
      "More stations across the delta, then the same free-data recipe in other Asian rice deltas.",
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
