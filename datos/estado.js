// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-09T23:00",
 "referencia": "San Fernando",
 "nivel": "posible",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-09T22:29",
  "altura": 1.48,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-09T22:09",
  "altura": 1.52,
  "lecturas": 238
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-09T19:35",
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
  "Alturas SHN": "2026-12-09T23:00",
  "Modelo SHN": "2026-12-09T23:00",
  "Ríos INA": "2026-12-09T23:00"
 },
 "modelo": {
  "inicializado": "2026-12-09T03:00",
  "horas": 20.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.9,
  "tendencia": -0.006,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-09",
   "hora": "23:00",
   "pico": 2.07,
   "eff": 2.07,
   "fuente": "SHN",
   "plazo_h": 0.0,
   "margen": 0.15,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 1,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    1.88,
    2.26
   ],
   "ina": {
    "pico": 1.55,
    "hora": "2026-12-09T23:00",
    "alto": 1.93,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-10",
   "hora": "21:00",
   "pico": 2.41,
   "eff": 2.41,
   "fuente": "modelo",
   "plazo_h": 22.0,
   "margen": 0.44,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 51,
    "2.50": 42,
    "2.90": 14
   },
   "rango": [
    1.84,
    2.98
   ],
   "ina": {
    "pico": 2.1,
    "hora": "2026-12-11T01:00",
    "alto": 2.47,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-11",
   "hora": "00:00",
   "pico": 2.17,
   "eff": 2.17,
   "fuente": "modelo",
   "plazo_h": 25.0,
   "margen": 0.46,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 31,
    "2.50": 24,
    "2.90": 6
   },
   "rango": [
    1.58,
    2.76
   ],
   "ina": {
    "pico": 2.1,
    "hora": "2026-12-11T01:00",
    "alto": 2.47,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-12",
   "hora": "00:00",
   "pico": 1.57,
   "eff": 1.57,
   "fuente": "modelo",
   "plazo_h": 49.0,
   "margen": 0.52,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 5,
    "2.50": 4,
    "2.90": 0
   },
   "rango": [
    0.91,
    2.23
   ],
   "ina": {
    "pico": 1.81,
    "hora": "2026-12-11T23:00",
    "alto": 2.18,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-13",
   "hora": "01:00",
   "pico": 1.64,
   "eff": 1.64,
   "fuente": "modelo",
   "plazo_h": 74.0,
   "margen": 0.51,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 7,
    "2.50": 5,
    "2.90": 1
   },
   "rango": [
    0.98,
    2.3
   ],
   "ina": {
    "pico": 1.91,
    "hora": "2026-12-13T00:00",
    "alto": 2.29,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-25",
   "previsto": 2.5,
   "real": 2.51
  },
  {
   "fecha": "2026-11-26",
   "previsto": 2.35,
   "real": 2.49
  },
  {
   "fecha": "2026-11-27",
   "previsto": 1.33,
   "real": 1.6
  },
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
   "real": 2.98
  },
  {
   "fecha": "2026-12-03",
   "previsto": 3.5,
   "real": 3.05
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
   "real": 1.67
  },
  {
   "fecha": "2026-12-07",
   "previsto": 2.09,
   "real": 2.59
  },
  {
   "fecha": "2026-12-08",
   "previsto": 2.9,
   "real": 2.15
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-25",
    "previsto": 2.5,
    "real": 2.51
   },
   {
    "fecha": "2026-11-26",
    "previsto": 2.35,
    "real": 2.49
   },
   {
    "fecha": "2026-11-27",
    "previsto": 1.33,
    "real": 1.6
   },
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
    "real": 2.98
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.5,
    "real": 3.05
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
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 2.09,
    "real": 2.59
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.9,
    "real": 2.15
   }
  ],
  "2": [
   {
    "fecha": "2026-11-25",
    "previsto": 2.56,
    "real": 2.51
   },
   {
    "fecha": "2026-11-26",
    "previsto": 2.31,
    "real": 2.49
   },
   {
    "fecha": "2026-11-27",
    "previsto": 1.47,
    "real": 1.6
   },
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
    "real": 2.98
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.5,
    "real": 3.05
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
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.9,
    "real": 2.59
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.94,
    "real": 2.15
   }
  ],
  "3": [
   {
    "fecha": "2026-11-25",
    "previsto": 2.85,
    "real": 2.51
   },
   {
    "fecha": "2026-11-26",
    "previsto": 2.53,
    "real": 2.49
   },
   {
    "fecha": "2026-11-27",
    "previsto": 1.58,
    "real": 1.47
   },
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
    "real": 2.98
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.48,
    "real": 3.05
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
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.63,
    "real": 2.59
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.91,
    "real": 2.15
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
    "real": 2.78
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.93,
    "real": 2.59
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 67,
    "picos": 33,
    "sesgo": 0.42,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 103,
    "picos": 53,
    "sesgo": 0.21,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 52,
    "picos": 22,
    "sesgo": -0.04,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 11,
    "picos": 8,
    "sesgo": -0.1,
    "pocos": false
   },
   {
    "desde": 2.5,
    "hasta": null,
    "casos": 19,
    "picos": 8,
    "sesgo": -0.74,
    "pocos": false
   }
  ],
  "total_picos": 91,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:30"
 },
 "ina_prono": {
  "emitido": "2026-12-09T09:00",
  "hasta": "2026-12-13T09:00",
  "pico": 2.1,
  "hora": "2026-12-11T01:00",
  "alto": 2.47,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-09T22:29",
   "altura": 1.48,
   "va": "quieta"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-09T05:08",
    "altura": 0.85
   },
   {
    "t": "2026-12-09T07:00",
    "altura": 0.89
   },
   {
    "t": "2026-12-09T07:39",
    "altura": 0.89
   },
   {
    "t": "2026-12-09T07:49",
    "altura": 0.89
   },
   {
    "t": "2026-12-09T15:39",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T15:49",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T15:59",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T16:09",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T16:20",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T16:29",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T16:39",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T16:49",
    "altura": 0.45
   },
   {
    "t": "2026-12-09T20:49",
    "altura": 1.48
   },
   {
    "t": "2026-12-09T21:15",
    "altura": 1.47
   },
   {
    "t": "2026-12-09T21:39",
    "altura": 1.49
   }
  ],
  "proximas": [
   {
    "t": "2026-12-10T06:00",
    "t_mod": "2026-12-10T04:00",
    "altura": 0.85,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "ancla": null,
    "chance": 0,
    "n": 80,
    "rango": [
     0.78,
     1.17
    ],
    "mas_bajo": 0.64,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-11T17:00",
    "t_mod": "2026-12-11T15:00",
    "altura": 0.59,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 57,
    "rango": [
     0.61,
     1.04
    ],
    "mas_bajo": 0.44,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-12T07:00",
    "t_mod": "2026-12-12T05:00",
    "altura": 1.07,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 51,
    "rango": [
     1.08,
     1.77
    ],
    "mas_bajo": 0.94,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-12T17:00",
    "t_mod": "2026-12-12T15:00",
    "altura": 0.58,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 4,
    "ancla": null,
    "chance": 14,
    "n": 14,
    "rango": [
     0.39,
     0.92
    ],
    "mas_bajo": 0.33,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 80,
     "promedio": 0.13,
     "bajo_mas": 14,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 57,
     "promedio": 0.2,
     "bajo_mas": 5,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 51,
     "promedio": 0.25,
     "bajo_mas": 5,
     "peor": -0.13,
     "peor_fecha": "2026-12-08T15:58"
    },
    "4": {
     "n": 14,
     "promedio": 0.09,
     "bajo_mas": 4,
     "peor": -0.25,
     "peor_fecha": "2026-11-23T14:45"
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
    "mediana": 1.8,
    "n": 188,
    "aplicada": 2.0,
    "mas_tarde": 150
   },
   "subida": {
    "mediana": 4.0,
    "n": 113,
    "aplicada": 4.0
   },
   "medidas": 115,
   "bajo_ref": 10,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-09",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 89
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 59,
   "dias": 7
  },
  "se_movio": [
   "la corrección de hora pasó de +3.0 h a +2.0 h"
  ],
  "min_casos": 8
 }
};
