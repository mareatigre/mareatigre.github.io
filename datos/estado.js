// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-17T19:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-17T17:45",
  "altura": 0.45,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-17T01:45",
  "altura": 1.51,
  "lecturas": 18
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-17T13:50",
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
  "Alturas SHN": "2026-12-17T19:00",
  "Modelo SHN": "2026-12-17T19:00",
  "Ríos INA": "2026-12-17T19:00"
 },
 "modelo": {
  "inicializado": "2026-12-17T09:00",
  "horas": 10.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.84,
  "tendencia": -0.006,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-17",
   "hora": "23:00",
   "pico": 0.68,
   "eff": 0.68,
   "fuente": "modelo",
   "plazo_h": 4.0,
   "margen": 0.26,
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
    0.35,
    1.01
   ],
   "ina": {
    "pico": 1.67,
    "hora": "2026-12-18T04:00",
    "alto": 1.96,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-18",
   "hora": "04:00",
   "pico": 1.49,
   "eff": 1.49,
   "fuente": "modelo",
   "plazo_h": 9.0,
   "margen": 0.3,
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
    1.11,
    1.87
   ],
   "ina": {
    "pico": 1.67,
    "hora": "2026-12-18T04:00",
    "alto": 1.96,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-19",
   "hora": "04:00",
   "pico": 1.92,
   "eff": 1.92,
   "fuente": "modelo",
   "plazo_h": 33.0,
   "margen": 0.39,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 11,
    "2.50": 7,
    "2.90": 1
   },
   "rango": [
    1.42,
    2.42
   ],
   "ina": {
    "pico": 2.04,
    "hora": "2026-12-19T04:00",
    "alto": 2.34,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-20",
   "hora": "02:00",
   "pico": 1.79,
   "eff": 1.79,
   "fuente": "modelo",
   "plazo_h": 55.0,
   "margen": 0.41,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 7,
    "2.50": 4,
    "2.90": 0
   },
   "rango": [
    1.26,
    2.32
   ],
   "ina": {
    "pico": 1.89,
    "hora": "2026-12-20T03:00",
    "alto": 2.18,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-21",
   "hora": "05:00",
   "pico": 1.16,
   "eff": 1.16,
   "fuente": "modelo",
   "plazo_h": 82.0,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 0,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    0.55,
    1.77
   ],
   "ina": {
    "pico": 1.3,
    "hora": "2026-12-21T05:00",
    "alto": 1.59,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  }
 ],
 "resultados_plazo": {
  "1": [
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
   }
  ],
  "2": [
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
   }
  ],
  "3": [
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
   }
  ],
  "4": [
   {
    "fecha": "2026-12-07",
    "previsto": 1.93,
    "real": 2.57
   },
   {
    "fecha": "2026-12-14",
    "previsto": 1.33,
    "real": 1.34
   },
   {
    "fecha": "2026-12-15",
    "previsto": 1.69,
    "real": 1.49
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 63,
    "picos": 29,
    "sesgo": 0.42,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 107,
    "picos": 49,
    "sesgo": 0.23,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 56,
    "picos": 22,
    "sesgo": 0.06,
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
  "total_picos": 83,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-17T09:00",
  "hasta": "2026-12-21T09:00",
  "pico": 2.04,
  "hora": "2026-12-19T04:00",
  "alto": 2.34,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-17T17:45",
   "altura": 0.45,
   "va": "bajando"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-17T10:45",
    "altura": 0.69
   }
  ],
  "proximas": [
   {
    "t": "2026-12-17T21:00",
    "t_mod": "2026-12-17T18:00",
    "altura": 0.28,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 54,
    "n": 78,
    "rango": [
     0.15,
     0.56
    ],
    "mas_bajo": 0.07,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-18T09:00",
    "t_mod": "2026-12-18T09:00",
    "altura": 1.06,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 1,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 78,
    "rango": [
     0.93,
     1.34
    ],
    "mas_bajo": 0.85,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-18T22:00",
    "t_mod": "2026-12-18T19:00",
    "altura": 0.67,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 78,
    "rango": [
     0.54,
     0.95
    ],
    "mas_bajo": 0.46,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-19T21:00",
    "t_mod": "2026-12-19T18:00",
    "altura": 1.02,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 62,
    "rango": [
     0.95,
     1.31
    ],
    "mas_bajo": 0.84,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-20T16:00",
    "t_mod": "2026-12-20T16:00",
    "altura": 0.16,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 3,
    "sin_corr": true,
    "ancla": null,
    "chance": 67,
    "n": 45,
    "rango": [
     0.07,
     0.53
    ],
    "mas_bajo": -0.13,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 78,
     "promedio": 0.1,
     "bajo_mas": 18,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 62,
     "promedio": 0.15,
     "bajo_mas": 8,
     "peor": -0.18,
     "peor_fecha": "2026-12-13T19:45"
    },
    "3": {
     "n": 45,
     "promedio": 0.15,
     "bajo_mas": 9,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 19,
     "promedio": 0.03,
     "bajo_mas": 9,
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
    "n": 185,
    "aplicada": 3.0,
    "mas_tarde": 163
   },
   "subida": {
    "mediana": 5.0,
    "n": 98,
    "aplicada": 5.0
   },
   "medidas": 102,
   "bajo_ref": 12,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-17",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 84
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.12,
   "peor_1d": -0.21,
   "n_1d": 68,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
