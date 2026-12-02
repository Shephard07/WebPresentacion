// Enlaces y archivos de la presentación.
window.COMERCIO_CONFIG = {
  "title": "Comercio · Presentación del proyecto web",
  "website": "https://entregable-comercio-client.vercel.app/",
  "github": "https://github.com/jeremyylasaca40-a11y/Entregable_Comercio",
  "colabReports": "https://colab.research.google.com/drive/1VJYKUJc77RqroEYbHn1XDMnafWFoBUTO?usp=sharing",
  "colabCharts": "https://colab.research.google.com/drive/1_Vupg5BpVcrk49QXvI_A6iZUn3ryl317?usp=sharing",
  "powerBiFile": "recursos/Dashboard_Ecommerce_Fase3.pbix",
  "powerBiUrl": "https://app.powerbi.com/view?r=eyJrIjoiMDczM2RmOTYtMzZmNC00ZTQwLWE2M2MtN2UyNGYzNTIwYjUyIiwidCI6ImI0YTQwNTQ1LTc3NzktNGIzOC1hZmY3LTFmMTczOGY4MDg0MCIsImMiOjR9",
  "documentationFile": "recursos/Documentacion_Comercio.pdf",
  "reportsFile": "recursos/Colab_Reportes_Guia_2.ipynb",
  "chartsNotebookFile": "recursos/Colab_Graficos.ipynb",
  "chartsZipFile": "recursos/Graficos_Colab.zip",
  "team": [
    {
      "name": "Jeremy Mey Ling Ylasaca Lipa",
      "role": "Backend y modelo",
      "detail": "API · Express · Machine Learning"
    },
    {
      "name": "Bryan Eloy Cotrina Ortiz",
      "role": "Interfaz y contexto",
      "detail": "React · navegación · indicadores"
    },
    {
      "name": "Cristian Rodrigo Enciso Barzola",
      "role": "Ventas y pagos",
      "detail": "Gráficos · interpretación · ChartCard"
    },
    {
      "name": "Adolfo Choque Choque",
      "role": "Logística y predicción",
      "detail": "Devoluciones · formulario · métricas"
    }
  ]
};
window.COMERCIO_DATA = {"all": {"totalPedidos": 1980, "ventasTotales": 454297.76, "ticketPromedio": 229.44, "totalDevueltos": 126, "tasaDevolucion": 6.36, "diasEnvioPromedio": 3.56, "calificacionPromedio": 3.95}, "filtered": {"totalPedidos": 40, "ventasTotales": 36563.22, "ticketPromedio": 914.08, "totalDevueltos": 4, "tasaDevolucion": 10.0, "diasEnvioPromedio": 3.08, "calificacionPromedio": 4.38}, "model": {"metrics": {"algoritmo": "Regresión Logística Binaria (L2 + Balanceo de Clases)", "totalMuestras": 1980, "muestrasEntrenamiento": 1584, "muestrasPrueba": 396, "variablesUtilizadas": 29, "accuracy": 62.37, "precision": 9.93, "recall": 53.57, "f1Score": 16.75, "matrizConfusion": {"tp": 15, "tn": 232, "fp": 136, "fn": 13}, "topFactores": [{"variable": "cat:Clothing", "peso": 0.4979, "impacto": "Aumenta riesgo"}, {"variable": "cat:Grocery", "peso": -0.3617, "impacto": "Reduce riesgo"}, {"variable": "pay:Tarjeta de regalo", "peso": -0.3022, "impacto": "Reduce riesgo"}, {"variable": "cat:Automotive", "peso": -0.22, "impacto": "Reduce riesgo"}, {"variable": "cat:Books", "peso": -0.2133, "impacto": "Reduce riesgo"}, {"variable": "cat:Home & Kitchen", "peso": -0.1855, "impacto": "Reduce riesgo"}, {"variable": "cat:Beauty & Personal Care", "peso": 0.1741, "impacto": "Aumenta riesgo"}, {"variable": "cat:Electronics", "peso": 0.1304, "impacto": "Aumenta riesgo"}]}, "examples": [{"entrada": {"unitPrice": 180, "quantity": 2, "discountPercent": 15, "finalAmount": 306, "shippingDays": 6, "category": "Clothing", "paymentMethod": "Compra ahora, paga después", "deviceType": "Mobile", "membershipTier": "Bronze"}, "probabilidadDevolucion": 67.85, "prediccion": "Devuelto", "nivelRiesgo": "Alto", "factoresPrincipales": [{"variable": "cat:Clothing", "contribucion": 0.498}, {"variable": "tier:Bronze", "contribucion": 0.128}, {"variable": "shippingDays", "contribucion": 0.097}, {"variable": "pay:Compra ahora, paga después", "contribucion": 0.076}]}, {"entrada": {"unitPrice": 35, "quantity": 1, "discountPercent": 0, "finalAmount": 35, "shippingDays": 2, "category": "Grocery", "paymentMethod": "Tarjeta de débito", "deviceType": "Desktop", "membershipTier": "Gold"}, "probabilidadDevolucion": 38.51, "prediccion": "No Devuelto", "nivelRiesgo": "Bajo", "factoresPrincipales": [{"variable": "cat:Grocery", "contribucion": -0.362}, {"variable": "unitPrice", "contribucion": -0.063}, {"variable": "shippingDays", "contribucion": -0.061}]}]}, "monthly": {"2022-01": 14796.520000000002, "2022-02": 9822.650000000001, "2022-03": 8351.79, "2022-04": 9705.8, "2022-05": 13712.839999999998, "2022-06": 8045.17, "2022-07": 11438.11, "2022-08": 9893.569999999998, "2022-09": 15637.430000000004, "2022-10": 18302.349999999995, "2022-11": 10196.779999999997, "2022-12": 12152.970000000003, "2023-01": 16607.989999999998, "2023-02": 8517.09, "2023-03": 10420.179999999997, "2023-04": 11573.390000000005, "2023-05": 11217.8, "2023-06": 11728.919999999996, "2023-07": 16179.38, "2023-08": 9482.519999999999, "2023-09": 10535.170000000002, "2023-10": 15281.640000000001, "2023-11": 19931.670000000002, "2023-12": 11128.130000000001, "2024-01": 13843.049999999997, "2024-02": 6284.040000000001, "2024-03": 9106.259999999998, "2024-04": 13211.310000000003, "2024-05": 10062.060000000005, "2024-06": 12853.110000000002, "2024-07": 12957.039999999999, "2024-08": 8904.759999999998, "2024-09": 10572.800000000003, "2024-10": 17510.599999999995, "2024-11": 10096.220000000003, "2024-12": 21616.22, "2025-01": 8933.970000000001, "2025-02": 3686.4600000000014}};
window.COMERCIO_GALLERIES = {"sales": [{"file": "es_01_lineas.png", "title": "Evolución mensual", "insight": "El mayor monto mensual se registra en diciembre de 2024: 21,616.22 u. m.", "note": "Se agrupa FinalAmount por año y mes. El año 2025 solo contiene enero y febrero."}, {"file": "es_03_barras_h.png", "title": "Ventas por categoría", "insight": "Electronics acumula 189,450.18 u. m., el mayor monto entre categorías.", "note": "Compara montos finales acumulados. Estos importes incluyen pedidos devueltos."}, {"file": "es_04_barras_v.png", "title": "Pedidos por estación", "insight": "Invierno reúne 544 pedidos y verano, 468.", "note": "Los periodos por estación no tienen la misma cobertura temporal."}, {"file": "es_05_dispersion.png", "title": "Descuento y monto", "insight": "La correlación lineal es aproximadamente −0.023.", "note": "En esta muestra no se observa una relación lineal importante; no demuestra un efecto causal del descuento."}, {"file": "es_07_metodo_pago.png", "title": "Métodos de pago", "insight": "Compra ahora, paga después registra 319 pedidos: 16.1 % del total.", "note": "Se cuentan pedidos por método de pago; no se comparan montos."}], "logistics": [{"file": "es_09_tasa_devolucion.png", "title": "Devolución por categoría", "insight": "Clothing registra 13.04 % de devoluciones: 27 de 207 pedidos.", "note": "Se comparan porcentajes por categoría, usando el total de pedidos de cada una como denominador."}, {"file": "es_02_anillos.png", "title": "Estado de devolución", "insight": "126 pedidos devueltos y 1,854 no devueltos.", "note": "La tasa global es 6.36 %. Las dos clases tienen tamaños muy distintos."}, {"file": "es_06_histograma.png", "title": "Días de envío", "insight": "El promedio es 3.56 días, con registros entre 1 y 8 días.", "note": "1,365 pedidos se concentran entre 3 y 5 días: aproximadamente 68.9 %."}, {"file": "es_08_review_envio.png", "title": "Calificación y envío", "insight": "En el grupo de 8 días, la calificación media es 2.86 sobre 5.", "note": "Ese grupo contiene solo 7 pedidos. Conviene interpretar esa media con cautela."}, {"file": "es_10_dispersion_envio.png", "title": "Envío y devolución", "insight": "La correlación entre días de envío y calificación es aproximadamente −0.040.", "note": "El gráfico permite observar ambos estados de devolución; la correlación no prueba causalidad."}]};
