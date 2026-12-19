import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Database,
  Droplets,
  Globe2,
  Layers3,
  Leaf,
  Menu,
  Radio,
  Satellite,
  ShieldCheck,
  Sprout,
  Waves,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NUTRIX AI | Climate intelligence for a resilient Mekong Delta" },
      {
        name: "description",
        content:
          "Explore NUTRIX AI, an AI-powered Digital Twin concept forecasting saltwater intrusion and supporting climate-resilient rice farming in Vietnam's Mekong Delta.",
      },
      {
        property: "og:title",
        content: "NUTRIX AI | Predict Today. Protect Tomorrow.",
      },
      {
        property: "og:description",
        content:
          "An AI-powered Digital Twin concept for climate adaptation and agricultural intelligence in Vietnam's Mekong Delta.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Station = {
  id: string;
  segment: string;
  base: number;
  change: number;
  x: number;
  y: number;
};

const stations: Station[] = [
  { id: "D-01", segment: "Upper reach", base: 0.6, change: 0.8, x: 52, y: 12 },
  { id: "D-02", segment: "North branch", base: 0.9, change: 1.1, x: 39, y: 30 },
  { id: "D-03", segment: "Central reach", base: 1.2, change: 1.3, x: 61, y: 40 },
  { id: "D-04", segment: "Canal network", base: 1.6, change: 1.8, x: 32, y: 55 },
  { id: "D-05", segment: "Lower reach", base: 1.9, change: 1.6, x: 68, y: 70 },
  { id: "D-06", segment: "Field link", base: 1.1, change: 1.2, x: 47, y: 84 },
];

const navItems = [
  { label: "The challenge", href: "#challenge" },
  { label: "Our approach", href: "#technology" },
  { label: "Digital Twin", href: "#digital-twin" },
  { label: "Roadmap", href: "#roadmap" },
];

const workflow = [
  {
    number: "01",
    title: "Data collection",
    description: "Monitoring data, salinity measurements and satellite imagery.",
    icon: Radio,
  },
  {
    number: "02",
    title: "Data integration",
    description: "Environmental information brought into one unified data layer.",
    icon: Database,
  },
  {
    number: "03",
    title: "AI analysis",
    description: "Machine learning identifies patterns and forecasts salinity change.",
    icon: Activity,
  },
  {
    number: "04",
    title: "Digital Twin",
    description: "Predicted conditions visualized across the target area.",
    icon: Layers3,
  },
  {
    number: "05",
    title: "Actionable decisions",
    description: "Location-specific alerts and irrigation recommendations.",
    icon: Compass,
  },
];

const impactItems = [
  {
    number: "01",
    title: "Farmers",
    description:
      "Reduce exposure to unexpected salinity and support better agricultural decisions.",
    icon: Sprout,
  },
  {
    number: "02",
    title: "Communities",
    description: "Make understandable environmental information easier to access.",
    icon: Globe2,
  },
  {
    number: "03",
    title: "Water management",
    description:
      "Support more informed irrigation gate operations and water resource management.",
    icon: Droplets,
  },
  {
    number: "04",
    title: "Environment",
    description:
      "Encourage efficient freshwater management and long-term climate adaptation.",
    icon: Leaf,
  },
];

const roadmap = [
  {
    number: "01",
    title: "Technology development",
    description:
      "Develop AI forecasting models, data integration and Digital Twin visualization.",
    status: "Planned",
  },
  {
    number: "02",
    title: "Field validation",
    description:
      "Validate forecasts against monitoring data and local environmental conditions.",
    status: "Planned",
  },
  {
    number: "03",
    title: "Mekong Delta pilot",
    description:
      "Target a pilot in the Ham Luong River area during the 2027 dry season.",
    status: "Target · 2027 dry season",
  },
  {
    number: "04",
    title: "Scaling",
    description:
      "Explore expansion to other saltwater intrusion hotspots across the delta.",
    status: "Planned",
  },
];

function riskFor(value: number) {
  if (value >= 2.7) return { label: "Elevated", className: "risk-high" };
  if (value >= 1.6) return { label: "Watch", className: "risk-watch" };
  return { label: "Low", className: "risk-low" };
}

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand-lockup${inverse ? " brand-inverse" : ""}`} href="#top" aria-label="NUTRIX AI home">
      <svg className="brand-mark" viewBox="0 0 42 42" aria-hidden="true">
        <path d="M8 28.5c0-11.2 7.3-19.8 23.8-20.2-.5 15.9-8.3 24.7-19.4 24.7" />
        <path d="M11.5 31.7 29 13.9M18.5 24.8l-.4-8.1m3.3 5.2 8.2-.4" />
        <circle cx="11.5" cy="33" r="2.4" />
      </svg>
      <span className="brand-wordmark">
        <strong>NUTRIX</strong>
        <span>AI</span>
      </span>
    </a>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      node?.setAttribute("data-visible", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          node.setAttribute("data-visible", "true");
          observer.unobserve(node);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a className="nav-link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#connect">
          Connect with us <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}<ArrowRight size={16} />
            </a>
          ))}
          <a href="#connect" onClick={() => setMenuOpen(false)}>
            Connect with us<ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}

function RiverMap({
  selectedIndex,
  onSelect,
  region,
  mapId,
  compact = false,
}: {
  selectedIndex: number;
  onSelect: (index: number) => void;
  region: string;
  mapId: string;
  compact?: boolean;
}) {
  return (
    <div className={`river-map${compact ? " river-map-compact" : ""}`}>
      <div className="map-grid" aria-hidden="true" />
      <svg className="map-art" viewBox="0 0 720 510" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id={`${mapId}-dots`} width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="var(--map-dot)" />
          </pattern>
          <linearGradient id={`${mapId}-water`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--map-water-light)" />
            <stop offset="100%" stopColor="var(--map-water-deep)" />
          </linearGradient>
        </defs>
        <rect width="720" height="510" fill={`url(#${mapId}-dots)`} />
        <path className="map-landform map-landform-a" d="M24 28 174 7l105 38 94-22 115 56-23 89-79 29-78-11-104 44-88-22-74-58Z" />
        <path className="map-landform map-landform-b" d="m347 262 73-36 72 16 83-30 91 45-29 91-78 24-76-11-65 59-85-29-44-64Z" />
        <path className="map-field" d="M52 339 182 301l56 20-124 53Z" />
        <path className="map-field" d="m110 401 144-47 62 25-145 52Z" />
        <path className="map-field" d="m489 92 116 25-57 43-117-25Z" />
        <path className="map-field" d="m511 321 126-44 34 31-121 46Z" />
        <path className="river-glow" d="M356-18c-12 55 17 70 7 110-10 42-49 61-31 99 15 31 68 27 68 61 0 36-67 42-59 80 7 31 70 32 68 69-2 43-51 64-42 119" />
        <path className="river-main" stroke={`url(#${mapId}-water)`} d="M356-18c-12 55 17 70 7 110-10 42-49 61-31 99 15 31 68 27 68 61 0 36-67 42-59 80 7 31 70 32 68 69-2 43-51 64-42 119" />
        <path className="river-branch" d="M355 87c-53 13-84 27-118 55-29 24-60 25-105 27" />
        <path className="river-branch" d="M346 120c49-8 95-25 144-51 44-24 84-26 139-22" />
        <path className="river-branch" d="M332 199c-45 3-88 16-127 46-35 22-69 31-119 26" />
        <path className="river-branch" d="M394 256c51-3 89-14 129-36 39-22 73-20 126-15" />
        <path className="river-branch" d="M350 329c-50 13-82 29-118 60-33 29-73 39-120 44" />
        <path className="river-branch" d="M410 366c48-3 87 5 131 25 41 18 77 17 122 9" />
        <path className="irrigation-line" d="M82 283c80-22 121-4 180-19m289-92c30 17 77 20 112 6M268 431c31-8 53-4 81 7" />
      </svg>

      <div className="map-label map-label-region">{region}</div>
      <div className="map-label map-label-river">HAM LUONG RIVER</div>
      <div className="map-label map-label-province">BEN TRE · VIETNAM</div>
      <div className="map-compass" aria-hidden="true"><span>N</span><ChevronDown size={12} /></div>

      {stations.map((station, index) => (
        <button
          className={`map-marker${selectedIndex === index ? " is-selected" : ""}`}
          key={station.id}
          style={{ left: `${station.x}%`, top: `${station.y}%` }}
          type="button"
          aria-label={`Select demo station ${station.id}, illustrative map position`}
          aria-pressed={selectedIndex === index}
          onClick={() => onSelect(index)}
        >
          <span className="marker-pulse" />
          <span className="marker-core" />
        </button>
      ))}

      <div className="map-disclaimer"><span /> SCHEMATIC VIEW · NOT TO SCALE</div>
      {!compact && (
        <div className="map-legend" aria-label="Map legend">
          <span><i className="legend-river" /> River network</span>
          <span><i className="legend-salinity" /> Simulated salinity</span>
          <span><i className="legend-station" /> Demo station</span>
        </div>
      )}
    </div>
  );
}

function IntrusionDiagram() {
  return (
    <div className="intrusion-diagram">
      <div className="diagram-topline">
        <span><Waves size={14} /> CONCEPTUAL GEOGRAPHY</span>
        <span>NOT TO SCALE</span>
      </div>
      <svg viewBox="0 0 720 350" role="img" aria-label="Conceptual diagram of coastal salinity moving into a river beside rice-growing areas">
        <defs>
          <linearGradient id="diagram-water" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="var(--diagram-salt)" stopOpacity="0.8" />
            <stop offset="55%" stopColor="var(--diagram-water)" stopOpacity="0.75" />
            <stop offset="100%" stopColor="var(--diagram-water)" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="diagram-risk" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--diagram-salt)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--diagram-salt)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="diagram-ground" d="M0 164c95-26 126 5 204-9 89-16 120-47 215-16 108 35 159 14 301 4v207H0Z" />
        <path className="diagram-field" d="m34 198 127-15 45 25-132 21Z" />
        <path className="diagram-field" d="m85 258 145-21 45 26-152 25Z" />
        <path className="diagram-field" d="m457 191 119-16 53 24-123 22Z" />
        <path className="diagram-field" d="m465 258 139-21 54 26-144 25Z" />
        <path className="diagram-channel-shadow" d="M-24 118c74 22 107-1 178 14 62 13 71 47 141 43 58-3 82-49 137-45 60 4 69 57 133 63 58 5 91-18 179-4" />
        <path className="diagram-channel" d="M-24 118c74 22 107-1 178 14 62 13 71 47 141 43 58-3 82-49 137-45 60 4 69 57 133 63 58 5 91-18 179-4" />
        <path className="diagram-risk-path" d="M0 115c79 22 102 2 163 16 67 15 84 39 144 43 48 3 71-32 119-39" />
        <path className="diagram-salinity-arrow" d="M55 111c73 22 98 4 155 18 52 13 72 35 119 42" />
        <path className="diagram-gate" d="M366 144v58m-15-48h30m-25 8h20m-20 8h20m-20 8h20" />
        <circle className="diagram-monitor" cx="155" cy="126" r="6" />
        <circle className="diagram-monitor" cx="292" cy="169" r="6" />
        <circle className="diagram-monitor" cx="459" cy="133" r="6" />
        <circle className="diagram-monitor" cx="603" cy="188" r="6" />
        <path className="diagram-coconut" d="M598 159v-38m0 1c-12-9-18-6-21-3m21 3c6-11 13-12 19-9m-19 9c-1-12-6-17-12-18m12 18c8-7 16-7 21-4" />
        <path className="diagram-coconut" d="M630 168v-30m0 0c-9-8-15-7-19-4m19 4c6-9 12-10 17-6m-17 6c0-9-4-13-9-15m9 15c7-6 13-6 18-3" />
      </svg>
      <span className="diagram-label label-coast">COASTAL WATER</span>
      <span className="diagram-label label-ham">HAM LUONG RIVER</span>
      <span className="diagram-label label-ben">BEN TRE · RICE-GROWING AREA</span>
      <span className="diagram-label label-sluice">IRRIGATION GATE</span>
      <div className="diagram-caption"><span className="diagram-flow" /> Conceptual pathway · local conditions vary</div>
    </div>
  );
}

function ForecastChart({ station, change }: { station: Station; change: number }) {
  const data = [0, 24, 48, 72].map((hour) => ({
    hour: `${hour}h`,
    salinity: Number((station.base + change * (hour / 72)).toFixed(1)),
  }));

  return (
    <div className="forecast-chart" aria-label={`Illustrative salinity forecast for demo station ${station.id}`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 6, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="salinity-gradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--brand-lime)" stopOpacity={0.28} />
              <stop offset="100%" stopColor="var(--brand-lime)" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 5" vertical={false} />
          <XAxis
            dataKey="hour"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--chart-muted)", fontSize: 10, fontFamily: "DM Sans" }}
            dy={8}
          />
          <YAxis
            domain={[0, 4]}
            ticks={[0, 1, 2, 3, 4]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--chart-muted)", fontSize: 10, fontFamily: "DM Sans" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--forest-panel)",
              border: "1px solid var(--panel-border)",
              borderRadius: "8px",
              color: "var(--panel-text)",
              fontSize: "12px",
            }}
            labelStyle={{ color: "var(--brand-lime)", marginBottom: "4px" }}
            formatter={(value) => [`${value} PSU · demo`, "Salinity"]}
          />
          <Area
            type="monotone"
            dataKey="salinity"
            stroke="var(--brand-lime)"
            fill="url(#salinity-gradient)"
            strokeWidth={2.5}
            activeDot={{ r: 4, fill: "var(--brand-lime)", stroke: "var(--forest-panel)", strokeWidth: 2 }}
            dot={{ r: 3, fill: "var(--brand-lime)", stroke: "var(--forest-panel)", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function Dashboard({
  selectedIndex,
  setSelectedIndex,
  forecastHour,
  setForecastHour,
  region,
  setRegion,
}: {
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  forecastHour: number;
  setForecastHour: (hour: number) => void;
  region: string;
  setRegion: (region: string) => void;
}) {
  const station = stations[selectedIndex]!;
  const currentSalinity = station.base + station.change * (forecastHour / 72);
  const risk = riskFor(currentSalinity);
  const recommendation =
    currentSalinity >= 2.7
      ? "Demo suggestion: hold intake until a locally verified freshwater window."
      : currentSalinity >= 1.6
        ? "Demo suggestion: verify local salinity before scheduling irrigation."
        : "Demo suggestion: check local measurements before opening irrigation gates.";

  return (
    <div className="dashboard-shell">
      <div className="dashboard-topbar">
        <div className="dashboard-product">
          <div className="dashboard-product-icon"><Activity size={17} /></div>
          <div><strong>NUTRIX <span>Digital Twin</span></strong><small>PRODUCT DEMONSTRATION</small></div>
        </div>
        <div className="dashboard-top-status"><span className="demo-status-dot" /> SIMULATED SCENARIO</div>
        <div className="dashboard-window">FORECAST WINDOW <strong>72 HOURS</strong></div>
      </div>

      <div className="dashboard-notice">
        <ShieldCheck size={15} />
        <span>Illustrative sample data only. This is not a live monitoring system or operational advice.</span>
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-left" aria-label="Location and monitoring station controls">
          <div className="panel-section">
            <div className="panel-overline">GEOGRAPHIC VIEW</div>
            <div className="region-toggle" role="group" aria-label="Choose geographic view">
              <button
                type="button"
                aria-pressed={region === "Ham Luong River · Ben Tre"}
                onClick={() => setRegion("Ham Luong River · Ben Tre")}
              >
                Ham Luong
              </button>
              <button
                type="button"
                aria-pressed={region === "Mekong Delta overview"}
                onClick={() => setRegion("Mekong Delta overview")}
              >
                Delta overview
              </button>
            </div>
            <p className="location-caption"><span className="location-pin" /> {region}</p>
          </div>

          <div className="panel-section station-panel" aria-label="Monitoring stations, simulated">
            <div className="station-heading">
              <div className="panel-overline">MONITORING STATIONS</div>
              <span className="station-count">06 <span>DEMO</span></span>
            </div>
            <div className="station-list">
              {stations.map((item, index) => {
                const itemValue = item.base + item.change * (forecastHour / 72);
                const itemRisk = riskFor(itemValue);
                return (
                  <button
                    type="button"
                    className={`station-row${selectedIndex === index ? " is-active" : ""}`}
                    key={item.id}
                    aria-label={`Select demo station ${item.id}, ${item.segment}`}
                    aria-pressed={selectedIndex === index}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <span className={`station-indicator ${itemRisk.className}`} />
                    <span className="station-row-copy"><strong>{item.id}</strong><small>{item.segment}</small></span>
                    <span className="station-reading">{itemValue.toFixed(1)}<small>PSU</small></span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="panel-section environment-panel">
            <div className="panel-overline">ENVIRONMENTAL INDICATORS</div>
            <div className="env-indicator"><span>Salinity pattern</span><strong>Scenario-based</strong></div>
            <div className="env-indicator"><span>Monitoring layer</span><strong>6 sample nodes</strong></div>
            <div className="env-indicator"><span>Forecast horizon</span><strong>Up to 72 hours</strong></div>
          </div>
        </section>

        <section className="dashboard-map-column" aria-label="Interactive illustrative map">
          <div className="map-panel-heading">
            <div><span className="panel-overline">SPATIAL VIEW</span><strong>{region}</strong></div>
            <span className="map-live-label"><span /> ILLUSTRATIVE</span>
          </div>
          <RiverMap
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
            region={region}
            mapId="dashboard-map"
          />
          <div className="map-summary-row">
            <div><span className="summary-swatch river-swatch" /><span>River network</span></div>
            <div><span className="summary-swatch salinity-swatch" /><span>Salinity pathway</span></div>
            <div><span className="summary-swatch station-swatch" /><span>Demo station</span></div>
          </div>
          <div className="forecast-slider-wrap">
            <div className="slider-heading">
              <label htmlFor="forecast-hour">EXPLORE FORECAST SCENARIO</label>
              <output htmlFor="forecast-hour" aria-live="polite">+{forecastHour}h</output>
            </div>
            <input
              id="forecast-hour"
              className="forecast-slider"
              type="range"
              min="0"
              max="72"
              step="24"
              value={forecastHour}
              onChange={(event) => setForecastHour(Number(event.target.value))}
              aria-label="Forecast hour, simulated"
            />
            <div className="slider-ticks" aria-hidden="true"><span>NOW</span><span>24H</span><span>48H</span><span>72H</span></div>
          </div>
        </section>

        <section className="dashboard-right" aria-label="Selected station forecast and suggested action">
          <div className="detail-heading">
            <div>
              <span className="panel-overline">SELECTED DEMO STATION</span>
              <h3>{station.id}<span>{station.segment}</span></h3>
            </div>
            <span className={`risk-pill ${risk.className}`}><i /> {risk.label}</span>
          </div>

          <div className="reading-card">
            <div><span>Illustrative salinity reading</span><small>PSU · simulated</small></div>
            <strong>{currentSalinity.toFixed(1)}<span>PSU</span></strong>
            <div className="reading-trend"><ArrowUpRight size={14} /> Forecast trend · sample scenario</div>
          </div>

          <div className="chart-title-row"><span className="panel-overline">72-HOUR FORECAST</span><span>SIMULATED</span></div>
          <ForecastChart station={station} change={station.change} />
          <div className="chart-footnote">Salinity · illustrative units · not measured data</div>

          <div className="recommendation-card">
            <div className="recommendation-icon"><ArrowDownRight size={17} /></div>
            <div><span>ILLUSTRATIVE IRRIGATION ACTION</span><p>{recommendation}</p></div>
          </div>
          <p className="operation-warning">Confirm conditions with trusted local measurements before making any operational decision.</p>
        </section>
      </div>

      <div className="dashboard-footerline">
        <span><span className="demo-status-dot" /> DEMO MODE · NO LIVE DATA CONNECTION</span>
        <span>Concept interface · sample scenario</span>
      </div>
    </div>
  );
}

function Index() {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const [forecastHour, setForecastHour] = useState(24);
  const [region, setRegion] = useState("Ham Luong River · Ben Tre");

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section page-gutter" id="top">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> CLIMATE ADAPTATION <i /> AGRICULTURAL INTELLIGENCE</div>
            <h1>Intelligence for a <em>Climate-Resilient</em> Mekong Delta.</h1>
            <p className="hero-lede">
              An AI-powered Digital Twin that predicts saltwater intrusion and transforms environmental data into actionable decisions for farmers and water management authorities.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#technology">Explore Our Technology <ArrowRight size={17} /></a>
              <a className="button-text" href="#impact">Discover Our Impact <ArrowDownRight size={16} /></a>
            </div>
            <div className="hero-footnote"><ShieldCheck size={15} /> Product concept · demo visualizations are clearly labeled</div>
          </div>

          <div className="hero-visual-wrap">
            <div className="hero-map-card">
              <div className="hero-map-topline">
                <div><span className="hero-visual-mark"><Activity size={15} /></span><span>MEKONG DELTA <small>DIGITAL TWIN CONCEPT</small></span></div>
                <span className="demo-chip"><i /> SIMULATED</span>
              </div>
              <RiverMap
                selectedIndex={selectedIndex}
                onSelect={setSelectedIndex}
                region="HAM LUONG · BEN TRE"
                mapId="hero-map"
                compact
              />
              <div className="hero-data-card">
                <div className="hero-data-head"><span><i /> SAMPLE SCENARIO</span><span>+24H</span></div>
                <div className="hero-data-main"><strong>72<span>h</span></strong><div><span>FORECAST WINDOW</span><small>Illustrative only</small></div></div>
                <div className="hero-mini-chart" aria-hidden="true">
                  <svg viewBox="0 0 180 38" preserveAspectRatio="none"><path d="M0 30C17 29 22 23 37 25s23-5 37-3 21 3 34-4 23-5 34-4 24-5 38-11" /><path d="M0 30C17 29 22 23 37 25s23-5 37-3 21 3 34-4 23-5 34-4 24-5 38-11v35H0Z" /></svg>
                </div>
              </div>
              <div className="hero-map-bottom"><span><i className="hero-legend-dot" /> 06 DEMO STATIONS</span><span><i className="hero-legend-line" /> RIVER NETWORK</span><span>NOT TO SCALE</span></div>
            </div>
            <div className="hero-side-note"><span>01</span><span>Forecasting risk<br />before it reaches the field.</span><ArrowUpRight size={16} /></div>
          </div>
          <div className="hero-scroll-cue"><span /> SCROLL TO EXPLORE</div>
        </section>

        <section className="challenge-section dark-section" id="challenge">
          <div className="page-gutter challenge-inner">
            <Reveal className="challenge-intro">
              <SectionEyebrow light>THE CHALLENGE</SectionEyebrow>
              <h2>When Saltwater Moves Inland, <em>Every Decision Matters.</em></h2>
              <p>In the Mekong Delta, saltwater intrusion can put freshwater access and rice production under pressure. The Ham Luong River area in Ben Tre Province is a critical context for timely, locally grounded decisions.</p>
            </Reveal>
            <Reveal className="challenge-visual-wrap">
              <IntrusionDiagram />
            </Reveal>
            <div className="challenge-bottom">
              {[
                { number: "01", title: "Unpredictable salinity", copy: "Saltwater intrusion threatens freshwater availability and agricultural production.", icon: Waves },
                { number: "02", title: "Fragmented monitoring", copy: "Environmental data can be scattered across monitoring points and information systems.", icon: Database },
                { number: "03", title: "Delayed decisions", copy: "Farmers and water managers need actionable forecasts to make timely irrigation decisions.", icon: Compass },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Reveal className="challenge-card" key={item.number}>
                    <span className="challenge-number">{item.number}</span>
                    <div className="challenge-card-icon"><Icon size={19} strokeWidth={1.6} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="solution-section page-gutter" id="technology">
          <Reveal className="section-heading-row">
            <div>
              <SectionEyebrow>OUR SOLUTION</SectionEyebrow>
              <h2>From Environmental Data<br /><em>to Intelligent Decisions.</em></h2>
            </div>
            <p>NUTRIX AI is an AI-powered Digital Twin concept for rice farming and climate adaptation—connecting environmental signals to practical, local decisions.</p>
          </Reveal>
          <div className="feature-grid">
            {[
              { letter: "A", title: "AI-powered salinity forecasting", copy: "Analyze environmental and monitoring data to forecast saltwater intrusion up to 72 hours ahead.", icon: Activity, tag: "UP TO 72 HOURS" },
              { letter: "B", title: "Satellite intelligence", copy: "Integrate Sentinel satellite imagery to understand geographic and environmental change.", icon: Satellite, tag: "SENTINEL IMAGERY" },
              { letter: "C", title: "Connected monitoring", copy: "Bring six monitoring stations into a shared view to support localized environmental monitoring.", icon: Radio, tag: "6 SAMPLE STATIONS" },
              { letter: "D", title: "Intelligent irrigation", copy: "Translate forecasts into practical gate-operation recommendations for local review.", icon: Droplets, tag: "DECISION SUPPORT" },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <Reveal className="feature-card" key={feature.letter}>
                  <div className="feature-card-top"><span>{feature.letter}</span><Icon size={21} strokeWidth={1.6} /></div>
                  <div className="feature-visual" aria-hidden="true">
                    <div className={`feature-orbit orbit-${feature.letter.toLowerCase()}`}><i /><i /><i /><Icon size={25} strokeWidth={1.3} /></div>
                    <div className="feature-micro-lines"><span /><span /><span /></div>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.copy}</p>
                  <span className="feature-tag"><i /> {feature.tag}</span>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="workflow-section page-gutter">
          <Reveal className="workflow-heading">
            <SectionEyebrow>HOW IT WORKS</SectionEyebrow>
            <div className="workflow-title-row"><h2>Five stages.<br /><em>One clearer picture.</em></h2><p>From environmental observations to an actionable view of what may come next.</p></div>
          </Reveal>
          <div className="workflow-track">
            {workflow.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal className="workflow-step" key={step.number}>
                  <div className="workflow-node"><span>{step.number}</span><Icon size={18} strokeWidth={1.5} />{index < workflow.length - 1 && <i className="workflow-connector" />}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="digital-twin-section dark-section" id="digital-twin">
          <div className="page-gutter digital-twin-inner">
            <Reveal className="digital-twin-heading">
              <div><SectionEyebrow light>INTERACTIVE DEMONSTRATION</SectionEyebrow><h2>A Digital Twin,<br /><em>made tangible.</em></h2></div>
              <div className="demo-label-large"><span /> SIMULATED SAMPLE DATA <small>NOT A LIVE SYSTEM</small></div>
            </Reveal>
            <Reveal className="dashboard-reveal">
              <Dashboard
                selectedIndex={selectedIndex}
                setSelectedIndex={setSelectedIndex}
                forecastHour={forecastHour}
                setForecastHour={setForecastHour}
                region={region}
                setRegion={setRegion}
              />
            </Reveal>
            <div className="dashboard-caption"><span><Check size={14} /> Interactive product concept</span><span>Sample station positions and forecast values are illustrative—not measured data.</span></div>
          </div>
        </section>

        <section className="impact-section page-gutter" id="impact">
          <Reveal className="impact-heading">
            <SectionEyebrow>EXPECTED IMPACT</SectionEyebrow>
            <h2>Protecting Livelihoods.<br /><em>Building Climate Resilience.</em></h2>
            <p>Designed to make climate intelligence more useful to the people and systems adapting on the ground.</p>
          </Reveal>
          <Reveal className="impact-image-card">
            <img
              src="/mekong-rice-landscape.jpg"
              alt="Green rice fields and narrow irrigation canals in a Mekong Delta landscape"
              loading="lazy"
              decoding="async"
            />
            <div className="impact-image-overlay"><span>MEKONG DELTA · VIETNAM</span><small>Climate adaptation starts with local context.</small></div>
            <span className="photo-credit">Illustrative landscape image</span>
          </Reveal>
          <div className="impact-grid">
            {impactItems.map((item) => {
              const Icon = item.icon;
              return (
                <Reveal className="impact-item" key={item.number}>
                  <div className="impact-item-top"><span>{item.number}</span><Icon size={19} strokeWidth={1.5} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="impact-rule" />
                </Reveal>
              );
            })}
          </div>
          <p className="impact-disclaimer">Expected benefits are directional goals. No measured impact outcomes are claimed.</p>
        </section>

        <section className="roadmap-section page-gutter" id="roadmap">
          <Reveal className="roadmap-heading">
            <div><SectionEyebrow>PILOT ROADMAP</SectionEyebrow><h2>From Innovation to<br /><em>Real-World Implementation.</em></h2></div>
            <span className="roadmap-status"><i /> PLANNED ACTIVITIES</span>
          </Reveal>
          <div className="roadmap-track">
            {roadmap.map((phase, index) => (
              <Reveal className="roadmap-phase" key={phase.number}>
                <div className="phase-topline"><span>PHASE {phase.number}</span><i className={index === 2 ? "phase-node phase-target" : "phase-node"} /></div>
                <span className="phase-status">{phase.status}</span>
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
              </Reveal>
            ))}
          </div>
          <div className="roadmap-note"><span><Check size={14} /></span> All stages shown are planned or proposed; no milestone is presented as completed.</div>
        </section>

        <section className="founder-section page-gutter" id="founder">
          <Reveal className="founder-photo-wrap">
            <div className="founder-portrait" role="img" aria-label="Portrait placeholder for founder Dinh Van Nam">
              <div className="portrait-orbit portrait-orbit-one" /><div className="portrait-orbit portrait-orbit-two" />
              <div className="portrait-monogram">DN</div>
              <div className="portrait-caption"><span>FOUNDER PORTRAIT</span><small>Photo to be added</small></div>
            </div>
            <div className="founder-photo-index"><span>01</span><span>THE PERSON BEHIND THE IDEA</span></div>
          </Reveal>
          <Reveal className="founder-copy">
            <SectionEyebrow>ABOUT THE FOUNDER</SectionEyebrow>
            <h2>Technology shaped<br />by <em>purpose.</em></h2>
            <div className="founder-name"><strong>Dinh Van Nam</strong><span>Founder of NUTRIX AI</span></div>
            <p className="founder-intro">Building technology that transforms environmental intelligence into practical climate solutions for vulnerable communities.</p>
            <blockquote>“We believe that climate adaptation should not depend on reacting to disasters. By combining AI, satellite intelligence, and local environmental data, we aim to empower communities to anticipate risks and make better decisions.”</blockquote>
          </Reveal>
        </section>

        <section className="connect-section" id="connect">
          <div className="page-gutter connect-inner">
            <div className="connect-decoration" aria-hidden="true"><span /><span /><span /></div>
            <Reveal className="connect-copy">
              <SectionEyebrow light>BUILD WITH US</SectionEyebrow>
              <h2>Let's Build a More<br /><em>Resilient Mekong Delta.</em></h2>
              <p>Join us in transforming climate intelligence into meaningful action for farmers, communities, and the environment.</p>
              <a className="button-lime" href="#connect-contact">Connect With NUTRIX AI <ArrowUpRight size={17} /></a>
            </Reveal>
            <Reveal className="contact-card" id="connect-contact">
              <div className="contact-card-heading"><span>CONTACT DETAILS</span><ArrowUpRight size={17} /></div>
              <div className="contact-row"><span>Email</span><strong>[Insert official email]</strong></div>
              <div className="contact-row"><span>Website</span><strong>[Insert website]</strong></div>
              <div className="contact-row"><span>LinkedIn</span><strong>[Insert LinkedIn URL]</strong></div>
              <div className="contact-placeholder-note">Official contact details will be added here.</div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-gutter footer-inner">
          <BrandMark inverse />
          <span className="footer-tagline">Predict Today. Protect Tomorrow.</span>
          <span className="footer-note">Climate adaptation · Agricultural intelligence</span>
          <a href="#top" className="back-to-top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </>
  );
}

function SectionEyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`section-eyebrow${light ? " eyebrow-light" : ""}`}><span />{children}</div>;
}