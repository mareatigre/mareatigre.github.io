// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-02T00:00",
 "referencia": "San Fernando",
 "nivel": "alerta",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-11-30T18:45",
  "altura": 0.5,
  "fresco": false,
  "fuente": "INA"
 },
 "medido_hoy": null,
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2026-12-01T10:22",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2026-12-01T19:46",
  "manual": true
 },
 "fuentes": {
  "Pronóstico SHN": false,
  "Avisos SHN": false,
  "Alturas SHN": false,
  "Modelo SHN": true,
  "Ríos INA": true
 },
 "ultima_lectura": {
  "Pronóstico SHN": "2026-12-01T11:00",
  "Avisos SHN": "2026-12-01T10:00",
  "Alturas SHN": "2026-11-30T19:00",
  "Modelo SHN": "2026-12-02T00:00",
  "Ríos INA": "2026-12-02T00:00"
 },
 "modelo": {
  "inicializado": "2026-12-01T15:00",
  "horas": 9.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.95,
  "tendencia": 0.0,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": {
  "centro": 3.5,
  "paso": 0.35,
  "cols": [
   3.15,
   3.5,
   3.85,
   4.2
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-01",
   "hora": "23:00",
   "pico": 1.25,
   "eff": 1.25,
   "fuente": "modelo",
   "plazo_h": 0.0,
   "margen": 0.22,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "3.15": 0,
    "3.50": 0,
    "3.85": 0,
    "4.20": 0
   },
   "rango": [
    0.97,
    1.53
   ],
   "ina": {
    "pico": 1.87,
    "hora": "2026-12-02T03:00",
    "alto": 2.23,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-02",
   "hora": "23:00",
   "pico": 3.73,
   "eff": 3.73,
   "fuente": "modelo",
   "plazo_h": 23.0,
   "margen": 0.37,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.15": 94,
    "3.50": 73,
    "3.85": 37,
    "4.20": 10
   },
   "rango": [
    3.26,
    4.2
   ],
   "ina": {
    "pico": 3.69,
    "hora": "2026-12-03T01:00",
    "alto": 4.06,
    "borde": false
   },
   "fuera_exp": true
  },
  {
   "fecha": "2026-12-03",
   "hora": "02:00",
   "pico": 3.5,
   "eff": 3.5,
   "fuente": "SHN",
   "plazo_h": 26.0,
   "margen": 0.36,
   "etiqueta": "alerta",
   "evento": "ALERTA comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.15": 84,
    "3.50": 50,
    "3.85": 16,
    "4.20": 3
   },
   "rango": [
    3.04,
    3.96
   ],
   "ina": {
    "pico": 3.69,
    "hora": "2026-12-03T01:00",
    "alto": 4.06,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-04",
   "hora": "00:00",
   "pico": 1.61,
   "eff": 1.61,
   "fuente": "modelo",
   "plazo_h": 48.0,
   "margen": 0.4,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "3.15": 0,
    "3.50": 0,
    "3.85": 0,
    "4.20": 0
   },
   "rango": [
    1.09,
    2.13
   ],
   "ina": {
    "pico": 1.67,
    "hora": "2026-12-04T04:00",
    "alto": 2.03,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-05",
   "hora": "01:00",
   "pico": 1.27,
   "eff": 1.27,
   "fuente": "modelo",
   "plazo_h": 73.0,
   "margen": 0.44,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "3.15": 0,
    "3.50": 0,
    "3.85": 0,
    "4.20": 0
   },
   "rango": [
    0.71,
    1.83
   ],
   "ina": {
    "pico": 1.53,
    "hora": "2026-12-05T03:00",
    "alto": 1.89,
    "borde": true
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-18",
   "previsto": 1.37,
   "real": 1.74
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-18",
    "previsto": 1.37,
    "real": 1.74
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-11-18",
    "previsto": 1.39,
    "real": 1.74
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-11-18",
    "previsto": 1.31,
    "real": 1.74
   },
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
    "casos": 81,
    "picos": 38,
    "sesgo": 0.26,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 37,
    "picos": 14,
    "sesgo": 0.05,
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
    "casos": 5,
    "picos": 2,
    "sesgo": -0.18,
    "pocos": true
   }
  ],
  "total_picos": 62,
  "pocos_picos": 5,
  "max_previsto": 2.92,
  "max_previsto_pico": "2026-11-25T08:45"
 },
 "ina_prono": {
  "emitido": "2026-12-01T03:00",
  "hasta": "2026-12-05T03:00",
  "pico": 3.69,
  "hora": "2026-12-03T01:00",
  "alto": 4.06,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-01T06:45",
   "altura": 1.2,
   "va": "bajando"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-01T21:30",
    "altura": 0.35,
    "fuente": "SHN",
    "corr_h": 0.0,
    "plazo": 0,
    "ancla": null,
    "chance": 55,
    "n": 82,
    "rango": [
     0.2,
     0.59
    ],
    "mas_bajo": -0.06,
    "en_curso": true,
    "bajo_ref": true
   },
   {
    "t": "2026-12-02T11:00",
    "t_mod": "2026-12-02T08:00",
    "altura": 0.74,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 0,
    "n": 58,
    "rango": [
     0.66,
     1.02
    ],
    "mas_bajo": 0.55,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-03T12:00",
    "t_mod": "2026-12-03T09:00",
    "altura": 1.71,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 44,
    "rango": [
     1.75,
     1.99
    ],
    "mas_bajo": 1.56,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-03T21:00",
    "t_mod": "2026-12-03T18:00",
    "altura": 0.69,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 44,
    "rango": [
     0.73,
     0.97
    ],
    "mas_bajo": 0.54,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-04T12:00",
    "t_mod": "2026-12-04T09:00",
    "altura": 0.36,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 16,
    "n": 31,
    "rango": [
     0.37,
     0.69
    ],
    "mas_bajo": 0.27,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-04T20:00",
    "t_mod": "2026-12-04T17:00",
    "altura": -0.22,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 100,
    "n": 31,
    "rango": [
     -0.21,
     0.11
    ],
    "mas_bajo": -0.31,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-05T12:00",
    "t_mod": "2026-12-05T09:00",
    "altura": 0.57,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "ancla": null,
    "chance": 22,
    "n": 9,
    "rango": [
     0.34,
     0.83
    ],
    "mas_bajo": 0.32,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 58,
     "promedio": 0.11,
     "bajo_mas": 11,
     "peor": -0.19,
     "peor_fecha": "2026-11-24T02:45"
    },
    "2": {
     "n": 44,
     "promedio": 0.16,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 31,
     "promedio": 0.19,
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
    "n": 82,
    "promedio": 0.03,
    "bajo_mas": 31,
    "peor": -0.41,
    "peor_fecha": "2026-11-18T20:00"
   },
   "hora": {
    "mediana": 2.8,
    "n": 133,
    "aplicada": 3.0,
    "mas_tarde": 119
   },
   "subida": {
    "mediana": 5.0,
    "n": 76,
    "aplicada": 5.0
   },
   "medidas": 78,
   "bajo_ref": 9,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-11-30",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 61
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 47,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
