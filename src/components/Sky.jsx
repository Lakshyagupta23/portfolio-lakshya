import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";
import { renderSky } from "./renderSky";
import shader from "./cosmos.frag?raw";

const titles = ["Event horizon", "Saturn", "Spiral galaxy"];

// Only override reduced motion when the visitor explicitly starts this artwork.
const motionKey = "portfolio.sky.motion";
function optedIn() {
  try {
    return localStorage.getItem(motionKey) === "play";
  } catch {
    return false;
  }
}

export default function Sky({ suspended, paused, setPaused }) {
  const canvas = useRef(null);
  const prefersStill = useReducedMotion();
  const [optIn, setOptIn] = useState(optedIn);
  const reduced = prefersStill && !optIn;
  const [outgoing, setOutgoing] = useState(null);
  const [scene, setScene] = useState(0);
  const [unsupported, setUnsupported] = useState(false);
  const [live, setLive] = useState(false);
  const renderer = useRef(null);
  const clock = useRef(0);

  useEffect(() => {
    if (reduced) {
      delete canvas.current.dataset.ready;
      setLive(false);
      return;
    }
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
  }, [reduced]);

  useEffect(() => {
    const el = canvas.current;
    const gpu = renderer.current;
    if (!gpu || unsupported || reduced || suspended || paused) return;
    let frame, previous = 0, visible = false;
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
        clock.current += Math.min(t - previous, 65) / 1000;
        previous = t;
        x += (targetX - x) * .08;
        y += (targetY - y) * .08;
        gpu.draw(scene, clock.current, x, y);
        if (!el.dataset.ready) {
          el.dataset.ready = "true";
          setLive(true);
        }
      }
      frame = requestAnimationFrame(tick);
    }
    function resume() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    const bounds = new ResizeObserver(resize);
    observer.observe(el);
    bounds.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", resume);
    return () => {
      observer.disconnect();
      bounds.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", resume);
      cancelAnimationFrame(frame);
    };
  }, [scene, paused, suspended, unsupported, reduced]);

  const toggle = () => {
    if (prefersStill) {
      setOptIn(reduced);
      try {
        if (reduced) localStorage.setItem(motionKey, "play");
        else localStorage.removeItem(motionKey);
      } catch {
        // Storage may be unavailable in private browsing.
      }
      return;
    }
    setPaused(value => !value);
  };

  const next = step => {
    if (!prefersStill) setOutgoing(scene);
    delete canvas.current.dataset.ready;
    setLive(false);
    clock.current = 0;
    setScene(i => (i + step + titles.length) % titles.length);
  };

  return <>
    <div className="sky" aria-hidden="true">
      <div className="sky-still" style={{ backgroundImage: 'url(/sky-' + scene + '.webp)' }} />
      <canvas ref={canvas} style={{ opacity: live && !reduced ? 1 : 0 }} />
      {outgoing !== null && <div key={"old"+outgoing} className="sky-still sky-out"
        style={{ backgroundImage: "url(/sky-" + outgoing + ".webp)" }}
        onAnimationEnd={() => setOutgoing(null)} />}
      <div className="sky-wipe" key={scene}/>
    </div>
    <div className="scene-nav" role="group" aria-label="Sky artwork">
      <span className="scene-name" aria-live="polite" key={scene}><span>0{scene + 1}</span>{titles[scene]}</span>
      <button onClick={() => next(-1)} aria-label="Previous scene"><ArrowLeft /></button>
      {!unsupported && <button aria-label={paused || reduced ? "Play animation" : "Pause animation"}
        onClick={toggle}>{paused || reduced ? <Play /> : <Pause />}</button>}
      <button onClick={() => next(1)} aria-label="Next scene"><ArrowRight /></button>
    </div>
  </>;
}
