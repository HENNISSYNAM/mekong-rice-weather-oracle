import { useMemo, useState } from "react";

import { Arrow, Reveal, useInView } from "./Chrome";
import {
  deltas,
  isPilot,
  metrics,
  roadmap,
  stations,
  team,
  yearly,
  type Delta,
} from "@/data/landing";

/* ------------------------------------------------------------------ Hero */
export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-media">
        <img
          src="/img/hero-mekong-aerial.jpg"
          alt="The Mekong Delta seen from an aircraft at dusk: a river, canals and rice plots"
          fetchPriority="high"
        />
      </div>
      <div className="wrap hero-body">
        <div className="hero-count">
          <i aria-hidden="true" />
          T−72:00:00 · FORECAST HORIZON
        </div>
        <h1>Read the salt 72&nbsp;hours ahead.</h1>
        <p className="hero-lede">
          Mekong Rice Weather Oracle is the Bản Sao Số AI (AI Digital Twin) built by NUTRIX AI,
          starting in the Hàm Luông and Cổ Chiên estuaries. It forecasts river salinity every two
          hours and tells gate keepers when water is fresh enough to let into the rice fields. Next:
          Asia’s other rice deltas.
        </p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#forecast">
            Watch the forecast <Arrow />
          </a>
          <a className="btn btn-ghost" href="#twin">
            Explore the twin <Arrow />
          </a>
        </div>
        <div className="hero-slogan">
          <strong>“Người trẻ về đồng, đọc mặn bằng AI.”</strong>
          <span>Young people back to the fields, reading the salt with AI.</span>
        </div>
      </div>
      <span className="photo-credit">Photo: Lusi Lindwurm · Wikimedia Commons · CC BY-SA 4.0</span>
    </section>
  );
}

/* ------------------------------------------------------- Counters / mission */
function Counter({ value, label, run }: { value: number; label: string; run: boolean }) {
  const digits = String(value).padStart(3, "0").split("");
  return (
    <div className="counter">
      <div className="counter-digits" aria-hidden="true">
        {digits.map((d, i) => (
          <div className="digit" key={i}>
            <div
              className="digit-strip"
              style={{
                transform: `translateY(-${run ? Number(d) * 10 : 0}%)`,
                transitionDelay: `${i * 120}ms`,
              }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <span className="counter-label">
        <span className="sr-only">{value} </span>
        {label}
      </span>
    </div>
  );
}

export function Mission() {
  const [ref, seen] = useInView<HTMLDivElement>(0.35);
  const all = metrics.horizons.find((h) => h.h === "tat_ca");
  const gain = all ? Math.round((1 - all.lgbm / all.persist) * 100) : 0;
  const years = yearly.length;
  return (
    <section className="sec-tight" id="mission">
      <div className="wrap">
        <div className="mission-top" ref={ref}>
          <div>
            <p className="label sec-kicker">Current mission</p>
            <h2 className="sec-title">Hàm Luông – Cổ Chiên pilot</h2>
          </div>
          <div className="counters">
            <Counter value={years} label="Years of measured salinity" run={seen} />
            <Counter value={72} label="Hour forecast horizon" run={seen} />
            <Counter value={gain} label="% less error than “no change”" run={seen} />
          </div>
        </div>
        <div className="table-scroll">
          <table className="manifest stack">
            <thead>
              <tr>
                <th>Mission</th>
                <th>Area</th>
                <th>Status</th>
                <th className="num">Target</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="full">
                  <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                    <img
                      className="mission-row-media"
                      src="/img/s2-z2.jpg"
                      alt="Sentinel-2 view of the Hàm Luông estuary"
                    />
                    <span className="first">Salinity forecast at sluice gates</span>
                  </div>
                </td>
                <td data-label="Area" className="muted full">
                  Vĩnh Long province (former Bến Tre, Trà Vinh)
                </td>
                <td data-label="Status" className="full">
                  <span className="status-dot" style={{ background: "var(--fresh)" }} />
                  Prototype · tested on 2014–2016
                </td>
                <td data-label="Target" className="num">
                  Dry season 2027 (planned)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Challenge */
export function Challenge() {
  const y2016 = yearly.find((y) => y.year === 2016);
  return (
    <section className="sec" id="challenge">
      <div className="wrap">
        <div className="challenge-grid">
          <Reveal>
            <p className="label sec-kicker">The challenge</p>
            <h2 className="big-statement">
              In the dry season the tide pushes seawater up the river.{" "}
              <em>One gate opened at the wrong hour</em> can burn a rice field.
            </h2>
            <p className="sec-lede">
              Gate keepers decide by measuring at the gate and by experience. Salinity can change
              several grams per litre within one tide, so a reading taken now says little about the
              next 12 hours.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <figure className="figure">
              <img
                src="/img/illus-salt-wedge.jpg"
                alt="Digital twin view of the two estuaries with salt water shown in red and orange pushing up both rivers"
                loading="lazy"
              />
              <figcaption>
                <span className="tag tag-illus">Illustration</span>
                Bản Sao Số AI view: terrain from Copernicus DEM, imagery from Sentinel-2 (Feb 2020);
                salt colours interpolated between stations.
              </figcaption>
            </figure>
          </Reveal>
        </div>
        <div className="facts">
          <Reveal className="fact">
            <div className="fact-val">
              {y2016?.peak.toFixed(1)}
              <small>g/L</small>
            </div>
            <p>
              Highest salinity in the Sơn Đốc record, 8 Feb 2016, about 20 km from the Hàm Luông
              mouth.
            </p>
            <cite>Apel (2024), GFZ Data Services, CC BY 4.0</cite>
          </Reveal>
          <Reveal className="fact" delay={100}>
            <div className="fact-val">km 57</div>
            <p>
              Where the 4 g/L salt line reached on Hàm Luông and Cổ Chiên in Dec 2019, 17–22 km
              deeper than in 2015.
            </p>
            <cite>Southern Institute of Water Resources Research, bulletin 30 Dec 2019</cite>
          </Reveal>
          <Reveal className="fact" delay={200}>
            <div className="fact-val">
              &lt;1<small>g/L</small>
            </div>
            <p>
              Salinity advised for irrigating rice. Above it, salt burns leaf tips and empties the
              grain at flowering.
            </p>
            <cite>
              Cần Thơ Plant Protection Sub-Department, Feb 2026; Vietnam Agricultural Extension
            </cite>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- Station network table */
function salColor(v: number) {
  if (v >= 4) return "var(--salt-hot)";
  if (v >= 1) return "var(--salt)";
  return "var(--fresh)";
}

export function Network() {
  const [tab, setTab] = useState<"pilot" | "all">("pilot");
  const rows = useMemo(() => (tab === "pilot" ? stations.filter(isPilot) : stations), [tab]);
  const max = 30;
  return (
    <section className="sec" id="network" style={{ background: "var(--bg-2)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="label sec-kicker">Monitoring network</p>
            <h2 className="sec-title">Peak salinity, 1–10 Mar 2026</h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Stations to show">
            <button role="tab" aria-selected={tab === "pilot"} onClick={() => setTab("pilot")}>
              Pilot estuary ({stations.filter(isPilot).length})
            </button>
            <button role="tab" aria-selected={tab === "all"} onClick={() => setTab("all")}>
              Whole delta ({stations.length})
            </button>
          </div>
        </div>
        <div className="table-scroll">
          <table className="manifest stack">
            <thead>
              <tr>
                <th>Station</th>
                <th>River / mouth</th>
                <th>Province (now)</th>
                <th className="num">From mouth</th>
                <th className="num">Peak salinity</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.station}>
                  <td className="first full">{s.station}</td>
                  <td data-label="River" className="muted">
                    {s.river}
                  </td>
                  <td data-label="Province" className="muted">
                    {s.province}
                  </td>
                  <td data-label="From mouth" className="num">
                    {s.km === "Inland" ? "Inland" : `${s.km} km`}
                  </td>
                  <td data-label="Peak" className="num full">
                    {s.smax == null ? (
                      <span className="muted">No data</span>
                    ) : (
                      <div className="sal">
                        <span className="sal-bar" aria-hidden="true">
                          <i
                            style={{
                              width: `${Math.min(100, (s.smax / max) * 100)}%`,
                              background: salColor(s.smax),
                            }}
                          />
                          <span className="mark" style={{ left: `${(1 / max) * 100}%` }} />
                          <span className="mark" style={{ left: `${(4 / max) * 100}%` }} />
                        </span>
                        <span style={{ minWidth: "6ch" }}>{s.smax.toFixed(1)} g/L</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="legend">
          <span>
            <i style={{ background: "var(--fresh)" }} /> Under 1 g/L, usable for rice
          </span>
          <span>
            <i style={{ background: "var(--salt)" }} /> 1–4 g/L
          </span>
          <span>
            <i style={{ background: "var(--salt-hot)" }} /> 4 g/L and above
          </span>
          <span>Tick marks at 1 and 4 g/L · bar scale 0–30 g/L</span>
        </div>
        <p className="note">
          Source: National Center for Hydro-Meteorological Forecasting, salinity bulletin XMAN-01,
          10 Mar 2026. Province names as printed in the bulletin, with the province after the July
          2025 merger in brackets.
        </p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- How it works (light) */
export function System() {
  const pct = (v: number) => `${Math.round(v * 1000) / 10}%`;
  const steps = [
    {
      n: "01",
      t: "Sense",
      d: "National salinity bulletins, tide cycles, Mekong flow at Tân Châu and Sentinel-2 imagery today; salinity buoys reading every 10 minutes in the planned pilot.",
    },
    {
      n: "02",
      t: "Learn",
      d: `LightGBM trained on ${metrics.pairs.hoc.toLocaleString("en-US")} forecast pairs from real Sơn Đốc readings (1996–2010), tuned on 2011–2013 and tested on 2014–2016.`,
    },
    {
      n: "03",
      t: "Predict",
      d: "Salinity every 2 hours, up to 72 hours ahead, for the gate nearest each station.",
    },
    {
      n: "04",
      t: "Act",
      d: "A text message to the gate keeper: open only when the forecast is under 0.5 g/L and the buoy reads under 1 g/L.",
    },
  ];
  return (
    <section className="sec light" id="system">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="label sec-kicker">How it works</p>
            <h2 className="sec-title">From tide to gate command</h2>
            <p className="sec-lede">
              Close the gate on the flood tide when salt is high; open it on the ebb when the river
              turns fresh. The twin turns that rule of thumb into a timed forecast.
            </p>
          </div>
        </div>
        <Reveal>
          <figure className="figure">
            <img
              src="/img/illus-sluice-gate.jpg"
              alt="Cross-section of a river, dyke, sluice gate and rice field in two phases: gate closed at high salinity, open when water is fresh"
              loading="lazy"
            />
            <figcaption>
              <span className="tag tag-illus">Illustration</span>
              Principle cross-section, not to scale. Left: flood tide, salty, gate closed. Right:
              ebb tide, fresh, gate open.
            </figcaption>
          </figure>
        </Reveal>
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal className="step" key={s.n} delay={i * 90}>
              <span className="step-n">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
        <div className="hw-head">
          <p className="label">On-site hardware</p>
          <span className="tag">Planned design · not yet built</span>
        </div>
        <div className="hw">
          <div>
            <h4>Salinity buoy</h4>
            <p>
              Arduino UNO Q (Qualcomm Dragonwing QRB2210) reads conductivity, temperature and water
              level, and runs a compact 2–24 h model on the river.
            </p>
          </div>
          <div>
            <h4>Sluice-gate station</h4>
            <p>
              Qualcomm RB3 Gen 2 (QCS6490) gathers the buoys, runs the full 72 h model, reads the
              water gauge by camera and keeps working through a few hours without mobile signal.
            </p>
          </div>
        </div>
        <p className="note">
          In the 2014–2016 test, the 0.5 g/L open rule caught{" "}
          {pct(metrics.gate05.bat_duoc_luc_ngot)} of fresh-water hours, and{" "}
          {pct(metrics.gate05.ty_le_bao_mo_nhung_man)} of its open suggestions met water at 1 g/L or
          more. That is why the gate keeper still measures the outer river before opening.
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Roadmap */
export function Roadmap() {
  return (
    <section className="sec" id="roadmap">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="label sec-kicker">Roadmap</p>
            <h2 className="sec-title">Mission timeline</h2>
          </div>
        </div>
        <div className="table-scroll">
          <table className="manifest stack">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Window</th>
                <th>Scope</th>
                <th className="num">Status</th>
              </tr>
            </thead>
            <tbody>
              {roadmap.map((r) => (
                <tr key={r.phase}>
                  <td className="first full">
                    <span className="mono muted" style={{ marginRight: 14 }}>
                      {r.phase}
                    </span>
                    {r.name}
                  </td>
                  <td data-label="Window" className="muted">
                    {r.window}
                  </td>
                  <td data-label="Scope" className="wrap-cell full">
                    {r.scope}
                  </td>
                  <td data-label="Status" className="num">
                    <span className="status-dot" style={{ background: r.tone }} />
                    {r.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">
          Phases 2–5 are plans. No cooperative or gate operator has signed on yet.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Team */
export function Team() {
  return (
    <section className="sec" id="team" style={{ background: "var(--bg-2)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="label sec-kicker">Team NUTRIX AI</p>
            <h2 className="sec-title">Fintech, law and business</h2>
          </div>
        </div>
        <div className="team">
          {team.map((m, i) => (
            <Reveal className="member" key={m.name} delay={i * 90}>
              <div className="monogram" aria-hidden="true">
                {m.initials}
              </div>
              <h3>{m.name}</h3>
              <div className="role">{m.role}</div>
              <p>{m.school}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- What's real + sources */
export function Sources() {
  return (
    <section className="sec-tight" id="sources">
      <div className="wrap truth">
        <div>
          <p className="label">What is real</p>
          <ul>
            <li>
              <b>Salinity record:</b> hourly-spaced readings at Sơn Đốc, 1996–2016. Apel, H. (2024),
              GFZ Data Services, doi:10.5880/GFZ.4.4.2024.004, CC BY 4.0.
            </li>
            <li>
              <b>Forecast replays and error figures:</b> our LightGBM model scored on 2014–2016,
              years it never saw while training.
            </li>
            <li>
              <b>Station peaks:</b> National Center for Hydro-Meteorological Forecasting, XMAN
              bulletin, 10 Mar 2026.
            </li>
            <li>
              <b>Satellite views:</b> Copernicus Sentinel-2 L2A (Feb 2020 for the pilot; Dec 2025 –
              Mar 2026 for the other deltas), processed by the team.
            </li>
            <li>
              <b>Asian deltas:</b> VOA (5 Nov 2021); Tomkratoke et al., HESS 29 (2025); JIRCAS
              (2020); SRDI (2010) via Salehin et al. (2018); Science News (24 Sep 2021). Base map:
              Natural Earth.
            </li>
            <li>
              <b>Photos:</b> Lusi Lindwurm (CC BY-SA 4.0) and Dragfyre (CC BY-SA 3.0), Wikimedia
              Commons; Kabiur Rahman Riyad (Unsplash License); cropped.
            </li>
          </ul>
        </div>
        <div>
          <p className="label">What is illustrated or planned</p>
          <ul>
            <li>
              <b>Images tagged “Illustration”:</b> renders of the Bản Sao Số AI. Salt colours
              between stations are interpolated; the rice plant and gate section are drawn from
              published descriptions. The ground views of Cambodia, Thailand and Myanmar are drawn
              by the team because no licensed photo with a confirmed place was found.
            </li>
            <li>
              <b>Buoys, gate stations and text alerts:</b> a planned design, not yet built or
              installed.
            </li>
            <li>
              <b>Asia rollout:</b> a plan. Only the Mekong pilot is under way.
            </li>
            <li>
              <b>Weather inputs:</b> planned; the current model uses salinity history, tide cycles
              and river flow only.
            </li>
            <li>
              <b>Not a warning service:</b> this is a research prototype. Always check salinity in
              the outer river before opening a gate.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- Vision: Asia's rice deltas */
const statusTone: Record<Delta["status"], string> = {
  Pilot: "var(--fresh)",
  Next: "var(--salt)",
  Vision: "var(--text-3)",
};

export function Asia() {
  const [sel, setSel] = useState(deltas[0]!.id);
  const [view, setView] = useState<"sat" | "photo">("sat");
  const active = deltas.find((d) => d.id === sel) ?? deltas[0]!;
  const pick = (id: string) => {
    setSel(id);
    setView("sat");
  };
  const showPhoto = view === "photo" && active.photo;
  return (
    <section className="sec asia" id="asia">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="label sec-kicker">Vision · beyond the Mekong</p>
            <h2 className="sec-title">One salt problem, many rice deltas</h2>
            <p className="sec-lede">
              Asia’s rice grows on low river deltas that the sea reaches in every dry season. The
              Bản Sao Số AI runs on free global data (Sentinel-2 imagery, Copernicus terrain, tide
              cycles) plus local salinity stations, so the same recipe can move from one delta to
              the next.
            </p>
          </div>
          <div className="asia-stats">
            <div>
              <b>&gt;90%</b>
              <span>of the world’s rice is grown in Asia</span>
            </div>
            <div>
              <b>3.5 bn</b>
              <span>people get 20% or more of their calories from rice</span>
            </div>
          </div>
        </div>

        <div className="asia-grid">
          <Reveal className="asia-map">
            <img
              src="/img/asia-deltas-map.svg"
              alt="Map of South and Southeast Asia from Bangladesh to southern Vietnam with five rice deltas marked"
              loading="lazy"
            />
            {deltas.map((d, i) => (
              <button
                key={d.id}
                type="button"
                className={`pin pin-${d.side}${d.id === sel ? " is-on" : ""}`}
                style={{
                  left: `${d.pin[0]}%`,
                  top: `${d.pin[1]}%`,
                  ["--tone" as string]: statusTone[d.status],
                }}
                onClick={() => pick(d.id)}
                aria-pressed={d.id === sel}
                aria-label={`${d.name}, ${d.country}`}
              >
                <i aria-hidden="true" />
                <span>
                  {String(i + 1).padStart(2, "0")} {d.name}
                </span>
              </button>
            ))}
            <span className="map-credit">Base map: Natural Earth</span>
          </Reveal>

          <div className="asia-side">
            <div className="asia-detail" aria-live="polite">
              <figure className="asia-shot">
                <img
                  key={showPhoto ? active.photo!.img : active.sat.img}
                  src={showPhoto ? active.photo!.img : active.sat.img}
                  alt={
                    showPhoto
                      ? active.photo!.caption
                      : `Sentinel-2 satellite view of the ${active.name} area, ${active.country}`
                  }
                  loading="lazy"
                />
                {active.photo && (
                  <div className="tabs asia-tabs" role="tablist" aria-label="Image type">
                    <button role="tab" aria-selected={!showPhoto} onClick={() => setView("sat")}>
                      Satellite
                    </button>
                    <button role="tab" aria-selected={!!showPhoto} onClick={() => setView("photo")}>
                      {active.photo.illus ? "Ground · illustration" : "Ground"}
                    </button>
                  </div>
                )}
                <figcaption>
                  {showPhoto && active.photo!.illus ? (
                    <span className="tag tag-illus">Illustration</span>
                  ) : (
                    <span className="tag tag-real">Real {showPhoto ? "photo" : "data"}</span>
                  )}
                  {showPhoto
                    ? `${active.photo!.caption} · ${active.photo!.credit}`
                    : active.sat.credit}
                </figcaption>
              </figure>
              <span
                className="tag"
                style={{ borderColor: statusTone[active.status], color: statusTone[active.status] }}
              >
                {active.status === "Pilot"
                  ? "Pilot · dry season 2027"
                  : active.status === "Next"
                    ? "Next · planned"
                    : "Vision · planned"}
              </span>
              <h3>
                {active.name}
                <small>{active.country}</small>
              </h3>
              <p>{active.fact}</p>
              <cite>{active.source}</cite>
            </div>
            <table className="manifest mini asia-list">
              <thead>
                <tr>
                  <th>Delta</th>
                  <th>Country</th>
                  <th className="num">Stage</th>
                </tr>
              </thead>
              <tbody>
                {deltas.map((d, i) => (
                  <tr
                    key={d.id}
                    className={d.id === sel ? "is-on" : undefined}
                    onClick={() => pick(d.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <td className="first">
                      <button type="button" className="row-btn" onClick={() => pick(d.id)}>
                        <img className="asia-thumb" src={d.sat.img} alt="" loading="lazy" />
                        <span className="mono muted">{String(i + 1).padStart(2, "0")}</span>{" "}
                        {d.name}
                      </button>
                    </td>
                    <td className="muted">{d.country}</td>
                    <td className="num">
                      <span className="status-dot" style={{ background: statusTone[d.status] }} />
                      {d.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="note">
          Only the Mekong pilot is under way. The other deltas are a plan: no partner in those
          countries yet. Rice figures: Science News, 24 Sep 2021.
        </p>
      </div>
    </section>
  );
}
