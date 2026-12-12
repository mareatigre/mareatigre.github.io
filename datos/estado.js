// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-12T11:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-12T09:45",
  "altura": 1.07,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-12T00:45",
  "altura": 1.53,
  "lecturas": 10
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-12T07:35",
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
  "Alturas SHN": "2026-12-12T11:00",
  "Modelo SHN": "2026-12-12T11:00",
  "Ríos INA": "2026-12-12T11:00"
 },
 "modelo": {
  "inicializado": "2026-12-12T03:00",
  "horas": 8.0,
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
   "fecha": "2026-12-12",
   "hora": "23:00",
   "pico": 1.8,
   "eff": 1.8,
   "fuente": "SHN",
   "plazo_h": 12.0,
   "margen": 0.25,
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
    1.48,
    2.12
   ],
   "ina": {
    "pico": 1.77,
    "hora": "2026-12-13T00:00",
    "alto": 2.16,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-13",
   "hora": "00:00",
   "pico": 1.65,
   "eff": 1.65,
   "fuente": "modelo",
   "plazo_h": 13.0,
   "margen": 0.32,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 1,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    1.24,
    2.06
   ],
   "ina": {
    "pico": 1.77,
    "hora": "2026-12-13T00:00",
    "alto": 2.16,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-14",
   "hora": "23:00",
   "pico": 1.3,
   "eff": 1.3,
   "fuente": "modelo",
   "plazo_h": 60.0,
   "margen": 0.43,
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
    0.75,
    1.85
   ],
   "ina": {
    "pico": 1.77,
    "hora": "2026-12-15T02:00",
    "alto": 2.16,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-15",
   "hora": "23:00",
   "pico": 1.96,
   "eff": 1.96,
   "fuente": "modelo",
   "plazo_h": 84.0,
   "margen": 0.49,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 19,
    "2.50": 14,
    "2.90": 3
   },
   "rango": [
    1.33,
    2.59
   ],
   "ina": {
    "pico": 1.4,
    "hora": "2026-12-15T21:00",
    "alto": 1.79,
    "borde": true
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-16",
   "hora": "00:00",
   "pico": 1.94,
   "eff": 1.94,
   "fuente": "modelo",
   "plazo_h": 85.0,
   "margen": 0.5,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 18,
    "2.50": 13,
    "2.90": 3
   },
   "rango": [
    1.3,
    2.58
   ],
   "ina": {
    "pico": 1.4,
    "hora": "2026-12-15T21:00",
    "alto": 1.79,
    "borde": true
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-11",
   "previsto": 2.17,
   "real": 2.16
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-11",
    "previsto": 2.17,
    "real": 2.16
   }
  ],
  "2": [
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
   },
   {
    "fecha": "2026-12-11",
    "previsto": 2.17,
    "real": 2.16
   }
  ],
  "3": [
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
    "casos": 50,
    "picos": 20,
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
  "total_picos": 75,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-11T21:00",
  "hasta": "2026-12-15T21:00",
  "pico": 1.81,
  "hora": "2026-12-11T23:00",
  "alto": 2.19,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-12T09:45",
   "altura": 1.07,
   "va": "subiendo"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-12T06:45",
    "altura": 0.9
   }
  ],
  "proximas": [
   {
    "t": "2026-12-12T18:00",
    "t_mod": "2026-12-12T15:00",
    "altura": 0.73,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 70,
    "rango": [
     0.64,
     1.02
    ],
    "mas_bajo": 0.52,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T19:00",
    "t_mod": "2026-12-13T16:00",
    "altura": 0.43,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 9,
    "n": 54,
    "rango": [
     0.45,
     0.72
    ],
    "mas_bajo": 0.28,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-14T06:00",
    "t_mod": "2026-12-14T06:00",
    "altura": 0.77,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 2,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 54,
    "rango": [
     0.79,
     1.06
    ],
    "mas_bajo": 0.62,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-14T19:00",
    "t_mod": "2026-12-14T16:00",
    "altura": 0.46,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 13,
    "n": 39,
    "rango": [
     0.39,
     0.86
    ],
    "mas_bajo": 0.17,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-15T09:00",
    "t_mod": "2026-12-15T06:00",
    "altura": 0.9,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 39,
    "rango": [
     0.83,
     1.3
    ],
    "mas_bajo": 0.61,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-15T19:00",
    "t_mod": "2026-12-15T16:00",
    "altura": 0.81,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 13,
    "rango": [
     0.56,
     1.18
    ],
    "mas_bajo": 0.44,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 70,
     "promedio": 0.11,
     "bajo_mas": 14,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 54,
     "promedio": 0.17,
     "bajo_mas": 5,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 39,
     "promedio": 0.18,
     "bajo_mas": 6,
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
    "n": 163,
    "aplicada": 3.0,
    "mas_tarde": 143
   },
   "subida": {
    "mediana": 5.0,
    "n": 89,
    "aplicada": 5.0
   },
   "medidas": 94,
   "bajo_ref": 11,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-12",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 76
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
