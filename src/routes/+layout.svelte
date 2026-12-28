<script lang="ts">
  import { onNavigate, afterNavigate } from '$app/navigation';
  import { injectAnalytics } from '@vercel/analytics/sveltekit';
  import Footer from '$components/Footer.svelte';
  import Nav from '$components/Nav.svelte';
  import { motionOk } from '$lib/reveal';
  import '../app.css';

  let { children } = $props();
  injectAnalytics();

  const root = () => document.documentElement;

  // A new page starts where it should right away (html scrolls smoothly, which
  // is only for #section links), with a quick crossfade.
  onNavigate((nav) => {
    if (!nav.to || nav.from?.url.pathname === nav.to.url.pathname) return;
    root().style.scrollBehavior = 'auto';
    if (!document.startViewTransition || !motionOk()) return;
    return new Promise((ready) => {
      const transition = document.startViewTransition(async () => {
        ready();
        await nav.complete;
      });
      // a second click can skip the crossfade; the page still changes
      transition.ready.catch(() => {});
      transition.finished.catch(() => {});
    });
  });
  afterNavigate(() => {
    requestAnimationFrame(() => (root().style.scrollBehavior = ''));
  });

  // app.html reads this after a reload, to skip the opening animation when the
  // visitor was already further down the page
  function rememberScroll() {
    try {
      sessionStorage.setItem('scroll-y', String(Math.round(scrollY)));
    } catch {
      // storage can be blocked
    }
  }
</script>

<svelte:window onpagehide={rememberScroll} />

<a class="skip pill" href="#main">Skip to content</a>
<Nav />
<main id="main" tabindex="-1">
  {@render children?.()}
</main>
<Footer />

<style>
  main {
    outline: none;
  }

  .skip {
    position: fixed;
    top: 10px;
    left: 10px;
    z-index: 40;
    translate: 0 -80px;
  }

  .skip:focus-visible {
    translate: none;
  }
</style>
