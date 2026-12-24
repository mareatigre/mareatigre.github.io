// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-24T20:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-24T18:45",
  "altura": 1.86,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-24T18:45",
  "altura": 1.86,
  "lecturas": 19
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-24T19:35",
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
  "Alturas SHN": "2026-12-24T20:00",
  "Modelo SHN": "2026-12-24T20:00",
  "Ríos INA": "2026-12-24T20:00"
 },
 "modelo": {
  "inicializado": "2026-12-24T09:00",
  "horas": 11.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.89,
  "tendencia": 0.007,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": 15.4000000000001
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-24",
   "hora": "19:00",
   "pico": 1.85,
   "eff": 1.85,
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
    1.66,
    2.04
   ],
   "ina": {
    "pico": 1.47,
    "hora": "2026-12-24T20:00",
    "alto": 1.73,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-25",
   "hora": "21:00",
   "pico": 1.59,
   "eff": 1.59,
   "fuente": "modelo",
   "plazo_h": 25.0,
   "margen": 0.36,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 1,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    1.13,
    2.05
   ],
   "ina": {
    "pico": 1.74,
    "hora": "2026-12-25T21:00",
    "alto": 1.99,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-26",
   "hora": "07:00",
   "pico": 1.6,
   "eff": 1.6,
   "fuente": "modelo",
   "plazo_h": 35.0,
   "margen": 0.38,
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
    1.11,
    2.09
   ],
   "ina": {
    "pico": 1.62,
    "hora": "2026-12-26T08:00",
    "alto": 1.88,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-27",
   "hora": "22:00",
   "pico": 2.15,
   "eff": 2.15,
   "fuente": "modelo",
   "plazo_h": 74.0,
   "margen": 0.45,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 29,
    "2.50": 22,
    "2.90": 5
   },
   "rango": [
    1.58,
    2.72
   ],
   "ina": {
    "pico": 2.26,
    "hora": "2026-12-27T23:00",
    "alto": 2.52,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-28",
   "hora": "00:00",
   "pico": 1.94,
   "eff": 1.94,
   "fuente": "modelo",
   "plazo_h": 76.0,
   "margen": 0.45,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 16,
    "2.50": 11,
    "2.90": 2
   },
   "rango": [
    1.36,
    2.52
   ],
   "ina": {
    "pico": 2.26,
    "hora": "2026-12-27T23:00",
    "alto": 2.52,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-12-10",
   "previsto": 2.41,
   "real": 1.91
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-12-10",
    "previsto": 2.41,
    "real": 1.91
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-12-10",
    "previsto": 1.71,
    "real": 1.91
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-12-10",
    "previsto": 1.28,
    "real": 1.2
   },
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
    "casos": 127,
    "picos": 58,
    "sesgo": 0.24,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 67,
    "picos": 27,
    "sesgo": 0.06,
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
  "total_picos": 95,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-24T09:00",
  "hasta": "2026-12-28T09:00",
  "pico": 2.26,
  "hora": "2026-12-27T23:00",
  "alto": 2.52,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-24T18:45",
   "altura": 1.86,
   "va": "subiendo"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-24T03:45",
    "altura": 0.59
   },
   {
    "t": "2026-12-24T14:45",
    "altura": 0.77
   }
  ],
  "proximas": [
   {
    "t": "2026-12-25T05:00",
    "t_mod": "2026-12-25T03:00",
    "altura": 0.7,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 90,
    "rango": [
     0.56,
     0.98
    ],
    "mas_bajo": 0.49,
    "en_curso": false,
    "bajo_ref": false
   },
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
    "n": 90,
    "rango": [
     0.61,
     1.03
    ],
    "mas_bajo": 0.54,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-26T05:00",
    "t_mod": "2026-12-26T03:00",
    "altura": 0.87,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 73,
    "rango": [
     0.78,
     1.15
    ],
    "mas_bajo": 0.64,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-26T18:00",
    "t_mod": "2026-12-26T16:00",
    "altura": 0.67,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 73,
    "rango": [
     0.58,
     0.95
    ],
    "mas_bajo": 0.44,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-27T04:00",
    "t_mod": "2026-12-27T02:00",
    "altura": 1.02,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 55,
    "rango": [
     0.93,
     1.33
    ],
    "mas_bajo": 0.73,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-27T18:00",
    "t_mod": "2026-12-27T16:00",
    "altura": 1.05,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 55,
    "rango": [
     0.96,
     1.36
    ],
    "mas_bajo": 0.76,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 90,
     "promedio": 0.09,
     "bajo_mas": 24,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 73,
     "promedio": 0.13,
     "bajo_mas": 12,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 55,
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
    "mediana": 2.2,
    "n": 218,
    "aplicada": 2.0,
    "mas_tarde": 188
   },
   "subida": {
    "mediana": 4.5,
    "n": 110,
    "aplicada": 4.5
   },
   "medidas": 115,
   "bajo_ref": 14,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-24",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 97
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.1,
   "peor_1d": -0.21,
   "n_1d": 78,
   "dias": 7
  },
  "se_movio": [
   "la corrección de hora pasó de +3.0 h a +2.0 h"
  ],
  "min_casos": 8
 }
};
