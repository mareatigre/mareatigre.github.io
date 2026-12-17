// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-17T13:50",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-17T12:45",
  "altura": 0.77,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-17T01:45",
  "altura": 1.51,
  "lecturas": 13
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
  "Alturas SHN": "2026-12-17T13:50",
  "Modelo SHN": "2026-12-17T13:50",
  "Ríos INA": "2026-12-17T13:50"
 },
 "modelo": {
  "inicializado": "2026-12-17T03:00",
  "horas": 10.8,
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
   "pico": 0.73,
   "eff": 0.73,
   "fuente": "modelo",
   "plazo_h": 9.2,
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
    0.34,
    1.12
   ],
   "ina": {
    "pico": 1.73,
    "hora": "2026-12-18T05:00",
    "alto": 2.02,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-18",
   "hora": "05:00",
   "pico": 1.45,
   "eff": 1.45,
   "fuente": "modelo",
   "plazo_h": 15.2,
   "margen": 0.34,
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
    1.01,
    1.89
   ],
   "ina": {
    "pico": 1.73,
    "hora": "2026-12-18T05:00",
    "alto": 2.02,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-19",
   "hora": "03:00",
   "pico": 2.13,
   "eff": 2.13,
   "fuente": "modelo",
   "plazo_h": 37.2,
   "margen": 0.4,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 25,
    "2.50": 18,
    "2.90": 3
   },
   "rango": [
    1.62,
    2.64
   ],
   "ina": {
    "pico": 2.26,
    "hora": "2026-12-19T03:00",
    "alto": 2.55,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-20",
   "hora": "03:00",
   "pico": 1.82,
   "eff": 1.82,
   "fuente": "modelo",
   "plazo_h": 61.2,
   "margen": 0.42,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 8,
    "2.50": 5,
    "2.90": 0
   },
   "rango": [
    1.29,
    2.35
   ],
   "ina": {
    "pico": 1.94,
    "hora": "2026-12-20T03:00",
    "alto": 2.23,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-21",
   "hora": "03:00",
   "pico": 0.95,
   "eff": 0.95,
   "fuente": "modelo",
   "plazo_h": 85.2,
   "margen": 0.49,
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
    0.32,
    1.58
   ],
   "ina": {
    "pico": 0.16,
    "hora": "2026-12-20T21:00",
    "alto": 0.45,
    "borde": true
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
    "casos": 62,
    "picos": 28,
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
  "total_picos": 82,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-16T21:00",
  "hasta": "2026-12-20T21:00",
  "pico": 2.26,
  "hora": "2026-12-19T03:00",
  "alto": 2.55,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-17T12:45",
   "altura": 0.77,
   "va": "subiendo"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-17T14:00",
    "t_mod": "2026-12-17T11:00",
    "altura": 0.44,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 19,
    "n": 77,
    "rango": [
     0.31,
     0.72
    ],
    "mas_bajo": 0.23,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-17T21:00",
    "t_mod": "2026-12-17T18:00",
    "altura": 0.31,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 48,
    "n": 77,
    "rango": [
     0.18,
     0.59
    ],
    "mas_bajo": 0.1,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-18T22:00",
    "t_mod": "2026-12-18T19:00",
    "altura": 0.66,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 61,
    "rango": [
     0.59,
     0.95
    ],
    "mas_bajo": 0.48,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-19T23:00",
    "t_mod": "2026-12-19T20:00",
    "altura": 1.08,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 45,
    "rango": [
     0.99,
     1.45
    ],
    "mas_bajo": 0.79,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-20T19:00",
    "t_mod": "2026-12-20T16:00",
    "altura": 0.17,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 79,
    "n": 19,
    "rango": [
     -0.1,
     0.5
    ],
    "mas_bajo": -0.21,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-20T23:00",
    "t_mod": "2026-12-20T20:00",
    "altura": 0.17,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 79,
    "n": 19,
    "rango": [
     -0.1,
     0.5
    ],
    "mas_bajo": -0.21,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 77,
     "promedio": 0.1,
     "bajo_mas": 18,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 61,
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
    "n": 183,
    "aplicada": 3.0,
    "mas_tarde": 163
   },
   "subida": {
    "mediana": 5.0,
    "n": 97,
    "aplicada": 5.0
   },
   "medidas": 101,
   "bajo_ref": 12,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-16",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 83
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
