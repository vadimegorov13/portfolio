<script lang="ts">
  import { copyText } from '$lib/clipboard';
  import { contacts, EMAIL } from '$lib/data/contacts';
  import { motionOk } from '$lib/reveal';
  import Icon from './Icon.svelte';

  let cards: HTMLElement;
  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout>;

  const SHAKE = [0, -2, 4, -8, 8, -8, 8, -8, 4, -2, 0].map((x) => ({
    transform: `translateX(${x}px) rotate(${x / 10}deg)`,
  }));

  // copies the address; if the browser won't allow that, opens a new email
  async function copyEmail() {
    if (!(await copyText(EMAIL))) {
      location.href = `mailto:${EMAIL}`;
      return;
    }
    copied = true;
    if (motionOk())
      cards.animate(SHAKE, { duration: 520, easing: 'ease-in-out' });
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 2600);
  }
</script>

<section id="contacts" class="section">
  <h2>Let's talk.</h2>
  <div class="cards" bind:this={cards}>
    {#each contacts as c (c.name)}
      {#if c.icon === 'email'}
        <button
          type="button"
          class="card {c.motion}"
          class:copied
          onclick={copyEmail}
        >
          <span class="icon"
            >{#key copied}<Icon
                name={copied ? 'check' : c.icon}
                size="100%"
              />{/key}</span
          >
          <span class="text"
            ><b>{copied ? 'Copied!' : c.name}</b><span>{c.value}</span></span
          >
          <span class="cue"><Icon name="copy" size={22} /></span>
          <span class="sr-only">Copy address</span>
        </button>
      {:else}
        <a
          class="card {c.motion}"
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="icon"><Icon name={c.icon} size="100%" /></span>
          <span class="text"><b>{c.name}</b><span>{c.value}</span></span>
          <span class="cue"><Icon name="out" size={22} /></span>
        </a>
      {/if}
    {/each}
  </div>
  <p class="sr-only" aria-live="polite">
    {copied ? 'Email address copied' : ''}
  </p>
</section>

<style>
  .section {
    padding-bottom: 70px;
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--gap);
  }

  /* the whole card is the button: color floods it from the middle, it comes
     forward, and presses in on click */
  .card {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-rows: 1fr auto;
    min-height: max(300px, 38svh);
    padding: 0 24px 24px;
    overflow: hidden;
    border-radius: var(--radius);
    background: var(--surface);
    text-align: left;
    -webkit-touch-callout: none;
    transition:
      transform 300ms var(--ease-spring),
      color 200ms ease;
  }

  .card::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: var(--accent);
    opacity: 0;
    transform: scale(0.4);
    transition:
      opacity 200ms ease,
      transform 300ms var(--ease-out);
  }

  .card:active::before,
  .card:focus-visible::before,
  .card.copied::before {
    opacity: 1;
    transform: none;
  }

  .card:active,
  .card:focus-visible,
  .card.copied {
    color: var(--on-accent);
  }

  .icon {
    place-self: center;
    width: 108px;
    height: 108px;
  }

  /* the envelope and the check mark take turns */
  .icon :global(svg) {
    transition:
      opacity 160ms ease,
      transform 240ms var(--ease-spring);

    @starting-style {
      opacity: 0;
      transform: scale(0.8);
    }
  }

  /* lines the letters up so the gap above and below the icon is the same */
  .text {
    min-width: 0;
    margin-top: -0.4rem;
    overflow-wrap: anywhere;
  }

  .text b {
    display: block;
    margin-bottom: 4px;
    font-size: 2.1rem;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .text span {
    color: var(--muted);
    transition: color 200ms ease;
  }

  .card:is(:active, :focus-visible, .copied) .text span {
    color: inherit;
  }

  /* what a click does: copies, or opens another site */
  .cue {
    position: absolute;
    top: 14px;
    right: 14px;
    color: var(--muted);
    transition:
      color 200ms ease,
      transform 300ms var(--ease-spring);
  }

  .card:is(:active, :focus-visible, .copied) .cue {
    color: inherit;
  }

  @media (hover: hover) and (pointer: fine) {
    .card:hover .cue {
      color: inherit;
      transform: translate(3px, -3px);
    }

    .card:hover {
      z-index: 1;
      color: var(--on-accent);
      transform: scale(1.03);
    }

    .card:hover::before {
      opacity: 1;
      transform: none;
    }

    .card:hover .text span {
      color: inherit;
    }

    .wiggle:hover .icon {
      animation: wiggle 500ms ease-in-out;
    }

    .spin:hover .icon {
      animation: spin 600ms var(--ease-spring);
    }

    .hop:hover .icon {
      animation: hop 550ms var(--ease-spring);
    }
  }

  .card:active {
    transform: scale(0.97);
    transition-duration: 120ms, 120ms;
  }

  @keyframes wiggle {
    20% {
      transform: rotate(-14deg);
    }
    40% {
      transform: rotate(12deg);
    }
    60% {
      transform: rotate(-8deg);
    }
    80% {
      transform: rotate(4deg);
    }
  }

  @keyframes spin {
    from {
      transform: rotate(-180deg) scale(0.6);
    }
  }

  @keyframes hop {
    30% {
      transform: translateY(-10px) scale(1.05, 0.95);
    }
    55% {
      transform: translateY(0) scale(0.95, 1.05);
    }
    75% {
      transform: translateY(-3px);
    }
  }

  @media (max-width: 700px) {
    .cards {
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
    }

    .card {
      min-height: 230px;
      padding: 0 20px 20px;
    }

    .icon {
      width: 84px;
      height: 84px;
    }

    .text b {
      font-size: 1.7rem;
    }
  }
</style>
