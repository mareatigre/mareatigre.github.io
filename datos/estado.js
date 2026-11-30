// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-11-30T13:00",
 "referencia": "San Fernando",
 "nivel": "alerta",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-11-30T12:45",
  "altura": 0.97,
  "fresco": true
 },
 "medido_hoy": {
  "hora": "2026-11-30T00:45",
  "altura": 1.91,
  "lecturas": 13
 },
 "senal_ina": "fuerte",
 "fuentes": {
  "Pronóstico SHN": true,
  "Avisos SHN": true,
  "Alturas SHN": true,
  "Modelo SHN": true,
  "Ríos INA": true
 },
 "ultima_lectura": {
  "Pronóstico SHN": "2026-11-30T13:00",
  "Avisos SHN": "2026-11-30T13:00",
  "Alturas SHN": "2026-11-30T13:00",
  "Modelo SHN": "2026-11-30T13:00",
  "Ríos INA": "2026-11-30T13:00"
 },
 "modelo": {
  "inicializado": "2026-11-30T03:00",
  "horas": 10.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.98,
  "tendencia": 0.011,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": 1.7499999999999611
 },
 "escalera": {
  "centro": 3.5,
  "paso": 0.4,
  "cols": [
   3.1,
   3.5,
   3.9,
   4.3
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-11-30",
   "hora": "23:00",
   "pico": 1.64,
   "eff": 1.64,
   "fuente": "modelo",
   "plazo_h": 10.0,
   "margen": 0.32,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.10": 0,
    "3.50": 0,
    "3.90": 0,
    "4.30": 0
   },
   "rango": [
    1.23,
    2.05
   ],
   "ina": {
    "pico": 1.96,
    "hora": "2026-12-01T02:00",
    "alto": 2.3,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-01",
   "hora": "00:00",
   "pico": 1.7,
   "eff": 1.7,
   "fuente": "modelo",
   "plazo_h": 11.0,
   "margen": 0.33,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "3.10": 0,
    "3.50": 0,
    "3.90": 0,
    "4.30": 0
   },
   "rango": [
    1.28,
    2.12
   ],
   "ina": {
    "pico": 1.96,
    "hora": "2026-12-01T02:00",
    "alto": 2.3,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-02",
   "hora": "23:00",
   "pico": 3.91,
   "eff": 3.91,
   "fuente": "modelo",
   "plazo_h": 58.0,
   "margen": 0.41,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.10": 98,
    "3.50": 84,
    "3.90": 51,
    "4.30": 17
   },
   "rango": [
    3.38,
    4.44
   ],
   "ina": {
    "pico": 3.4,
    "hora": "2026-12-03T01:00",
    "alto": 3.74,
    "borde": false
   },
   "fuera_exp": true
  },
  {
   "fecha": "2026-12-03",
   "hora": "02:00",
   "pico": 3.5,
   "eff": 3.5,
   "fuente": "SHN",
   "plazo_h": 61.0,
   "margen": 0.41,
   "etiqueta": "alerta",
   "evento": "ALERTA comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "3.10": 84,
    "3.50": 50,
    "3.90": 16,
    "4.30": 2
   },
   "rango": [
    2.98,
    4.02
   ],
   "ina": {
    "pico": 3.4,
    "hora": "2026-12-03T01:00",
    "alto": 3.74,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-04",
   "hora": "00:00",
   "pico": 1.55,
   "eff": 1.55,
   "fuente": "modelo",
   "plazo_h": 83.0,
   "margen": 0.47,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "3.10": 0,
    "3.50": 0,
    "3.90": 0,
    "4.30": 0
   },
   "rango": [
    0.95,
    2.15
   ],
   "ina": {
    "pico": 0.85,
    "hora": "2026-12-03T18:00",
    "alto": 1.19,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-16",
   "previsto": 1.58,
   "real": 1.68
  },
  {
   "fecha": "2026-11-17",
   "previsto": 1.26,
   "real": 1.54
  },
  {
   "fecha": "2026-11-18",
   "previsto": 1.37,
   "real": 1.74
  },
  {
   "fecha": "2026-11-19",
   "previsto": 1.59,
   "real": 1.29
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-16",
    "previsto": 1.58,
    "real": 1.68
   },
   {
    "fecha": "2026-11-17",
    "previsto": 1.26,
    "real": 1.54
   },
   {
    "fecha": "2026-11-18",
    "previsto": 1.37,
    "real": 1.74
   },
   {
    "fecha": "2026-11-19",
    "previsto": 1.59,
    "real": 1.29
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-11-16",
    "previsto": 1.41,
    "real": 1.68
   },
   {
    "fecha": "2026-11-17",
    "previsto": 1.23,
    "real": 1.54
   },
   {
    "fecha": "2026-11-18",
    "previsto": 1.39,
    "real": 1.74
   },
   {
    "fecha": "2026-11-19",
    "previsto": 1.59,
    "real": 1.46
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-11-16",
    "previsto": 1.4,
    "real": 1.68
   },
   {
    "fecha": "2026-11-17",
    "previsto": 1.13,
    "real": 1.54
   },
   {
    "fecha": "2026-11-18",
    "previsto": 1.31,
    "real": 1.74
   },
   {
    "fecha": "2026-11-19",
    "previsto": 1.41,
    "real": 1.46
   },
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
   }
  ],
  "4": [
   {
    "fecha": "2026-11-17",
    "previsto": 1.36,
    "real": 1.54
   },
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
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 54,
    "picos": 24,
    "sesgo": 0.45,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 80,
    "picos": 37,
    "sesgo": 0.26,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 34,
    "picos": 13,
    "sesgo": 0.02,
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
    "casos": 5,
    "picos": 2,
    "sesgo": -0.18,
    "pocos": true
   }
  ],
  "total_picos": 60,
  "pocos_picos": 5,
  "max_previsto": 2.92,
  "max_previsto_pico": "2026-11-25T08:45"
 },
 "ina_prono": {
  "emitido": "2026-11-29T21:00",
  "hasta": "2026-12-03T21:00",
  "pico": 3.4,
  "hora": "2026-12-03T01:00",
  "alto": 3.74,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-11-30T12:45",
   "altura": 0.97,
   "va": "subiendo"
  },
  "medidas_hoy": [
   {
    "t": "2026-11-30T09:45",
    "altura": 0.68
   }
  ],
  "proximas": [
   {
    "t": "2026-11-30T20:00",
    "altura": 0.5,
    "fuente": "SHN",
    "corr_h": 0.0,
    "plazo": 0,
    "ancla": null,
    "chance": 16,
    "n": 81,
    "rango": [
     0.34,
     0.73
    ],
    "mas_bajo": 0.09,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-01T20:00",
    "t_mod": "2026-12-01T17:00",
    "altura": 0.25,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 40,
    "n": 43,
    "rango": [
     0.29,
     0.53
    ],
    "mas_bajo": 0.1,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-02T10:00",
    "t_mod": "2026-12-02T07:00",
    "altura": 0.59,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 43,
    "rango": [
     0.63,
     0.87
    ],
    "mas_bajo": 0.44,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-03T11:00",
    "t_mod": "2026-12-03T08:00",
    "altura": 1.57,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 30,
    "rango": [
     1.58,
     1.91
    ],
    "mas_bajo": 1.48,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-03T20:00",
    "t_mod": "2026-12-03T17:00",
    "altura": 0.49,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "ancla": null,
    "chance": 22,
    "n": 9,
    "rango": [
     0.26,
     0.75
    ],
    "mas_bajo": 0.24,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 57,
     "promedio": 0.11,
     "bajo_mas": 11,
     "peor": -0.19,
     "peor_fecha": "2026-11-24T02:45"
    },
    "2": {
     "n": 43,
     "promedio": 0.17,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 30,
     "promedio": 0.19,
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
    "n": 81,
    "promedio": 0.03,
    "bajo_mas": 31,
    "peor": -0.41,
    "peor_fecha": "2026-11-18T20:00"
   },
   "hora": {
    "mediana": 2.8,
    "n": 130,
    "aplicada": 3.0,
    "mas_tarde": 116
   },
   "subida": {
    "mediana": 5.0,
    "n": 74,
    "aplicada": 5.0
   },
   "medidas": 77,
   "bajo_ref": 9,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-11-30",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 60
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.12,
   "peor_1d": -0.16,
   "n_1d": 43,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
