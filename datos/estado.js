// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-25T16:00",
 "referencia": "San Fernando",
 "nivel": "alerta",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-25T14:45",
  "altura": 1.13,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-25T08:45",
  "altura": 1.87,
  "lecturas": 15
 },
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2026-12-25T07:35",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2026-12-25T07:35",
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
  "Pronóstico SHN": "2026-12-15T15:00",
  "Avisos SHN": "2026-12-15T15:00",
  "Alturas SHN": "2026-12-25T16:00",
  "Modelo SHN": "2026-12-25T16:00",
  "Ríos INA": "2026-12-25T16:00"
 },
 "modelo": {
  "inicializado": "2026-12-25T09:00",
  "horas": 7.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.89,
  "tendencia": 0.004,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": 25.66666666666729
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-25",
   "hora": "21:30",
   "pico": 2.4,
   "eff": 2.4,
   "fuente": "SHN",
   "plazo_h": 5.5,
   "margen": 0.19,
   "etiqueta": "alerta",
   "evento": "ALERTA comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 50,
    "2.50": 30,
    "2.90": 0
   },
   "rango": [
    2.15,
    2.65
   ],
   "ina": {
    "pico": 1.84,
    "hora": "2026-12-25T21:00",
    "alto": 2.11,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-26",
   "hora": "08:00",
   "pico": 1.57,
   "eff": 1.57,
   "fuente": "modelo",
   "plazo_h": 16.0,
   "margen": 0.33,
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
    1.15,
    1.99
   ],
   "ina": {
    "pico": 1.59,
    "hora": "2026-12-26T08:00",
    "alto": 1.86,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-27",
   "hora": "23:00",
   "pico": 2.23,
   "eff": 2.23,
   "fuente": "modelo",
   "plazo_h": 55.0,
   "margen": 0.4,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 34,
    "2.50": 25,
    "2.90": 5
   },
   "rango": [
    1.72,
    2.74
   ],
   "ina": {
    "pico": 2.38,
    "hora": "2026-12-27T23:00",
    "alto": 2.65,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-28",
   "hora": "00:00",
   "pico": 2.07,
   "eff": 2.07,
   "fuente": "modelo",
   "plazo_h": 56.0,
   "margen": 0.4,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 21,
    "2.50": 14,
    "2.90": 2
   },
   "rango": [
    1.55,
    2.59
   ],
   "ina": {
    "pico": 2.38,
    "hora": "2026-12-27T23:00",
    "alto": 2.65,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-29",
   "hora": "01:00",
   "pico": 1.26,
   "eff": 1.26,
   "fuente": "modelo",
   "plazo_h": 81.0,
   "margen": 0.46,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 1,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    0.67,
    1.85
   ],
   "ina": {
    "pico": 1.46,
    "hora": "2026-12-29T01:00",
    "alto": 1.73,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-12-11",
   "previsto": 2.17,
   "real": 2.16
  },
  {
   "fecha": "2026-12-12",
   "previsto": 1.59,
   "real": 1.68
  },
  {
   "fecha": "2026-12-13",
   "previsto": 1.48,
   "real": 1.66
  },
  {
   "fecha": "2026-12-14",
   "previsto": 1.38,
   "real": 1.5
  },
  {
   "fecha": "2026-12-15",
   "previsto": 1.68,
   "real": 1.83
  },
  {
   "fecha": "2026-12-16",
   "previsto": 1.69,
   "real": 1.89
  },
  {
   "fecha": "2026-12-17",
   "previsto": 1.34,
   "real": 1.51
  },
  {
   "fecha": "2026-12-18",
   "previsto": 1.54,
   "real": 1.82
  },
  {
   "fecha": "2026-12-19",
   "previsto": 1.82,
   "real": 2.15
  },
  {
   "fecha": "2026-12-20",
   "previsto": 1.67,
   "real": 1.75
  },
  {
   "fecha": "2026-12-21",
   "previsto": 1.15,
   "real": 1.63
  },
  {
   "fecha": "2026-12-22",
   "previsto": 1.71,
   "real": 1.53
  },
  {
   "fecha": "2026-12-23",
   "previsto": 1.49,
   "real": 1.49
  },
  {
   "fecha": "2026-12-24",
   "previsto": 1.29,
   "real": 1.86
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-12-11",
    "previsto": 2.17,
    "real": 2.16
   },
   {
    "fecha": "2026-12-12",
    "previsto": 1.59,
    "real": 1.68
   },
   {
    "fecha": "2026-12-13",
    "previsto": 1.48,
    "real": 1.66
   },
   {
    "fecha": "2026-12-14",
    "previsto": 1.38,
    "real": 1.5
   },
   {
    "fecha": "2026-12-15",
    "previsto": 1.68,
    "real": 1.83
   },
   {
    "fecha": "2026-12-16",
    "previsto": 1.69,
    "real": 1.89
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.34,
    "real": 1.51
   },
   {
    "fecha": "2026-12-18",
    "previsto": 1.54,
    "real": 1.82
   },
   {
    "fecha": "2026-12-19",
    "previsto": 1.82,
    "real": 2.15
   },
   {
    "fecha": "2026-12-20",
    "previsto": 1.67,
    "real": 1.75
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.15,
    "real": 1.63
   },
   {
    "fecha": "2026-12-22",
    "previsto": 1.71,
    "real": 1.53
   },
   {
    "fecha": "2026-12-23",
    "previsto": 1.49,
    "real": 1.49
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.29,
    "real": 1.86
   }
  ],
  "2": [
   {
    "fecha": "2026-12-11",
    "previsto": 2.17,
    "real": 2.16
   },
   {
    "fecha": "2026-12-12",
    "previsto": 1.57,
    "real": 1.68
   },
   {
    "fecha": "2026-12-13",
    "previsto": 1.58,
    "real": 1.66
   },
   {
    "fecha": "2026-12-14",
    "previsto": 1.33,
    "real": 1.5
   },
   {
    "fecha": "2026-12-15",
    "previsto": 1.73,
    "real": 1.83
   },
   {
    "fecha": "2026-12-16",
    "previsto": 1.71,
    "real": 1.89
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.3,
    "real": 1.51
   },
   {
    "fecha": "2026-12-18",
    "previsto": 1.73,
    "real": 1.82
   },
   {
    "fecha": "2026-12-19",
    "previsto": 2.15,
    "real": 2.15
   },
   {
    "fecha": "2026-12-20",
    "previsto": 1.83,
    "real": 1.75
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.2,
    "real": 1.63
   },
   {
    "fecha": "2026-12-22",
    "previsto": 1.45,
    "real": 1.53
   },
   {
    "fecha": "2026-12-23",
    "previsto": 1.89,
    "real": 1.49
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.33,
    "real": 1.86
   }
  ],
  "3": [
   {
    "fecha": "2026-12-12",
    "previsto": 1.57,
    "real": 1.68
   },
   {
    "fecha": "2026-12-13",
    "previsto": 1.81,
    "real": 1.66
   },
   {
    "fecha": "2026-12-14",
    "previsto": 1.44,
    "real": 1.5
   },
   {
    "fecha": "2026-12-15",
    "previsto": 1.8,
    "real": 1.83
   },
   {
    "fecha": "2026-12-16",
    "previsto": 1.73,
    "real": 1.89
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.38,
    "real": 1.51
   },
   {
    "fecha": "2026-12-18",
    "previsto": 1.31,
    "real": 1.82
   },
   {
    "fecha": "2026-12-19",
    "previsto": 2.23,
    "real": 2.15
   },
   {
    "fecha": "2026-12-20",
    "previsto": 1.85,
    "real": 1.75
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.23,
    "real": 1.63
   },
   {
    "fecha": "2026-12-22",
    "previsto": 1.69,
    "real": 1.53
   },
   {
    "fecha": "2026-12-23",
    "previsto": 1.4,
    "real": 1.49
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.35,
    "real": 1.86
   }
  ],
  "4": [
   {
    "fecha": "2026-12-14",
    "previsto": 1.33,
    "real": 1.34
   },
   {
    "fecha": "2026-12-15",
    "previsto": 1.69,
    "real": 1.49
   },
   {
    "fecha": "2026-12-18",
    "previsto": 1.68,
    "real": 1.82
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.07,
    "real": 1.63
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.34,
    "real": 1.86
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 65,
    "picos": 31,
    "sesgo": 0.43,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 132,
    "picos": 60,
    "sesgo": 0.26,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 68,
    "picos": 28,
    "sesgo": 0.07,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 10,
    "picos": 6,
    "sesgo": 0.04,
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
  "total_picos": 97,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-25T03:00",
  "hasta": "2026-12-29T03:00",
  "pico": 2.38,
  "hora": "2026-12-27T23:00",
  "alto": 2.65,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-25T14:45",
   "altura": 1.13,
   "va": "bajando"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-25T03:45",
    "altura": 0.73
   }
  ],
  "proximas": [
   {
    "t": "2026-12-25T17:00",
    "t_mod": "2026-12-25T15:00",
    "altura": 0.75,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 91,
    "rango": [
     0.61,
     1.03
    ],
    "mas_bajo": 0.54,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-26T04:00",
    "t_mod": "2026-12-26T02:00",
    "altura": 1.05,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 91,
    "rango": [
     0.91,
     1.33
    ],
    "mas_bajo": 0.84,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-26T18:00",
    "t_mod": "2026-12-26T16:00",
    "altura": 0.7,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 91,
    "rango": [
     0.56,
     0.98
    ],
    "mas_bajo": 0.49,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-27T06:00",
    "t_mod": "2026-12-27T04:00",
    "altura": 0.92,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 74,
    "rango": [
     0.83,
     1.2
    ],
    "mas_bajo": 0.69,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-27T18:00",
    "t_mod": "2026-12-27T16:00",
    "altura": 0.97,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 74,
    "rango": [
     0.88,
     1.25
    ],
    "mas_bajo": 0.74,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-28T19:00",
    "t_mod": "2026-12-28T17:00",
    "altura": 0.33,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 39,
    "n": 56,
    "rango": [
     0.24,
     0.64
    ],
    "mas_bajo": 0.04,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 91,
     "promedio": 0.09,
     "bajo_mas": 24,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 74,
     "promedio": 0.13,
     "bajo_mas": 12,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 56,
     "promedio": 0.13,
     "bajo_mas": 14,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 24,
     "promedio": 0.02,
     "bajo_mas": 11,
     "peor": -0.38,
     "peor_fecha": "2026-12-14T07:45"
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
    "n": 221,
    "aplicada": 2.0,
    "mas_tarde": 191
   },
   "subida": {
    "mediana": 4.5,
    "n": 112,
    "aplicada": 4.5
   },
   "medidas": 116,
   "bajo_ref": 14,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-25",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 98
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.1,
   "peor_1d": -0.21,
   "n_1d": 80,
   "dias": 7
  },
  "se_movio": [
   "la corrección de hora pasó de +3.0 h a +2.0 h"
  ],
  "min_casos": 8
 }
};
