// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-10T17:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-10T16:31",
  "altura": 0.26,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-10T00:00",
  "altura": 1.33,
  "lecturas": 188
 },
 "senal_ina": "fuerte",
 "avisos_memoria": null,
 "pron_memoria": {
  "leido": "2026-12-10T07:35",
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
  "Alturas SHN": "2026-12-10T17:00",
  "Modelo SHN": "2026-12-10T17:00",
  "Ríos INA": "2026-12-10T17:00"
 },
 "modelo": {
  "inicializado": "2026-12-10T09:00",
  "horas": 8.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 4.88,
  "tendencia": -0.003,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-10",
   "hora": "23:00",
   "pico": 1.44,
   "eff": 1.44,
   "fuente": "modelo",
   "plazo_h": 6.0,
   "margen": 0.26,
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
    1.1,
    1.78
   ],
   "ina": {
    "pico": 2.25,
    "hora": "2026-12-11T05:00",
    "alto": 2.64,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-11",
   "hora": "08:00",
   "pico": 1.73,
   "eff": 1.73,
   "fuente": "modelo",
   "plazo_h": 15.0,
   "margen": 0.33,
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
    1.3,
    2.16
   ],
   "ina": {
    "pico": 2.34,
    "hora": "2026-12-11T06:00",
    "alto": 2.73,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-12",
   "hora": "21:00",
   "pico": 1.82,
   "eff": 1.82,
   "fuente": "modelo",
   "plazo_h": 52.0,
   "margen": 0.49,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 12,
    "2.50": 8,
    "2.90": 1
   },
   "rango": [
    1.19,
    2.45
   ],
   "ina": {
    "pico": 1.95,
    "hora": "2026-12-13T01:00",
    "alto": 2.34,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-13",
   "hora": "00:00",
   "pico": 1.78,
   "eff": 1.78,
   "fuente": "modelo",
   "plazo_h": 55.0,
   "margen": 0.5,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": true,
   "prob": {
    "2.40": 11,
    "2.50": 7,
    "2.90": 1
   },
   "rango": [
    1.14,
    2.42
   ],
   "ina": {
    "pico": 1.95,
    "hora": "2026-12-13T01:00",
    "alto": 2.34,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-14",
   "hora": "00:00",
   "pico": 1.42,
   "eff": 1.42,
   "fuente": "modelo",
   "plazo_h": 79.0,
   "margen": 0.54,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 3,
    "2.50": 2,
    "2.90": 0
   },
   "rango": [
    0.73,
    2.11
   ],
   "ina": {
    "pico": 1.63,
    "hora": "2026-12-14T01:00",
    "alto": 2.01,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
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
  },
  {
   "fecha": "2026-12-06",
   "previsto": 1.33,
   "real": 1.67
  },
  {
   "fecha": "2026-12-07",
   "previsto": 2.09,
   "real": 2.59
  },
  {
   "fecha": "2026-12-08",
   "previsto": 2.9,
   "real": 2.15
  },
  {
   "fecha": "2026-12-09",
   "previsto": 1.21,
   "real": 1.52
  }
 ],
 "resultados_plazo": {
  "1": [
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
   },
   {
    "fecha": "2026-12-06",
    "previsto": 1.33,
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 2.09,
    "real": 2.59
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.9,
    "real": 2.15
   },
   {
    "fecha": "2026-12-09",
    "previsto": 1.21,
    "real": 1.52
   }
  ],
  "2": [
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
   },
   {
    "fecha": "2026-12-06",
    "previsto": 1.32,
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.9,
    "real": 2.59
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.94,
    "real": 2.15
   },
   {
    "fecha": "2026-12-09",
    "previsto": 1.69,
    "real": 1.52
   }
  ],
  "3": [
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
   },
   {
    "fecha": "2026-12-06",
    "previsto": 1.42,
    "real": 1.67
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.63,
    "real": 2.59
   },
   {
    "fecha": "2026-12-08",
    "previsto": 2.91,
    "real": 2.15
   },
   {
    "fecha": "2026-12-09",
    "previsto": 1.56,
    "real": 1.5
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
    "real": 2.78
   },
   {
    "fecha": "2026-12-07",
    "previsto": 1.93,
    "real": 2.59
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 75,
    "picos": 41,
    "sesgo": 0.33,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 108,
    "picos": 58,
    "sesgo": 0.16,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 52,
    "picos": 22,
    "sesgo": -0.04,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 11,
    "picos": 8,
    "sesgo": -0.1,
    "pocos": false
   },
   {
    "desde": 2.5,
    "hasta": null,
    "casos": 19,
    "picos": 8,
    "sesgo": -0.74,
    "pocos": false
   }
  ],
  "total_picos": 99,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:30"
 },
 "ina_prono": {
  "emitido": "2026-12-10T03:00",
  "hasta": "2026-12-14T03:00",
  "pico": 2.34,
  "hora": "2026-12-11T06:00",
  "alto": 2.73,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-10T16:31",
   "altura": 0.26,
   "va": "quieta"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-10T05:49",
    "altura": 0.34
   },
   {
    "t": "2026-12-10T08:30",
    "altura": 0.33
   },
   {
    "t": "2026-12-10T10:19",
    "altura": 0.35
   },
   {
    "t": "2026-12-10T10:29",
    "altura": 0.35
   },
   {
    "t": "2026-12-10T14:09",
    "altura": 0.17
   },
   {
    "t": "2026-12-10T14:19",
    "altura": 0.17
   },
   {
    "t": "2026-12-10T14:29",
    "altura": 0.17
   }
  ],
  "proximas": [
   {
    "t": "2026-12-11T06:00",
    "t_mod": "2026-12-11T04:00",
    "altura": 1.06,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "ancla": null,
    "chance": 0,
    "n": 81,
    "rango": [
     0.97,
     1.38
    ],
    "mas_bajo": 0.55,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-11T17:00",
    "t_mod": "2026-12-11T15:00",
    "altura": 0.89,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "ancla": null,
    "chance": 1,
    "n": 81,
    "rango": [
     0.8,
     1.21
    ],
    "mas_bajo": 0.38,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2026-12-12T06:00",
    "t_mod": "2026-12-12T04:00",
    "altura": 1.05,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 57,
    "rango": [
     1.07,
     1.5
    ],
    "mas_bajo": 0.9,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-12T17:00",
    "t_mod": "2026-12-12T15:00",
    "altura": 0.75,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "ancla": null,
    "chance": 0,
    "n": 57,
    "rango": [
     0.77,
     1.2
    ],
    "mas_bajo": 0.6,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T06:00",
    "t_mod": "2026-12-13T04:00",
    "altura": 1.33,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 57,
    "rango": [
     1.21,
     1.95
    ],
    "mas_bajo": 1.03,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2026-12-13T17:00",
    "t_mod": "2026-12-13T15:00",
    "altura": 0.72,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "ancla": null,
    "chance": 0,
    "n": 57,
    "rango": [
     0.6,
     1.34
    ],
    "mas_bajo": 0.42,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 81,
     "promedio": 0.12,
     "bajo_mas": 15,
     "peor": -0.51,
     "peor_fecha": "2026-12-10T05:49"
    },
    "2": {
     "n": 57,
     "promedio": 0.2,
     "bajo_mas": 5,
     "peor": -0.15,
     "peor_fecha": "2026-11-20T22:45"
    },
    "3": {
     "n": 57,
     "promedio": 0.2,
     "bajo_mas": 11,
     "peor": -0.3,
     "peor_fecha": "2026-12-10T14:09"
    },
    "4": {
     "n": 17,
     "promedio": 0.01,
     "bajo_mas": 7,
     "peor": -0.38,
     "peor_fecha": "2026-12-10T14:09"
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
    "mediana": 1.8,
    "n": 195,
    "aplicada": 2.0,
    "mas_tarde": 155
   },
   "subida": {
    "mediana": 4.0,
    "n": 117,
    "aplicada": 4.0
   },
   "medidas": 122,
   "bajo_ref": 17,
   "mas_baja": {
    "hora": "2026-12-10T14:09",
    "altura": 0.17
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-10",
   "rio_rosario": [
    3.75,
    4.99
   ],
   "casos_reales": 95
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.11,
   "peor_1d": -0.19,
   "n_1d": 59,
   "dias": 7
  },
  "se_movio": [
   "la corrección de hora pasó de +3.0 h a +2.0 h",
   "a 1 día, la peor bajada de más pasó de -0.19 a -0.51 m"
  ],
  "min_casos": 8
 }
};
