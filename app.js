// app.js - convierte PDF a imágenes usando pdf.js
const fileInput = document.getElementById('fileInput');
const pagesDiv = document.getElementById('pages');
const statusDiv = document.getElementById('status');
const downloadAllBtn = document.getElementById('downloadAll');
const printAllBtn = document.getElementById('printAll');

let images = []; // {filename, blob}

fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  pagesDiv.innerHTML = '';
  images = [];
  downloadAllBtn.disabled = true;
  printAllBtn.disabled = true;
  if (!file) return;
  statusDiv.textContent = 'Cargando PDF...';

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({data: arrayBuffer});
  const pdf = await loadingTask.promise;
  statusDiv.textContent = `PDF cargado: ${pdf.numPages} página(s). Procesando...`;

  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    // Escalar según ancho máximo
    const viewport = page.getViewport({scale: 2}); // escala 2 para buena calidad
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({canvasContext: context, viewport}).promise;

    // Crear blob de imagen (PNG)
    const dataUrl = canvas.toDataURL('image/png');
    const blob = await (await fetch(dataUrl)).blob();
    const filename = `${file.name.replace(/\.pdf$/i, '')}_page_${p}.png`;

    images.push({filename, blob});

    // Mostrar en UI
    const card = document.createElement('div');
    card.className = 'page-card';
    const imgThumb = document.createElement('canvas');
    // dibujar thumbnail pequeña
    const thumbScale = Math.min(160 / canvas.width, 1);
    imgThumb.width = Math.round(canvas.width * thumbScale);
    imgThumb.height = Math.round(canvas.height * thumbScale);
    imgThumb.getContext('2d').drawImage(canvas, 0, 0, imgThumb.width, imgThumb.height);

    const info = document.createElement('div');
    info.className = 'page-info';
    info.innerHTML = `<strong>Página ${p}</strong><br><small>${filename}</small><br>`;
    const dl = document.createElement('a');
    dl.textContent = 'Descargar esta imagen';
    dl.href = dataUrl;
    dl.download = filename;
    dl.style.display = 'inline-block';
    dl.style.marginTop = '6px';
    info.appendChild(dl);

    const sendBtn = document.createElement('button');
    sendBtn.textContent = 'Preparar para imprimir (exportar)';
    sendBtn.style.marginLeft = '8px';
    sendBtn.onclick = () => {
      // descarga el blob directo
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    card.appendChild(imgThumb);
    card.appendChild(info);
    card.appendChild(sendBtn);
    pagesDiv.appendChild(card);
  }

  statusDiv.textContent = 'Listo. Puedes descargar cada imagen o descargar todo en ZIP.';
  downloadAllBtn.disabled = false;
  printAllBtn.disabled = false;
});

// Descargar todas las imágenes en ZIP (usando JSZip por CDN)
downloadAllBtn.addEventListener('click', async () => {
  if (!images.length) return;
  statusDiv.textContent = 'Creando ZIP...';
  // cargar JSZip dinámicamente
  if (!window.JSZip) {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
  }
  const zip = new JSZip();
  for (const it of images) {
    zip.file(it.filename, it.blob);
  }
  const content = await zip.generateAsync({type:'blob'});
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'images_from_pdf.zip';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  statusDiv.textContent = 'ZIP descargado.';
});

// Imprimir: abre diálogo de impresión del navegador
printAllBtn.addEventListener('click', () => {
  if (!images.length) return;
  // crear ventana con imágenes y llamar print()
  const w = window.open('', '_blank');
  w.document.write('<title>Imprimir imágenes</title>');
  for (const it of images) {
    const url = URL.createObjectURL(it.blob);
    w.document.write(`<div style="page-break-after:always"><img src="${url}" style="max-width:100%"></div>`);
  }
  w.document.close();
  w.focus();
  // esperar carga y lanzar impresión
  setTimeout(() => {
    w.print();
    // cerrar opcionalmente: w.close();
  }, 800);
});

// helper: cargar script
function loadScript(src){
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = res;
    s.onerror = rej;
    document.head.appendChild(s);
  });
}
