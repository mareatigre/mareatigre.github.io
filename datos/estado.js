// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-13T00:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-12T22:45",
  "altura": 1.68,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": null,
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-12T19:35",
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
  "Alturas SHN": "2026-12-13T00:00",
  "Modelo SHN": "2026-12-13T00:00",
  "Ríos INA": "2026-12-13T00:00"
 },
 "modelo": {
  "inicializado": "2026-12-12T15:00",
  "horas": 9.0,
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
   "pico": 1.6,
   "eff": 1.6,
   "fuente": "SHN",
   "plazo_h": 0.0,
   "margen": 0.15,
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
    1.41,
    1.79
   ],
   "ina": {
    "pico": 1.87,
    "hora": "2026-12-13T00:00",
    "alto": 2.25,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-13",
   "hora": "00:00",
   "pico": 1.62,
   "eff": 1.62,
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
    1.33,
    1.91
   ],
   "ina": {
    "pico": 1.87,
    "hora": "2026-12-13T00:00",
    "alto": 2.25,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-14",
   "hora": "23:00",
   "pico": 1.33,
   "eff": 1.33,
   "fuente": "modelo",
   "plazo_h": 47.0,
   "margen": 0.42,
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
    0.79,
    1.87
   ],
   "ina": {
    "pico": 1.64,
    "hora": "2026-12-15T01:00",
    "alto": 2.02,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-15",
   "hora": "23:00",
   "pico": 1.8,
   "eff": 1.8,
   "fuente": "modelo",
   "plazo_h": 71.0,
   "margen": 0.46,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 10,
    "2.50": 6,
    "2.90": 1
   },
   "rango": [
    1.21,
    2.39
   ],
   "ina": {
    "pico": 2.12,
    "hora": "2026-12-16T02:00",
    "alto": 2.49,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-16",
   "hora": "00:00",
   "pico": 1.73,
   "eff": 1.73,
   "fuente": "modelo",
   "plazo_h": 72.0,
   "margen": 0.46,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 7,
    "2.50": 5,
    "2.90": 1
   },
   "rango": [
    1.14,
    2.32
   ],
   "ina": {
    "pico": 2.12,
    "hora": "2026-12-16T02:00",
    "alto": 2.49,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-12",
   "previsto": 1.59,
   "real": 1.68
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-12",
    "previsto": 1.59,
    "real": 1.68
   }
  ],
  "2": [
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
   },
   {
    "fecha": "2026-12-12",
    "previsto": 1.57,
    "real": 1.68
   }
  ],
  "3": [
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
   },
   {
    "fecha": "2026-12-12",
    "previsto": 1.57,
    "real": 1.68
   }
  ],
  "4": [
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
    "casos": 94,
    "picos": 45,
    "sesgo": 0.24,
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
  "total_picos": 76,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-12T09:00",
  "hasta": "2026-12-16T09:00",
  "pico": 2.12,
  "hora": "2026-12-16T02:00",
  "alto": 2.49,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-12T22:45",
   "altura": 1.68,
   "va": "subiendo"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2026-12-13T06:00",
    "t_mod": "2026-12-13T06:00",
    "altura": 1.09,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 1,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 71,
    "rango": [
     1.0,
     1.38
    ],
    "mas_bajo": 0.88,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T18:00",
    "t_mod": "2026-12-13T15:00",
    "altura": 0.47,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 11,
    "n": 71,
    "rango": [
     0.38,
     0.76
    ],
    "mas_bajo": 0.26,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-14T06:00",
    "t_mod": "2026-12-14T06:00",
    "altura": 0.7,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 2,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 55,
    "rango": [
     0.71,
     0.99
    ],
    "mas_bajo": 0.55,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-14T19:00",
    "t_mod": "2026-12-14T16:00",
    "altura": 0.5,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 5,
    "n": 55,
    "rango": [
     0.51,
     0.79
    ],
    "mas_bajo": 0.35,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-15T08:00",
    "t_mod": "2026-12-15T05:00",
    "altura": 0.9,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 40,
    "rango": [
     0.83,
     1.29
    ],
    "mas_bajo": 0.61,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-15T19:00",
    "t_mod": "2026-12-15T16:00",
    "altura": 0.83,
    "fuente": "modelo",
    "corr_h": 3.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 40,
    "rango": [
     0.76,
     1.22
    ],
    "mas_bajo": 0.54,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-16T06:00",
    "t_mod": "2026-12-16T06:00",
    "altura": 1.08,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 4,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 14,
    "rango": [
     0.84,
     1.44
    ],
    "mas_bajo": 0.71,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 71,
     "promedio": 0.11,
     "bajo_mas": 14,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 55,
     "promedio": 0.17,
     "bajo_mas": 5,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 40,
     "promedio": 0.17,
     "bajo_mas": 6,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 14,
     "promedio": 0.08,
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
    "n": 166,
    "aplicada": 3.0,
    "mas_tarde": 146
   },
   "subida": {
    "mediana": 4.5,
    "n": 90,
    "aplicada": 4.5
   },
   "medidas": 95,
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
   "casos_reales": 77
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.12,
   "peor_1d": -0.19,
   "n_1d": 62,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
