# PDF → Imágenes (Paquete demo)

Este paquete contiene una **web app** sencilla que convierte PDF en imágenes (PNG). Está pensado para usar desde el celular y luego, si quieres, convertirlo en APK.

---

## Contenido del ZIP
- `index.html` - la página principal.
- `app.js` - lógica para convertir PDF a imágenes (usa pdf.js).
- `styles.css` - estilos simples.
- `manifest.json` - manifest PWA (opcional).
- `README.md` - este archivo.
- `icon-192.png` y `icon-512.png` - iconos placeholder.

---

## 1) Probar la app localmente (en PC o celular)
1. Descomprime el ZIP en una carpeta.
2. Abre `index.html` con un navegador moderno (Chrome o Edge recomendado).
   - En PC: doble clic en `index.html`.
   - En móvil: lo ideal es subir los archivos a un hosting (GitHub Pages, Netlify) o usar una app de servidor local (ej. "Simple HTTP Server" en Android) porque los navegadores modernos pueden restringir funciones al abrir archivos locales.
3. Sube un PDF y espera a que genere las imágenes.

---

## 2) Hospedar gratis (recomendado para que funcione en móvil fácilmente)
### Opción A — GitHub Pages (gratis)
1. Crea un repositorio nuevo en GitHub.
2. Sube los archivos (index.html, app.js, styles.css, manifest.json, iconos).
3. Activa GitHub Pages desde Settings → Pages → Source: `main` branch — `/ (root)`.
4. Accede a la URL `https://<tu-usuario>.github.io/<tu-repo>/` desde el móvil.

### Opción B — Netlify (muy simple)
1. Ve a netlify.com y crea una cuenta.
2. Arrastra la carpeta descomprimida a "Sites" (drag & drop).
3. Netlify te dará una URL pública.

---

## 3) Convertir a APK — dos vías (elige una)

### A) PWA → APK (más sencillo)
1. Abre https://www.pwabuilder.com
2. Ingresa la URL pública donde subiste tu app (GitHub Pages o Netlify).
3. Sigue el proceso: PWABuilder te ayudará a generar los assets y te dará opciones para descargar un paquete. Puedes descargar un "Android package" y seguir las instrucciones para construir el APK.
4. El APK que genere puede instalarse en tu Android (habilitar "Instalar apps de orígenes desconocidos").

*Ventaja:* no requiere Android Studio. *Límite:* algunas APIs de Bluetooth podrían no estar disponibles.

### B) WebView en Android Studio (más control, recomendado si quieres Bluetooth)
1. Instala Android Studio (requiere PC).
2. Crea un nuevo proyecto → "Empty Activity".
3. En `AndroidManifest.xml` pide permisos: `INTERNET`, `BLUETOOTH`, `BLUETOOTH_ADMIN`, `BLUETOOTH_CONNECT` (Android 12+), `BLUETOOTH_SCAN` si lo necesitas.
4. En la `Activity` principal, añade un `WebView` y carga la URL pública o los archivos locales.
5. Para impresión por Bluetooth en impresoras térmicas (Zebra, SAT):
   - Necesitarás implementar código nativo que convierta la imagen a bytes en formato ESC/POS (o el protocolo que soporte la impresora).
   - Puedes usar librerías como `esc_pos_bluetooth` (Flutter) o `StarPRNT` / SDKs de los fabricantes cuando existan.
6. Compila y genera el APK desde Android Studio.

---

## 4) Imprimir en impresoras Zebra ZQ210 o SAT AF230
- Estas impresoras reciben datos en formatos específicos (Zebra usa ZPL o puede recibir imágenes raster; muchas térmicas usan ESC/POS).
- La comunicación **Bluetooth** desde un navegador es limitada; para control total necesitas una app nativa que:
  1. Conecte por Bluetooth al dispositivo.
  2. Envíe los bytes adecuados (ZPL, ESC/POS, o imágenes en el formato esperado).
- Recursos:
  - Zebra Developer: https://www.zebra.com
  - Revisar si la impresora acepta imágenes PNG/JPEG o necesita conversión.

---

## 5) Guía rápida para ti (Manuel) — pasos recomendados
1. Prueba la web: sube un PDF y descarga las imágenes.
2. Si quieres probar impresión simple: usa la opción "Imprimir" y selecciona una impresora disponible (si tu teléfono detecta la impresora térmica, quizá funcione directo).
3. Si necesitas conexión Bluetooth directa y fiable a Zebra/SAT: lo ideal es crear la APK con Android Studio e integrar la librería del fabricante o código ESC/POS.
4. Si quieres, puedo guiarte paso a paso para **cada** uno de estos procesos (subir a GitHub, usar PWABuilder, o crear el proyecto en Android Studio).

---

## 6) Soporte
Dime cuál parte quieres que hagamos ahora:
- Subir a GitHub y publicar en Pages (te guío paso a paso).
- Generar el APK con PWABuilder y explicar cómo instalarlo.
- Crear el proyecto Android Studio y añadir Bluetooth para impresión (más técnico).

