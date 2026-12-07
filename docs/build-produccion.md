# Build de producción (H2.3)

- El frontend en src/app/web se empaqueta con Vite mediante 
pm run build, generando los artefactos estáticos en dist/web/.
- En producción, el servidor Express verifica la existencia de dist/web y sirve los archivos estáticos junto con el fallback a index.html para rutas no-API.
