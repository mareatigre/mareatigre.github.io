// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-21T14:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-21T12:45",
  "altura": 0.89,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-21T04:45",
  "altura": 1.63,
  "lecturas": 13
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-21T07:35",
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
  "Alturas SHN": "2026-12-21T14:00",
  "Modelo SHN": "2026-12-21T14:00",
  "Ríos INA": "2026-12-21T14:00"
 },
 "modelo": {
  "inicializado": "2026-12-21T03:00",
  "horas": 11.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.86,
  "tendencia": -0.004,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-21",
   "hora": "17:00",
   "pico": 1.83,
   "eff": 1.83,
   "fuente": "SHN",
   "plazo_h": 3.0,
   "margen": 0.17,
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
    1.61,
    2.05
   ],
   "ina": {
    "pico": 1.44,
    "hora": "2026-12-21T18:00",
    "alto": 1.71,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-22",
   "hora": "06:00",
   "pico": 1.68,
   "eff": 1.68,
   "fuente": "modelo",
   "plazo_h": 16.0,
   "margen": 0.35,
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
    1.24,
    2.12
   ],
   "ina": {
    "pico": 1.8,
    "hora": "2026-12-22T06:00",
    "alto": 2.06,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-23",
   "hora": "07:00",
   "pico": 1.52,
   "eff": 1.52,
   "fuente": "modelo",
   "plazo_h": 41.0,
   "margen": 0.4,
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
    1.0,
    2.04
   ],
   "ina": {
    "pico": 1.91,
    "hora": "2026-12-23T07:00",
    "alto": 2.17,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-24",
   "hora": "20:00",
   "pico": 1.45,
   "eff": 1.45,
   "fuente": "modelo",
   "plazo_h": 78.0,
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
    0.86,
    2.04
   ],
   "ina": {
    "pico": 1.47,
    "hora": "2026-12-24T21:00",
    "alto": 1.74,
    "borde": true
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-25",
   "hora": "00:00",
   "pico": 1.12,
   "eff": 1.12,
   "fuente": "modelo",
   "plazo_h": 82.0,
   "margen": 0.47,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 0,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    0.51,
    1.73
   ],
   "ina": {
    "pico": 1.47,
    "hora": "2026-12-24T21:00",
    "alto": 1.74,
    "borde": true
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  }
 ],
 "resultados_plazo": {
  "1": [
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
   }
  ],
  "2": [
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
   }
  ],
  "3": [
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
   },
   {
    "fecha": "2026-12-18",
    "previsto": 1.68,
    "real": 1.82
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
    "casos": 114,
    "picos": 53,
    "sesgo": 0.25,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 62,
    "picos": 25,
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
  "total_picos": 89,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-20T21:00",
  "hasta": "2026-12-24T21:00",
  "pico": 1.91,
  "hora": "2026-12-23T07:00",
  "alto": 2.17,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-21T12:45",
   "altura": 0.89,
   "va": "bajando"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-21T14:00",
    "t_mod": "2026-12-21T11:00",
    "altura": 0.92,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 83,
    "rango": [
     0.79,
     1.2
    ],
    "mas_bajo": 0.71,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-22T02:00",
    "t_mod": "2026-12-21T23:00",
    "altura": 0.81,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 83,
    "rango": [
     0.68,
     1.09
    ],
    "mas_bajo": 0.6,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-22T15:00",
    "t_mod": "2026-12-22T15:00",
    "altura": 0.74,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 2,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 66,
    "rango": [
     0.66,
     1.02
    ],
    "mas_bajo": 0.56,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-23T04:00",
    "t_mod": "2026-12-23T01:00",
    "altura": 0.74,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 66,
    "rango": [
     0.66,
     1.02
    ],
    "mas_bajo": 0.56,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-23T16:00",
    "t_mod": "2026-12-23T13:00",
    "altura": 0.83,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 66,
    "rango": [
     0.75,
     1.11
    ],
    "mas_bajo": 0.65,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-23T16:00",
    "t_mod": "2026-12-23T16:00",
    "altura": 0.83,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 3,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 48,
    "rango": [
     0.74,
     1.18
    ],
    "mas_bajo": 0.54,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-24T05:00",
    "t_mod": "2026-12-24T02:00",
    "altura": 0.72,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 48,
    "rango": [
     0.63,
     1.07
    ],
    "mas_bajo": 0.43,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-24T17:00",
    "t_mod": "2026-12-24T14:00",
    "altura": 0.62,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 2,
    "n": 48,
    "rango": [
     0.53,
     0.97
    ],
    "mas_bajo": 0.33,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 83,
     "promedio": 0.1,
     "bajo_mas": 19,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 66,
     "promedio": 0.14,
     "bajo_mas": 9,
     "peor": -0.18,
     "peor_fecha": "2026-12-13T19:45"
    },
    "3": {
     "n": 48,
     "promedio": 0.15,
     "bajo_mas": 10,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 21,
     "promedio": 0.04,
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
    "n": 197,
    "aplicada": 3.0,
    "mas_tarde": 171
   },
   "subida": {
    "mediana": 5.0,
    "n": 104,
    "aplicada": 5.0
   },
   "medidas": 108,
   "bajo_ref": 14,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-20",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 90
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.1,
   "peor_1d": -0.21,
   "n_1d": 73,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
