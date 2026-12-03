// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-03T00:00",
 "referencia": "San Fernando",
 "nivel": "alerta",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-02T23:29",
  "altura": 3.01,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": null,
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2026-12-01T10:22",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2026-12-02T19:35",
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
  "Alturas SHN": "2026-12-03T00:00",
  "Modelo SHN": "2026-12-03T00:00",
  "Ríos INA": "2026-12-03T00:00"
 },
 "modelo": {
  "inicializado": "2026-12-02T15:00",
  "horas": 9.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.94,
  "tendencia": -0.001,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": {
  "centro": 3.5,
  "paso": 0.15,
  "cols": [
   3.35,
   3.5,
   3.65,
   3.8
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-02",
   "hora": "23:00",
   "pico": 3.43,
   "eff": 3.43,
   "fuente": "modelo",
   "plazo_h": 0.0,
   "margen": 0.22,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": true,
   "prob": {
    "3.35": 64,
    "3.50": 37,
    "3.65": 16,
    "3.80": 4
   },
   "rango": [
    3.15,
    3.71
   ],
   "ina": {
    "pico": 3.86,
    "hora": "2026-12-03T01:00",
    "alto": 4.24,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-03",
   "hora": "02:00",
   "pico": 3.5,
   "eff": 3.5,
   "fuente": "SHN",
   "plazo_h": 2.0,
   "margen": 0.17,
   "etiqueta": "alerta",
   "evento": "ALERTA comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.35": 82,
    "3.50": 50,
    "3.65": 18,
    "3.80": 4
   },
   "rango": [
    3.29,
    3.71
   ],
   "ina": {
    "pico": 3.86,
    "hora": "2026-12-03T01:00",
    "alto": 4.24,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-04",
   "hora": "02:00",
   "pico": 1.66,
   "eff": 1.66,
   "fuente": "modelo",
   "plazo_h": 26.0,
   "margen": 0.39,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.35": 0,
    "3.50": 0,
    "3.65": 0,
    "3.80": 0
   },
   "rango": [
    1.16,
    2.16
   ],
   "ina": {
    "pico": 1.8,
    "hora": "2026-12-04T03:00",
    "alto": 2.18,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-05",
   "hora": "01:00",
   "pico": 1.31,
   "eff": 1.31,
   "fuente": "modelo",
   "plazo_h": 49.0,
   "margen": 0.43,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.35": 0,
    "3.50": 0,
    "3.65": 0,
    "3.80": 0
   },
   "rango": [
    0.76,
    1.86
   ],
   "ina": {
    "pico": 1.48,
    "hora": "2026-12-05T06:00",
    "alto": 1.86,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-06",
   "hora": "02:00",
   "pico": 1.42,
   "eff": 1.42,
   "fuente": "modelo",
   "plazo_h": 74.0,
   "margen": 0.45,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "3.35": 0,
    "3.50": 0,
    "3.65": 0,
    "3.80": 0
   },
   "rango": [
    0.84,
    2.0
   ],
   "ina": {
    "pico": 1.43,
    "hora": "2026-12-06T07:00",
    "alto": 1.81,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-19",
   "previsto": 1.59,
   "real": 1.29
  },
  {
   "fecha": "2026-11-20",
   "previsto": 1.89,
   "real": 1.68
  },
  {
   "fecha": "2026-11-21",
   "previsto": 1.42,
   "real": 1.47
  },
  {
   "fecha": "2026-11-22",
   "previsto": 1.41,
   "real": 1.35
  },
  {
   "fecha": "2026-11-23",
   "previsto": 1.46,
   "real": 1.33
  },
  {
   "fecha": "2026-11-24",
   "previsto": 1.4,
   "real": 1.71
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-19",
    "previsto": 1.59,
    "real": 1.29
   },
   {
    "fecha": "2026-11-20",
    "previsto": 1.89,
    "real": 1.68
   },
   {
    "fecha": "2026-11-21",
    "previsto": 1.42,
    "real": 1.47
   },
   {
    "fecha": "2026-11-22",
    "previsto": 1.41,
    "real": 1.35
   },
   {
    "fecha": "2026-11-23",
    "previsto": 1.46,
    "real": 1.33
   },
   {
    "fecha": "2026-11-24",
    "previsto": 1.4,
    "real": 1.71
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-11-19",
    "previsto": 1.59,
    "real": 1.46
   },
   {
    "fecha": "2026-11-20",
    "previsto": 1.89,
    "real": 1.68
   },
   {
    "fecha": "2026-11-22",
    "previsto": 1.43,
    "real": 1.35
   },
   {
    "fecha": "2026-11-23",
    "previsto": 1.82,
    "real": 1.33
   },
   {
    "fecha": "2026-11-24",
    "previsto": 1.21,
    "real": 1.71
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-11-19",
    "previsto": 1.41,
    "real": 1.46
   },
   {
    "fecha": "2026-11-20",
    "previsto": 1.73,
    "real": 1.68
   },
   {
    "fecha": "2026-11-23",
    "previsto": 1.86,
    "real": 1.33
   },
   {
    "fecha": "2026-11-24",
    "previsto": 1.29,
    "real": 1.71
   },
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
   }
  ],
  "4": [
   {
    "fecha": "2026-11-24",
    "previsto": 1.22,
    "real": 1.57
   },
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
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 56,
    "picos": 25,
    "sesgo": 0.43,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 82,
    "picos": 39,
    "sesgo": 0.26,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 39,
    "picos": 15,
    "sesgo": 0.07,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 7,
    "picos": 4,
    "sesgo": 0.12,
    "pocos": true
   },
   {
    "desde": 2.5,
    "hasta": null,
    "casos": 7,
    "picos": 3,
    "sesgo": -0.46,
    "pocos": true
   }
  ],
  "total_picos": 64,
  "pocos_picos": 5,
  "max_previsto": 3.8,
  "max_previsto_pico": "2026-12-02T19:19"
 },
 "ina_prono": {
  "emitido": "2026-12-02T09:00",
  "hasta": "2026-12-06T09:00",
  "pico": 3.86,
  "hora": "2026-12-03T01:00",
  "alto": 4.24,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-02T23:29",
   "altura": 3.01,
   "va": "quieta"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-03T23:00",
    "t_mod": "2026-12-03T20:00",
    "altura": 0.75,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 0,
    "n": 59,
    "rango": [
     0.68,
     1.03
    ],
    "mas_bajo": 0.56,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-04T13:00",
    "t_mod": "2026-12-04T10:00",
    "altura": 0.4,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 7,
    "n": 45,
    "rango": [
     0.44,
     0.69
    ],
    "mas_bajo": 0.25,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-04T20:00",
    "t_mod": "2026-12-04T17:00",
    "altura": -0.19,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 100,
    "n": 45,
    "rango": [
     -0.15,
     0.1
    ],
    "mas_bajo": -0.34,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-05T13:00",
    "t_mod": "2026-12-05T10:00",
    "altura": 0.48,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 3,
    "n": 33,
    "rango": [
     0.49,
     0.86
    ],
    "mas_bajo": 0.39,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-05T22:00",
    "t_mod": "2026-12-05T19:00",
    "altura": 0.2,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 48,
    "n": 33,
    "rango": [
     0.21,
     0.58
    ],
    "mas_bajo": 0.11,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-06T13:00",
    "t_mod": "2026-12-06T10:00",
    "altura": 0.54,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "ancla": null,
    "chance": 22,
    "n": 9,
    "rango": [
     0.31,
     0.8
    ],
    "mas_bajo": 0.29,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 59,
     "promedio": 0.11,
     "bajo_mas": 11,
     "peor": -0.19,
     "peor_fecha": "2026-11-24T02:45"
    },
    "2": {
     "n": 45,
     "promedio": 0.17,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 33,
     "promedio": 0.21,
     "bajo_mas": 3,
     "peor": -0.09,
     "peor_fecha": "2026-11-17T18:45"
    },
    "4": {
     "n": 9,
     "promedio": 0.07,
     "bajo_mas": 3,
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
    "mediana": 2.8,
    "n": 137,
    "aplicada": 3.0,
    "mas_tarde": 123
   },
   "subida": {
    "mediana": 5.0,
    "n": 79,
    "aplicada": 5.0
   },
   "medidas": 82,
   "bajo_ref": 9,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-02",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 63
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 48,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
