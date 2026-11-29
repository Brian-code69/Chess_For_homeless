# Ingeniería inversa · <Sitio de referencia>

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.
# Ingeniería inversa — Sitio de referencia (Lichess)

- **Producto:** `chess-for-homeless` (ajedrez contra la máquina, generación de movimientos legales y búsqueda Minimax con poda alfa-beta)
- **Sitio de referencia:** `https://lichess.org` (recreando la experiencia, sin marca propia del sitio ni pantallas de inicio de sesión o pago, y escribiendo todo desde cero sin descargar archivos originales)
- **Entornos inspeccionados en DevTools:** 1280 px (escritorio) y 375 px (móvil)

## 1. Auditoría inicial de Lighthouse (antes)

| Categoría | Puntaje inicial | Observaciones clave | Captura |
| --- | --- | --- | --- |
| Rendimiento | 98 | Ahorro estimado de 237 KiB en entrega de imágenes, *forced reflow* y peticiones que bloquean el renderizado | `docs/captures/Captura de pantalla 2026-11-28 224155.png` |
| Accesibilidad | 77 | Oportunidades de mejora en contraste, etiquetas o semántica de elementos | `docs/captures/Captura de pantalla 2026-11-28 224155.png` |
| Prácticas recomendadas | 96 | Incluye bloqueo de restauración de caché atrás/adelante (2 motivos) | `docs/captures/Captura de pantalla 2026-11-28 224155.png` |
| SEO | 77 | Oportunidades de optimización de metadatos, estructura o enlaces | `docs/captures/Captura de pantalla 2026-11-28 224155.png` |

## 2. Hallazgos con DevTools (mínimo 10)

1. **Hallazgo 1 · Estructura del layout principal (`Elements`):**
   - **Observado:** el tablero y las piezas permanecen montados en el DOM dentro de su contenedor principal y actualizan su posición/estado al interactuar, en lugar de recargar toda la página.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 191024.png`
   - **Aplicación o mejora para `chess-for-homeless`:** mantener un tablero limpio y estable en pantalla mientras se actualizan las jugadas legales y la respuesta de la máquina mediante búsqueda Minimax con poda alfa-beta.

2. **Hallazgo 2 · Distribución del tablero, piezas y último movimiento (`Elements`):**
   - **Observado:** las piezas usan recursos gráficos escalables/definidos y la interfaz registra o resalta el último movimiento realizado (`last move`) junto con los paneles de partida.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 192516.png`
   - **Aplicación o mejora para `chess-for-homeless`:** conservar el indicador del último movimiento y un historial/panel lateral claro, evitando sobrecargar la pantalla con opciones que no aplican al juego contra la máquina.

3. **Hallazgo 3 · Comportamiento responsive a 375 px vs. 1280 px (`Elements` / `Styles`):**
   - **Observado:** la interfaz adapta su distribución entre vistas estrechas (375 px) y amplias (1280 px), aunque en pantallas pequeñas varios bloques y menús compactan bastante la información.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 193101.png`
   - **Aplicación o mejora para `chess-for-homeless`:** priorizar en 375 px una vista enfocada en el tablero y los controles esenciales, dejando más paneles o detalles visibles en 1280 px.

4. **Hallazgo 4 · Paleta de colores y temas visuales (`Styles`):**
   - **Observado:** el sitio organiza su tema oscuro mediante variables CSS en `:root` (`--site-hue: 37deg`, `--c-bg-page`, `--c-bg-box`, `--c-font`, `--c-primary-dim`) con funciones `hsl(...)` y `color-mix(in oklab, ...)`, además de variables en `<body>` para ajustar el tablero (`--board-hue`, `--board-brightness`, `--board-contrast`, `--board-opacity`).
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 220130.png`
   - **Aplicación o mejora para `chess-for-homeless`:** definir una paleta de colores y variables CSS propias de la marca con buen contraste y sin depender de capas de temas complejas, facilitando la lectura del tablero, las jugadas legales y la respuesta del motor Minimax con poda alfa-beta.

5. **Hallazgo 5 · Tipografía, jerarquía y espaciados (`Styles`):**
   - **Observado:** la interfaz establece una jerarquía visual mediante distintos tamaños, grosores y espaciados entre encabezados, controles de modo/acción y bloques de información, manteniendo compactos los paneles secundarios.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 220839.png`
   - **Aplicación o mejora para `chess-for-homeless`:** aplicar en `clon/` una jerarquía tipográfica limpia con variables CSS propias y espaciados cómodos para táctil y escritorio, destacando el tablero, los movimientos legales y el estado del motor en 375 px y 1280 px.

6. **Hallazgo 6 · Separación tipográfica entre glifos de ajedrez, lectura y números (`Sources`):**
   - **Observado:** en `Sources` (`font/woff2`) se cargan tipografías diferenciadas para los glifos/símbolos de ajedrez (`lichess-chess...woff2`), la lectura general (`noto-sans-latin...woff2`) y caracteres/dígitos (`roboto-latin...woff2`), separando las piezas tipográficas de los textos y números de la interfaz.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 220822.png`
   - **Aplicación o mejora para `chess-for-homeless`:** en `clon/` (escrito desde cero con HTML, CSS y JS puro y marca propia), definir tipografías propias y piezas/iconos creados por nosotros con buen contraste y legibilidad para tableros, contadores y controles en 375 px y 1280 px.

7. **Hallazgo 7 · Carga de recursos y datos desde el servidor (`Network`):**
   - **Observado:** en `Network` se observa que la aplicación solicita distintos recursos y datos al servidor (scripts JavaScript, estilos, gráficos/SVG, imágenes referenciales y datos de estado/partida) para construir y actualizar la vista en el navegador.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 222538.png`
   - **Aplicación o mejora para `chess-for-homeless`:** en `clon/` (escrito desde cero con HTML, CSS y JS puro y marca propia, sin descargar ni copiar archivos del sitio original), mantener una carga ligera de recursos propios y resolver en nuestro motor la generación de movimientos legales y la búsqueda Minimax con poda alfa-beta sin depender de servicios externos.

8. **Hallazgo 8 · Comunicación en tiempo real, caché y respuesta en partida (`Network`):**
   - **Observado:** en `Network` durante una partida se observa una conexión `websocket` (`101 Pending`), scripts JS, peticiones `fetch` de sonidos (`Move`, `Capture`, `Checkmate`, `Victory`) y datos (`sides`), además de SVGs e imágenes servidas en gran parte desde `(disk cache)` con tiempos de pocos milisegundos.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 223408.png`
   - **Aplicación o mejora para `chess-for-homeless`:** mantener la interfaz fluida en cada jugada y calcular localmente la generación de movimientos legales y la búsqueda Minimax con poda alfa-beta sin depender de servidores ni motores externos.

9. **Hallazgo 9 · Estado de vista, caché del navegador y ciclo al cambiar de pestaña (`Network` / `Application`):**
   - **Observado:** al cambiar de vista o pestaña en el navegador se observan nuevas peticiones de red, recursos reutilizados desde caché (`disk cache` y `memory cache`) y una conexión `websocket` (`101 Pending`), junto con la posibilidad de inspeccionar el almacenamiento local y el estado de la interfaz.
   - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 223816.png`
   - **Aplicación o mejora para `chess-for-homeless`:** organizar con claridad el estado de la partida, el historial y la configuración del motor Minimax con poda alfa-beta sin depender de servicios externos.

10. **Hallazgo 10 · Mensajes en consola y auditoría inicial de Lighthouse (`Console` / `Lighthouse`):**
    - **Observado:** en `Console` se revisó si existían advertencias o errores durante el uso del sitio y en `Lighthouse` se ejecutó la auditoría inicial para registrar las métricas base de la referencia antes de construir nuestra versión.
    - **Captura:** `docs/captures/Captura de pantalla 2026-11-28 224155.png`
    - **Aplicación o mejora para `chess-for-homeless`:** cuidar que no haya errores en consola y tomar estos puntajes como referencia del "antes" para medir las 3 mejoras en `clon/` a 375 px y 1280 px.

## 3. Tres problemas detectados para mejorar en `clon/`

1. **Problema 1:** recursos y peticiones de red innecesarias/pesadas al cargar la vista inicial y recursos de imagen optimizables (en `clon/` usaremos HTML, CSS y JS puro desde cero con recursos propios ligeros).
2. **Problema 2:** densidad de menús y opciones de multijugador/comunidad que no aplican al juego contra la máquina (en `clon/` simplificaremos el flujo a partida contra la máquina con movimientos legales y Minimax con poda alfa-beta a 375 px y 1280 px).
3. **Problema 3:** oportunidades de accesibilidad y claridad visual detectadas en la auditoría inicial de Lighthouse (en `clon/` cuidaremos semántica, etiquetas, contraste y estructura limpia).

## 4. Comparación Lighthouse (antes vs. después en `clon/`)

| Categoría | Original (antes) | Recreación `clon/` (después) | Diferencia |
| --- | --- | --- | --- |
| Rendimiento | 98 | 100 | +2 |
| Accesibilidad | 77 | 100 | +23 |
| Prácticas recomendadas | 96 | 92 | —4 |
| SEO | 77 | 100 | +23 |
## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | 98 | 100 |
| Accesibilidad | 77 | 100 |
| Buenas prácticas | 96 | 92 |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | | |

## 7. Tres mejoras que hice en mi versión (H1.3)

1.Accesibilidad y foco por teclado: Ajusté en estructura/etiquetas o navegación por teclado (Tab) y cómo se reflejó en que Accesibilidad pasara de 77 a 100 (15/15). -Antes: `docs/img/antesinx.png` -Despues: `docs/img/despuesinx.png`
2.Metadatos SEO y medición por servidor local:  Añadí en el <head> de las vistas (como <meta name="description">) y por qué servir desde localhost en lugar de file:// permitió que SEO subiera de 77 a 100 y que Rendimiento marcara 100 con métricas HTTP reales. -Antes `docs/img/ejemplo1.png` -Despues: `docs/img/despuesprt.png`
3.Proporción de imágenes y presentación visual: Cambié en las imágenes de clon/ (como object-fit: cover y el ajuste de dimensiones/proporciones) para evitar distorsiones o avisos de aspect ratio y mantener la interfaz limpia. -Antes: `docs/img/antesmd.png` -Despues: `docs/img/despuesmd.png`
