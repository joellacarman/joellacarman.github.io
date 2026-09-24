import { useEffect, useRef } from "react";
import './WetBorder.scss';
/**
 * WetBorder
 *
 * A scrollable container whose top edge looks like the surface of a
 * puddle. Scrolling the content disturbs the surface: fast scrolls send
 * a ripple traveling across it, and hard flicks occasionally fling off
 * a droplet.
 *
 * Usage:
 *   <WetBorder height={260}>
 *     ...your content...
 *   </WetBorder>
 *
 * All the physics run off refs (not React state) so the 60fps loop
 * never triggers a re-render.
 * 
 * MAX_DISP — raises how far each point can swing from rest. This is the main lever.
H (svg height) and REST_Y — you need more vertical room for the bigger swing to live in, or it clips. Bump H up and re-center REST_Y at roughly H / 2.
IMPULSE_SCALE and the impulse clamp — control how much of the scroll velocity actually converts into swing energy. Even with more room to move, if the impulse is small the wave won't use it.
STIFFNESS/DAMPING — softer stiffness and slightly less damping let it overshoot more and take longer to settle, which reads as a "bigger" wave rather than a twitchy one.
Anything that references the old H elsewhere (the .sc-puddle CSS height, the feed's padding-top/mask fade, the droplet's top) needs to move with it or the wave will overflow its own band and get clipped/misaligned.
 */
export default function WetBorder({
  children,
  height = 'calc(100vh - 50px)',
  className = "",
  style = {},
}) {
  const viewportRef = useRef(null);
  const feedRef = useRef(null);
  const svgRef = useRef(null);
  const fillPathRef = useRef(null);
  const linePathRef = useRef(null);
  const dropletLayerRef = useRef(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const feed = feedRef.current;
    const svg = svgRef.current;
    const fillPath = fillPathRef.current;
    const linePath = linePathRef.current;
    const dropletLayer = dropletLayerRef.current;
    if (!viewport || !feed || !svg || !fillPath || !linePath) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const H = 30;
    const REST_Y = H / 2;

    let W = viewport.clientWidth;
    let points = [];

    function buildPoints() {
      W = viewport.clientWidth;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("width", W);
      svg.setAttribute("height", H);

      const POINT_COUNT = Math.max(8, Math.round(W / 30));
      points = [];
      for (let i = 0; i < POINT_COUNT; i++) {
        points.push({
          x: (i / (POINT_COUNT - 1)) * W,
          y: REST_Y,
          vel: 0,
          sensitivity: 0.7 + Math.random() * 0.6,
          delay: Math.round((i / (POINT_COUNT - 1)) * 5),
        });
      }
    }

    // ---- catmull-rom smoothing through the points ------------------
    function smoothPath(pts) {
      let d = `M ${pts[0].x},${pts[0].y}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[i + 2] || p2;
        const c1x = p1.x + (p2.x - p0.x) / 6;
        const c1y = p1.y + (p2.y - p0.y) / 6;
        const c2x = p2.x - (p3.x - p1.x) / 6;
        const c2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C ${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
      }
      return d;
    }

    function renderPaths() {
      const waveD = smoothPath(points);
      linePath.setAttribute("d", waveD);
      fillPath.setAttribute("d", `${waveD} L ${W},${H} L 0,${H} Z`);
    }

    buildPoints();
    renderPaths();

    if (reduceMotion) {
      const onResize = () => {
        buildPoints();
        renderPaths();
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    // ---- scroll velocity + ripple physics ---------------------------
    let lastScrollTop = feed.scrollTop;
    const deltaHistory = new Array(8).fill(0);
    let historyIdx = 0;

    const STIFFNESS = 0.028;
    const DAMPING = 0.9; // water carries momentum longer than a stiff bristle
    const IMPULSE_SCALE = 0.8;
    const MAX_DISP = 20;

    let settled = true;
    let loopRunning = false;
    let rafId = null;
    let lastDropletTime = 0;
    const dropletTimeouts = new Set();

    function readDelta() {
      const st = feed.scrollTop;
      const delta = st - lastScrollTop;
      lastScrollTop = st;
      deltaHistory[historyIdx] = delta;
      historyIdx = (historyIdx + 1) % deltaHistory.length;
      if (Math.abs(delta) > 0.05) settled = false;
    }

    function historyAt(framesAgo) {
      const len = deltaHistory.length;
      const idx = ((historyIdx - 1 - framesAgo) % len + len) % len;
      return deltaHistory[idx];
    }

    function maybeSpawnDroplet(now, peakPoint, peakVel) {
      if (!dropletLayer) return;
      if (Math.abs(peakVel) < 3.2) return;
      if (now - lastDropletTime < 350) return;
      if (dropletLayer.childElementCount >= 3) return;
      lastDropletTime = now;

      const d = document.createElement("div");
      d.className = "wb-droplet";
      d.style.left = `${peakPoint.x}px`;
      dropletLayer.appendChild(d);

      const t = setTimeout(() => {
        d.remove();
        dropletTimeouts.delete(t);
      }, 950);
      dropletTimeouts.add(t);
    }

    function step(now) {
      readDelta();

      let anyMoving = false;
      let peakVel = 0;
      let peakPoint = points[0];

      for (const p of points) {
        const d = historyAt(p.delay);
        const impulse =
          Math.max(-10, Math.min(10, d)) * IMPULSE_SCALE * p.sensitivity;

        p.vel += -(p.y - REST_Y) * STIFFNESS - p.vel * (1 - DAMPING);
        p.vel += impulse * 0.15;
        p.y += p.vel;
        p.y = Math.max(REST_Y - MAX_DISP, Math.min(REST_Y + MAX_DISP, p.y));

        if (Math.abs(p.y - REST_Y) > 0.05 || Math.abs(p.vel) > 0.05) {
          anyMoving = true;
        }
        if (Math.abs(p.vel) > Math.abs(peakVel)) {
          peakVel = p.vel;
          peakPoint = p;
        }
      }

      renderPaths();
      maybeSpawnDroplet(now, peakPoint, peakVel);

      if (anyMoving || !settled) {
        rafId = requestAnimationFrame(step);
      } else {
        loopRunning = false;
      }
    }

    function ensureLoop() {
      if (!loopRunning) {
        loopRunning = true;
        settled = false;
        rafId = requestAnimationFrame(step);
      }
    }

    function onResize() {
      buildPoints();
      renderPaths();
    }

    feed.addEventListener("scroll", ensureLoop, { passive: true });
    window.addEventListener("resize", onResize);
    rafId = requestAnimationFrame(step);

    return () => {
      feed.removeEventListener("scroll", ensureLoop);
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
      dropletTimeouts.forEach(clearTimeout);
      if (dropletLayer) dropletLayer.innerHTML = "";
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      className={`wb-viewport ${className}`}
      style={{ position: "relative", height, overflow: "hidden", ...style }}
    >
      <svg
        ref={svgRef}
        className="wb-puddle"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="wb-water-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3087d9" />
            <stop offset="45%" stopColor="#7db2e499" />
            <stop offset="100%" stopColor="#dbd4ce29" />
          </linearGradient>
        </defs>
        <path ref={fillPathRef} fill="url(#wb-water-grad)" />
        <path
          ref={linePathRef}
          fill="none"
          stroke="rgba(210, 245, 248, 0.75)"
          strokeWidth="1"
        />
      </svg>

      <div ref={dropletLayerRef} className="wb-droplet-layer" />

      <div ref={feedRef} className="wb-feed">
        {children}
      </div>
    </div>
  );
}
