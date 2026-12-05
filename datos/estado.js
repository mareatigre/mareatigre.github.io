// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-05T16:00",
 "referencia": "San Fernando",
 "nivel": "posible",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-05T15:29",
  "altura": 0.72,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-05T05:00",
  "altura": 1.8,
  "lecturas": 181
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": null,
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
  "Alturas SHN": "2026-12-05T16:00",
  "Modelo SHN": "2026-12-05T16:00",
  "Ríos INA": "2026-12-05T16:00"
 },
 "modelo": {
  "inicializado": "2026-12-05T09:00",
  "horas": 7.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.92,
  "tendencia": -0.009,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": {
  "centro": 3.1,
  "paso": 0.45,
  "cols": [
   2.65,
   3.1,
   3.55,
   4.0
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-05",
   "hora": "18:00",
   "pico": 0.74,
   "eff": 0.74,
   "fuente": "modelo",
   "plazo_h": 2.0,
   "margen": 0.23,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.65": 0,
    "3.10": 0,
    "3.55": 0,
    "4.00": 0
   },
   "rango": [
    0.45,
    1.03
   ],
   "ina": {
    "pico": 0.98,
    "hora": "2026-12-05T18:00",
    "alto": 1.33,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-06",
   "hora": "06:00",
   "pico": 1.32,
   "eff": 1.32,
   "fuente": "modelo",
   "plazo_h": 14.0,
   "margen": 0.33,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.65": 0,
    "3.10": 0,
    "3.55": 0,
    "4.00": 0
   },
   "rango": [
    0.9,
    1.74
   ],
   "ina": {
    "pico": 1.54,
    "hora": "2026-12-06T07:00",
    "alto": 1.89,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-07",
   "hora": "23:00",
   "pico": 1.99,
   "eff": 1.99,
   "fuente": "modelo",
   "plazo_h": 55.0,
   "margen": 0.44,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.65": 7,
    "3.10": 1,
    "3.55": 0,
    "4.00": 0
   },
   "rango": [
    1.43,
    2.55
   ],
   "ina": {
    "pico": 2.52,
    "hora": "2026-12-08T05:00",
    "alto": 2.86,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-08",
   "hora": "04:00",
   "pico": 3.06,
   "eff": 3.06,
   "fuente": "modelo",
   "plazo_h": 60.0,
   "margen": 0.44,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.65": 82,
    "3.10": 46,
    "3.55": 13,
    "4.00": 2
   },
   "rango": [
    2.5,
    3.62
   ],
   "ina": {
    "pico": 2.55,
    "hora": "2026-12-08T06:00",
    "alto": 2.9,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-09",
   "hora": "05:00",
   "pico": 1.67,
   "eff": 1.67,
   "fuente": "modelo",
   "plazo_h": 85.0,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.65": 2,
    "3.10": 0,
    "3.55": 0,
    "4.00": 0
   },
   "rango": [
    1.06,
    2.28
   ],
   "ina": {
    "pico": 1.54,
    "hora": "2026-12-08T23:00",
    "alto": 1.89,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-21",
   "previsto": 1.42,
   "real": 1.47
  },
  {
   "fecha": "2026-11-22",
   "previsto": 1.41,
   "real": 1.35
  },
  {
   "fecha": "2026-11-23",
   "previsto": 1.46,
   "real": 1.33
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-21",
    "previsto": 1.42,
    "real": 1.47
   },
   {
    "fecha": "2026-11-22",
    "previsto": 1.41,
    "real": 1.35
   },
   {
    "fecha": "2026-11-23",
    "previsto": 1.46,
    "real": 1.33
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-11-22",
    "previsto": 1.43,
    "real": 1.35
   },
   {
    "fecha": "2026-11-23",
    "previsto": 1.82,
    "real": 1.33
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-11-23",
    "previsto": 1.86,
    "real": 1.33
   },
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
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 56,
    "picos": 25,
    "sesgo": 0.43,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 85,
    "picos": 41,
    "sesgo": 0.26,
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
    "casos": 7,
    "picos": 4,
    "sesgo": 0.12,
    "pocos": true
   },
   {
    "desde": 2.5,
    "hasta": null,
    "casos": 11,
    "picos": 4,
    "sesgo": -0.56,
    "pocos": true
   }
  ],
  "total_picos": 70,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:30"
 },
 "ina_prono": {
  "emitido": "2026-12-05T03:00",
  "hasta": "2026-12-09T03:00",
  "pico": 2.55,
  "hora": "2026-12-08T06:00",
  "alto": 2.9,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-05T15:29",
   "altura": 0.72,
   "va": "quieta"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-05T14:45",
    "altura": 0.69
   }
  ],
  "proximas": [
   {
    "t": "2026-12-05T16:00",
    "t_mod": "2026-12-05T13:00",
    "altura": 0.59,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 2,
    "n": 62,
    "rango": [
     0.52,
     0.87
    ],
    "mas_bajo": 0.4,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-05T18:00",
    "t_mod": "2026-12-05T15:00",
    "altura": 0.59,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 2,
    "n": 62,
    "rango": [
     0.52,
     0.87
    ],
    "mas_bajo": 0.4,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-06T01:00",
    "t_mod": "2026-12-05T22:00",
    "altura": 0.45,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 13,
    "n": 62,
    "rango": [
     0.38,
     0.73
    ],
    "mas_bajo": 0.26,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-06T19:00",
    "t_mod": "2026-12-06T16:00",
    "altura": 0.5,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 8,
    "n": 62,
    "rango": [
     0.43,
     0.78
    ],
    "mas_bajo": 0.31,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-07T01:00",
    "t_mod": "2026-12-06T22:00",
    "altura": 0.35,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 10,
    "n": 48,
    "rango": [
     0.4,
     0.64
    ],
    "mas_bajo": 0.2,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-07T15:00",
    "t_mod": "2026-12-07T12:00",
    "altura": 0.51,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 4,
    "n": 48,
    "rango": [
     0.56,
     0.8
    ],
    "mas_bajo": 0.36,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-08T16:00",
    "t_mod": "2026-12-08T13:00",
    "altura": 1.04,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 35,
    "rango": [
     1.05,
     1.48
    ],
    "mas_bajo": 0.95,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 62,
     "promedio": 0.12,
     "bajo_mas": 11,
     "peor": -0.19,
     "peor_fecha": "2026-11-24T02:45"
    },
    "2": {
     "n": 48,
     "promedio": 0.18,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 35,
     "promedio": 0.25,
     "bajo_mas": 3,
     "peor": -0.09,
     "peor_fecha": "2026-11-17T18:45"
    },
    "4": {
     "n": 9,
     "promedio": 0.07,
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
    "mediana": 2.8,
    "n": 145,
    "aplicada": 3.0,
    "mas_tarde": 127
   },
   "subida": {
    "mediana": 4.5,
    "n": 84,
    "aplicada": 4.5
   },
   "medidas": 87,
   "bajo_ref": 9,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-05",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 67
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 53,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
