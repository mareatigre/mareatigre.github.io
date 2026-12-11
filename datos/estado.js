// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-11T16:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-11T14:45",
  "altura": 1.05,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-11T05:45",
  "altura": 2.16,
  "lecturas": 15
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-11T07:35",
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
  "Alturas SHN": "2026-12-11T16:00",
  "Modelo SHN": "2026-12-11T16:00",
  "Ríos INA": "2026-12-11T16:00"
 },
 "modelo": {
  "inicializado": "2026-12-11T03:00",
  "horas": 13.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.86,
  "tendencia": -0.009,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-11",
   "hora": "23:00",
   "pico": 1.5,
   "eff": 1.5,
   "fuente": "SHN",
   "plazo_h": 7.0,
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
    1.23,
    1.77
   ],
   "ina": {
    "pico": 1.79,
    "hora": "2026-12-11T23:00",
    "alto": 2.19,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-12",
   "hora": "23:00",
   "pico": 1.56,
   "eff": 1.56,
   "fuente": "modelo",
   "plazo_h": 31.0,
   "margen": 0.4,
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
    2.08
   ],
   "ina": {
    "pico": 1.89,
    "hora": "2026-12-13T00:00",
    "alto": 2.29,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-13",
   "hora": "00:00",
   "pico": 1.57,
   "eff": 1.57,
   "fuente": "modelo",
   "plazo_h": 32.0,
   "margen": 0.41,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 2,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    1.05,
    2.09
   ],
   "ina": {
    "pico": 1.89,
    "hora": "2026-12-13T00:00",
    "alto": 2.29,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-14",
   "hora": "22:00",
   "pico": 1.35,
   "eff": 1.35,
   "fuente": "modelo",
   "plazo_h": 78.0,
   "margen": 0.49,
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
    0.72,
    1.98
   ],
   "ina": {
    "pico": 1.76,
    "hora": "2026-12-15T01:00",
    "alto": 2.16,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-15",
   "hora": "00:00",
   "pico": 1.31,
   "eff": 1.31,
   "fuente": "modelo",
   "plazo_h": 80.0,
   "margen": 0.5,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 1,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    0.67,
    1.95
   ],
   "ina": {
    "pico": 1.76,
    "hora": "2026-12-15T01:00",
    "alto": 2.16,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  }
 ],
 "resultados_plazo": {
  "1": [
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
   }
  ],
  "2": [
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
   }
  ],
  "3": [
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
   }
  ],
  "4": [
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
    "casos": 92,
    "picos": 44,
    "sesgo": 0.25,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 47,
    "picos": 19,
    "sesgo": 0.05,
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
  "total_picos": 74,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-11T03:00",
  "hasta": "2026-12-15T03:00",
  "pico": 2.29,
  "hora": "2026-12-11T06:00",
  "alto": 2.69,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-11T14:45",
   "altura": 1.05,
   "va": "bajando"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-11T19:00",
    "t_mod": "2026-12-11T16:00",
    "altura": 0.78,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 68,
    "rango": [
     0.7,
     1.07
    ],
    "mas_bajo": 0.57,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-12T05:00",
    "t_mod": "2026-12-12T05:00",
    "altura": 1.02,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 1,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 68,
    "rango": [
     0.94,
     1.31
    ],
    "mas_bajo": 0.81,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-12T18:00",
    "t_mod": "2026-12-12T15:00",
    "altura": 0.67,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 52,
    "rango": [
     0.7,
     0.96
    ],
    "mas_bajo": 0.52,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T05:00",
    "t_mod": "2026-12-13T05:00",
    "altura": 1.13,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 2,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 52,
    "rango": [
     1.16,
     1.42
    ],
    "mas_bajo": 0.98,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T19:00",
    "t_mod": "2026-12-13T16:00",
    "altura": 0.47,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 8,
    "n": 37,
    "rango": [
     0.43,
     0.88
    ],
    "mas_bajo": 0.18,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-14T05:00",
    "t_mod": "2026-12-14T05:00",
    "altura": 0.69,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 3,
    "sin_corr": true,
    "ancla": null,
    "chance": 3,
    "n": 37,
    "rango": [
     0.65,
     1.1
    ],
    "mas_bajo": 0.4,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-14T19:00",
    "t_mod": "2026-12-14T16:00",
    "altura": 0.46,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 31,
    "n": 13,
    "rango": [
     0.21,
     0.83
    ],
    "mas_bajo": 0.09,
    "en_curso": false,
    "bajo_ref": true
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 68,
     "promedio": 0.12,
     "bajo_mas": 13,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 52,
     "promedio": 0.18,
     "bajo_mas": 4,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 37,
     "promedio": 0.18,
     "bajo_mas": 5,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 13,
     "promedio": 0.07,
     "bajo_mas": 5,
     "peor": -0.37,
     "peor_fecha": "2026-12-10T13:45"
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
    "n": 157,
    "aplicada": 3.0,
    "mas_tarde": 137
   },
   "subida": {
    "mediana": 5.0,
    "n": 88,
    "aplicada": 5.0
   },
   "medidas": 92,
   "bajo_ref": 11,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-10",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 74
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.12,
   "peor_1d": -0.19,
   "n_1d": 61,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
