<script lang="ts">
  import { onMount } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { theme, toggleTheme, watchTheme } from '$lib/theme.svelte';

  const links = [
    { label: 'Experience', href: '/#experience' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Tools', href: '/#stack' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/#contacts' },
  ];

  let current = $state('');
  let scrolled = $state(false);
  let menu: HTMLDialogElement | undefined = $state();
  let open = $state(false);

  // the link for the page, or on the home page for the section in view
  function mark() {
    scrolled = scrollY > 24;
    if (page.url.pathname !== '/') {
      current =
        page.url.pathname === '/projects' ? '/#projects' : page.url.pathname;
      return;
    }
    const sections = [...document.querySelectorAll('main > section[id]')];
    const atEnd =
      scrollY + innerHeight > document.documentElement.scrollHeight - 40;
    const seen =
      scrollY < 80
        ? undefined
        : atEnd
          ? sections.at(-1)
          : sections
              .filter((s) => s.getBoundingClientRect().top < innerHeight / 2)
              .at(-1);
    current = seen ? `/#${seen.id}` : '';
  }

  // a tap shouldn't show the keyboard focus ring on Close, but a key should
  let tapped = $state(false);

  function show(e: MouseEvent) {
    tapped = e.detail > 0;
    menu?.showModal();
    open = true;
  }

  const hide = () => menu?.close();

  onMount(() => {
    mark();
    return watchTheme();
  });
  afterNavigate(() => {
    hide();
    mark();
  });
</script>

<svelte:window onscroll={mark} onresize={mark} />

<header class="nav" class:scrolled>
  <a class="me" href="/">Vadim Egorov</a>
  <nav aria-label="Main">
    {#each links as link (link.href)}
      <a
        href={link.href}
        aria-current={current !== link.href
          ? undefined
          : page.url.pathname === link.href
            ? 'page'
            : 'true'}>{link.label}</a
      >
    {/each}
  </nav>
  <button
    type="button"
    class="switch"
    aria-label={theme.current === 'light'
      ? 'Switch to dark colors'
      : 'Switch to light colors'}
    onclick={(e) => toggleTheme(e.currentTarget)}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="currentColor"
        stroke-width="2.4"
      />
      <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
    </svg>
  </button>
  <button
    type="button"
    class="menu-button"
    aria-haspopup="dialog"
    aria-expanded={open}
    onclick={show}>Menu</button
  >
</header>

<!-- phones: a full screen menu -->
<dialog
  bind:this={menu}
  class="menu"
  class:tapped
  onkeydown={() => (tapped = false)}
  aria-label="Menu"
  onclose={() => (open = false)}
>
  <div class="sheet">
    <img src="/vadim.webp" alt="" width="1000" height="1292" />
    <button type="button" class="menu-button close" onclick={hide}>Close</button
    >
    <nav aria-label="Menu">
      {#each links as link (link.href)}
        <!-- also closes when the link is a section of this same page -->
        <a href={link.href} onclick={hide}>{link.label}</a>
      {/each}
    </nav>
  </div>
</dialog>

<style>
  .nav {
    position: fixed;
    inset: 0 0 auto;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 8px;
    height: calc(var(--nav) + env(safe-area-inset-top, 0px));
    padding: env(safe-area-inset-top, 0px)
      max(var(--edge-r), calc((100vw - 1240px) / 2)) 0
      max(var(--edge-l), calc((100vw - 1240px) / 2));
    font-weight: 600;
    transition: background-color 200ms ease;
  }

  .nav.scrolled {
    background: var(--bg);
  }

  .me {
    margin: 0 auto 0 -10px;
    padding: 10px;
    letter-spacing: -0.02em;
  }

  .nav nav {
    display: flex;
    gap: 2px;
  }

  .nav nav a {
    padding: 10px 14px;
    border-radius: 99px;
    transition:
      background-color 160ms ease,
      color 160ms ease,
      transform 160ms var(--ease-out);
  }

  .nav nav a[aria-current] {
    background: var(--accent);
    color: var(--on-accent);
  }

  .nav nav a:active,
  .switch:active,
  .menu-button:active {
    transform: scale(0.96);
  }

  .switch {
    display: grid;
    flex: none;
    width: 44px;
    height: 44px;
    margin-right: -10px;
    place-items: center;
    border-radius: 50%;
    transition:
      background-color 160ms ease,
      color 160ms ease,
      transform 160ms var(--ease-out);
  }

  .switch svg {
    width: 22px;
    height: 22px;
    transition: transform 300ms var(--ease-out);
  }

  :global([data-theme='light']) .switch svg {
    transform: rotate(180deg);
  }

  .menu-button {
    display: none;
    min-height: 44px;
    padding: 0 20px;
    border-radius: 99px;
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 600;
    transition: transform 160ms var(--ease-out);
  }

  @media (hover: hover) and (pointer: fine) {
    .nav nav a:hover,
    .switch:hover {
      background: var(--accent);
      color: var(--on-accent);
    }
  }

  .menu {
    width: 100%;
    max-width: none;
    /* also behind Safari's bottom bar; .sheet keeps clear of it */
    height: 100lvh;
    max-height: none;
    overflow: hidden;
    margin: 0;
    background: var(--accent);
    color: var(--on-accent);
    opacity: 0;
    transform: translateY(-12px);
    transition:
      opacity 160ms ease,
      transform 160ms var(--ease-out),
      overlay 160ms allow-discrete,
      display 160ms allow-discrete;
  }

  .menu[open] {
    opacity: 1;
    transform: none;
    transition-duration: 260ms;

    @starting-style {
      opacity: 0;
      transform: translateY(-12px);
    }
  }

  .sheet {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 18px;
    height: 100dvh;
    padding: calc(12px + env(safe-area-inset-top, 0px)) var(--edge-r)
      calc(16px + env(safe-area-inset-bottom, 0px)) var(--edge-l);
  }

  .sheet img {
    width: 100%;
    height: 100%;
    border-radius: var(--radius);
    object-fit: cover;
    object-position: 50% 20%;
  }

  .menu nav a {
    display: block;
    font-size: min(15vw, 9.2svh);
    font-weight: 700;
    letter-spacing: -0.05em;
    line-height: 1.04;
    transition: opacity 120ms ease;
  }

  .menu nav a:active {
    opacity: 0.55;
  }

  .menu :focus-visible {
    outline-color: var(--on-accent);
  }

  .menu.tapped :focus-visible {
    outline: none;
  }

  /* Safari shows the page behind its own bars, above and below the menu, and
     takes their color from the header. So while the menu is open there is
     nothing left of the page but the menu's color. */
  :global(html:has(.menu[open])),
  :global(html:has(.menu[open]) body) {
    background: var(--accent);
  }

  :global(html:has(.menu[open]) :is(main, footer)) {
    visibility: hidden;
  }

  :global(html:has(.menu[open])) .nav {
    display: none;
  }

  .close {
    position: absolute;
    top: calc(22px + env(safe-area-inset-top, 0px));
    right: calc(var(--edge-r) + 10px);
    background: var(--on-accent);
    color: var(--accent);
  }

  @media (max-width: 700px) {
    .nav nav {
      display: none;
    }

    .menu-button {
      display: block;
    }

    .switch {
      margin-right: 0;
    }
  }
</style>
