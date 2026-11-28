# Club Canyet app

PWA adaptada de la web del Club Nàutic Canyet. Incluye Inicio, Club, Actividades, Mar y tiempo y Contacto; se han retirado las secciones de tarifas náuticas y de historia de Canyet.

## Publicar en GitHub Pages

La app está preparada para publicarse en GitHub Pages: sus recursos, el manifiesto y el service worker usan rutas relativas, por lo que funciona tanto en el dominio raíz como en una URL de proyecto.

Sube el contenido de esta carpeta al repositorio y activa GitHub Pages para la rama y carpeta donde dejaste `index.html`. Después abre la URL HTTPS publicada desde el móvil y usa “Añadir a pantalla de inicio” o “Instalar app” en el menú del navegador.

Para desarrollo local, sirve esta carpeta en `http://localhost` (por ejemplo, `npx serve .`). El navegador debe servirla por HTTP/HTTPS para permitir la instalación y el funcionamiento del service worker.

La previsión meteorológica, el estado del mar, el radar y el mapa de fondeos requieren conexión a Internet.