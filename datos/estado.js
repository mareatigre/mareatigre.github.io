// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-22T15:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-22T13:45",
  "altura": 0.62,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-22T05:45",
  "altura": 1.53,
  "lecturas": 14
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-22T07:35",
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
  "Alturas SHN": "2026-12-22T15:00",
  "Modelo SHN": "2026-12-22T15:00",
  "Ríos INA": "2026-12-22T15:00"
 },
 "modelo": {
  "inicializado": "2026-12-22T09:00",
  "horas": 6.0,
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
   "fecha": "2026-12-22",
   "hora": "18:00",
   "pico": 1.0,
   "eff": 1.0,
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
    0.78,
    1.22
   ],
   "ina": {
    "pico": 1.12,
    "hora": "2026-12-22T19:00",
    "alto": 1.38,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-23",
   "hora": "06:00",
   "pico": 1.42,
   "eff": 1.42,
   "fuente": "modelo",
   "plazo_h": 15.0,
   "margen": 0.31,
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
    1.02,
    1.82
   ],
   "ina": {
    "pico": 1.54,
    "hora": "2026-12-23T06:00",
    "alto": 1.8,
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
   "plazo_h": 53.0,
   "margen": 0.4,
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
    0.81,
    1.85
   ],
   "ina": {
    "pico": 1.37,
    "hora": "2026-12-24T20:00",
    "alto": 1.63,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-25",
   "hora": "20:00",
   "pico": 1.68,
   "eff": 1.68,
   "fuente": "modelo",
   "plazo_h": 77.0,
   "margen": 0.44,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 5,
    "2.50": 3,
    "2.90": 0
   },
   "rango": [
    1.11,
    2.25
   ],
   "ina": {
    "pico": 1.72,
    "hora": "2026-12-25T21:00",
    "alto": 1.97,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-26",
   "hora": "07:00",
   "pico": 1.82,
   "eff": 1.82,
   "fuente": "modelo",
   "plazo_h": 88.0,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 11,
    "2.50": 8,
    "2.90": 1
   },
   "rango": [
    1.21,
    2.43
   ],
   "ina": {
    "pico": 1.29,
    "hora": "2026-12-26T01:00",
    "alto": 1.55,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-21",
   "previsto": 1.15,
   "real": 1.63
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.15,
    "real": 1.63
   }
  ],
  "2": [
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
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.2,
    "real": 1.63
   }
  ],
  "3": [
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
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.23,
    "real": 1.63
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
    "casos": 117,
    "picos": 54,
    "sesgo": 0.24,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 65,
    "picos": 26,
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
  "total_picos": 91,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-22T03:00",
  "hasta": "2026-12-26T03:00",
  "pico": 1.72,
  "hora": "2026-12-25T21:00",
  "alto": 1.97,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-22T13:45",
   "altura": 0.62,
   "va": "bajando"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-22T00:45",
    "altura": 0.63
   }
  ],
  "proximas": [
   {
    "t": "2026-12-22T15:00",
    "t_mod": "2026-12-22T15:00",
    "altura": 0.58,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 1,
    "sin_corr": true,
    "ancla": null,
    "chance": 2,
    "n": 85,
    "rango": [
     0.44,
     0.86
    ],
    "mas_bajo": 0.37,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-23T03:00",
    "t_mod": "2026-12-23T00:00",
    "altura": 0.66,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 85,
    "rango": [
     0.52,
     0.94
    ],
    "mas_bajo": 0.45,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-23T16:00",
    "t_mod": "2026-12-23T13:00",
    "altura": 0.75,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 85,
    "rango": [
     0.61,
     1.03
    ],
    "mas_bajo": 0.54,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-24T05:00",
    "t_mod": "2026-12-24T02:00",
    "altura": 0.7,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 68,
    "rango": [
     0.62,
     0.98
    ],
    "mas_bajo": 0.47,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-24T17:00",
    "t_mod": "2026-12-24T14:00",
    "altura": 0.57,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 3,
    "n": 68,
    "rango": [
     0.49,
     0.85
    ],
    "mas_bajo": 0.34,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-25T06:00",
    "t_mod": "2026-12-25T03:00",
    "altura": 0.8,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 50,
    "rango": [
     0.71,
     1.14
    ],
    "mas_bajo": 0.51,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-25T17:00",
    "t_mod": "2026-12-25T14:00",
    "altura": 0.82,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 50,
    "rango": [
     0.73,
     1.16
    ],
    "mas_bajo": 0.53,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 85,
     "promedio": 0.09,
     "bajo_mas": 21,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 68,
     "promedio": 0.14,
     "bajo_mas": 10,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 50,
     "promedio": 0.14,
     "bajo_mas": 11,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 23,
     "promedio": 0.03,
     "bajo_mas": 10,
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
    "n": 203,
    "aplicada": 3.0,
    "mas_tarde": 177
   },
   "subida": {
    "mediana": 5.0,
    "n": 106,
    "aplicada": 5.0
   },
   "medidas": 110,
   "bajo_ref": 14,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-22",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 92
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.1,
   "peor_1d": -0.21,
   "n_1d": 75,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
