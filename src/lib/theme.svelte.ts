// Light and dark. Follows the visitor's system until they press the switch,
// then remembers their choice. The first value is set in app.html, before
// anything is painted.
export type Theme = 'light' | 'dark';

const BAR = { light: '#c6cacf', dark: '#1d1f22' };

export const theme = $state<{ current: Theme }>({ current: 'dark' });

export const setBrowserBar = (color: string = BAR[theme.current]) =>
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', color);

function apply(next: Theme) {
  theme.current = next;
  document.documentElement.dataset.theme = next;
  setBrowserBar();
}

function saved(): Theme | null {
  try {
    const value = localStorage.getItem('theme');
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null; // storage can be blocked
  }
}

/** picks up what app.html chose, and follows the system from there */
export function watchTheme() {
  theme.current =
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const system = matchMedia('(prefers-color-scheme: light)');
  const follow = () => {
    if (!saved()) apply(system.matches ? 'light' : 'dark');
  };
  system.addEventListener('change', follow);
  return () => system.removeEventListener('change', follow);
}

/** switches theme; the new colors spread out from the button */
export async function toggleTheme(button: HTMLElement) {
  const next = theme.current === 'light' ? 'dark' : 'light';
  try {
    localStorage.setItem('theme', next);
  } catch {
    // still switches, just isn't remembered
  }

  if (
    !document.startViewTransition ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    apply(next);
    return;
  }

  const root = document.documentElement;
  const box = button.getBoundingClientRect();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y)
  );

  root.classList.add('theming');
  const transition = document.startViewTransition(() => apply(next));
  try {
    await transition.ready;
    root.animate(
      {
        clipPath: [
          `circle(0 at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 600,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pseudoElement: '::view-transition-new(root)',
      }
    );
    await transition.finished;
  } catch {
    // skipped by a second press or a page change; the theme is set anyway
  } finally {
    root.classList.remove('theming');
  }
}
