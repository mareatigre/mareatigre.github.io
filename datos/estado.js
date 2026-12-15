// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-14T22:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-14T20:45",
  "altura": 1.13,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-14T00:45",
  "altura": 1.34,
  "lecturas": 21
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-14T19:35",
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
  "Alturas SHN": "2026-12-14T22:00",
  "Modelo SHN": "2026-12-14T22:00",
  "Ríos INA": "2026-12-14T22:00"
 },
 "modelo": {
  "inicializado": "2026-12-14T15:00",
  "horas": 7.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.89,
  "tendencia": -0.004,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-14",
   "hora": "23:00",
   "pico": 1.37,
   "eff": 1.37,
   "fuente": "modelo",
   "plazo_h": 1.0,
   "margen": 0.21,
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
    1.1,
    1.64
   ],
   "ina": {
    "pico": 1.67,
    "hora": "2026-12-15T01:00",
    "alto": 2.01,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-15",
   "hora": "00:00",
   "pico": 1.66,
   "eff": 1.66,
   "fuente": "SHN",
   "plazo_h": 2.0,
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
    1.45,
    1.87
   ],
   "ina": {
    "pico": 1.67,
    "hora": "2026-12-15T01:00",
    "alto": 2.01,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-16",
   "hora": "00:00",
   "pico": 1.69,
   "eff": 1.69,
   "fuente": "modelo",
   "plazo_h": 26.0,
   "margen": 0.37,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 3,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    1.22,
    2.16
   ],
   "ina": {
    "pico": 1.95,
    "hora": "2026-12-16T01:00",
    "alto": 2.28,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-17",
   "hora": "00:00",
   "pico": 1.3,
   "eff": 1.3,
   "fuente": "modelo",
   "plazo_h": 50.0,
   "margen": 0.41,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 0,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    0.77,
    1.83
   ],
   "ina": {
    "pico": 1.57,
    "hora": "2026-12-17T02:00",
    "alto": 1.9,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-18",
   "hora": "11:00",
   "pico": 1.31,
   "eff": 1.31,
   "fuente": "modelo",
   "plazo_h": 85.0,
   "margen": 0.49,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 1,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    0.69,
    1.93
   ],
   "ina": {
    "pico": 1.77,
    "hora": "2026-12-18T06:00",
    "alto": 2.1,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-30",
   "previsto": 1.6,
   "real": 1.91
  },
  {
   "fecha": "2026-12-01",
   "previsto": 1.57,
   "real": 2.06
  },
  {
   "fecha": "2026-12-02",
   "previsto": 3.73,
   "real": 2.96
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-30",
    "previsto": 1.6,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.57,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.73,
    "real": 2.96
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-11-30",
    "previsto": 1.51,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.52,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.93,
    "real": 2.96
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-11-30",
    "previsto": 1.55,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.38,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.74,
    "real": 2.96
   },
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
   }
  ],
  "4": [
   {
    "fecha": "2026-11-30",
    "previsto": 1.63,
    "real": 1.91
   },
   {
    "fecha": "2026-12-01",
    "previsto": 1.72,
    "real": 2.06
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.35,
    "real": 2.72
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.93,
    "real": 2.57
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 61,
    "picos": 27,
    "sesgo": 0.42,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 98,
    "picos": 46,
    "sesgo": 0.24,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 53,
    "picos": 21,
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
  "total_picos": 78,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-14T09:00",
  "hasta": "2026-12-18T09:00",
  "pico": 1.95,
  "hora": "2026-12-16T01:00",
  "alto": 2.28,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-14T20:45",
   "altura": 1.13,
   "va": "subiendo"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-14T07:45",
    "altura": 0.61
   },
   {
    "t": "2026-12-14T18:45",
    "altura": 0.49
   }
  ],
  "proximas": [
   {
    "t": "2026-12-15T07:00",
    "t_mod": "2026-12-15T07:00",
    "altura": 0.91,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 1,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 73,
    "rango": [
     0.78,
     1.2
    ],
    "mas_bajo": 0.7,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-15T19:00",
    "t_mod": "2026-12-15T16:00",
    "altura": 0.68,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 73,
    "rango": [
     0.55,
     0.97
    ],
    "mas_bajo": 0.47,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-16T19:00",
    "t_mod": "2026-12-16T16:00",
    "altura": 0.54,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 5,
    "n": 57,
    "rango": [
     0.49,
     0.83
    ],
    "mas_bajo": 0.36,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-17T19:00",
    "t_mod": "2026-12-17T16:00",
    "altura": 0.15,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 71,
    "n": 41,
    "rango": [
     0.06,
     0.54
    ],
    "mas_bajo": -0.14,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 73,
     "promedio": 0.1,
     "bajo_mas": 16,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 57,
     "promedio": 0.16,
     "bajo_mas": 7,
     "peor": -0.18,
     "peor_fecha": "2026-12-13T19:45"
    },
    "3": {
     "n": 41,
     "promedio": 0.17,
     "bajo_mas": 7,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 16,
     "promedio": 0.03,
     "bajo_mas": 7,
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
    "n": 171,
    "aplicada": 3.0,
    "mas_tarde": 151
   },
   "subida": {
    "mediana": 5.0,
    "n": 93,
    "aplicada": 5.0
   },
   "medidas": 97,
   "bajo_ref": 12,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-14",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 79
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.12,
   "peor_1d": -0.19,
   "n_1d": 66,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
