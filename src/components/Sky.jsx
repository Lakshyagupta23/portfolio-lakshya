import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { renderSky } from "./renderSky";
import shader from "./cosmos.frag?raw";

const sceneCount = 3;
const sceneDuration = 8000;
const fadeDuration = 1500;

export default function Sky({ suspended }) {
  const canvas = useRef(null);
  const prefersStill = useReducedMotion();
  const [scene, setScene] = useState(0);
  const sceneRef = useRef(0);
  const [visible, setVisible] = useState(false);
  const playing = visible && !suspended;
  const [unsupported, setUnsupported] = useState(false);
  const [live, setLive] = useState(false);
  const renderer = useRef(null);
  const clock = useRef(0);

  useEffect(() => {
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(canvas.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const lose = () => { setLive(false); setUnsupported(true); };
    try {
      renderer.current = renderSky(el, shader);
      if (!renderer.current) lose();
    } catch (e) {
      console.warn("Using still sky", e);
      lose();
    }
    el.addEventListener("webglcontextlost", lose);
    return () => {
      el.removeEventListener("webglcontextlost", lose);
      renderer.current?.dispose();
      renderer.current = null;
    };
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const gpu = renderer.current;
    if (!gpu || unsupported || !playing) return;
    // Start immediately, with gentler movement for reduced-motion visitors.
    const speed = prefersStill ? .6 : 1;
    const parallax = prefersStill ? .35 : 1;
    let frame, previous = 0;
    let index = sceneRef.current, fadeStart = -fadeDuration;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 1.6, 1350 / el.clientWidth);
      const w = Math.round(el.clientWidth * scale);
      const h = Math.round(el.clientHeight * scale);
      if (w !== el.width || h !== el.height) { el.width = w; el.height = h; }
    };
    const move = (e) => {
      targetX = e.clientX / window.innerWidth * 2 - 1;
      targetY = e.clientY / window.innerHeight * 2 - 1;
    };
    function tick(t) {
      if (t - previous >= 32) {
        clock.current += Math.min(t - previous, 65) * speed / 1000;
        previous = t;
        x += (targetX - x) * .08;
        y += (targetY - y) * .08;
        if (index !== sceneRef.current) {
          index = sceneRef.current;
          fadeStart = t;
        }
        const blend = Math.min(1, (t - fadeStart) / fadeDuration);
        gpu.draw(index, clock.current, x * parallax, y * parallax, blend);
        if (!el.dataset.ready) {
          el.dataset.ready = "true";
          setLive(true);
        }
      }
      frame = requestAnimationFrame(tick);
    }
    const bounds = new ResizeObserver(resize);
    bounds.observe(el);
    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      bounds.disconnect();
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [playing, unsupported, prefersStill]);

  // Keep the live renderer and its still-image fallback on the same cycle.
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      sceneRef.current = (sceneRef.current + 1) % sceneCount;
      setScene(sceneRef.current);
    }, sceneDuration);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="sky" aria-hidden="true">
      {Array.from({ length: sceneCount }, (_, i) => (
        <div key={i} className="sky-still" style={{
          backgroundImage: 'url(/sky-' + i + '.webp)',
          opacity: scene === i ? 1 : 0
        }}/>
      ))}
      <canvas ref={canvas} style={{ opacity: live ? 1 : 0 }} />
    </div>
  );
}
