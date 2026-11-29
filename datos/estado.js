// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-11-29T19:23",
 "referencia": "San Fernando",
 "nivel": "posible",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-11-29T18:45",
  "altura": 0.59,
  "fresco": true
 },
 "medido_hoy": {
  "hora": "2026-11-29T00:45",
  "altura": 1.66,
  "lecturas": 19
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
  "Pronóstico SHN": "2026-11-29T19:23",
  "Avisos SHN": "2026-11-29T19:23",
  "Alturas SHN": "2026-11-29T19:23",
  "Modelo SHN": "2026-11-29T19:23",
  "Ríos INA": "2026-11-29T19:23"
 },
 "modelo": {
  "inicializado": "2026-11-29T09:00",
  "horas": 10.4,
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
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-11-29",
   "hora": "23:00",
   "pico": 1.5,
   "eff": 1.5,
   "fuente": "modelo",
   "plazo_h": 3.6,
   "margen": 0.27,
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
    1.16,
    1.84
   ],
   "ina": {
    "pico": 1.76,
    "hora": "2026-11-30T01:00",
    "alto": 2.08,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-11-30",
   "hora": "00:00",
   "pico": 1.8,
   "eff": 1.8,
   "fuente": "SHN",
   "plazo_h": 4.6,
   "margen": 0.19,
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
    1.56,
    2.04
   ],
   "ina": {
    "pico": 1.76,
    "hora": "2026-11-30T01:00",
    "alto": 2.08,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-01",
   "hora": "00:00",
   "pico": 1.56,
   "eff": 1.56,
   "fuente": "modelo",
   "plazo_h": 28.6,
   "margen": 0.38,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 1,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    1.07,
    2.05
   ],
   "ina": {
    "pico": 1.89,
    "hora": "2026-12-01T02:00",
    "alto": 2.21,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-02",
   "hora": "23:00",
   "pico": 3.74,
   "eff": 3.74,
   "fuente": "modelo",
   "plazo_h": 75.6,
   "margen": 0.45,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 100,
    "2.50": 100,
    "2.90": 97
   },
   "rango": [
    3.17,
    4.31
   ],
   "ina": {
    "pico": 3.35,
    "hora": "2026-12-03T01:00",
    "alto": 3.67,
    "borde": false
   },
   "fuera_exp": true
  },
  {
   "fecha": "2026-12-03",
   "hora": "00:00",
   "pico": 3.5,
   "eff": 3.5,
   "fuente": "modelo",
   "plazo_h": 76.6,
   "margen": 0.45,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 99,
    "2.50": 99,
    "2.90": 91
   },
   "rango": [
    2.92,
    4.08
   ],
   "ina": {
    "pico": 3.35,
    "hora": "2026-12-03T01:00",
    "alto": 3.67,
    "borde": false
   },
   "fuera_exp": true
  }
 ],
 "resultados": [
  {
   "fecha": "2026-11-15",
   "previsto": 1.59,
   "real": 1.73
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-11-15",
    "previsto": 1.59,
    "real": 1.73
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-11-15",
    "previsto": 1.45,
    "real": 1.73
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-11-15",
    "previsto": 1.51,
    "real": 1.73
   },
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
   }
  ],
  "4": [
   {
    "fecha": "2026-11-15",
    "previsto": 1.54,
    "real": 1.73
   },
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
    "casos": 77,
    "picos": 36,
    "sesgo": 0.25,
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
  "total_picos": 59,
  "pocos_picos": 5,
  "max_previsto": 2.92,
  "max_previsto_pico": "2026-11-25T08:45"
 },
 "ina_prono": {
  "emitido": "2026-11-29T03:00",
  "hasta": "2026-12-03T03:00",
  "pico": 3.35,
  "hora": "2026-12-03T01:00",
  "alto": 3.67,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-11-29T18:45",
   "altura": 0.59,
   "va": "bajando"
  },
  "medidas_hoy": [
   {
    "t": "2026-11-29T07:45",
    "altura": 0.75
   }
  ],
  "proximas": [
   {
    "t": "2026-11-29T18:00",
    "altura": 0.6,
    "fuente": "SHN",
    "corr_h": 0.0,
    "plazo": 0,
    "ancla": null,
    "chance": 8,
    "n": 79,
    "rango": [
     0.44,
     0.83
    ],
    "mas_bajo": 0.19,
    "en_curso": true,
    "bajo_ref": true
   },
   {
    "t": "2026-11-30T08:00",
    "altura": 0.6,
    "fuente": "SHN",
    "corr_h": 0.0,
    "plazo": 0,
    "ancla": null,
    "chance": 8,
    "n": 79,
    "rango": [
     0.44,
     0.83
    ],
    "mas_bajo": 0.19,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-11-30T20:00",
    "t_mod": "2026-11-30T17:00",
    "altura": 0.36,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "ancla": null,
    "chance": 31,
    "n": 55,
    "rango": [
     0.28,
     0.64
    ],
    "mas_bajo": 0.17,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-01T10:00",
    "t_mod": "2026-12-01T07:00",
    "altura": 0.79,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 42,
    "rango": [
     0.82,
     1.07
    ],
    "mas_bajo": 0.64,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-01T20:00",
    "t_mod": "2026-12-01T17:00",
    "altura": 0.32,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "ancla": null,
    "chance": 21,
    "n": 42,
    "rango": [
     0.35,
     0.6
    ],
    "mas_bajo": 0.17,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-02T09:00",
    "t_mod": "2026-12-02T06:00",
    "altura": 0.85,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 29,
    "rango": [
     0.85,
     1.19
    ],
    "mas_bajo": 0.76,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-02T17:00",
    "t_mod": "2026-12-02T14:00",
    "altura": 1.73,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 29,
    "rango": [
     1.73,
     2.07
    ],
    "mas_bajo": 1.64,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 55,
     "promedio": 0.11,
     "bajo_mas": 10,
     "peor": -0.19,
     "peor_fecha": "2026-11-24T02:45"
    },
    "2": {
     "n": 42,
     "promedio": 0.17,
     "bajo_mas": 3,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 29,
     "promedio": 0.19,
     "bajo_mas": 3,
     "peor": -0.09,
     "peor_fecha": "2026-11-17T18:45"
    },
    "4": {
     "n": 8,
     "promedio": 0.06,
     "bajo_mas": 3,
     "peor": -0.25,
     "peor_fecha": "2026-11-23T14:45"
    }
   },
   "shn": {
    "n": 79,
    "promedio": 0.03,
    "bajo_mas": 30,
    "peor": -0.41,
    "peor_fecha": "2026-11-18T20:00"
   },
   "hora": {
    "mediana": 2.8,
    "n": 126,
    "aplicada": 3.0,
    "mas_tarde": 112
   },
   "subida": {
    "mediana": 5.0,
    "n": 73,
    "aplicada": 5.0
   },
   "medidas": 75,
   "bajo_ref": 9,
   "mas_baja": {
    "hora": "2026-11-04T23:45",
    "altura": 0.19
   },
   "desde": "2026-10-17",
   "hasta": "2026-11-29",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 58
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.12,
   "peor_1d": -0.16,
   "n_1d": 42,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
