// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2027-01-01T19:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2027-01-01T17:45",
  "altura": 1.54,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2027-01-01T02:45",
  "altura": 1.98,
  "lecturas": 18
 },
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2026-12-30T19:35",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2027-01-01T07:35",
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
  "Alturas SHN": "2027-01-01T19:00",
  "Modelo SHN": "2027-01-01T19:00",
  "Ríos INA": "2027-01-01T19:00"
 },
 "modelo": {
  "inicializado": "2027-01-01T09:00",
  "horas": 10.0,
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
   "fecha": "2027-01-01",
   "hora": "23:00",
   "pico": 1.6,
   "eff": 1.6,
   "fuente": "modelo",
   "plazo_h": 4.0,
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
    1.26,
    1.94
   ],
   "ina": {
    "pico": 2.58,
    "hora": "2027-01-02T04:00",
    "alto": 2.96,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-02",
   "hora": "03:00",
   "pico": 2.25,
   "eff": 2.25,
   "fuente": "modelo",
   "plazo_h": 8.0,
   "margen": 0.3,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 31,
    "2.50": 20,
    "2.90": 1
   },
   "rango": [
    1.87,
    2.63
   ],
   "ina": {
    "pico": 2.58,
    "hora": "2027-01-02T04:00",
    "alto": 2.96,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-03",
   "hora": "04:00",
   "pico": 1.48,
   "eff": 1.48,
   "fuente": "modelo",
   "plazo_h": 33.0,
   "margen": 0.39,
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
    0.98,
    1.98
   ],
   "ina": {
    "pico": 1.84,
    "hora": "2027-01-03T04:00",
    "alto": 2.21,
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
   "plazo_h": 73.0,
   "margen": 0.44,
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
    0.85,
    1.99
   ],
   "ina": {
    "pico": 1.81,
    "hora": "2027-01-05T02:00",
    "alto": 2.19,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-05",
   "hora": "04:00",
   "pico": 1.9,
   "eff": 1.9,
   "fuente": "modelo",
   "plazo_h": 81.0,
   "margen": 0.47,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 14,
    "2.50": 10,
    "2.90": 2
   },
   "rango": [
    1.3,
    2.5
   ],
   "ina": {
    "pico": 2.17,
    "hora": "2027-01-05T05:00",
    "alto": 2.55,
    "borde": false
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-12-18",
   "previsto": 1.54,
   "real": 1.82
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-12-18",
    "previsto": 1.54,
    "real": 1.82
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-12-18",
    "previsto": 1.73,
    "real": 1.82
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-12-18",
    "previsto": 1.31,
    "real": 1.82
   },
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
   }
  ],
  "4": [
   {
    "fecha": "2026-12-18",
    "previsto": 1.68,
    "real": 1.82
   },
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
    "casos": 65,
    "picos": 31,
    "sesgo": 0.43,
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
    "casos": 14,
    "picos": 8,
    "sesgo": 0.11,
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
  "total_picos": 106,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2027-01-01T09:00",
  "hasta": "2027-01-05T09:00",
  "pico": 2.58,
  "hora": "2027-01-02T04:00",
  "alto": 2.96,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2027-01-01T17:45",
   "altura": 1.54,
   "va": "quieta"
  },
  "medidas_hoy": [
   {
    "t": "2027-01-01T12:45",
    "altura": 0.8
   }
  ],
  "proximas": [
   {
    "t": "2027-01-01T16:00",
    "t_mod": "2027-01-01T14:00",
    "altura": 0.35,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 42,
    "n": 101,
    "rango": [
     0.21,
     0.65
    ],
    "mas_bajo": 0.14,
    "en_curso": true,
    "bajo_ref": true
   },
   {
    "t": "2027-01-02T18:00",
    "t_mod": "2027-01-02T16:00",
    "altura": 0.77,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 101,
    "rango": [
     0.63,
     1.07
    ],
    "mas_bajo": 0.56,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2027-01-03T00:00",
    "t_mod": "2027-01-02T22:00",
    "altura": 0.74,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 83,
    "rango": [
     0.66,
     1.1
    ],
    "mas_bajo": 0.51,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2027-01-03T17:00",
    "t_mod": "2027-01-03T15:00",
    "altura": 0.55,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 2,
    "n": 83,
    "rango": [
     0.47,
     0.91
    ],
    "mas_bajo": 0.32,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-04T01:00",
    "t_mod": "2027-01-03T23:00",
    "altura": 0.5,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 8,
    "n": 66,
    "rango": [
     0.41,
     0.86
    ],
    "mas_bajo": 0.21,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-04T14:00",
    "t_mod": "2027-01-04T12:00",
    "altura": 0.71,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 66,
    "rango": [
     0.62,
     1.07
    ],
    "mas_bajo": 0.42,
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
     "n": 83,
     "promedio": 0.15,
     "bajo_mas": 12,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 66,
     "promedio": 0.15,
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
    "n": 250,
    "aplicada": 2.0,
    "mas_tarde": 212
   },
   "subida": {
    "mediana": 4.5,
    "n": 122,
    "aplicada": 4.5
   },
   "medidas": 127,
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
   "casos_reales": 108
  },
  "semana_antes": {
   "hora": 2.0,
   "prom_1d": 0.09,
   "peor_1d": -0.21,
   "n_1d": 92,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
