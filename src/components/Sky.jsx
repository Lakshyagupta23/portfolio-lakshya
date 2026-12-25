import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";
import { renderSky } from "./renderSky";
import shader from "./cosmos.frag?raw";

const titles = ["Event horizon", "Saturn", "Spiral galaxy"];
const sceneDuration = 8000;

export default function Sky({ suspended, paused, setPaused }) {
  const canvas = useRef(null);
  const prefersStill = useReducedMotion();
  const [outgoing, setOutgoing] = useState(null);
  const [scene, setScene] = useState(0);
  const [visible, setVisible] = useState(false);
  const playing = visible && !suspended && !paused;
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
        gpu.draw(scene, clock.current, x * parallax, y * parallax);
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
  }, [scene, playing, unsupported, prefersStill]);

  const next = useCallback(step => {
    if (!prefersStill) setOutgoing(scene);
    delete canvas.current.dataset.ready;
    setLive(false);
    clock.current = 0;
    setScene(i => (i + step + titles.length) % titles.length);
  }, [prefersStill, scene]);

  // Manual navigation starts a full interval, including on the still-image fallback.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => next(1), sceneDuration);
    return () => clearTimeout(timer);
  }, [playing, next]);

  return <>
    <div className="sky" aria-hidden="true">
      <div className="sky-still" style={{ backgroundImage: 'url(/sky-' + scene + '.webp)' }} />
      <canvas ref={canvas} style={{ opacity: live ? 1 : 0 }} />
      {outgoing !== null && <div key={"old"+outgoing} className="sky-still sky-out"
        style={{ backgroundImage: "url(/sky-" + outgoing + ".webp)" }}
        onAnimationEnd={() => setOutgoing(null)} />}
      <div className="sky-wipe" key={scene}/>
    </div>
    <div className="scene-nav" role="group" aria-label="Sky artwork">
      <span className="scene-name" aria-live={playing ? "off" : "polite"} key={scene}><span>0{scene + 1}</span>{titles[scene]}</span>
      <button onClick={() => next(-1)} aria-label="Previous scene"><ArrowLeft /></button>
      <button aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</button>
      <button onClick={() => next(1)} aria-label="Next scene"><ArrowRight /></button>
    </div>
  </>;
}
