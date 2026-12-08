// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-08T08:35",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-08T07:30",
  "altura": 1.88,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-08T00:00",
  "altura": 2.15,
  "lecturas": 86
 },
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2026-12-07T19:35",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2026-12-08T07:35",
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
  "Alturas SHN": "2026-12-08T08:35",
  "Modelo SHN": "2026-12-08T08:35",
  "Ríos INA": "2026-12-08T08:35"
 },
 "modelo": {
  "inicializado": "2026-12-07T03:00",
  "horas": 29.6,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.92,
  "tendencia": -0.004,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-08",
   "hora": "08:00",
   "pico": 2.02,
   "eff": 2.02,
   "fuente": "modelo",
   "plazo_h": 0.0,
   "margen": 0.38,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 16,
    "2.50": 10,
    "2.90": 1
   },
   "rango": [
    1.53,
    2.51
   ],
   "ina": {
    "pico": 2.36,
    "hora": "2026-12-08T06:00",
    "alto": 2.72,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-09",
   "hora": "06:00",
   "pico": 1.21,
   "eff": 1.21,
   "fuente": "modelo",
   "plazo_h": 21.4,
   "margen": 0.46,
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
    0.62,
    1.8
   ],
   "ina": {
    "pico": 1.32,
    "hora": "2026-12-09T07:00",
    "alto": 1.67,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-10",
   "hora": "23:00",
   "pico": 1.71,
   "eff": 1.71,
   "fuente": "modelo",
   "plazo_h": 62.4,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 8,
    "2.50": 5,
    "2.90": 1
   },
   "rango": [
    1.09,
    2.33
   ],
   "ina": {
    "pico": 1.99,
    "hora": "2026-12-11T00:00",
    "alto": 2.34,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-11",
   "hora": "00:00",
   "pico": 1.64,
   "eff": 1.64,
   "fuente": "modelo",
   "plazo_h": 63.4,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 6,
    "2.50": 4,
    "2.90": 0
   },
   "rango": [
    1.02,
    2.26
   ],
   "ina": {
    "pico": 1.99,
    "hora": "2026-12-11T00:00",
    "alto": 2.34,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-02",
   "previsto": 3.73,
   "real": 2.98
  },
  {
   "fecha": "2026-12-03",
   "previsto": 3.5,
   "real": 3.05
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
   "real": 1.67
  },
  {
   "fecha": "2026-12-07",
   "previsto": 2.09,
   "real": 2.59
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.73,
    "real": 2.98
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.5,
    "real": 3.05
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
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 2.09,
    "real": 2.59
   }
  ],
  "2": [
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
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.93,
    "real": 2.98
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.5,
    "real": 3.05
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
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.9,
    "real": 2.59
   }
  ],
  "3": [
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
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.74,
    "real": 2.98
   },
   {
    "fecha": "2026-12-03",
    "previsto": 3.48,
    "real": 3.05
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
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.63,
    "real": 2.59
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
   },
   {
    "fecha": "2026-12-02",
    "previsto": 3.35,
    "real": 2.78
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.93,
    "real": 2.59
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
    "sesgo": 0.41,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 93,
    "picos": 45,
    "sesgo": 0.23,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 46,
    "picos": 19,
    "sesgo": 0.05,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 11,
    "picos": 8,
    "sesgo": -0.1,
    "pocos": false
   },
   {
    "desde": 2.5,
    "hasta": null,
    "casos": 19,
    "picos": 8,
    "sesgo": -0.74,
    "pocos": false
   }
  ],
  "total_picos": 81,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:30"
 },
 "ina_prono": {
  "emitido": "2026-12-07T15:00",
  "hasta": "2026-12-11T15:00",
  "pico": 2.36,
  "hora": "2026-12-08T06:00",
  "alto": 2.72,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-08T07:30",
   "altura": 1.88,
   "va": "quieta"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-08T02:10",
    "altura": 1.95
   },
   {
    "t": "2026-12-08T03:45",
    "altura": 1.94
   }
  ],
  "proximas": [
   {
    "t": "2026-12-08T17:30",
    "t_mod": "2026-12-08T15:00",
    "altura": 0.92,
    "fuente": "modelo",
    "corr_h": 2.5,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 54,
    "rango": [
     0.98,
     1.38
    ],
    "mas_bajo": 0.77,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-09T04:30",
    "t_mod": "2026-12-09T02:00",
    "altura": 0.82,
    "fuente": "modelo",
    "corr_h": 2.5,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 54,
    "rango": [
     0.88,
     1.28
    ],
    "mas_bajo": 0.67,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-09T17:30",
    "t_mod": "2026-12-09T15:00",
    "altura": 0.3,
    "fuente": "modelo",
    "corr_h": 2.5,
    "plazo": 2,
    "ancla": null,
    "chance": 26,
    "n": 54,
    "rango": [
     0.36,
     0.76
    ],
    "mas_bajo": 0.15,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-10T06:30",
    "t_mod": "2026-12-10T04:00",
    "altura": 0.61,
    "fuente": "modelo",
    "corr_h": 2.5,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 40,
    "rango": [
     0.63,
     1.31
    ],
    "mas_bajo": 0.52,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-10T16:30",
    "t_mod": "2026-12-10T14:00",
    "altura": 0.47,
    "fuente": "modelo",
    "corr_h": 2.5,
    "plazo": 3,
    "ancla": null,
    "chance": 2,
    "n": 40,
    "rango": [
     0.49,
     1.17
    ],
    "mas_bajo": 0.38,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 72,
     "promedio": 0.13,
     "bajo_mas": 14,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 54,
     "promedio": 0.21,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 40,
     "promedio": 0.29,
     "bajo_mas": 3,
     "peor": -0.09,
     "peor_fecha": "2026-11-17T18:45"
    },
    "4": {
     "n": 10,
     "promedio": 0.11,
     "bajo_mas": 3,
     "peor": -0.25,
     "peor_fecha": "2026-11-23T14:45"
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
    "mediana": 2.7,
    "n": 166,
    "aplicada": 2.5,
    "mas_tarde": 136
   },
   "subida": {
    "mediana": 4.0,
    "n": 96,
    "aplicada": 4.0
   },
   "medidas": 98,
   "bajo_ref": 10,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-08",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 77
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 58,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
