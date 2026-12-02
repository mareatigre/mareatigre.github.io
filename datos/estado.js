// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-02T12:00",
 "referencia": "San Fernando",
 "nivel": "alerta",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-02T11:30",
  "altura": 1.94,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-02T11:30",
  "altura": 1.94,
  "lecturas": 50
 },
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
  "Alturas SHN": true,
  "Modelo SHN": true,
  "Ríos INA": true
 },
 "ultima_lectura": {
  "Pronóstico SHN": "2026-12-01T11:00",
  "Avisos SHN": "2026-12-01T10:00",
  "Alturas SHN": "2026-12-02T12:00",
  "Modelo SHN": "2026-12-02T12:00",
  "Ríos INA": "2026-12-02T12:00"
 },
 "modelo": {
  "inicializado": "2026-12-02T03:00",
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
  "paso": 0.25,
  "cols": [
   3.25,
   3.5,
   3.75,
   4.0
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-02",
   "hora": "23:00",
   "pico": 3.59,
   "eff": 3.59,
   "fuente": "modelo",
   "plazo_h": 11.0,
   "margen": 0.32,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.25": 86,
    "3.50": 61,
    "3.75": 31,
    "4.00": 10
   },
   "rango": [
    3.18,
    4.0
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
   "plazo_h": 14.0,
   "margen": 0.27,
   "etiqueta": "alerta",
   "evento": "ALERTA comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.25": 82,
    "3.50": 50,
    "3.75": 18,
    "4.00": 3
   },
   "rango": [
    3.16,
    3.84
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
   "hora": "02:00",
   "pico": 1.63,
   "eff": 1.63,
   "fuente": "modelo",
   "plazo_h": 38.0,
   "margen": 0.4,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.25": 0,
    "3.50": 0,
    "3.75": 0,
    "4.00": 0
   },
   "rango": [
    1.12,
    2.14
   ],
   "ina": {
    "pico": 1.71,
    "hora": "2026-12-04T03:00",
    "alto": 2.08,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-05",
   "hora": "01:00",
   "pico": 1.13,
   "eff": 1.13,
   "fuente": "modelo",
   "plazo_h": 61.0,
   "margen": 0.41,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.25": 0,
    "3.50": 0,
    "3.75": 0,
    "4.00": 0
   },
   "rango": [
    0.61,
    1.65
   ],
   "ina": {
    "pico": 1.42,
    "hora": "2026-12-05T06:00",
    "alto": 1.79,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-06",
   "hora": "02:00",
   "pico": 1.38,
   "eff": 1.38,
   "fuente": "modelo",
   "plazo_h": 86.0,
   "margen": 0.47,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "3.25": 0,
    "3.50": 0,
    "3.75": 0,
    "4.00": 0
   },
   "rango": [
    0.77,
    1.99
   ],
   "ina": {
    "pico": 0.7,
    "hora": "2026-12-05T20:00",
    "alto": 1.07,
    "borde": false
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
    "casos": 5,
    "picos": 2,
    "sesgo": -0.18,
    "pocos": true
   }
  ],
  "total_picos": 63,
  "pocos_picos": 5,
  "max_previsto": 2.92,
  "max_previsto_pico": "2026-11-25T08:45"
 },
 "ina_prono": {
  "emitido": "2026-12-01T21:00",
  "hasta": "2026-12-05T21:00",
  "pico": 3.69,
  "hora": "2026-12-03T01:00",
  "alto": 4.06,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-02T11:30",
   "altura": 1.94,
   "va": "quieta"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-02T09:15",
    "altura": 0.99
   }
  ],
  "proximas": [
   {
    "t": "2026-12-02T12:00",
    "t_mod": "2026-12-02T09:00",
    "altura": 0.79,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 0,
    "n": 59,
    "rango": [
     0.72,
     1.07
    ],
    "mas_bajo": 0.6,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-03T23:00",
    "t_mod": "2026-12-03T20:00",
    "altura": 0.75,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 45,
    "rango": [
     0.79,
     1.04
    ],
    "mas_bajo": 0.6,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-04T13:00",
    "t_mod": "2026-12-04T10:00",
    "altura": 0.39,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 7,
    "n": 45,
    "rango": [
     0.43,
     0.68
    ],
    "mas_bajo": 0.24,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-04T20:00",
    "t_mod": "2026-12-04T17:00",
    "altura": -0.14,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 100,
    "n": 32,
    "rango": [
     -0.13,
     0.19
    ],
    "mas_bajo": -0.23,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-05T13:00",
    "t_mod": "2026-12-05T10:00",
    "altura": 0.46,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 6,
    "n": 32,
    "rango": [
     0.47,
     0.79
    ],
    "mas_bajo": 0.37,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-05T22:00",
    "t_mod": "2026-12-05T19:00",
    "altura": 0.12,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "ancla": null,
    "chance": 89,
    "n": 9,
    "rango": [
     -0.11,
     0.38
    ],
    "mas_bajo": -0.13,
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
     "n": 32,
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
    "n": 83,
    "promedio": 0.04,
    "bajo_mas": 31,
    "peor": -0.41,
    "peor_fecha": "2026-11-18T20:00"
   },
   "hora": {
    "mediana": 2.8,
    "n": 136,
    "aplicada": 3.0,
    "mas_tarde": 122
   },
   "subida": {
    "mediana": 5.0,
    "n": 76,
    "aplicada": 5.0
   },
   "medidas": 79,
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
   "casos_reales": 62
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
