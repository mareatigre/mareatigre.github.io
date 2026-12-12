// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-12T00:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-11T22:45",
  "altura": 1.79,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": null,
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-11T19:35",
  "manual": true
 },
 "fuentes": {
  "Pronóstico SHN": false,
  "Avisos SHN": false,
  "Alturas SHN": true,
  "Modelo SHN": true,
  "Ríos INA": true
 },
 "ultima_lectura": {
  "Pronóstico SHN": "2026-12-01T11:00",
  "Avisos SHN": "2026-12-01T10:00",
  "Alturas SHN": "2026-12-12T00:00",
  "Modelo SHN": "2026-12-12T00:00",
  "Ríos INA": "2026-12-12T00:00"
 },
 "modelo": {
  "inicializado": "2026-12-11T15:00",
  "horas": 9.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.86,
  "tendencia": -0.009,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-11",
   "hora": "23:00",
   "pico": 1.6,
   "eff": 1.6,
   "fuente": "SHN",
   "plazo_h": 0.0,
   "margen": 0.15,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 0,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    1.41,
    1.79
   ],
   "ina": {
    "pico": 1.81,
    "hora": "2026-12-11T23:00",
    "alto": 2.21,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-12",
   "hora": "00:00",
   "pico": 1.51,
   "eff": 1.51,
   "fuente": "modelo",
   "plazo_h": 0.0,
   "margen": 0.22,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 0,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    1.22,
    1.8
   ],
   "ina": {
    "pico": 1.81,
    "hora": "2026-12-11T23:00",
    "alto": 2.21,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-13",
   "hora": "00:00",
   "pico": 1.48,
   "eff": 1.48,
   "fuente": "modelo",
   "plazo_h": 24.0,
   "margen": 0.37,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 1,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    1.0,
    1.96
   ],
   "ina": {
    "pico": 1.9,
    "hora": "2026-12-13T00:00",
    "alto": 2.3,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-14",
   "hora": "22:00",
   "pico": 1.44,
   "eff": 1.44,
   "fuente": "modelo",
   "plazo_h": 70.0,
   "margen": 0.46,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 2,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    0.85,
    2.03
   ],
   "ina": {
    "pico": 1.84,
    "hora": "2026-12-15T02:00",
    "alto": 2.24,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-15",
   "hora": "09:00",
   "pico": 1.44,
   "eff": 1.44,
   "fuente": "modelo",
   "plazo_h": 81.0,
   "margen": 0.49,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 2,
    "2.50": 2,
    "2.90": 0
   },
   "rango": [
    0.81,
    2.07
   ],
   "ina": {
    "pico": 1.8,
    "hora": "2026-12-15T03:00",
    "alto": 2.19,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-28",
   "previsto": 1.15,
   "real": 1.96
  },
  {
   "fecha": "2026-11-29",
   "previsto": 1.4,
   "real": 1.92
  },
  {
   "fecha": "2026-11-30",
   "previsto": 1.6,
   "real": 1.91
  },
  {
   "fecha": "2026-12-01",
   "previsto": 1.57,
   "real": 2.06
  },
  {
   "fecha": "2026-12-02",
   "previsto": 3.73,
   "real": 2.96
  },
  {
   "fecha": "2026-12-03",
   "previsto": 3.5,
   "real": 3.04
  },
  {
   "fecha": "2026-12-04",
   "previsto": 1.66,
   "real": 1.64
  },
  {
   "fecha": "2026-12-05",
   "previsto": 1.55,
   "real": 1.8
  },
  {
   "fecha": "2026-12-06",
   "previsto": 1.33,
   "real": 1.66
  },
  {
   "fecha": "2026-12-07",
   "previsto": 2.09,
   "real": 2.57
  },
  {
   "fecha": "2026-12-08",
   "previsto": 2.9,
   "real": 2.09
  },
  {
   "fecha": "2026-12-09",
   "previsto": 1.21,
   "real": 1.49
  },
  {
   "fecha": "2026-12-10",
   "previsto": 2.41,
   "real": 1.91
  },
  {
   "fecha": "2026-12-11",
   "previsto": 2.17,
   "real": 2.16
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-28",
    "previsto": 1.15,
    "real": 1.96
   },
   {
    "fecha": "2026-11-29",
    "previsto": 1.4,
    "real": 1.92
   },
   {
    "fecha": "2026-11-30",
    "previsto": 1.6,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.57,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.73,
    "real": 2.96
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.5,
    "real": 3.04
   },
   {
    "fecha": "2026-12-04",
    "previsto": 1.66,
    "real": 1.64
   },
   {
    "fecha": "2026-12-05",
    "previsto": 1.55,
    "real": 1.8
   },
   {
    "fecha": "2026-12-06",
    "previsto": 1.33,
    "real": 1.66
   },
   {
    "fecha": "2026-12-07",
    "previsto": 2.09,
    "real": 2.57
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.9,
    "real": 2.09
   },
   {
    "fecha": "2026-12-09",
    "previsto": 1.21,
    "real": 1.49
   },
   {
    "fecha": "2026-12-10",
    "previsto": 2.41,
    "real": 1.91
   },
   {
    "fecha": "2026-12-11",
    "previsto": 2.17,
    "real": 2.16
   }
  ],
  "2": [
   {
    "fecha": "2026-11-28",
    "previsto": 1.06,
    "real": 1.96
   },
   {
    "fecha": "2026-11-29",
    "previsto": 1.36,
    "real": 1.92
   },
   {
    "fecha": "2026-11-30",
    "previsto": 1.51,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.52,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.93,
    "real": 2.96
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.5,
    "real": 3.04
   },
   {
    "fecha": "2026-12-04",
    "previsto": 1.61,
    "real": 1.64
   },
   {
    "fecha": "2026-12-05",
    "previsto": 1.31,
    "real": 1.8
   },
   {
    "fecha": "2026-12-06",
    "previsto": 1.32,
    "real": 1.66
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.9,
    "real": 2.57
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.94,
    "real": 2.09
   },
   {
    "fecha": "2026-12-09",
    "previsto": 1.69,
    "real": 1.49
   },
   {
    "fecha": "2026-12-10",
    "previsto": 1.71,
    "real": 1.91
   },
   {
    "fecha": "2026-12-11",
    "previsto": 2.17,
    "real": 2.16
   }
  ],
  "3": [
   {
    "fecha": "2026-11-28",
    "previsto": 1.07,
    "real": 1.96
   },
   {
    "fecha": "2026-11-29",
    "previsto": 1.23,
    "real": 1.92
   },
   {
    "fecha": "2026-11-30",
    "previsto": 1.55,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.38,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.74,
    "real": 2.96
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.48,
    "real": 3.04
   },
   {
    "fecha": "2026-12-04",
    "previsto": 1.53,
    "real": 1.64
   },
   {
    "fecha": "2026-12-05",
    "previsto": 1.27,
    "real": 1.8
   },
   {
    "fecha": "2026-12-06",
    "previsto": 1.42,
    "real": 1.66
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.63,
    "real": 2.57
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.91,
    "real": 2.09
   },
   {
    "fecha": "2026-12-09",
    "previsto": 1.56,
    "real": 1.49
   },
   {
    "fecha": "2026-12-10",
    "previsto": 1.28,
    "real": 1.2
   }
  ],
  "4": [
   {
    "fecha": "2026-11-28",
    "previsto": 1.05,
    "real": 1.76
   },
   {
    "fecha": "2026-11-29",
    "previsto": 1.2,
    "real": 1.66
   },
   {
    "fecha": "2026-11-30",
    "previsto": 1.63,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.72,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.35,
    "real": 2.72
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.93,
    "real": 2.57
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 61,
    "picos": 27,
    "sesgo": 0.42,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 92,
    "picos": 44,
    "sesgo": 0.25,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 47,
    "picos": 19,
    "sesgo": 0.05,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 8,
    "picos": 5,
    "sesgo": 0.05,
    "pocos": false
   },
   {
    "desde": 2.5,
    "hasta": null,
    "casos": 11,
    "picos": 4,
    "sesgo": -0.52,
    "pocos": true
   }
  ],
  "total_picos": 74,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-11T09:00",
  "hasta": "2026-12-15T09:00",
  "pico": 1.9,
  "hora": "2026-12-13T00:00",
  "alto": 2.3,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-11T22:45",
   "altura": 1.79,
   "va": "quieta"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-12T05:00",
    "t_mod": "2026-12-12T05:00",
    "altura": 1.02,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 1,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 69,
    "rango": [
     0.95,
     1.31
    ],
    "mas_bajo": 0.81,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-12T18:00",
    "t_mod": "2026-12-12T15:00",
    "altura": 0.69,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 69,
    "rango": [
     0.62,
     0.98
    ],
    "mas_bajo": 0.48,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T05:00",
    "t_mod": "2026-12-13T05:00",
    "altura": 1.11,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 2,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 53,
    "rango": [
     1.14,
     1.4
    ],
    "mas_bajo": 0.96,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T18:00",
    "t_mod": "2026-12-13T15:00",
    "altura": 0.51,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 4,
    "n": 53,
    "rango": [
     0.54,
     0.8
    ],
    "mas_bajo": 0.36,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-14T05:00",
    "t_mod": "2026-12-14T05:00",
    "altura": 0.8,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 3,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 38,
    "rango": [
     0.77,
     1.2
    ],
    "mas_bajo": 0.51,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-14T19:00",
    "t_mod": "2026-12-14T16:00",
    "altura": 0.57,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 3,
    "n": 38,
    "rango": [
     0.53,
     0.97
    ],
    "mas_bajo": 0.28,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-15T08:00",
    "t_mod": "2026-12-15T05:00",
    "altura": 1.02,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 13,
    "rango": [
     0.77,
     1.39
    ],
    "mas_bajo": 0.65,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 69,
     "promedio": 0.12,
     "bajo_mas": 13,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 53,
     "promedio": 0.18,
     "bajo_mas": 4,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 38,
     "promedio": 0.19,
     "bajo_mas": 5,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 13,
     "promedio": 0.07,
     "bajo_mas": 5,
     "peor": -0.37,
     "peor_fecha": "2026-12-10T13:45"
    }
   },
   "shn": {
    "n": 83,
    "promedio": 0.03,
    "bajo_mas": 31,
    "peor": -0.41,
    "peor_fecha": "2026-11-18T20:00"
   },
   "hora": {
    "mediana": 2.8,
    "n": 160,
    "aplicada": 3.0,
    "mas_tarde": 140
   },
   "subida": {
    "mediana": 5.0,
    "n": 88,
    "aplicada": 5.0
   },
   "medidas": 93,
   "bajo_ref": 11,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-11",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 75
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.12,
   "peor_1d": -0.19,
   "n_1d": 61,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
