// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-04T00:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-03T23:29",
  "altura": 0.81,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": null,
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-03T07:50",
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
  "Alturas SHN": "2026-12-04T00:00",
  "Modelo SHN": "2026-12-04T00:00",
  "Ríos INA": "2026-12-04T00:00"
 },
 "modelo": {
  "inicializado": "2026-12-03T15:00",
  "horas": 9.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.9,
  "tendencia": -0.011,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-03",
   "hora": "23:00",
   "pico": 1.05,
   "eff": 1.05,
   "fuente": "modelo",
   "plazo_h": 0.0,
   "margen": 0.22,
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
    1.33
   ],
   "ina": {
    "pico": 1.78,
    "hora": "2026-12-04T04:00",
    "alto": 2.15,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-04",
   "hora": "03:00",
   "pico": 1.62,
   "eff": 1.62,
   "fuente": "modelo",
   "plazo_h": 3.0,
   "margen": 0.25,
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
    1.29,
    1.95
   ],
   "ina": {
    "pico": 1.78,
    "hora": "2026-12-04T04:00",
    "alto": 2.15,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-05",
   "hora": "02:00",
   "pico": 1.55,
   "eff": 1.55,
   "fuente": "modelo",
   "plazo_h": 26.0,
   "margen": 0.39,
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
    1.04,
    2.06
   ],
   "ina": {
    "pico": 1.64,
    "hora": "2026-12-05T05:00",
    "alto": 2.01,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-06",
   "hora": "03:00",
   "pico": 1.32,
   "eff": 1.32,
   "fuente": "modelo",
   "plazo_h": 51.0,
   "margen": 0.44,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 1,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    0.76,
    1.88
   ],
   "ina": {
    "pico": 1.47,
    "hora": "2026-12-06T06:00",
    "alto": 1.84,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-07",
   "hora": "03:00",
   "pico": 1.48,
   "eff": 1.48,
   "fuente": "modelo",
   "plazo_h": 75.0,
   "margen": 0.46,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 2,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    0.89,
    2.07
   ],
   "ina": {
    "pico": 1.22,
    "hora": "2026-12-07T07:00",
    "alto": 1.6,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-20",
   "previsto": 1.89,
   "real": 1.68
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-20",
    "previsto": 1.89,
    "real": 1.68
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-11-20",
    "previsto": 1.89,
    "real": 1.68
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-11-20",
    "previsto": 1.73,
    "real": 1.68
   },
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
    "casos": 82,
    "picos": 39,
    "sesgo": 0.26,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 42,
    "picos": 17,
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
  "total_picos": 67,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:30"
 },
 "ina_prono": {
  "emitido": "2026-12-03T09:00",
  "hasta": "2026-12-07T09:00",
  "pico": 2.02,
  "hora": "2026-12-03T09:00",
  "alto": 2.4,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-03T23:29",
   "altura": 0.81,
   "va": "quieta"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-04T00:00",
    "t_mod": "2026-12-03T21:00",
    "altura": 0.76,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 0,
    "n": 59,
    "rango": [
     0.69,
     1.04
    ],
    "mas_bajo": 0.57,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-04T20:00",
    "t_mod": "2026-12-04T17:00",
    "altura": -0.07,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 100,
    "n": 59,
    "rango": [
     -0.14,
     0.21
    ],
    "mas_bajo": -0.26,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-05T14:00",
    "t_mod": "2026-12-05T11:00",
    "altura": 0.59,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 45,
    "rango": [
     0.63,
     0.88
    ],
    "mas_bajo": 0.44,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-05T23:00",
    "t_mod": "2026-12-05T20:00",
    "altura": 0.27,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 38,
    "n": 45,
    "rango": [
     0.31,
     0.56
    ],
    "mas_bajo": 0.12,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-06T14:00",
    "t_mod": "2026-12-06T11:00",
    "altura": 0.56,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 34,
    "rango": [
     0.57,
     0.98
    ],
    "mas_bajo": 0.47,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-07T00:00",
    "t_mod": "2026-12-06T21:00",
    "altura": 0.39,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 9,
    "n": 34,
    "rango": [
     0.4,
     0.81
    ],
    "mas_bajo": 0.3,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-07T14:00",
    "t_mod": "2026-12-07T11:00",
    "altura": 0.47,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "ancla": null,
    "chance": 22,
    "n": 9,
    "rango": [
     0.24,
     0.73
    ],
    "mas_bajo": 0.22,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 59,
     "promedio": 0.11,
     "bajo_mas": 11,
     "peor": -0.19,
     "peor_fecha": "2026-11-24T02:45"
    },
    "2": {
     "n": 45,
     "promedio": 0.17,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 34,
     "promedio": 0.23,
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
    "n": 138,
    "aplicada": 3.0,
    "mas_tarde": 123
   },
   "subida": {
    "mediana": 5.0,
    "n": 81,
    "aplicada": 5.0
   },
   "medidas": 83,
   "bajo_ref": 9,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-03",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 64
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 50,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
