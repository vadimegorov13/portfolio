<script lang="ts">
  import { posterProjects as projects } from '$lib/data/projects';
  import { reveal } from '$lib/reveal';
  import ProjectLinks from './ProjectLinks.svelte';

  let selected = $state(0);
  let open = $state(false);
  let pointed: number | null = $state(null);
  const folds: HTMLElement[] = $state([]);
  const posters: HTMLElement[] = $state([]);

  // while a project is open its poster stays wide; otherwise the one under
  // the mouse opens up
  const wide = $derived(open ? selected : (pointed ?? selected));
  const columns = $derived(
    projects.map((_, i) => (i === wide ? '7.5fr' : '1fr')).join(' ')
  );

  function onkeydown(e: KeyboardEvent) {
    if (e.key !== 'Escape' || !open) return;
    open = false;
    posters[selected]?.focus({ preventScroll: true });
  }

  function pick(i: number) {
    open = selected === i ? !open : true;
    selected = i;
    if (!open) return;
    void reveal(folds[i], posters[i]);
    // phones: closing the project above can push this one off the top
    setTimeout(() => {
      const top = posters[i]?.getBoundingClientRect().top ?? 0;
      if (top < 70) scrollBy({ top: top - 84 });
    }, 420);
  }
</script>

<section id="projects" class="section">
  <h2>Projects</h2>

  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="glide"
    style:--columns={columns}
    onpointerleave={() => (pointed = null)}
    {onkeydown}
  >
    {#each projects as p, i (p.slug)}
      {@const name = p.shortTitle ?? p.title}
      <button
        bind:this={posters[i]}
        type="button"
        class="poster"
        class:wide={i === wide}
        aria-expanded={open && i === selected}
        aria-controls="project-more-{i}"
        onclick={() => pick(i)}
        onfocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) pointed = i;
        }}
        onblur={() => (pointed = null)}
        onpointerenter={(e) => {
          if (e.pointerType === 'mouse') pointed = i;
        }}
      >
        <img
          src="/projects/{p.img}"
          alt=""
          loading="lazy"
          style:object-position={p.imgPosition}
        />
        <b aria-hidden="true">{name}</b>
        <span class="text">
          <strong>{name}</strong>
          <span>{p.tagline}</span>
          <span class="more"
            ><span class="plus"></span>{open && i === selected
              ? 'Read less'
              : 'Read more'}</span
          >
        </span>
      </button>

      <div
        bind:this={folds[i]}
        class="fold"
        class:open={open && i === selected}
        id="project-more-{i}"
      >
        <div>
          <div class="panel">
            <p class="about">{p.description}</p>
            <div>
              <h3>Built with</h3>
              <p class="stack">
                {#each p.stack as tool (tool)}<span>{tool}</span>
                {/each}
              </p>
            </div>
            <div class="links">
              <ProjectLinks project={p} />
              <a class="full" href="/projects#{p.slug}">How it works</a>
            </div>
          </div>
        </div>
      </div>
    {/each}
  </div>

  <p class="all"><a class="pill" href="/projects">All projects</a></p>
</section>

<style>
  .section {
    container-type: inline-size;
  }

  .glide {
    display: grid;
    grid-template-columns: var(--columns);
    grid-template-rows: clamp(380px, 40cqw, 480px) auto;
    column-gap: 8px;
    transition: grid-template-columns 600ms var(--ease-glide);
  }

  .poster {
    position: relative;
    grid-row: 1;
    min-width: 0;
    overflow: hidden;
    border-radius: var(--radius);
    background: #111;
    color: #fff;
    text-align: left;
  }

  .fold {
    grid-area: 2 / 1 / 3 / -1;
    align-self: start;
    min-width: 0;
  }

  img {
    position: absolute;
    top: 0;
    left: 50%;
    /* as wide as an open poster, so an open one shows the whole width */
    width: calc((100cqw - 40px) * 0.6);
    max-width: none;
    height: 100%;
    translate: -50% 0;
    object-fit: cover;
    object-position: 0 0;
  }

  /* narrow posters are dimmed; all of them darken towards the text */
  .poster::before,
  .poster::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  .poster::before {
    background: #0b0d10;
    opacity: 0.42;
    transition: opacity 300ms ease;
  }

  .poster.wide::before {
    opacity: 0;
  }

  .poster::after {
    background: linear-gradient(#0000 46%, #0b0d10cc 74%, #0b0d10f2);
  }

  .poster b {
    position: absolute;
    bottom: 22px;
    left: 50%;
    z-index: 2;
    font-weight: 600;
    rotate: 180deg;
    translate: -50% 0;
    white-space: nowrap;
    writing-mode: vertical-rl;
    transition: opacity 200ms ease;
  }

  .text {
    position: absolute;
    bottom: 22px;
    left: 26px;
    z-index: 2;
    display: grid;
    gap: 4px;
    width: 430px;
    opacity: 0;
    transition: opacity 140ms ease;
  }

  .text strong {
    font-size: 2.4rem;
    letter-spacing: -0.045em;
    line-height: 1;
  }

  .text .more {
    margin-top: 12px;
  }

  .wide .text {
    opacity: 1;
    transition: opacity 260ms ease 200ms;
  }

  .wide b {
    opacity: 0;
  }

  .poster:focus-visible {
    outline-offset: -5px;
    outline-color: #fff;
  }

  .panel {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    gap: 28px 56px;
    margin-top: var(--gap);
    padding: 34px;
    border-radius: var(--radius);
    background: var(--surface);
  }

  .about {
    font-size: clamp(1.12rem, 1.7cqw, 1.32rem);
    line-height: 1.45;
    text-wrap: pretty;
  }

  h3 {
    margin-bottom: 8px;
    color: var(--muted);
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0;
  }

  .stack {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 18px;
    font-size: 1.32rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.3;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    grid-column: 1 / -1;
    gap: 10px;
    align-items: center;
  }

  .full {
    padding: 11px 12px;
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: var(--line);
    text-decoration-thickness: 2px;
    text-underline-offset: 5px;
    transition: text-decoration-color 160ms ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .full:hover {
      text-decoration-color: currentColor;
    }
  }

  .all {
    margin-top: 24px;
  }

  @media (max-width: 700px) {
    /* a stack of posters, each opening right under itself */
    .glide {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    img {
      width: 100%;
    }

    .poster {
      flex: none;
      height: 60px;
      transition: height 380ms var(--ease-glide);
    }

    .poster:not(:first-child) {
      margin-top: 8px;
    }

    .poster:not(.wide)::before {
      opacity: 0.8;
    }

    .poster::after {
      background: linear-gradient(#0000 24%, #0b0d10e6 58%, #0b0d10fa);
    }

    .poster.wide {
      height: 290px;
    }

    .fold {
      align-self: stretch;
    }

    .poster b {
      bottom: 17px;
      left: 18px;
      rotate: none;
      translate: none;
      writing-mode: initial;
    }

    .text {
      bottom: 18px;
      left: 18px;
      width: calc(100% - 36px);
    }

    .text strong {
      font-size: 1.8rem;
    }

    .panel {
      grid-template-columns: minmax(0, 1fr);
      gap: 22px;
      margin-top: 8px;
      padding: 22px 20px;
    }
  }
</style>
