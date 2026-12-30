// Generado por vigia_servidor.py. No editar a mano: se reescribe en cada corrida.
window.VIGIA = {
 "ejemplo": false,
 "version": 1,
 "actualizado": "2026-12-30T11:00",
 "referencia": "San Fernando",
 "nivel": "alerta",
 "ocurriendo": false,
 "umbrales": {
  "compuesto": 2.4,
  "aviso": 2.5,
  "alerta": 2.9
 },
 "ultima_real": {
  "hora": "2026-12-30T09:45",
  "altura": 1.97,
  "fresco": true,
  "fuente": "INA"
 },
 "medido_hoy": {
  "hora": "2026-12-30T02:45",
  "altura": 2.06,
  "lecturas": 10
 },
 "senal_ina": "fuerte",
 "avisos_memoria": {
  "leido": "2026-12-29T19:35",
  "manual": true
 },
 "pron_memoria": {
  "leido": "2026-12-30T07:35",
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
  "Alturas SHN": "2026-12-30T11:00",
  "Modelo SHN": "2026-12-30T11:00",
  "Ríos INA": "2026-12-30T11:00"
 },
 "modelo": {
  "inicializado": "2026-12-30T03:00",
  "horas": 8.0,
  "usado": true,
  "atrasado": false,
  "vigente": true
 },
 "rio": {
  "estacion": "Rosario",
  "nivel": 5.09,
  "tendencia": 0.029,
  "ajuste": 0.0,
  "umbral": 5.0,
  "eta_dias": null
 },
 "escalera": {
  "centro": 3.0,
  "paso": 0.25,
  "cols": [
   2.75,
   3.0,
   3.25,
   3.5
  ]
 },
 "sube_al_final": false,
 "dias": [
  {
   "fecha": "2026-12-30",
   "hora": "23:00",
   "pico": 2.96,
   "eff": 2.96,
   "fuente": "modelo",
   "plazo_h": 12.0,
   "margen": 0.32,
   "etiqueta": "posible",
   "evento": "posible comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.75": 75,
    "3.00": 45,
    "3.25": 18,
    "3.50": 4
   },
   "rango": [
    2.56,
    3.36
   ],
   "ina": {
    "pico": 3.55,
    "hora": "2026-12-31T01:00",
    "alto": 3.89,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2026-12-31",
   "hora": "01:00",
   "pico": 3.0,
   "eff": 3.0,
   "fuente": "SHN",
   "plazo_h": 14.0,
   "margen": 0.27,
   "etiqueta": "alerta",
   "evento": "ALERTA comp.",
   "compuesto": true,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.75": 83,
    "3.00": 50,
    "3.25": 17,
    "3.50": 3
   },
   "rango": [
    2.66,
    3.34
   ],
   "ina": {
    "pico": 3.55,
    "hora": "2026-12-31T01:00",
    "alto": 3.89,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-01",
   "hora": "03:00",
   "pico": 1.76,
   "eff": 1.76,
   "fuente": "modelo",
   "plazo_h": 40.0,
   "margen": 0.41,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.75": 1,
    "3.00": 0,
    "3.25": 0,
    "3.50": 0
   },
   "rango": [
    1.24,
    2.28
   ],
   "ina": {
    "pico": 2.05,
    "hora": "2027-01-01T03:00",
    "alto": 2.38,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-02",
   "hora": "04:00",
   "pico": 2.17,
   "eff": 2.17,
   "fuente": "modelo",
   "plazo_h": 65.0,
   "margen": 0.42,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": false,
   "cola": false,
   "prob": {
    "2.75": 8,
    "3.00": 2,
    "3.25": 1,
    "3.50": 0
   },
   "rango": [
    1.63,
    2.71
   ],
   "ina": {
    "pico": 2.49,
    "hora": "2027-01-02T04:00",
    "alto": 2.83,
    "borde": false
   },
   "fuera_exp": false
  },
  {
   "fecha": "2027-01-03",
   "hora": "03:00",
   "pico": 1.37,
   "eff": 1.37,
   "fuente": "modelo",
   "plazo_h": 88.0,
   "margen": 0.48,
   "etiqueta": null,
   "evento": "-",
   "compuesto": false,
   "parcial": true,
   "cola": false,
   "prob": {
    "2.75": 0,
    "3.00": 0,
    "3.25": 0,
    "3.50": 0
   },
   "rango": [
    0.75,
    1.99
   ],
   "ina": {
    "pico": 0.92,
    "hora": "2027-01-02T21:00",
    "alto": 1.26,
    "borde": true
   },
   "fuera_exp": false
  }
 ],
 "resultados": [
  {
   "fecha": "2026-12-16",
   "previsto": 1.69,
   "real": 1.89
  },
  {
   "fecha": "2026-12-17",
   "previsto": 1.34,
   "real": 1.51
  },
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
  }
 ],
 "resultados_plazo": {
  "1": [
   {
    "fecha": "2026-12-16",
    "previsto": 1.69,
    "real": 1.89
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.34,
    "real": 1.51
   },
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
   }
  ],
  "2": [
   {
    "fecha": "2026-12-16",
    "previsto": 1.71,
    "real": 1.89
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.3,
    "real": 1.51
   },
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
   }
  ],
  "3": [
   {
    "fecha": "2026-12-16",
    "previsto": 1.73,
    "real": 1.89
   },
   {
    "fecha": "2026-12-17",
    "previsto": 1.38,
    "real": 1.51
   },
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
    "casos": 76,
    "picos": 32,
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
    "casos": 11,
    "picos": 4,
    "sesgo": -0.52,
    "pocos": true
   }
  ],
  "total_picos": 104,
  "pocos_picos": 5,
  "max_previsto": 3.91,
  "max_previsto_pico": "2026-12-03T00:45"
 },
 "ina_prono": {
  "emitido": "2026-12-29T21:00",
  "hasta": "2027-01-02T21:00",
  "pico": 3.55,
  "hora": "2026-12-31T01:00",
  "alto": 3.89,
  "percentil": 95
 },
 "bajante": {
  "ref": 0.4,
  "ahora": {
   "hora": "2026-12-30T09:45",
   "altura": 1.97,
   "va": "subiendo"
  },
  "medidas_hoy": [
   {
    "t": "2026-12-30T07:45",
    "altura": 1.54
   }
  ],
  "proximas": [
   {
    "t": "2026-12-31T22:00",
    "t_mod": "2026-12-31T20:00",
    "altura": 0.65,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 80,
    "rango": [
     0.56,
     0.94
    ],
    "mas_bajo": 0.42,
    "en_curso": false,
    "bajo_ref": false
   },
   {
    "t": "2027-01-01T16:00",
    "t_mod": "2027-01-01T14:00",
    "altura": 0.34,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 2,
    "sin_corr": false,
    "ancla": null,
    "chance": 31,
    "n": 80,
    "rango": [
     0.25,
     0.63
    ],
    "mas_bajo": 0.11,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-01T22:00",
    "t_mod": "2027-01-01T20:00",
    "altura": 0.63,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 3,
    "sin_corr": false,
    "ancla": null,
    "chance": 3,
    "n": 63,
    "rango": [
     0.54,
     0.95
    ],
    "mas_bajo": 0.34,
    "en_curso": false,
    "bajo_ref": true
   },
   {
    "t": "2027-01-02T17:00",
    "t_mod": "2027-01-02T15:00",
    "altura": 0.78,
    "fuente": "modelo",
    "corr_h": 2.0,
    "plazo": 4,
    "sin_corr": false,
    "ancla": null,
    "chance": 0,
    "n": 25,
    "rango": [
     0.54,
     1.08
    ],
    "mas_bajo": 0.4,
    "en_curso": false,
    "bajo_ref": false
   }
  ],
  "experiencia": {
   "modelo": {
    "1": {
     "n": 98,
     "promedio": 0.09,
     "bajo_mas": 26,
     "peor": -0.21,
     "peor_fecha": "2026-12-08T03:45"
    },
    "2": {
     "n": 80,
     "promedio": 0.14,
     "bajo_mas": 12,
     "peor": -0.23,
     "peor_fecha": "2026-12-22T00:45"
    },
    "3": {
     "n": 63,
     "promedio": 0.14,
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
    "n": 241,
    "aplicada": 2.0,
    "mas_tarde": 208
   },
   "subida": {
    "mediana": 4.0,
    "n": 119,
    "aplicada": 4.0
   },
   "medidas": 123,
   "bajo_ref": 15,
   "mas_baja": {
    "hora": "2026-12-10T13:45",
    "altura": 0.18
   },
   "desde": "2026-10-17",
   "hasta": "2026-12-29",
   "rio_rosario": [
    3.75,
    5.09
   ],
   "casos_reales": 105
  },
  "semana_antes": {
   "hora": 3.0,
   "prom_1d": 0.09,
   "peor_1d": -0.21,
   "n_1d": 87,
   "dias": 7
  },
  "se_movio": [
   "la corrección de hora pasó de +3.0 h a +2.0 h"
  ],
  "min_casos": 8
 }
};
