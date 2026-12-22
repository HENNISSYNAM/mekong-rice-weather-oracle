import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";

import { Chevron, Reveal } from "./Chrome";
import {
  DEFAULT_REPLAY,
  featureNames,
  leads,
  metrics,
  replays,
  yearly,
  type YearRecord,
} from "@/data/landing";

/* ================================================================ Forecast replay */
const PAD = { l: 40, r: 14, t: 16, b: 34 };

function ReplayChart({ index }: { index: number }) {
  const r = replays[index]!;
  const [hover, setHover] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  // Draw at the real pixel width so axis labels stay readable on phones.
  const [W, setW] = useState(760);
  useEffect(() => {
    const el = boxRef.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(([e]) => {
      if (e) setW(Math.max(300, Math.round(e.contentRect.width)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const H = W < 520 ? 250 : 330;

  const yMax = useMemo(() => {
    const vals = [...r.pred, ...r.obs.filter((v): v is number => v != null), 1.5];
    const m = Math.max(...vals);
    const step = m > 10 ? 5 : m > 4 ? 2 : m > 2 ? 1 : 0.5;
    return Math.ceil((m * 1.1) / step) * step;
  }, [r]);

  const x = (h: number) => PAD.l + ((h - 0) / 72) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / yMax) * (H - PAD.t - PAD.b);
  const ticks = useMemo(() => {
    const step = yMax > 10 ? 5 : yMax > 4 ? 2 : yMax > 2 ? 1 : 0.5;
    const out: number[] = [];
    for (let v = 0; v <= yMax + 1e-9; v += step) out.push(Number(v.toFixed(2)));
    return out;
  }, [yMax]);

  const predPath = r.pred
    .map((v, i) => `${i ? "L" : "M"}${x(leads[i]!).toFixed(1)} ${y(v).toFixed(1)}`)
    .join(" ");
  // Windows where the model would suggest opening the gate (forecast under 0.5 g/L).
  const openBands: [number, number][] = [];
  r.pred.forEach((v, i) => {
    if (v < 0.5) {
      const a = leads[i]! - 1;
      const b = leads[i]! + 1;
      const last = openBands[openBands.length - 1];
      if (last && Math.abs(last[1] - a) < 0.01) last[1] = b;
      else openBands.push([Math.max(0, a), Math.min(72, b)]);
    }
  });

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const h = ((px - PAD.l) / (W - PAD.l - PAD.r)) * 72;
    const i = Math.round((h - 2) / 2);
    setHover(i >= 0 && i < leads.length ? i : null);
  };

  const hv =
    hover != null ? { h: leads[hover]!, p: r.pred[hover]!, o: r.obs[hover] ?? null } : null;

  return (
    <div className="chart" ref={boxRef}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Forecast made ${r.label}: predicted and measured salinity at Sơn Đốc for the next 72 hours`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <g className="grid">
          {ticks.map((t) => (
            <line key={t} x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} />
          ))}
        </g>
        {openBands.map(([a, b]) => (
          <rect
            key={a}
            x={x(a)}
            width={x(b) - x(a)}
            y={PAD.t}
            height={H - PAD.t - PAD.b}
            fill="rgb(95 200 216 / 0.09)"
          />
        ))}
        <line
          x1={PAD.l}
          x2={W - PAD.r}
          y1={y(1)}
          y2={y(1)}
          stroke="var(--salt)"
          strokeDasharray="5 5"
          strokeWidth="1.2"
        />
        <text
          x={W - PAD.r}
          y={y(1) - 6}
          textAnchor="end"
          fill="var(--salt)"
          fontSize="11"
          fontFamily="var(--font-mono)"
        >
          {W < 520 ? "1 g/L" : "1 g/L · RICE LIMIT"}
        </text>
        <g className="axis">
          {ticks.map((t) => (
            <text key={t} x={PAD.l - 10} y={y(t) + 4} textAnchor="end">
              {t}
            </text>
          ))}
          {(W < 520 ? [0, 24, 48, 72] : [0, 12, 24, 36, 48, 60, 72]).map((h) => (
            <text key={h} x={x(h)} y={H - 10} textAnchor="middle">
              {h === 0 ? "T0" : `+${h}h`}
            </text>
          ))}
        </g>
        <path
          d={predPath}
          fill="none"
          stroke="var(--text)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {r.obs.map((v, i) =>
          v == null ? null : (
            <circle key={i} cx={x(leads[i]!)} cy={y(v)} r="3.4" fill="var(--fresh)" />
          ),
        )}
        {hv && (
          <g>
            <line
              x1={x(hv.h)}
              x2={x(hv.h)}
              y1={PAD.t}
              y2={H - PAD.b}
              stroke="rgb(255 255 255 / 0.35)"
            />
            <circle
              cx={x(hv.h)}
              cy={y(hv.p)}
              r="4.5"
              fill="var(--bg)"
              stroke="var(--text)"
              strokeWidth="2"
            />
          </g>
        )}
      </svg>
      {hv && (
        <div
          className="chart-tip"
          style={{
            left: `${(x(hv.h) / W) * 100}%`,
            top: `${(Math.min(y(hv.p), hv.o != null ? y(hv.o) : 1e9) / H) * 100}%`,
          }}
        >
          +{hv.h}h
          <br />
          FORECAST {hv.p.toFixed(2)} g/L
          <br />
          MEASURED {hv.o == null ? "—" : `${hv.o.toFixed(2)} g/L`}
        </div>
      )}
    </div>
  );
}

function replayStats(i: number) {
  const r = replays[i]!;
  const pairs = r.pred
    .map((p, k) => [p, r.obs[k]] as const)
    .filter((x): x is readonly [number, number] => x[1] != null);
  const mae = pairs.length
    ? pairs.reduce((s, [p, o]) => s + Math.abs(p - o), 0) / pairs.length
    : null;
  const obsVals = pairs.map(([, o]) => o);
  return {
    mae,
    predPeak: Math.max(...r.pred),
    obsPeak: obsVals.length ? Math.max(...obsVals) : null,
    openHours: r.pred.filter((v) => v < 0.5).length * 2,
  };
}

export function ForecastReplay() {
  const [i, setI] = useState(DEFAULT_REPLAY);
  const s = replayStats(i);
  const rows = metrics.horizons;
  const feats = Object.entries(metrics.features)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const topFeat = feats[0]?.[1] ?? 1;
  const lbl = (h: string) => (h === "tat_ca" ? "All leads" : h.replace("-", "–"));

  return (
    <section className="sec" id="forecast">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="label sec-kicker">Forecast replay · Sơn Đốc station</p>
            <h2 className="sec-title">Watch the model call the salt</h2>
            <p className="sec-lede">
              Pick any of {replays.length} forecasts made during 2014–2016, years the model never
              saw in training. The white line is what the Bản Sao Số AI predicted at T0; the blue
              dots are what the station measured.
            </p>
          </div>
        </div>
        <div className="forecast-grid">
          <Reveal className="replay-panel">
            <div className="replay-bar">
              <span className="live">
                <i aria-hidden="true" /> Hindcast replay
              </span>
              <button
                className="icon-btn"
                type="button"
                aria-label="Previous forecast"
                disabled={i === 0}
                onClick={() => setI((v) => Math.max(0, v - 1))}
              >
                <Chevron dir="left" />
              </button>
              <label className="sr-only" htmlFor="replay-pick">
                Forecast start time
              </label>
              <select
                id="replay-pick"
                className="select"
                value={i}
                onChange={(e) => setI(Number(e.target.value))}
              >
                {replays.map((r, k) => (
                  <option key={r.t0} value={k}>
                    T0 {r.label}
                  </option>
                ))}
              </select>
              <button
                className="icon-btn"
                type="button"
                aria-label="Next forecast"
                disabled={i === replays.length - 1}
                onClick={() => setI((v) => Math.min(replays.length - 1, v + 1))}
              >
                <Chevron />
              </button>
            </div>
            <ReplayChart index={i} />
            <div className="legend" style={{ padding: "0 14px 12px", marginTop: 0 }}>
              <span>
                <i style={{ background: "var(--text)", height: 2 }} /> Forecast
              </span>
              <span>
                <i
                  style={{ background: "var(--fresh)", width: 7, height: 7, borderRadius: "50%" }}
                />{" "}
                Measured
              </span>
              <span>
                <i style={{ background: "rgb(95 200 216 / 0.3)" }} /> Gate-open window (forecast
                &lt; 0.5 g/L)
              </span>
            </div>
            <div className="replay-stats">
              <div>
                <span>Error, this run</span>
                <b>{s.mae == null ? "—" : `${s.mae.toFixed(2)} g/L`}</b>
              </div>
              <div>
                <span>Forecast peak</span>
                <b>{s.predPeak.toFixed(1)} g/L</b>
              </div>
              <div>
                <span>Measured peak</span>
                <b>{s.obsPeak == null ? "—" : `${s.obsPeak.toFixed(1)} g/L`}</b>
              </div>
              <div>
                <span>Open-window hours</span>
                <b>{s.openHours} h</b>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal className="side-block">
              <h3 className="side-title">Mean absolute error, 2014–2016</h3>
              <p className="note" style={{ marginTop: 4 }}>
                g/L, lower is better
              </p>
              <table className="manifest mini">
                <thead>
                  <tr>
                    <th>Lead</th>
                    <th className="num">Our model</th>
                    <th className="num">No change</th>
                    <th className="num">Tide + flow</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.h}>
                      <td>{lbl(r.h)}</td>
                      <td className="num hl">{r.lgbm.toFixed(2)}</td>
                      <td className="num muted">{r.persist.toFixed(2)}</td>
                      <td className="num muted">{r.tide.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="note">
                “No change” assumes salinity stays at today’s reading. In the record-salt year 2016
                our error rose to {metrics.byYear["2016"]?.toFixed(2)} g/L; the replay list includes
                those misses too.
              </p>
            </Reveal>
            <Reveal className="side-block" delay={120}>
              <h3 className="side-title">What drives the forecast</h3>
              <div style={{ marginTop: 10 }}>
                {feats.map(([k, v]) => (
                  <div className="feat" key={k}>
                    <span>{featureNames[k] ?? k}</span>
                    <span className="feat-bar" aria-hidden="true">
                      <i style={{ width: `${(v / topFeat) * 100}%` }} />
                    </span>
                    <b>{(v * 100).toFixed(1)}%</b>
                  </div>
                ))}
              </div>
              <p className="note">Share of split gain in the LightGBM model.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================================================== Sơn Đốc record (searchable table) */
type SortKey = "year" | "peak" | "daysOver4" | "daysOver1" | "days";

function Spark({ v, max }: { v: number; max: number }) {
  return (
    <svg className="spark" width="64" height="8" aria-hidden="true">
      <rect width="64" height="8" fill="rgb(255 255 255 / 0.06)" />
      <rect width={(v / max) * 64} height="8" fill={v >= 15 ? "var(--salt-hot)" : "var(--salt)"} />
    </svg>
  );
}

export function RecordTable() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: "year", dir: -1 });
  const [per, setPer] = useState(10);
  const [page, setPage] = useState(0);

  const rows = useMemo(() => {
    const f = yearly.filter((y) => String(y.year).includes(q.trim()));
    return [...f].sort((a, b) => (a[sort.k] - b[sort.k]) * sort.dir);
  }, [q, sort]);
  useEffect(() => setPage(0), [q, per, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / per));
  const view = rows.slice(page * per, page * per + per);
  const peakMax = Math.max(...yearly.map((y) => y.peak));
  const fmtDate = (s: string) =>
    new Date(s.replace(" ", "T") + ":00")
      .toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
      .toUpperCase();

  const Th = ({ k, children, num }: { k: SortKey; children: string; num?: boolean }) => (
    <th
      className={num ? "num" : undefined}
      aria-sort={sort.k === k ? (sort.dir === 1 ? "ascending" : "descending") : "none"}
    >
      <button
        type="button"
        className="sort-btn"
        data-active={sort.k === k}
        onClick={() => setSort((s) => ({ k, dir: s.k === k ? (-s.dir as 1 | -1) : -1 }))}
      >
        {children}
        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d={sort.k === k && sort.dir === 1 ? "M2 8l4-4 4 4" : "M2 4l4 4 4-4"}
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      </button>
    </th>
  );

  const from = rows.length ? page * per + 1 : 0;
  const to = Math.min(rows.length, page * per + per);

  return (
    <section className="sec" id="record" style={{ background: "var(--bg-2)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="label sec-kicker">Completed seasons · training data</p>
            <h2 className="sec-title">Sơn Đốc record, 1996–2016</h2>
          </div>
          <div className="search" role="search">
            <input
              type="search"
              inputMode="numeric"
              placeholder="Search year"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search year"
            />
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
        <div className="table-scroll">
          <table className="manifest stack records">
            <thead>
              <tr>
                <Th k="year">Season</Th>
                <Th k="peak" num>
                  Peak (g/L)
                </Th>
                <th className="num">Peak date</th>
                <Th k="daysOver4" num>
                  Days ≥ 4 g/L
                </Th>
                <Th k="daysOver1" num>
                  Days ≥ 1 g/L
                </Th>
                <Th k="days" num>
                  Days measured
                </Th>
              </tr>
            </thead>
            <tbody>
              {view.map((y: YearRecord) => (
                <tr key={y.year}>
                  <td className="first full">
                    {y.year} dry season
                    {y.year >= 2014 && (
                      <span className="tag tag-real" style={{ marginLeft: 12 }}>
                        Test year
                      </span>
                    )}
                  </td>
                  <td data-label="Peak" className="num">
                    <Spark v={y.peak} max={peakMax} />{" "}
                    <span style={{ marginLeft: 10 }}>{y.peak.toFixed(1)}</span>
                  </td>
                  <td data-label="Peak date" className="num muted">
                    {fmtDate(y.peakAt)}
                  </td>
                  <td data-label="Days ≥ 4" className="num">
                    {y.daysOver4}
                  </td>
                  <td data-label="Days ≥ 1" className="num">
                    {y.daysOver1}
                  </td>
                  <td data-label="Measured" className="num muted">
                    {y.days}
                  </td>
                </tr>
              ))}
              {view.length === 0 && (
                <tr>
                  <td colSpan={6} className="muted">
                    No season matches “{q}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="pager">
          <label className="sr-only" htmlFor="per-page">
            Rows per page
          </label>
          <select
            id="per-page"
            className="select"
            value={per}
            onChange={(e) => setPer(Number(e.target.value))}
          >
            {[10, 25].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <span>
            {from}–{to} of {rows.length}
          </span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Previous page"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Next page"
            disabled={page >= pages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            <Chevron />
          </button>
        </div>
        <p className="note">
          Day counts are measured days, not calendar days: 1996 was measured continuously, and from
          1997 readings come in 3-day bursts every 4–9 days. Source: Apel, H. (2024), surface water
          salinity at Sơn Đốc, Bến Tre, GFZ Data Services, doi:10.5880/GFZ.4.4.2024.004, CC BY 4.0.
        </p>
      </div>
    </section>
  );
}

/* ======================================================= Full-bleed zoom carousel */
type Slide = {
  level: string;
  title: string;
  scale: string;
  img: string;
  alt: string;
  text: string;
  credit: string;
  illus?: boolean;
  tabs?: { name: string; text: string; rows: [string, string][] }[];
};

const slides: Slide[] = [
  {
    level: "Zoom level 01",
    title: "Estuary",
    scale: "≈ 55 km · Two Mekong branches meet the sea",
    img: "/img/s2-z1.jpg",
    alt: "Sentinel-2 satellite image of the Hàm Luông and Cổ Chiên estuaries",
    text: "",
    credit: "Copernicus Sentinel-2 L2A, Feb 2020 · Station peaks: KTTV bulletin 10 Mar 2026",
    tabs: [
      {
        name: "Hàm Luông",
        text: "Salt travels up this branch on every spring tide. Sơn Đốc, 20 km in, is the station whose 21-year record trained the model.",
        rows: [
          ["An Thuận · km 10", "20.5 g/L"],
          ["Sơn Đốc · km 20", "9.8 g/L"],
        ],
      },
      {
        name: "Cổ Chiên",
        text: "Four stations from the mouth to Trà Vinh: the next ones to bring into the model.",
        rows: [
          ["Bến Trại · km 10", "18.7 g/L"],
          ["Hưng Mỹ · km 17", "9.0 g/L"],
          ["Hương Mỹ · km 25", "6.2 g/L"],
          ["Trà Vinh · km 28", "5.8 g/L"],
        ],
      },
    ],
  },
  {
    level: "Zoom level 02",
    title: "Farmland",
    scale: "≈ 18 km · Rice behind the river dykes",
    img: "/img/s2-z2.jpg",
    alt: "Sentinel-2 close-up of farmland, canals and villages near the river mouth",
    text: "Between the two rivers, canals carry water from sluice gates into the fields. Each gate is a decision point for the forecast.",
    credit: "Copernicus Sentinel-2 L2A, Feb 2020",
  },
  {
    level: "Zoom level 03",
    title: "Plots",
    scale: "≈ 3 km · 10 m pixels",
    img: "/img/s2-z4.jpg",
    alt: "Sentinel-2 close-up of rice plots, canals and villages",
    text: "At plot scale the satellite separates green fields from bare or stressed ones every five days. In the twin this layer sits under the salinity forecast.",
    credit: "Copernicus Sentinel-2 L2A, Feb 2020",
  },
  {
    level: "Zoom level 04",
    title: "Field",
    scale: "Ground level · Rice beside a canal",
    img: "/img/field-can-tho.jpg",
    alt: "Ripening rice field beside a canal in Cần Thơ",
    text: "Fields draw water from canals behind the sluice gates. One wrong intake during flowering can cost the season, so the gate decision matters more than any other.",
    credit: "Photo: Dragfyre, Wikimedia Commons, CC BY-SA 3.0 · Cần Thơ, not the pilot area",
  },
  {
    level: "Zoom level 05",
    title: "Plant",
    scale: "Close-up · Fresh vs salt-hit rice",
    img: "/img/illus-rice-salt.jpg",
    alt: "Illustration of a healthy rice clump next to one with burnt leaf tips and empty grains",
    text: "Salt above 1 g/L at flowering burns leaf tips and leaves husks white and empty. This is the damage the forecast is built to prevent.",
    credit: "Symptoms: Vietnam Agricultural Extension",
    illus: true,
  },
];

export function ZoomCarousel() {
  const [i, setI] = useState(0);
  const [tab, setTab] = useState(0);
  const startX = useRef<number | null>(null);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.getElementById("twin");
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.5 || r.bottom < window.innerHeight * 0.5) return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);

  return (
    <section
      className="zoom"
      id="twin"
      aria-roledescription="carousel"
      aria-label="Zoom through the digital twin"
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current == null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="slides">
        {slides.map((s, k) => (
          <div
            key={s.title}
            className={`slide${k === i ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${slides.length}: ${s.title}`}
            aria-hidden={k !== i}
          >
            <img src={s.img} alt={s.alt} loading={k === 0 ? "eager" : "lazy"} />
            <div className="wrap slide-wrap">
              <div className="slide-copy">
                <span className="label">{s.level} · Bản Sao Số AI</span>
                <h3>{s.title}</h3>
                <div className="scale">{s.scale}</div>
                {s.tabs ? (
                  <>
                    <div className="tabs" role="tablist" aria-label="River">
                      {s.tabs.map((t, n) => (
                        <button
                          key={t.name}
                          role="tab"
                          aria-selected={tab === n}
                          tabIndex={k === i ? 0 : -1}
                          onClick={() => setTab(n)}
                        >
                          {t.name}
                        </button>
                      ))}
                    </div>
                    <p>{s.tabs[tab]?.text}</p>
                    <div className="slide-list">
                      {s.tabs[tab]?.rows.map(([a, b]) => (
                        <div key={a}>
                          <span>{a}</span>
                          <b>{b}</b>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <p>{s.text}</p>
                )}
                <div className="slide-credit">
                  {s.illus ? (
                    <span className="tag tag-illus">Illustration</span>
                  ) : (
                    <span className="tag tag-real">Real data</span>
                  )}
                  {s.credit}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="zoom-progress" role="tablist" aria-label="Choose zoom level">
        {slides.map((s, k) => (
          <button
            key={s.title}
            aria-label={`Go to ${s.title}`}
            aria-current={k === i}
            onClick={() => go(k)}
          />
        ))}
      </div>
      <div className="zoom-ui">
        <span className="zoom-count">
          {i + 1} / {slides.length}
        </span>
        <button
          className="icon-btn"
          type="button"
          aria-label="Previous zoom level"
          onClick={() => go(i - 1)}
        >
          <Chevron dir="left" />
        </button>
        <button
          className="icon-btn"
          type="button"
          aria-label="Next zoom level"
          onClick={() => go(i + 1)}
        >
          <Chevron />
        </button>
      </div>
    </section>
  );
}
