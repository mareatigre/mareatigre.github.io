// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-28T14:00",
 "referencia": "San Fernando",
 "nivel": "posible",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-28T12:45",
  "altura": 1.03,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-28T00:45",
  "altura": 2.16,
  "lecturas": 13
 },
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2026-12-27T19:35",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2026-12-28T07:35",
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
  "Alturas SHN": "2026-12-28T14:00",
  "Modelo SHN": "2026-12-28T14:00",
  "Ríos INA": "2026-12-28T14:00"
 },
 "modelo": {
  "inicializado": "2026-12-28T03:00",
  "horas": 11.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.89,
  "tendencia": 0.003,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": 38.50000000000093
 },
 "escalera": {
  "centro": 3.3,
  "paso": 0.4,
  "cols": [
   2.9,
   3.3,
   3.7,
   4.1
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-28",
   "hora": "23:00",
   "pico": 1.16,
   "eff": 1.16,
   "fuente": "modelo",
   "plazo_h": 9.0,
   "margen": 0.31,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.90": 0,
    "3.30": 0,
    "3.70": 0,
    "4.10": 0
   },
   "rango": [
    0.76,
    1.56
   ],
   "ina": {
    "pico": 1.51,
    "hora": "2026-12-29T00:00",
    "alto": 1.81,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-29",
   "hora": "00:00",
   "pico": 1.5,
   "eff": 1.5,
   "fuente": "SHN",
   "plazo_h": 10.0,
   "margen": 0.23,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.90": 0,
    "3.30": 0,
    "3.70": 0,
    "4.10": 0
   },
   "rango": [
    1.21,
    1.79
   ],
   "ina": {
    "pico": 1.51,
    "hora": "2026-12-29T00:00",
    "alto": 1.81,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-30",
   "hora": "23:00",
   "pico": 3.04,
   "eff": 3.04,
   "fuente": "modelo",
   "plazo_h": 57.0,
   "margen": 0.41,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.90": 63,
    "3.30": 26,
    "3.70": 5,
    "4.10": 0
   },
   "rango": [
    2.52,
    3.56
   ],
   "ina": {
    "pico": 3.82,
    "hora": "2026-12-31T01:00",
    "alto": 4.12,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-31",
   "hora": "01:00",
   "pico": 3.31,
   "eff": 3.31,
   "fuente": "modelo",
   "plazo_h": 59.0,
   "margen": 0.41,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.90": 84,
    "3.30": 51,
    "3.70": 17,
    "4.10": 3
   },
   "rango": [
    2.79,
    3.83
   ],
   "ina": {
    "pico": 3.82,
    "hora": "2026-12-31T01:00",
    "alto": 4.12,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-01",
   "hora": "02:00",
   "pico": 1.69,
   "eff": 1.69,
   "fuente": "modelo",
   "plazo_h": 84.0,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.90": 1,
    "3.30": 0,
    "3.70": 0,
    "4.10": 0
   },
   "rango": [
    1.08,
    2.3
   ],
   "ina": {
    "pico": 0.94,
    "hora": "2026-12-31T21:00",
    "alto": 1.24,
    "borde": true
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-25",
   "previsto": 1.63,
   "real": 2.07
  },
  {
   "fecha": "2026-12-26",
   "previsto": 1.32,
   "real": 1.92
  },
  {
   "fecha": "2026-12-27",
   "previsto": 2.21,
   "real": 2.57
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.63,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.32,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.21,
    "real": 2.57
   }
  ],
  "2": [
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
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.57,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.36,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.28,
    "real": 2.57
   }
  ],
  "3": [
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
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.68,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.37,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.14,
    "real": 2.57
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
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.72,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.38,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.11,
    "real": 2.57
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
    "casos": 135,
    "picos": 62,
    "sesgo": 0.26,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 76,
    "picos": 32,
    "sesgo": 0.1,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 14,
    "picos": 8,
    "sesgo": 0.11,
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
  "total_picos": 102,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-27T21:00",
  "hasta": "2026-12-31T21:00",
  "pico": 3.82,
  "hora": "2026-12-31T01:00",
  "alto": 4.12,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-28T12:45",
   "altura": 1.03,
   "va": "bajando"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-28T19:00",
    "t_mod": "2026-12-28T17:00",
    "altura": 0.36,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 41,
    "n": 96,
    "rango": [
     0.22,
     0.65
    ],
    "mas_bajo": 0.15,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-29T15:00",
    "t_mod": "2026-12-29T13:00",
    "altura": -0.09,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 99,
    "n": 96,
    "rango": [
     -0.23,
     0.2
    ],
    "mas_bajo": -0.3,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-30T10:00",
    "t_mod": "2026-12-30T08:00",
    "altura": 0.71,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 79,
    "rango": [
     0.62,
     1.0
    ],
    "mas_bajo": 0.48,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-31T22:00",
    "t_mod": "2026-12-31T20:00",
    "altura": 0.69,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 8,
    "n": 24,
    "rango": [
     0.45,
     0.99
    ],
    "mas_bajo": 0.31,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 96,
     "promedio": 0.09,
     "bajo_mas": 26,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 79,
     "promedio": 0.14,
     "bajo_mas": 12,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 61,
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
    "n": 236,
    "aplicada": 2.0,
    "mas_tarde": 203
   },
   "subida": {
    "mediana": 4.0,
    "n": 117,
    "aplicada": 4.0
   },
   "medidas": 121,
   "bajo_ref": 14,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-27",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 103
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.09,
   "peor_1d": -0.21,
   "n_1d": 84,
   "dias": 7
  },
  "se_movio": [
   "la corrección de hora pasó de +3.0 h a +2.0 h"
  ],
  "min_casos": 8
 }
};
