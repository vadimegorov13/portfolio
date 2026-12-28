import { tick } from 'svelte';

export const motionOk = () =>
  !matchMedia('(prefers-reduced-motion: reduce)').matches;

const NAV = 76;
const move = (top: number) =>
  scrollBy({ top, behavior: motionOk() ? 'smooth' : 'auto' });

/**
 * Scrolls just enough to show a panel that is opening (.fold in app.css), but
 * never pushes the button that opened it out of view. Uses the height the
 * panel will have, so it can move along with the opening.
 */
export async function reveal(
  fold: HTMLElement | undefined,
  opener: Element | null | undefined = fold
) {
  await tick();
  if (!fold?.firstElementChild || !opener) return;
  const bottom =
    fold.getBoundingClientRect().top + fold.firstElementChild.scrollHeight;
  const below = bottom + 20 - innerHeight;
  const room = opener.getBoundingClientRect().top - NAV;
  if (below > 0 && room > 0) move(Math.min(below, room));
}

/** After closing a panel from its end: back to the button that opened it. */
export function returnTo(opener: HTMLElement | null | undefined) {
  if (!opener) return;
  opener.focus({ preventScroll: true });
  const top = opener.getBoundingClientRect().top;
  if (top < NAV) move(top - innerHeight * 0.4);
}
