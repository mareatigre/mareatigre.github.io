// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-23T16:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-23T14:45",
  "altura": 0.82,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-23T04:45",
  "altura": 1.44,
  "lecturas": 15
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-23T07:35",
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
  "Alturas SHN": "2026-12-23T16:00",
  "Modelo SHN": "2026-12-23T16:00",
  "Ríos INA": "2026-12-23T16:00"
 },
 "modelo": {
  "inicializado": "2026-12-23T03:00",
  "horas": 13.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.89,
  "tendencia": 0.006,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": 19.25000000000004
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-23",
   "hora": "19:00",
   "pico": 1.21,
   "eff": 1.21,
   "fuente": "modelo",
   "plazo_h": 3.0,
   "margen": 0.27,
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
    0.86,
    1.56
   ],
   "ina": {
    "pico": 1.33,
    "hora": "2026-12-23T19:00",
    "alto": 1.59,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-24",
   "hora": "20:00",
   "pico": 1.33,
   "eff": 1.33,
   "fuente": "modelo",
   "plazo_h": 28.0,
   "margen": 0.38,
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
    0.85,
    1.81
   ],
   "ina": {
    "pico": 1.46,
    "hora": "2026-12-24T20:00",
    "alto": 1.72,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-25",
   "hora": "21:00",
   "pico": 1.57,
   "eff": 1.57,
   "fuente": "modelo",
   "plazo_h": 53.0,
   "margen": 0.41,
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
    1.05,
    2.09
   ],
   "ina": {
    "pico": 1.69,
    "hora": "2026-12-25T21:00",
    "alto": 1.95,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-26",
   "hora": "22:00",
   "pico": 1.38,
   "eff": 1.38,
   "fuente": "modelo",
   "plazo_h": 78.0,
   "margen": 0.47,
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
    0.78,
    1.98
   ],
   "ina": {
    "pico": 1.55,
    "hora": "2026-12-26T22:00",
    "alto": 1.81,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-27",
   "hora": "00:00",
   "pico": 1.25,
   "eff": 1.25,
   "fuente": "modelo",
   "plazo_h": 80.0,
   "margen": 0.47,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 1,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    0.64,
    1.86
   ],
   "ina": {
    "pico": 1.55,
    "hora": "2026-12-26T22:00",
    "alto": 1.81,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  }
 ],
 "resultados_plazo": {
  "1": [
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
   }
  ],
  "2": [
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
   }
  ],
  "3": [
   {
    "fecha": "2026-12-09",
    "previsto": 1.56,
    "real": 1.49
   },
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
    "casos": 121,
    "picos": 56,
    "sesgo": 0.25,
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
  "total_picos": 93,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-23T03:00",
  "hasta": "2026-12-27T03:00",
  "pico": 1.69,
  "hora": "2026-12-25T21:00",
  "alto": 1.95,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-23T14:45",
   "altura": 0.82,
   "va": "subiendo"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-23T01:45",
    "altura": 0.64
   }
  ],
  "proximas": [
   {
    "t": "2026-12-23T17:00",
    "t_mod": "2026-12-23T14:00",
    "altura": 0.7,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 87,
    "rango": [
     0.57,
     0.98
    ],
    "mas_bajo": 0.49,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-24T05:00",
    "t_mod": "2026-12-24T02:00",
    "altura": 0.74,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 87,
    "rango": [
     0.61,
     1.02
    ],
    "mas_bajo": 0.53,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-24T17:00",
    "t_mod": "2026-12-24T14:00",
    "altura": 0.54,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 8,
    "n": 87,
    "rango": [
     0.41,
     0.82
    ],
    "mas_bajo": 0.33,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-25T06:00",
    "t_mod": "2026-12-25T03:00",
    "altura": 0.72,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 70,
    "rango": [
     0.63,
     1.0
    ],
    "mas_bajo": 0.49,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-25T18:00",
    "t_mod": "2026-12-25T15:00",
    "altura": 0.78,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 70,
    "rango": [
     0.69,
     1.06
    ],
    "mas_bajo": 0.55,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-26T07:00",
    "t_mod": "2026-12-26T04:00",
    "altura": 0.7,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 52,
    "rango": [
     0.61,
     1.03
    ],
    "mas_bajo": 0.41,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-26T19:00",
    "t_mod": "2026-12-26T16:00",
    "altura": 0.51,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 29,
    "n": 24,
    "rango": [
     0.27,
     0.81
    ],
    "mas_bajo": 0.13,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 87,
     "promedio": 0.09,
     "bajo_mas": 22,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 70,
     "promedio": 0.13,
     "bajo_mas": 11,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 52,
     "promedio": 0.14,
     "bajo_mas": 12,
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
    "mediana": 2.8,
    "n": 209,
    "aplicada": 3.0,
    "mas_tarde": 180
   },
   "subida": {
    "mediana": 5.0,
    "n": 108,
    "aplicada": 5.0
   },
   "medidas": 112,
   "bajo_ref": 14,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-23",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 94
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.1,
   "peor_1d": -0.21,
   "n_1d": 76,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
