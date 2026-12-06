// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-06T13:00",
 "referencia": "San Fernando",
 "nivel": "posible",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-06T12:29",
  "altura": 0.93,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-06T06:59",
  "altura": 1.67,
  "lecturas": 144
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-06T07:35",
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
  "Alturas SHN": "2026-12-06T13:00",
  "Modelo SHN": "2026-12-06T13:00",
  "Ríos INA": "2026-12-06T13:00"
 },
 "modelo": {
  "inicializado": "2026-12-06T03:00",
  "horas": 10.0,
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
  "centro": 3.0,
  "paso": 0.45,
  "cols": [
   2.55,
   3.0,
   3.45,
   3.9
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-06",
   "hora": "20:00",
   "pico": 0.9,
   "eff": 0.9,
   "fuente": "SHN",
   "plazo_h": 7.0,
   "margen": 0.21,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.55": 0,
    "3.00": 0,
    "3.45": 0,
    "3.90": 0
   },
   "rango": [
    0.63,
    1.17
   ],
   "ina": {
    "pico": 1.01,
    "hora": "2026-12-06T20:00",
    "alto": 1.36,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-07",
   "hora": "23:00",
   "pico": 1.93,
   "eff": 1.93,
   "fuente": "modelo",
   "plazo_h": 34.0,
   "margen": 0.42,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.55": 7,
    "3.00": 1,
    "3.45": 0,
    "3.90": 0
   },
   "rango": [
    1.39,
    2.47
   ],
   "ina": {
    "pico": 2.56,
    "hora": "2026-12-08T05:00",
    "alto": 2.9,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-08",
   "hora": "05:00",
   "pico": 3.0,
   "eff": 3.0,
   "fuente": "modelo",
   "plazo_h": 40.0,
   "margen": 0.44,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.55": 85,
    "3.00": 50,
    "3.45": 15,
    "3.90": 2
   },
   "rango": [
    2.44,
    3.56
   ],
   "ina": {
    "pico": 2.56,
    "hora": "2026-12-08T05:00",
    "alto": 2.9,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-09",
   "hora": "05:00",
   "pico": 1.59,
   "eff": 1.59,
   "fuente": "modelo",
   "plazo_h": 64.0,
   "margen": 0.45,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.55": 2,
    "3.00": 0,
    "3.45": 0,
    "3.90": 0
   },
   "rango": [
    1.01,
    2.17
   ],
   "ina": {
    "pico": 1.45,
    "hora": "2026-12-08T23:00",
    "alto": 1.8,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-10",
   "hora": "03:00",
   "pico": 0.82,
   "eff": 0.82,
   "fuente": "modelo",
   "plazo_h": 86.0,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.55": 0,
    "3.00": 0,
    "3.45": 0,
    "3.90": 0
   },
   "rango": [
    0.2,
    1.44
   ],
   "ina": {
    "pico": 1.27,
    "hora": "2026-12-09T21:00",
    "alto": 1.62,
    "borde": true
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
    "casos": 90,
    "picos": 43,
    "sesgo": 0.24,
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
  "total_picos": 74,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:30"
 },
 "ina_prono": {
  "emitido": "2026-12-05T21:00",
  "hasta": "2026-12-09T21:00",
  "pico": 2.56,
  "hora": "2026-12-08T05:00",
  "alto": 2.9,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-06T12:29",
   "altura": 0.93,
   "va": "quieta"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-06T01:15",
    "altura": 0.54
   }
  ],
  "proximas": [
   {
    "t": "2026-12-06T16:00",
    "t_mod": "2026-12-06T13:00",
    "altura": 0.53,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 6,
    "n": 65,
    "rango": [
     0.46,
     0.83
    ],
    "mas_bajo": 0.34,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-07T03:00",
    "t_mod": "2026-12-07T00:00",
    "altura": 0.36,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 29,
    "n": 65,
    "rango": [
     0.29,
     0.66
    ],
    "mas_bajo": 0.17,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-07T16:00",
    "t_mod": "2026-12-07T13:00",
    "altura": 0.38,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 22,
    "n": 65,
    "rango": [
     0.31,
     0.68
    ],
    "mas_bajo": 0.19,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-08T16:00",
    "t_mod": "2026-12-08T13:00",
    "altura": 1.07,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 50,
    "rango": [
     1.13,
     1.39
    ],
    "mas_bajo": 0.92,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-09T01:00",
    "t_mod": "2026-12-08T22:00",
    "altura": 0.77,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 37,
    "rango": [
     0.79,
     1.39
    ],
    "mas_bajo": 0.68,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-09T16:00",
    "t_mod": "2026-12-09T13:00",
    "altura": 0.35,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 14,
    "n": 37,
    "rango": [
     0.37,
     0.97
    ],
    "mas_bajo": 0.26,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 65,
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
    "n": 152,
    "aplicada": 3.0,
    "mas_tarde": 129
   },
   "subida": {
    "mediana": 4.0,
    "n": 88,
    "aplicada": 4.0
   },
   "medidas": 90,
   "bajo_ref": 9,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-06",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 70
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 55,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
