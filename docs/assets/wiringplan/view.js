/* Wiring plan: the camera. World units are millimetres; the camera maps them to screen pixels with
 * one scale and an offset and writes them as the transform of the world group. Wheel and pinch zoom
 * keep the point under the cursor or between the fingers still; a drag pans. A press that moves less
 * than CLICK_SLOP_PX stays a click, so tapping a wire still selects it.
 *
 * The plan sits in a scrolling docs page, so it must not catch the page's scrolling: the wheel zooms
 * only with Ctrl or Cmd (a trackpad pinch sends exactly that), and on a touch screen one finger
 * scrolls the page while two fingers pan and zoom the plan. Until the reader moves the camera, it
 * fits the plan again whenever the stage changes size (rotating a phone, a slot that moved).
 * Pattern from the schematic editor of TheRentalScale (tools/schaltplan/page/js/view.js).
 */
(function (root) {
  "use strict";

  const MIN_PX_PER_MM = 0.5;
  const MAX_PX_PER_MM = 60;
  const WHEEL_ZOOM_PER_PIXEL = 0.0015;
  const BUTTON_ZOOM = 1.4;
  const FIT_MARGIN_PX = 16;
  const CLICK_SLOP_PX = 5;
  const START_PX_PER_MM = 4;

  function clamp(value, lo, hi) {
    return Math.max(lo, Math.min(hi, value));
  }

  function createCamera(svg, world) {
    const cam = { scale: START_PX_PER_MM, ox: 0, oy: 0, dragged: false, moved: false, bounds: null };
    const pointers = new Map();
    let pinch = null;

    function apply() {
      world.setAttribute("transform", `translate(${cam.ox} ${cam.oy}) scale(${cam.scale})`);
    }

    function local(clientX, clientY) {
      const rect = svg.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    // Zoom by factor, keeping screen point p where it is.
    function zoomAt(p, factor) {
      cam.moved = true;
      const next = clamp(cam.scale * factor, MIN_PX_PER_MM, MAX_PX_PER_MM);
      const k = next / cam.scale;
      cam.ox = p.x - (p.x - cam.ox) * k;
      cam.oy = p.y - (p.y - cam.oy) * k;
      cam.scale = next;
      apply();
    }

    // Fits bounds into the stage and remembers them, so a later size change can fit them again.
    // A stage without size (still hidden) waits for the resize observer.
    function fit(bounds) {
      cam.bounds = bounds;
      cam.moved = false;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const w = bounds.x1 - bounds.x0;
      const h = bounds.y1 - bounds.y0;
      cam.scale = clamp(Math.min((rect.width - 2 * FIT_MARGIN_PX) / w, (rect.height - 2 * FIT_MARGIN_PX) / h),
        MIN_PX_PER_MM, MAX_PX_PER_MM);
      cam.ox = (rect.width - w * cam.scale) / 2 - bounds.x0 * cam.scale;
      cam.oy = (rect.height - h * cam.scale) / 2 - bounds.y0 * cam.scale;
      apply();
    }

    function centre() {
      const rect = svg.getBoundingClientRect();
      return { x: rect.width / 2, y: rect.height / 2 };
    }

    function onWheel(event) {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      zoomAt(local(event.clientX, event.clientY), Math.exp(-event.deltaY * WHEEL_ZOOM_PER_PIXEL));
    }

    function onDown(event) {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, x0: event.clientX, y0: event.clientY });
      cam.dragged = false;
      if (pointers.size === 2) pinch = pinchState();
    }

    function pinchState() {
      const [a, b] = [...pointers.values()];
      return { dist: Math.hypot(a.x - b.x, a.y - b.y), mid: local((a.x + b.x) / 2, (a.y + b.y) / 2) };
    }

    function onMove(event) {
      const p = pointers.get(event.pointerId);
      if (!p) return;
      const dx = event.clientX - p.x;
      const dy = event.clientY - p.y;
      p.x = event.clientX;
      p.y = event.clientY;
      if (Math.hypot(p.x - p.x0, p.y - p.y0) > CLICK_SLOP_PX && !cam.dragged) {
        cam.dragged = true;
        svg.setPointerCapture(event.pointerId);
      }
      if (pointers.size === 2) return movePinch();
      // One finger belongs to the page (touch-action: pan-y); only a mouse or pen drags the plan.
      if (!cam.dragged || event.pointerType === "touch") return;
      cam.moved = true;
      cam.ox += dx;
      cam.oy += dy;
      apply();
    }

    function movePinch() {
      cam.moved = true;
      const now = pinchState();
      if (pinch && pinch.dist > 0) {
        cam.ox += now.mid.x - pinch.mid.x;
        cam.oy += now.mid.y - pinch.mid.y;
        zoomAt(now.mid, now.dist / pinch.dist);
      }
      pinch = now;
    }

    function onUp(event) {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinch = null;
    }

    svg.addEventListener("wheel", onWheel, { passive: false });
    svg.addEventListener("pointerdown", onDown);
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerup", onUp);
    svg.addEventListener("pointercancel", onUp);
    if (root.ResizeObserver) {
      new ResizeObserver(() => { if (cam.bounds && !cam.moved) fit(cam.bounds); }).observe(svg);
    }

    return {
      fit,
      zoomIn: () => zoomAt(centre(), BUTTON_ZOOM),
      zoomOut: () => zoomAt(centre(), 1 / BUTTON_ZOOM),
      wasDrag: () => cam.dragged,
    };
  }

  root.WiringView = { createCamera };
})(typeof globalThis !== "undefined" ? globalThis : this);
