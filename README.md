# Archivo de Física

Ejecuta `python3 -m http.server 4180 --bind 127.0.0.1` desde la raíz del proyecto y visita http://127.0.0.1:4180. El buscador de documentos usa módulos y requiere un servidor HTTP.

El original de https://github.com/ak2217/Historia-fisica está disponible en ese repositorio. catalogo.js conserva los títulos y descripciones de sus once etapas. antiguedad.pdf procede del único Google Docs enlazado. Las demás etapas carecían de documentos. Las once fichas de app.js son textos nuevos para revisión editorial antes de publicar. estilo.css controla la apariencia.

Usa el buscador, los filtros y el marcador de libro para organizar lecturas. La última ficha, las marcas y el tema se guardan en localStorage por navegador y dirección cuando está disponible. Imprimir permite guardar una ficha como PDF desde el diálogo del sistema. Para leer sin conexión conserva juntos los archivos descomprimidos. El progreso de lectura es privado y no se sincroniza.

## Búsqueda de documentos

Las once fichas conservan sus enlaces a los PDF originales. La búsqueda de texto completo solo cubre I–VII. Cada archivo de `indices/` contiene un arreglo con una entrada por página, en orden. El lector y el trabajador local de PDF.js se cargan al seleccionar un resultado. No se publican capturas de páginas.

Para reconstruir los índices desde la raíz con Node 22.13 o posterior y la distribución local de PDF.js, instala la dependencia de lienzo en una carpeta temporal fuera del sitio.

```sh
TOOLS=$(mktemp -d)
npm install --prefix "$TOOLS" --ignore-scripts pdfjs-dist@5.4.624
NODE_PATH="$TOOLS/node_modules" node herramientas/indexar.mjs
node herramientas/probar-indices.mjs
```

Los módulos de `vendor/pdfjs/` proceden de `pdfjs-dist@5.4.624/legacy/build`, bajo Apache 2.0. Conserva LICENSE. Si actualizas PDF.js, sustituye ambos módulos juntos, verifica la geometría de TextLayer en el CSS y vuelve a indexar. La página 19 de Relatividad debe tener cinco coincidencias de gravedad.

## Audio

Los MP3 publicados están optimizados a 96 kbps. Conserva los originales y las mezclas maestras fuera del árbol publicado. Los episodios nuevos proceden de Audio Overview de Gemini y usan la pista espacial aprobada. Verifica dos voces antes de conectar un archivo a su ficha en app.js.

## Pendiente de animación

- [ ] Refinar las cinco primeras portadas individualmente para lograr movimientos más naturales. Revisar el ritmo, la duración y las transiciones de cada elemento. Conservar los SVG estáticos y respetar la preferencia de movimiento reducido.
