/* Wiring plan: saves what the plan shows as a PNG file. Browser only.
 *
 * The drawing gets its look from wiringplan.css (classes, and custom properties for light and dark),
 * which a picture file cannot reach. So a copy of the drawing gets every element's computed paint
 * written inline and every part picture embedded as a data URL, and is then drawn onto a canvas.
 */
(function (root) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  // 8 pixels per millimetre keeps the pin names readable; the longer side stays below MAX_SIDE_PX,
  // so the canvas stays under the 16.7 megapixels Safari on an iPhone allows.
  const PX_PER_MM = 8;
  const MAX_SIDE_PX = 4000;
  const PAINT = ["fill", "fill-opacity", "stroke", "stroke-opacity", "stroke-width", "stroke-dasharray", "stroke-linecap",
    "stroke-linejoin", "opacity", "font-family", "font-size", "font-weight", "paint-order", "display", "text-anchor"];

  // The copy has the same elements in the same order as the drawing on screen.
  function inlinePaint(live, copy) {
    const from = [live, ...live.querySelectorAll("*")];
    const to = [copy, ...copy.querySelectorAll("*")];
    from.forEach((el, i) => {
      const style = getComputedStyle(el);
      to[i].setAttribute("style", PAINT.map((p) => `${p}:${style.getPropertyValue(p)}`).join(";"));
    });
  }

  function asDataUrl(url) {
    return fetch(url)
      .then((response) => { if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`); return response.blob(); })
      .then((blob) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
      }));
  }

  function embedImages(copy) {
    return Promise.all([...copy.querySelectorAll("image")].map((img) =>
      asDataUrl(new URL(img.getAttribute("href"), location.href).href).then((data) => img.setAttribute("href", data))));
  }

  function rasterize(markup, width, height) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("the canvas gave no PNG"))), "image/png");
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("the drawing did not load as a picture")); };
      img.src = url;
    });
  }

  function download(blob, fileName) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  // world: the drawing's group on screen; bounds in mm; background: the colour behind the drawing.
  function savePng(world, bounds, background, fileName, colours = {}) {
    const copy = world.cloneNode(true);
    inlinePaint(world, copy);
    // Override paint on the export copy only, so saving original colours leaves the live plan intact.
    for (const net of copy.querySelectorAll(".wp-net")) {
      const colour = colours[net.dataset.net];
      if (!colour) continue;
      for (const wire of net.querySelectorAll(".wp-wire")) wire.style.stroke = colour;
      for (const dot of net.querySelectorAll(".wp-pin, .wp-jn")) dot.style.fill = colour;
    }
    copy.removeAttribute("transform");
    return embedImages(copy).then(() => {
      const w = bounds.x1 - bounds.x0;
      const h = bounds.y1 - bounds.y0;
      const scale = Math.min(PX_PER_MM, MAX_SIDE_PX / Math.max(w, h));
      const width = Math.round(w * scale);
      const height = Math.round(h * scale);
      const markup = `<svg xmlns="${SVG_NS}" width="${width}" height="${height}" viewBox="${bounds.x0} ${bounds.y0} ${w} ${h}">` +
        `<rect x="${bounds.x0}" y="${bounds.y0}" width="${w}" height="${h}" fill="${background}"/>` +
        new XMLSerializer().serializeToString(copy) + "</svg>";
      return rasterize(markup, width, height);
    }).then((blob) => download(blob, fileName));
  }

  root.WiringExport = { savePng };
})(typeof globalThis !== "undefined" ? globalThis : this);
