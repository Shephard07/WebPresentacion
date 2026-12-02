# Comercio · Presentación del proyecto web

Presentación independiente del proyecto Entregable_Comercio, en HTML, CSS y JavaScript sin dependencias. La aplicación original permanece en su propio repositorio y despliegue.

## Abrir

En la versión descargable, extraer todo el ZIP y abrir `index.html` con Chrome o Edge. No abrirlo desde la vista interna del ZIP. No requiere `npm install`, servidor ni conexión para las diapositivas, imágenes y ejemplos guardados. Los enlaces externos sí requieren internet.

Este repositorio guarda la página en `dist/`; abrir `dist/index.html`.

## Exponer

- Botón **Modo exposición** o **Iniciar exposición**.
- Botones Anterior / Siguiente, flechas izquierda y derecha, Page Up / Page Down.
- Home: portada. End: recursos. Escape: salir del modo exposición o cerrar el modal abierto.
- Icono de cuatro cuadros: índice para saltar a una sección.
- Icono de notas de la barra inferior: guion de apoyo de la diapositiva actual. Es visible en la pantalla compartida, por lo que conviene usarlo para ensayar.
- Icono de pantalla completa: activa pantalla completa cuando el navegador lo permite. F11 es otra opción en computadora.
- Las pestañas de gráficos y las imágenes ampliables funcionan también durante la exposición.
- En ventanas pequeñas, las diapositivas permiten desplazamiento vertical para que el texto no se corte.

## Distribución

1–2: presentación y equipo.
3–4: Jeremy — backend, API y modelo.
5–6: Bryan — interfaz, contexto, indicadores y filtros.
7–8: Cristian — ventas, pagos y ChartCard.
9–11: Adolfo — logística, interfaz de predicción y métricas.
12: enlaces y archivos del proyecto.

El archivo `Guion_Exposicion.txt` contiene las notas de las doce diapositivas.

## Archivos y enlaces

`config.js` contiene enlaces, nombres y rutas de descarga. Recursos incluidos:

- `recursos/Colab_Reportes_Guia_2.ipynb`: copia del notebook de reportes recibido, sin modificar.
- `recursos/Colab_Graficos.ipynb`: notebook obtenido del enlace compartido por el grupo.
- `recursos/Graficos_Colab.zip`: diez PNG originales del proyecto.
- `recursos/Evaluacion_Modelo.json`: métricas y dos escenarios reproducidos con el modelo del ZIP recibido.

Power BI ya está incluido: `recursos/Dashboard_Ecommerce_Fase3.pbix`. En Recursos, **Explorar informe** abre el informe público de tu compañero dentro de la presentación; **Abrir en otra pestaña** lo muestra directamente en Power BI. La interacción requiere internet. No se puede ejecutar el PBIX directamente en Vercel.

`recursos/Documentacion_Comercio.pdf` es la documentación proporcionada, sin cambios. Tiene opciones para ver y descargar.

Para usar un informe publicado desde tu propia cuenta, sustituir `powerBiUrl` en `config.js` por el enlace generado con **Publicar en la web (público)**. El enlace de invitación o de inserción segura puede requerir inicio de sesión. La configuración depende de los permisos de tu cuenta y de su organización.

## Cifras y alcance

Los indicadores de la presentación son ejemplos precalculados, señalados expresamente. No llaman al backend durante la exposición. Los botones de la web abren la aplicación original para probarla en vivo.

Las cifras se verificaron con Ecommerce_2000.csv del ZIP actualizado: 2000 filas, 20 duplicados, 1980 pedidos únicos. Los gráficos son originales del equipo y conservan sus etiquetas; el CSV no documenta la moneda, por lo que los textos de la presentación usan unidades monetarias. La suma de FinalAmount incluye pedidos devueltos y no equivale a ingreso neto de reembolsos.

El notebook de reportes trabaja sobre las 2000 filas de entrada, mientras la web y los gráficos usan 1980 registros limpios. Los resultados pueden diferir por esa razón. La descarga de reportes conserva el archivo entregado; no se reescribieron sus consultas.

La partición del modelo respeta el código recibido: 1584 primeras filas para entrenamiento y 396 últimas para prueba. Se presentan sus limitaciones y su baja precisión sin ocultarlas. 

## Imprimir

En Recursos, usar **Imprimir / guardar PDF**, orientación horizontal, papel A4 y fondos activados. Imprime las doce secciones y el gráfico seleccionado en cada galería. Los diez gráficos completos también están en el ZIP de gráficos. Revisar la vista previa del navegador antes de guardar.
