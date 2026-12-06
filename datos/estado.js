// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-06T00:00",
 "referencia": "San Fernando",
 "nivel": "posible",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-05T23:30",
  "altura": 0.64,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": null,
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-05T16:50",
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
  "Alturas SHN": "2026-12-06T00:00",
  "Modelo SHN": "2026-12-06T00:00",
  "Ríos INA": "2026-12-06T00:00"
 },
 "modelo": {
  "inicializado": "2026-12-05T15:00",
  "horas": 9.0,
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
   "hora": "23:00",
   "pico": 0.45,
   "eff": 0.45,
   "fuente": "modelo",
   "plazo_h": 0.0,
   "margen": 0.22,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.65": 0,
    "3.10": 0,
    "3.55": 0,
    "4.00": 0
   },
   "rango": [
    0.17,
    0.73
   ],
   "ina": {
    "pico": 1.48,
    "hora": "2026-12-06T05:00",
    "alto": 1.82,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-06",
   "hora": "06:30",
   "pico": 1.6,
   "eff": 1.6,
   "fuente": "SHN",
   "plazo_h": 6.5,
   "margen": 0.2,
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
    1.34,
    1.86
   ],
   "ina": {
    "pico": 1.54,
    "hora": "2026-12-06T07:00",
    "alto": 1.88,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-07",
   "hora": "23:00",
   "pico": 1.9,
   "eff": 1.9,
   "fuente": "modelo",
   "plazo_h": 47.0,
   "margen": 0.43,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.65": 4,
    "3.10": 0,
    "3.55": 0,
    "4.00": 0
   },
   "rango": [
    1.34,
    2.46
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
   "hora": "05:00",
   "pico": 3.08,
   "eff": 3.08,
   "fuente": "modelo",
   "plazo_h": 53.0,
   "margen": 0.44,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.65": 84,
    "3.10": 48,
    "3.55": 14,
    "4.00": 2
   },
   "rango": [
    2.52,
    3.64
   ],
   "ina": {
    "pico": 2.55,
    "hora": "2026-12-08T06:00",
    "alto": 2.89,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-09",
   "hora": "05:00",
   "pico": 1.73,
   "eff": 1.73,
   "fuente": "modelo",
   "plazo_h": 77.0,
   "margen": 0.47,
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
    1.13,
    2.33
   ],
   "ina": {
    "pico": 1.54,
    "hora": "2026-12-08T23:00",
    "alto": 1.88,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-05",
   "previsto": 1.55,
   "real": 1.8
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-05",
    "previsto": 1.55,
    "real": 1.8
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
   },
   {
    "fecha": "2026-12-05",
    "previsto": 1.31,
    "real": 1.8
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
   },
   {
    "fecha": "2026-12-05",
    "previsto": 1.27,
    "real": 1.8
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
    "casos": 59,
    "picos": 27,
    "sesgo": 0.42,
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
  "total_picos": 72,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:30"
 },
 "ina_prono": {
  "emitido": "2026-12-05T03:00",
  "hasta": "2026-12-09T03:00",
  "pico": 2.55,
  "hora": "2026-12-08T06:00",
  "alto": 2.89,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-05T23:30",
   "altura": 0.64,
   "va": "quieta"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-06T01:00",
    "t_mod": "2026-12-05T22:00",
    "altura": 0.45,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 12,
    "n": 64,
    "rango": [
     0.38,
     0.75
    ],
    "mas_bajo": 0.26,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-06T16:00",
    "t_mod": "2026-12-06T13:00",
    "altura": 0.57,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 2,
    "n": 64,
    "rango": [
     0.5,
     0.87
    ],
    "mas_bajo": 0.38,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-07T01:00",
    "t_mod": "2026-12-06T22:00",
    "altura": 0.38,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 22,
    "n": 64,
    "rango": [
     0.31,
     0.68
    ],
    "mas_bajo": 0.19,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-07T15:00",
    "t_mod": "2026-12-07T12:00",
    "altura": 0.42,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 6,
    "n": 50,
    "rango": [
     0.48,
     0.74
    ],
    "mas_bajo": 0.27,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-08T16:00",
    "t_mod": "2026-12-08T13:00",
    "altura": 1.06,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 37,
    "rango": [
     1.08,
     1.68
    ],
    "mas_bajo": 0.97,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-09T00:00",
    "t_mod": "2026-12-08T21:00",
    "altura": 0.72,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 37,
    "rango": [
     0.74,
     1.34
    ],
    "mas_bajo": 0.63,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-09T15:00",
    "t_mod": "2026-12-09T12:00",
    "altura": 0.35,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "ancla": null,
    "chance": 33,
    "n": 9,
    "rango": [
     0.12,
     0.61
    ],
    "mas_bajo": 0.1,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 64,
     "promedio": 0.13,
     "bajo_mas": 11,
     "peor": -0.19,
     "peor_fecha": "2026-11-24T02:45"
    },
    "2": {
     "n": 50,
     "promedio": 0.19,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 37,
     "promedio": 0.27,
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
    "n": 151,
    "aplicada": 3.0,
    "mas_tarde": 128
   },
   "subida": {
    "mediana": 4.0,
    "n": 87,
    "aplicada": 4.0
   },
   "medidas": 89,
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
   "casos_reales": 69
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 54,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
