// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2027-01-01T12:00",
 "referencia": "San Fernando",
 "nivel": "normal",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2027-01-01T10:45",
  "altura": 0.91,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2027-01-01T02:45",
  "altura": 1.98,
  "lecturas": 11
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
  "Alturas SHN": "2027-01-01T12:00",
  "Modelo SHN": "2027-01-01T12:00",
  "Ríos INA": "2027-01-01T12:00"
 },
 "modelo": {
  "inicializado": "2027-01-01T03:00",
  "horas": 9.0,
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
   "pico": 1.66,
   "eff": 1.66,
   "fuente": "modelo",
   "plazo_h": 11.0,
   "margen": 0.31,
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
    1.26,
    2.06
   ],
   "ina": {
    "pico": 2.62,
    "hora": "2027-01-02T04:00",
    "alto": 2.97,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-02",
   "hora": "03:00",
   "pico": 2.27,
   "eff": 2.27,
   "fuente": "modelo",
   "plazo_h": 15.0,
   "margen": 0.35,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.40": 35,
    "2.50": 25,
    "2.90": 3
   },
   "rango": [
    1.83,
    2.71
   ],
   "ina": {
    "pico": 2.62,
    "hora": "2027-01-02T04:00",
    "alto": 2.97,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-03",
   "hora": "04:00",
   "pico": 1.47,
   "eff": 1.47,
   "fuente": "modelo",
   "plazo_h": 40.0,
   "margen": 0.4,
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
    0.95,
    1.99
   ],
   "ina": {
    "pico": 1.82,
    "hora": "2027-01-03T04:00",
    "alto": 2.18,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-04",
   "hora": "20:00",
   "pico": 1.43,
   "eff": 1.43,
   "fuente": "modelo",
   "plazo_h": 80.0,
   "margen": 0.46,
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
    0.84,
    2.02
   ],
   "ina": {
    "pico": 1.64,
    "hora": "2027-01-04T20:00",
    "alto": 1.99,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-05",
   "hora": "03:00",
   "pico": 1.8,
   "eff": 1.8,
   "fuente": "modelo",
   "plazo_h": 87.0,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.40": 11,
    "2.50": 7,
    "2.90": 1
   },
   "rango": [
    1.18,
    2.42
   ],
   "ina": {
    "pico": 1.58,
    "hora": "2027-01-04T21:00",
    "alto": 1.93,
    "borde": true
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
  "emitido": "2026-12-31T21:00",
  "hasta": "2027-01-04T21:00",
  "pico": 2.62,
  "hora": "2027-01-02T04:00",
  "alto": 2.97,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2027-01-01T10:45",
   "altura": 0.91,
   "va": "bajando"
  },
  "medidas_hoy": [],
  "proximas": [
   {
    "t": "2027-01-01T16:00",
    "t_mod": "2027-01-01T14:00",
    "altura": 0.34,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 1,
    "sin_corr": false,
    "ancla": null,
    "chance": 42,
    "n": 100,
    "rango": [
     0.2,
     0.64
    ],
    "mas_bajo": 0.13,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-02T16:00",
    "t_mod": "2027-01-02T16:00",
    "altura": 0.77,
    "fuente": "modelo",
    "corr_h": 0.0,
    "plazo": 2,
    "sin_corr": true,
    "ancla": null,
    "chance": 0,
    "n": 82,
    "rango": [
     0.68,
     1.08
    ],
    "mas_bajo": 0.54,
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
    "n": 82,
    "rango": [
     0.65,
     1.05
    ],
    "mas_bajo": 0.51,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2027-01-03T17:00",
    "t_mod": "2027-01-03T15:00",
    "altura": 0.51,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 9,
    "n": 82,
    "rango": [
     0.42,
     0.82
    ],
    "mas_bajo": 0.28,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-04T01:00",
    "t_mod": "2027-01-03T23:00",
    "altura": 0.47,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 14,
    "n": 65,
    "rango": [
     0.38,
     0.79
    ],
    "mas_bajo": 0.18,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-04T15:00",
    "t_mod": "2027-01-04T13:00",
    "altura": 0.77,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 65,
    "rango": [
     0.68,
     1.09
    ],
    "mas_bajo": 0.48,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 100,
     "promedio": 0.1,
     "bajo_mas": 26,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 82,
     "promedio": 0.15,
     "bajo_mas": 12,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 65,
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
    "n": 247,
    "aplicada": 2.0,
    "mas_tarde": 212
   },
   "subida": {
    "mediana": 4.5,
    "n": 122,
    "aplicada": 4.5
   },
   "medidas": 126,
   "bajo_ref": 15,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-31",
   "rio_rosario": [
    3.75,
    5.11
   ],
   "casos_reales": 107
  },
  "semana_antes": {
   "hora": 2.0,
   "prom_1d": 0.09,
   "peor_1d": -0.21,
   "n_1d": 91,
   "dias": 7
  },
  "se_movio": [],
  "min_casos": 8
 }
};
