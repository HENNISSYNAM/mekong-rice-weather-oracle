// Generated from the team's model outputs and public datasets; see landing.ts for sources.
const data = {
  horizons: [
    {
      h: "2-24h",
      lgbm: 1.23,
      persist: 1.92,
      tide: 3.21,
      r2: 0.88,
      n: 33036,
    },
    {
      h: "26-48h",
      lgbm: 1.37,
      persist: 2.04,
      tide: 3.16,
      r2: 0.85,
      n: 22056,
    },
    {
      h: "50-72h",
      lgbm: 1.58,
      persist: 2.2,
      tide: 3.19,
      r2: 0.81,
      n: 13902,
    },
    {
      h: "tat_ca",
      lgbm: 1.35,
      persist: 2.01,
      tide: 3.19,
      r2: 0.86,
      n: 68994,
    },
  ],
  byYear: {
    "2014": 0.8,
    "2015": 1.2,
    "2016": 2.01,
  },
  pairs: {
    hoc: 252187,
    chinh: 48162,
    kiem_tra: 68994,
  },
  features: {
    S_now: 0.573,
    h_mean: 0.155,
    h_max: 0.046,
    h_min: 0.038,
    tg_M2_c: 0.035,
    tg_K1_c: 0.033,
    doy: 0.029,
    Q_m1: 0.017,
    Q_m2: 0.014,
    tg_sn_c: 0.012,
  },
  gate05: {
    cut: 0.5,
    so_lan_bao_mo: 3956,
    bao_mo_nhung_man: 195,
    ty_le_bao_mo_nhung_man: 0.049,
    bao_mo_nhung_man_tren_2gl: 89,
    bat_duoc_luc_ngot: 0.338,
  },
};
export default data;
