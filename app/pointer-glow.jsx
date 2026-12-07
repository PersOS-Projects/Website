"use client";

import { useEffect, useRef } from "react";

export default function PointerGlow() {
  const glow = useRef(null);

  useEffect(() => {
    const layer = glow.current;
    if (!layer) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let active = false;
    let lastTime = 0;

    function tick(time) {
      frame = 0;
      const delta = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const ease = 1 - Math.exp(-delta / 85);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      layer.style.setProperty("--glow-x", x.toFixed(2) + "px");
      layer.style.setProperty("--glow-y", y.toFixed(2) + "px");
      if (Math.hypot(targetX - x, targetY - y) > 0.3) {
        frame = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    }

    function hide() {
      active = false;
      layer.removeAttribute("data-active");
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function move(event) {
      if (!finePointer.matches || reducedMotion.matches || event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active) {
        x = targetX;
        y = targetY;
        layer.style.setProperty("--glow-x", x + "px");
        layer.style.setProperty("--glow-y", y + "px");
        layer.dataset.active = "true";
        active = true;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    finePointer.addEventListener("change", hide);
    reducedMotion.addEventListener("change", hide);

    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      finePointer.removeEventListener("change", hide);
      reducedMotion.removeEventListener("change", hide);
    };
  }, []);

  return <div ref={glow} className="pointer-glow" aria-hidden="true" />;
}
