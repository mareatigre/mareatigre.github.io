// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2027-01-02T11:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2027-01-02T10:45",
  "altura": 1.5,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2027-01-02T02:45",
  "altura": 2.79,
  "lecturas": 11
 },
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2027-01-01T19:35",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2027-01-02T07:35",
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
  "Alturas SHN": "2027-01-02T11:00",
  "Modelo SHN": "2027-01-02T11:00",
  "Ríos INA": "2027-01-02T11:00"
 },
 "modelo": {
  "inicializado": "2027-01-02T03:00",
  "horas": 8.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 5.11,
  "tendencia": 0.031,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": null,
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2027-01-02",
   "hora": "10:00",
   "pico": 1.22,
   "eff": 1.22,
   "fuente": "modelo",
   "plazo_h": 0.0,
   "margen": 0.21,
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
    0.95,
    1.49
   ],
   "ina": {
    "pico": 2.59,
    "hora": "2027-01-02T04:00",
    "alto": 2.98,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-03",
   "hora": "04:00",
   "pico": 1.53,
   "eff": 1.53,
   "fuente": "modelo",
   "plazo_h": 17.0,
   "margen": 0.35,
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
    1.08,
    1.98
   ],
   "ina": {
    "pico": 1.87,
    "hora": "2027-01-03T04:00",
    "alto": 2.26,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-04",
   "hora": "20:00",
   "pico": 1.42,
   "eff": 1.42,
   "fuente": "modelo",
   "plazo_h": 57.0,
   "margen": 0.42,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 1,
    "2.50": 1,
    "2.90": 0
   },
   "rango": [
    0.88,
    1.96
   ],
   "ina": {
    "pico": 1.62,
    "hora": "2027-01-05T02:00",
    "alto": 2.01,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-05",
   "hora": "04:00",
   "pico": 1.77,
   "eff": 1.77,
   "fuente": "modelo",
   "plazo_h": 65.0,
   "margen": 0.43,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 7,
    "2.50": 4,
    "2.90": 0
   },
   "rango": [
    1.22,
    2.32
   ],
   "ina": {
    "pico": 2.04,
    "hora": "2027-01-05T06:00",
    "alto": 2.43,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-06",
   "hora": "00:00",
   "pico": 1.09,
   "eff": 1.09,
   "fuente": "modelo",
   "plazo_h": 85.0,
   "margen": 0.47,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": true,
   "prob": {
    "2.40": 0,
    "2.50": 0,
    "2.90": 0
   },
   "rango": [
    0.48,
    1.7
   ],
   "ina": {
    "pico": 1.64,
    "hora": "2027-01-05T21:00",
    "alto": 2.03,
    "borde": true
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-12-19",
   "previsto": 1.82,
   "real": 2.15
  },
  {
   "fecha": "2026-12-20",
   "previsto": 1.67,
   "real": 1.75
  },
  {
   "fecha": "2026-12-21",
   "previsto": 1.15,
   "real": 1.63
  },
  {
   "fecha": "2026-12-22",
   "previsto": 1.71,
   "real": 1.53
  },
  {
   "fecha": "2026-12-23",
   "previsto": 1.49,
   "real": 1.49
  },
  {
   "fecha": "2026-12-24",
   "previsto": 1.29,
   "real": 1.86
  },
  {
   "fecha": "2026-12-25",
   "previsto": 1.63,
   "real": 2.07
  },
  {
   "fecha": "2026-12-26",
   "previsto": 1.32,
   "real": 1.92
  },
  {
   "fecha": "2026-12-27",
   "previsto": 2.21,
   "real": 2.57
  },
  {
   "fecha": "2026-12-28",
   "previsto": 2.03,
   "real": 2.16
  },
  {
   "fecha": "2026-12-29",
   "previsto": 1.22,
   "real": 1.7
  },
  {
   "fecha": "2026-12-30",
   "previsto": 3.05,
   "real": 3.11
  },
  {
   "fecha": "2026-12-31",
   "previsto": 3.0,
   "real": 3.29
  },
  {
   "fecha": "2027-01-01",
   "previsto": 1.71,
   "real": 1.98
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-12-19",
    "previsto": 1.82,
    "real": 2.15
   },
   {
    "fecha": "2026-12-20",
    "previsto": 1.67,
    "real": 1.75
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.15,
    "real": 1.63
   },
   {
    "fecha": "2026-12-22",
    "previsto": 1.71,
    "real": 1.53
   },
   {
    "fecha": "2026-12-23",
    "previsto": 1.49,
    "real": 1.49
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.29,
    "real": 1.86
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.63,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.32,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.21,
    "real": 2.57
   },
   {
    "fecha": "2026-12-28",
    "previsto": 2.03,
    "real": 2.16
   },
   {
    "fecha": "2026-12-29",
    "previsto": 1.22,
    "real": 1.7
   },
   {
    "fecha": "2026-12-30",
    "previsto": 3.05,
    "real": 3.11
   },
   {
    "fecha": "2026-12-31",
    "previsto": 3.0,
    "real": 3.29
   },
   {
    "fecha": "2027-01-01",
    "previsto": 1.71,
    "real": 1.98
   }
  ],
  "2": [
   {
    "fecha": "2026-12-19",
    "previsto": 2.15,
    "real": 2.15
   },
   {
    "fecha": "2026-12-20",
    "previsto": 1.83,
    "real": 1.75
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.2,
    "real": 1.63
   },
   {
    "fecha": "2026-12-22",
    "previsto": 1.45,
    "real": 1.53
   },
   {
    "fecha": "2026-12-23",
    "previsto": 1.89,
    "real": 1.49
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.33,
    "real": 1.86
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.57,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.36,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.28,
    "real": 2.57
   },
   {
    "fecha": "2026-12-28",
    "previsto": 2.12,
    "real": 2.16
   },
   {
    "fecha": "2026-12-29",
    "previsto": 1.22,
    "real": 1.7
   },
   {
    "fecha": "2026-12-30",
    "previsto": 3.06,
    "real": 3.11
   },
   {
    "fecha": "2026-12-31",
    "previsto": 3.33,
    "real": 3.29
   },
   {
    "fecha": "2027-01-01",
    "previsto": 1.71,
    "real": 1.98
   }
  ],
  "3": [
   {
    "fecha": "2026-12-19",
    "previsto": 2.23,
    "real": 2.15
   },
   {
    "fecha": "2026-12-20",
    "previsto": 1.85,
    "real": 1.75
   },
   {
    "fecha": "2026-12-21",
    "previsto": 1.23,
    "real": 1.63
   },
   {
    "fecha": "2026-12-22",
    "previsto": 1.69,
    "real": 1.53
   },
   {
    "fecha": "2026-12-23",
    "previsto": 1.4,
    "real": 1.49
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.35,
    "real": 1.86
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.68,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.37,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.14,
    "real": 2.57
   },
   {
    "fecha": "2026-12-28",
    "previsto": 1.95,
    "real": 2.16
   },
   {
    "fecha": "2026-12-29",
    "previsto": 1.21,
    "real": 1.7
   },
   {
    "fecha": "2026-12-30",
    "previsto": 3.03,
    "real": 3.11
   },
   {
    "fecha": "2026-12-31",
    "previsto": 3.33,
    "real": 3.29
   },
   {
    "fecha": "2027-01-01",
    "previsto": 1.67,
    "real": 1.98
   }
  ],
  "4": [
   {
    "fecha": "2026-12-21",
    "previsto": 1.07,
    "real": 1.63
   },
   {
    "fecha": "2026-12-24",
    "previsto": 1.34,
    "real": 1.86
   },
   {
    "fecha": "2026-12-25",
    "previsto": 1.72,
    "real": 2.07
   },
   {
    "fecha": "2026-12-26",
    "previsto": 1.38,
    "real": 1.92
   },
   {
    "fecha": "2026-12-27",
    "previsto": 2.11,
    "real": 2.57
   },
   {
    "fecha": "2026-12-30",
    "previsto": 1.33,
    "real": 2.47
   }
  ]
 },
 "experiencia": {
  "franjas": [
   {
    "desde": null,
    "hasta": 1.0,
    "casos": 67,
    "picos": 32,
    "sesgo": 0.44,
    "pocos": false
   },
   {
    "desde": 1.0,
    "hasta": 1.5,
    "casos": 141,
    "picos": 64,
    "sesgo": 0.28,
    "pocos": false
   },
   {
    "desde": 1.5,
    "hasta": 2.0,
    "casos": 79,
    "picos": 33,
    "sesgo": 0.1,
    "pocos": false
   },
   {
    "desde": 2.0,
    "hasta": 2.5,
    "casos": 17,
    "picos": 9,
    "sesgo": 0.19,
    "pocos": false
   },
   {
    "desde": 2.5,
    "hasta": null,
    "casos": 14,
    "picos": 5,
    "sesgo": -0.4,
    "pocos": false
   }
  ],
  "total_picos": 108,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2027-01-01T21:00",
  "hasta": "2027-01-05T21:00",
  "pico": 2.59,
  "hora": "2027-01-02T04:00",
  "alto": 2.98,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2027-01-02T10:45",
   "altura": 1.5,
   "va": "bajando"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2027-01-02T17:00",
    "t_mod": "2027-01-02T15:00",
    "altura": 0.8,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 101,
    "rango": [
     0.66,
     1.1
    ],
    "mas_bajo": 0.59,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2027-01-03T17:00",
    "t_mod": "2027-01-03T15:00",
    "altura": 0.56,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 2,
    "n": 84,
    "rango": [
     0.48,
     0.93
    ],
    "mas_bajo": 0.33,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-04T01:00",
    "t_mod": "2027-01-03T23:00",
    "altura": 0.5,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 8,
    "n": 84,
    "rango": [
     0.42,
     0.87
    ],
    "mas_bajo": 0.27,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-04T15:00",
    "t_mod": "2027-01-04T13:00",
    "altura": 0.7,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 84,
    "rango": [
     0.62,
     1.07
    ],
    "mas_bajo": 0.47,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2027-01-05T03:00",
    "t_mod": "2027-01-05T01:00",
    "altura": 1.15,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 67,
    "rango": [
     1.06,
     1.56
    ],
    "mas_bajo": 0.86,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2027-01-05T16:00",
    "t_mod": "2027-01-05T14:00",
    "altura": 0.85,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 67,
    "rango": [
     0.76,
     1.26
    ],
    "mas_bajo": 0.56,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 101,
     "promedio": 0.1,
     "bajo_mas": 26,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 84,
     "promedio": 0.16,
     "bajo_mas": 12,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 67,
     "promedio": 0.16,
     "bajo_mas": 14,
     "peor": -0.29,
     "peor_fecha": "2026-12-10T13:45"
    },
    "4": {
     "n": 25,
     "promedio": 0.03,
     "bajo_mas": 11,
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
    "mediana": 1.8,
    "n": 252,
    "aplicada": 2.0,
    "mas_tarde": 214
   },
   "subida": {
    "mediana": 4.5,
    "n": 124,
    "aplicada": 4.5
   },
   "medidas": 128,
   "bajo_ref": 15,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2027-01-01",
   "rio_rosario": [
    3.75,
    5.11
   ],
   "casos_reales": 109
  },
  "semana_antes": {
   "hora": 2.0,
   "prom_1d": 0.09,
   "peor_1d": -0.21,
   "n_1d": 93,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
