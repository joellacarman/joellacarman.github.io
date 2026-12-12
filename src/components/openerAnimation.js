import { animate } from 'motion';

/* ==========================================================================
   OPENER CONFIG: tweak everything here.
   Positions are px in the same coordinate space your SCSS uses (left/top).
   ========================================================================== */
export const OPENER_CONFIG = {
  // start = where the word lands in the stack, desktop/mobile = where it ends up
  words: [
    { text: 'design',          start: [710, 276], startMobile: [183, 286], desktop: [855, 287], mobile: [179, 290] },
    { text: 'editorial',       start: [716, 365], startMobile: [185, 332], desktop: [743, 372], mobile: [204, 333] },
    { text: 'web dev',         start: [716, 450], startMobile: [185, 375], desktop: [960, 438], mobile: [245, 466] },
    { text: 'motion graphics', start: [716, 535], startMobile: [185, 416], desktop: [979, 522], mobile: [207, 423] },
    { text: 'data',            start: [740, 630], startMobile: [185, 468], desktop: [944, 607], mobile: [159, 500] },
  ],

  // Must match the transform on .header-opener__word in Header.scss (it centres each word
  // on its coordinate). The animation adds its movement on top of this.
  wordBaseTransform: 'translate(-50%, -50%)',

  // Must match the breakpoint where Header.scss switches to the mobile stage and positions.
  mobileQuery: '(max-width: 1015px)',

  // Which word the name strikes: an index (0 = first word) or 'auto' to pick
  // the word whose vertical centre is closest to the name.
  hitRow: 'auto',

  drop: {
    topY: 100,       // px: height the words fall from. Keep it above the top edge so they enter from off-screen
    gravity: 200,    // px/s^2. Higher = faster, snappier fall
    restitution: 0.1, // 0 = dead thud, 0.4 = lively, 0.7 = rubber ball
    bounces: 0,       // rebounds simulated
    stagger: 0.3,     // seconds between each word being released
    fadeStart: 0.79999,  // fraction of the fall (0 = release point, 1 = landing) where the fade begins
    fadeEnd: 0.8,     // fraction where the word is fully visible
  },

  hit: {
    pause: 0.35,                // beat between the last landing and the name swinging in
    nameDuration: 0.5,          // approach time
    nameEase: [0.7, 0, 0.9, 0.6], // accelerates into the stack
    gap: 4,                     // px between the name and the struck word at contact
    offscreenMargin: 40,        // how far past the left edge the name starts
  },

  settle: {
    duration: 1.1,                // words glide to their final spots
    nameDuration: 0.95,           // name's follow-through to its final spot
    ease: [0.16, 1, 0.3, 1],      // hard shove, long soft settle
    stagger: 0.06,                // extra delay per row away from the struck word
    tilt: 3,                      // degrees of wobble during the shove (0 = none, negative flips direction)
  },
};

/* ---------- helpers ---------- */

// Physics bounce: piecewise parabolas. Returns the ease plus the total length
// in "first-fall" time units, so duration = fallTime * total.
const createBounceEase = (restitution, bounces) => {
  const segments = [{ duration: 1 }];
  for (let k = 1; k <= bounces; k += 1) {
    segments.push({ duration: 2 * restitution ** k, peak: restitution ** (2 * k) });
  }
  const total = segments.reduce((sum, s) => sum + s.duration, 0);

  const ease = (progress) => {
    let time = progress * total;
    if (time <= 1) return time * time;
    time -= 1;
    for (let k = 1; k <= bounces; k += 1) {
      const s = segments[k];
      if (time <= s.duration) {
        const u = time / s.duration;
        return 1 - s.peak * 4 * u * (1 - u);
      }
      time -= s.duration;
    }
    return 1;
  };

  return { ease, total };
};

// Words sit at their FINAL left/top; all motion is a GPU transform offset from there.
const place = (el, dx, dy, rotate = 0) => {
  el.style.transform =
    `${OPENER_CONFIG.wordBaseTransform} translate3d(${dx}px, ${dy}px, 0) rotate(${rotate}deg)`.trim();
};

export const applyWordFinalState = (wordEls, isMobile) => {
  OPENER_CONFIG.words.forEach((word, i) => {
    const el = wordEls[i];
    if (!el) return;
    const [x, y] = isMobile ? word.mobile : word.desktop;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.opacity = '1';
    el.style.transform = OPENER_CONFIG.wordBaseTransform;
  });
};

/* ---------- the sequence ---------- */

// Returns { finished: Promise<boolean>, complete() }.
// finished resolves true if the sequence ran to the end, false if complete() cut it short.
export const playOpener = ({ wordEls, nameEl, isMobile }) => {
  const { words, drop, hit, settle } = OPENER_CONFIG;
  const active = new Set();
  let cancelled = false;
  let cancelSignal;
  let resolveFinished;
  const cancelPromise = new Promise((r) => { cancelSignal = r; });
  const finished = new Promise((r) => { resolveFinished = r; });

  const start = (from, to, options, onUpdate) => {
    const controls = animate(from, to, { ...options, onUpdate });
    active.add(controls);
    return controls;
  };
  const wait = (list) => Promise.race([Promise.all(list.map((c) => c.finished)), cancelPromise]);
  const pause = (s) => Promise.race([new Promise((r) => setTimeout(r, s * 1000)), cancelPromise]);

  const pos = words.map((w) => ({
    stack: isMobile ? w.startMobile : w.start,
    final: isMobile ? w.mobile : w.desktop,
  }));

  // Park every word at its final spot, offset up to the stack column above the screen.
  wordEls.forEach((el, i) => {
    if (!el) return;
    const { stack, final } = pos[i];
    el.style.left = `${final[0]}px`;
    el.style.top = `${final[1]}px`;
    el.style.opacity = '1';
    el.style.opacity = '0';
    place(el, stack[0] - final[0], drop.topY - final[1]);
  });

  // Park the name off-screen left (its CSS left is the final position).
  let nameRect = null;
  let nameFinalLeft = 0;
  const setNameOffset = (v) => { if (nameEl) nameEl.style.left = `${nameFinalLeft + v}px`; };
  if (nameEl) {
    nameEl.style.left = '';
    nameRect = nameEl.getBoundingClientRect();
    nameFinalLeft = Number.parseFloat(window.getComputedStyle(nameEl).left);
    nameEl.style.opacity = '1';
    setNameOffset(-(nameRect.right + hit.offscreenMargin));
  }
  const nameStartOffset = nameRect ? -(nameRect.right + hit.offscreenMargin) : 0;

  const sequence = async () => {
    // 1. Drop: fall time comes from the height, so lower words fall longer
    const { ease, total } = createBounceEase(drop.restitution, drop.bounces);
    const drops = words.flatMap((_, i) => {
      const el = wordEls[i];
      if (!el) return [];
      const { stack, final } = pos[i];
      const height = stack[1] - drop.topY;
      const fallTime = Math.sqrt((2 * height) / drop.gravity);

      // Free fall covers (t / fallTime)^2 of the height, so a fraction f of the distance is reached at fallTime * sqrt(f)
      const fadeBegin = fallTime * Math.sqrt(drop.fadeStart);
      const fadeLength = fallTime * (Math.sqrt(drop.fadeEnd) - Math.sqrt(drop.fadeStart));

      return [
        start(0, 1, { delay: i * drop.stagger, duration: fallTime * total, ease }, (p) => {
          place(el, stack[0] - final[0], stack[1] - height * (1 - p) - final[1]);
        }),
        start(0, 1, { delay: i * drop.stagger + fadeBegin, duration: fadeLength, ease: 'linear' }, (v) => {
          el.style.opacity = v;
        }),
      ];
    });
    await wait(drops);
    if (cancelled) return;
    await pause(hit.pause);
    if (cancelled || !nameEl) return;

    // Pick the struck word and work out where the name makes contact
    let row = OPENER_CONFIG.hitRow;
    if (row === 'auto') {
      const centreY = nameRect.top + nameRect.height / 2;
      let best = Infinity;
      row = 0;
      wordEls.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - centreY);
        if (d < best) { best = d; row = i; }
      });
    }
    const struck = wordEls[row].getBoundingClientRect();
    // offset 0 = name's final spot; never travel past it
    const contact = Math.min(0, struck.left - hit.gap - nameRect.right);

    // 2. Name swings in until it touches the stack
    await wait([start(nameStartOffset, contact, { duration: hit.nameDuration, ease: hit.nameEase }, setNameOffset)]);
    if (cancelled) return;

    // 3. Shove: every word eases to its own final spot, rippling out from the hit row
    const shoves = words.flatMap((_, i) => {
      const el = wordEls[i];
      if (!el) return [];
      const { stack, final } = pos[i];
      const dist = Math.abs(i - row);
      const tilt = settle.tilt * Math.max(0.3, 1 - dist * 0.25);
      return [start(0, 1, { delay: dist * settle.stagger, duration: settle.duration, ease: settle.ease }, (v) => {
        place(el, (stack[0] - final[0]) * (1 - v), (stack[1] - final[1]) * (1 - v), tilt * Math.sin(Math.PI * v));
      })];
    });
    const follow = start(contact, 0, { duration: settle.nameDuration, ease: settle.ease }, setNameOffset);
    await wait([...shoves, follow]);
    if (cancelled) return;
    resolveFinished(true);
  };

  sequence();

  return {
    finished,
    // Jump to the finished state (used when the user scrolls mid-animation or on cleanup)
    complete() {
      if (cancelled) return;
      cancelled = true;
      active.forEach((c) => c.stop());
      applyWordFinalState(wordEls, isMobile);
      if (nameEl) { nameEl.style.left = ''; nameEl.style.opacity = ''; }
      cancelSignal();
      resolveFinished(false);
    },
  };
};
