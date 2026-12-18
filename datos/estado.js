// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-18T09:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-18T07:45",
  "altura": 1.18,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-18T02:45",
  "altura": 1.82,
  "lecturas": 8
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-18T07:35",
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
  "Alturas SHN": "2026-12-18T09:00",
  "Modelo SHN": "2026-12-18T09:00",
  "Ríos INA": "2026-12-18T09:00"
 },
 "modelo": {
  "inicializado": "2026-12-18T03:00",
  "horas": 6.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.84,
  "tendencia": -0.003,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-18",
   "hora": "14:30",
   "pico": 2.02,
   "eff": 2.02,
   "fuente": "SHN",
   "plazo_h": 5.5,
   "margen": 0.19,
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
    1.77,
    2.27
   ],
   "ina": {
    "pico": 1.12,
    "hora": "2026-12-18T09:00",
    "alto": 1.39,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-19",
   "hora": "04:00",
   "pico": 1.78,
   "eff": 1.78,
   "fuente": "modelo",
   "plazo_h": 19.0,
   "margen": 0.34,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 3,
    "2.50": 2,
    "2.90": 0
   },
   "rango": [
    1.34,
    2.22
   ],
   "ina": {
    "pico": 1.82,
    "hora": "2026-12-19T04:00",
    "alto": 2.09,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-20",
   "hora": "03:00",
   "pico": 1.7,
   "eff": 1.7,
   "fuente": "modelo",
   "plazo_h": 42.0,
   "margen": 0.4,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 4,
    "2.50": 2,
    "2.90": 0
   },
   "rango": [
    1.19,
    2.21
   ],
   "ina": {
    "pico": 1.83,
    "hora": "2026-12-20T03:00",
    "alto": 2.1,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-21",
   "hora": "17:00",
   "pico": 1.23,
   "eff": 1.23,
   "fuente": "modelo",
   "plazo_h": 80.0,
   "margen": 0.46,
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
    0.64,
    1.82
   ],
   "ina": {
    "pico": 1.23,
    "hora": "2026-12-21T17:00",
    "alto": 1.51,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-22",
   "hora": "03:00",
   "pico": 1.43,
   "eff": 1.43,
   "fuente": "modelo",
   "plazo_h": 90.0,
   "margen": 0.49,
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
    0.8,
    2.06
   ],
   "ina": {
    "pico": 1.01,
    "hora": "2026-12-21T21:00",
    "alto": 1.28,
    "borde": true
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-17",
   "previsto": 1.34,
   "real": 1.51
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.34,
    "real": 1.51
   }
  ],
  "2": [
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
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.3,
    "real": 1.51
   }
  ],
  "3": [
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
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.38,
    "real": 1.51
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
    "casos": 63,
    "picos": 29,
    "sesgo": 0.42,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 109,
    "picos": 50,
    "sesgo": 0.24,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 57,
    "picos": 23,
    "sesgo": 0.07,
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
  "total_picos": 84,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-17T21:00",
  "hasta": "2026-12-21T21:00",
  "pico": 1.83,
  "hora": "2026-12-20T03:00",
  "alto": 2.1,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-18T07:45",
   "altura": 1.18,
   "va": "bajando"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-18T09:00",
    "t_mod": "2026-12-18T09:00",
    "altura": 0.98,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 1,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 79,
    "rango": [
     0.85,
     1.26
    ],
    "mas_bajo": 0.77,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-18T22:00",
    "t_mod": "2026-12-18T19:00",
    "altura": 0.66,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 79,
    "rango": [
     0.53,
     0.94
    ],
    "mas_bajo": 0.45,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-19T21:00",
    "t_mod": "2026-12-19T18:00",
    "altura": 0.9,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 63,
    "rango": [
     0.84,
     1.19
    ],
    "mas_bajo": 0.72,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-20T23:00",
    "t_mod": "2026-12-20T20:00",
    "altura": 0.1,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 87,
    "n": 45,
    "rango": [
     0.01,
     0.47
    ],
    "mas_bajo": -0.19,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-21T14:00",
    "t_mod": "2026-12-21T11:00",
    "altura": 0.95,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 45,
    "rango": [
     0.86,
     1.32
    ],
    "mas_bajo": 0.66,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 79,
     "promedio": 0.1,
     "bajo_mas": 18,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 63,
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
    "n": 187,
    "aplicada": 3.0,
    "mas_tarde": 165
   },
   "subida": {
    "mediana": 5.0,
    "n": 99,
    "aplicada": 5.0
   },
   "medidas": 103,
   "bajo_ref": 13,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-17",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 85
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
