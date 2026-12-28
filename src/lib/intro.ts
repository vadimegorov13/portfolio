// Opening animation on the home page: lines trace the name on a blueprint,
// the photo sharpens from big blue blocks, then a wave spreads from the photo
// and turns the drawing into the real page. It plays by itself, silently, and
// any scroll, click or key skips it.
//
// app.html adds html.intro before the first paint (which covers the page), and
// only when the animation should play. Styles are at the end of app.css.

import { setBrowserBar } from '$lib/theme.svelte';

const SKIP_ON = ['scroll', 'wheel', 'pointerdown', 'keydown', 'resize'];
const DRAW = 'cubic-bezier(0.45, 0, 0.2, 1)';

// [blocks across the photo, how blue, how long to hold it in ms]
const SHARPEN: [number, number, number][] = [
  [4, 1, 720],
  [7, 1, 130],
  [12, 0.95, 130],
  [20, 0.85, 130],
  [34, 0.65, 120],
  [60, 0.4, 110],
  [110, 0.15, 110],
];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export async function playIntro(hero: HTMLElement) {
  const root = document.documentElement;
  if (!root.classList.contains('intro')) return;

  const photo = hero.querySelector('img');
  const layer = document.createElement('div');
  layer.className = 'intro-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML =
    '<div class="intro-sheet"></div><div class="intro-ring"></div>';
  layer.style.setProperty('--intro-r', '-100px');

  let over = false;
  const finish = (fade: boolean) => {
    if (over) return;
    over = true;
    clearTimeout(limit);
    SKIP_ON.forEach((type) => removeEventListener(type, skip));
    root.classList.remove('intro');
    setBrowserBar();
    if (!fade) return layer.remove();
    layer
      .animate({ opacity: [1, 0] }, { duration: 180, fill: 'forwards' })
      .finished.finally(() => layer.remove());
  };
  const skip = () => finish(true);
  const limit = setTimeout(skip, 6000);

  document.body.append(layer);
  SKIP_ON.forEach((type) => addEventListener(type, skip, { passive: true }));
  if (scrollY > 80 || !photo) return skip();

  // the outlines have to sit exactly on the real letters
  await Promise.race([
    Promise.all([
      document.fonts.load('700 40px "Familjen Grotesk"'),
      photo.decode().catch(() => {}),
    ]),
    wait(1800),
  ]);
  if (over) return;

  const box = photo.getBoundingClientRect();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  layer.style.setProperty('--x', `${x}px`);
  layer.style.setProperty('--y', `${y}px`);

  drawLines(layer.firstElementChild as HTMLElement, hero, box);
  root.classList.remove('intro'); // the layer covers the page from here

  const blocks = createBlocks(photo, box);
  layer.append(blocks.canvas);
  blocks.draw(4, 1);
  blocks.canvas.animate(
    { clipPath: ['inset(0 0 100% 0)', 'inset(0)'] },
    { duration: 600, delay: 150, easing: DRAW, fill: 'both' }
  );
  for (const [across, blue, ms] of SHARPEN) {
    if (over) return;
    blocks.draw(across, blue);
    await wait(ms);
  }
  if (over) return;
  blocks.draw(blocks.canvas.width, 0);
  blocks.canvas.style.outlineColor = 'transparent';

  const reach =
    Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 100;
  await layer.animate(
    {
      '--intro-r': [
        `${Math.min(box.width, box.height) * 0.45}px`,
        `${reach}px`,
      ],
    } as PropertyIndexedKeyframes,
    {
      duration: 950,
      easing: 'cubic-bezier(0.5, 0, 0.25, 1)',
      fill: 'forwards',
    }
  ).finished;
  finish(false);
}

/** guide lines across the screen, and an outline of each word of the name */
function drawLines(sheet: HTMLElement, hero: HTMLElement, photo: DOMRect) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  const words = [...hero.querySelectorAll<HTMLElement>('h1 > span')].map(
    (el) => {
      // an empty inline block sits on the text's baseline
      const probe = document.createElement('i');
      probe.style.cssText = 'display:inline-block;width:0;height:0';
      el.append(probe);
      const baseline = probe.getBoundingClientRect().bottom;
      probe.remove();
      const style = getComputedStyle(el);
      return {
        text: el.textContent ?? '',
        x: el.getBoundingClientRect().x,
        y: baseline,
        size: parseFloat(style.fontSize),
        spacing: style.letterSpacing,
        weight: style.fontWeight,
      };
    }
  );

  const rows = new Set(
    words.flatMap((w) => [Math.round(w.y), Math.round(w.y - w.size * 0.7)])
  );
  const guides = [
    ...[...rows].map((y) => [0, y, innerWidth, y]),
    [photo.x, 0, photo.x, innerHeight],
    [photo.right, innerHeight, photo.right, 0],
  ];
  guides.forEach(([x1, y1, x2, y2], i) => {
    const line = document.createElementNS(NS, 'line');
    Object.entries({ x1, y1, x2, y2, pathLength: 1 }).forEach(([k, v]) =>
      line.setAttribute(k, String(v))
    );
    line.setAttribute('class', 'intro-guide');
    line.style.strokeDasharray = '1';
    svg.append(line);
    line.animate(
      { strokeDashoffset: [1, 0] },
      { duration: 650, delay: i * 45, easing: DRAW, fill: 'both' }
    );
  });

  for (const word of words) {
    const text = document.createElementNS(NS, 'text');
    text.textContent = word.text;
    text.setAttribute('x', String(word.x));
    text.setAttribute('y', String(word.y));
    // longer than the longest letter's outline
    const dash = word.size * 5;
    Object.assign(text.style, {
      fontSize: `${word.size}px`,
      letterSpacing: word.spacing,
      fontWeight: word.weight,
      strokeDasharray: String(dash),
    });
    svg.append(text);
    text.animate(
      { strokeDashoffset: [dash, 0] },
      {
        duration: 1150,
        delay: 120,
        easing: 'cubic-bezier(0.4, 0, 0.5, 1)',
        fill: 'both',
      }
    );
  }
  sheet.append(svg);
}

/** the photo as big blue blocks, on a canvas laid exactly over it */
function createBlocks(photo: HTMLImageElement, box: DOMRect) {
  const canvas = document.createElement('canvas');
  const scale = Math.min(2, devicePixelRatio || 1);
  canvas.width = Math.round(box.width * scale);
  canvas.height = Math.round(box.height * scale);
  Object.assign(canvas.style, {
    left: `${box.x}px`,
    top: `${box.y}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
    borderRadius: getComputedStyle(photo).borderRadius,
  });
  const ctx = canvas.getContext('2d');
  const small = document.createElement('canvas');
  const smallCtx = small.getContext('2d');

  // the part of the photo that object-fit: cover shows
  const { naturalWidth: nw, naturalHeight: nh } = photo;
  const fit = Math.max(box.width / nw, box.height / nh);
  const sw = box.width / fit;
  const sh = box.height / fit;
  const [px, py] = getComputedStyle(photo)
    .objectPosition.split(' ')
    .map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));

  const draw = (across: number, blue: number) => {
    if (!ctx || !smallCtx || !nw) return;
    small.width = across;
    small.height = Math.max(1, Math.round((across * box.height) / box.width));
    smallCtx.imageSmoothingQuality = 'high';
    smallCtx.drawImage(
      photo,
      (nw - sw) * px,
      (nh - sh) * py,
      sw,
      sh,
      0,
      0,
      small.width,
      small.height
    );
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(small, 0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'color';
    ctx.fillStyle = `rgba(70, 125, 255, ${blue})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  return { canvas, draw };
}
