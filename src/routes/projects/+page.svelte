<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import Meta from '$components/Meta.svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import Contact from '$components/Contact.svelte';
  import ProjectLinks from '$components/ProjectLinks.svelte';
  import { orderedProjects } from '$lib/data/projects';
  import { reveal, returnTo } from '$lib/reveal';

  const open = new SvelteSet<string>();
  const folds: Record<string, HTMLElement> = $state({});

  // /projects#characoach arrives with that project already open
  afterNavigate(() => {
    const slug = decodeURIComponent(location.hash.slice(1));
    if (orderedProjects.some((p) => p.slug === slug)) open.add(slug);
  });

  const openers: Record<string, HTMLElement> = $state({});

  function toggle(slug: string) {
    if (open.delete(slug)) return;
    open.add(slug);
    void reveal(folds[slug], openers[slug]);
  }
</script>

<Meta
  title="Projects | Vadim Egorov"
  description="Products, machine learning, research and tools built by Vadim Egorov."
/>

<div class="page">
  <h1>Projects</h1>

  {#each orderedProjects as p, i (p.slug)}
    {@const isOpen = open.has(p.slug)}
    <article id={p.slug}>
      <div class="top" class:plain={!p.img}>
        {#if p.img}
          <img
            src="/projects/{p.img}"
            alt={p.imgAlt ?? `Screenshot of ${p.shortTitle ?? p.title}`}
            loading={i < 2 ? 'eager' : 'lazy'}
            style:object-position={p.imgPosition}
          />
        {/if}
        <div class="text">
          <h2>{p.title}</h2>
          <p class="kind">
            {p.type}, {p.status === 'wip' ? 'in progress' : p.date}
          </p>
          <p>{p.summary}</p>
          <div class="actions">
            <button
              bind:this={openers[p.slug]}
              type="button"
              class="pill more"
              aria-expanded={isOpen}
              aria-controls="{p.slug}-more"
              onclick={() => toggle(p.slug)}
              ><span class="plus"></span>{isOpen
                ? 'Read less'
                : 'Read more'}<span class="sr-only">
                about {p.shortTitle ?? p.title}</span
              ></button
            >
            <ProjectLinks project={p} />
          </div>
        </div>
      </div>

      <div
        bind:this={folds[p.slug]}
        class="fold"
        class:open={isOpen}
        id="{p.slug}-more"
      >
        <div>
          <div class="panel">
            <p class="about">{p.description}</p>
            {#if p.metrics?.length}
              <dl class="numbers">
                {#each p.metrics as m (m.label)}
                  <div>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                {/each}
              </dl>
            {/if}
            {#if p.sections?.length}
              <div class="blocks">
                {#each p.sections as block (block.title)}
                  <div>
                    <h3>{block.title}</h3>
                    <p>{block.body}</p>
                  </div>
                {/each}
              </div>
            {/if}
            <div class="built">
              <h3>Built with</h3>
              <p>
                {#each p.stack as tool (tool)}<span>{tool}</span>
                {/each}
              </p>
            </div>
            <button
              type="button"
              class="pill close"
              onclick={() => {
                open.delete(p.slug);
                returnTo(openers[p.slug]);
              }}
              >Read less<span class="sr-only">
                about {p.shortTitle ?? p.title}</span
              ></button
            >
          </div>
        </div>
      </div>
    </article>
  {/each}
</div>

<Contact />

<style>
  .page {
    max-width: calc(1240px + var(--edge-l) + var(--edge-r));
    margin-inline: auto;
    padding: calc(var(--nav) + 60px) var(--edge-r) 60px var(--edge-l);
  }

  h1 {
    margin-bottom: 44px;
    font-size: clamp(3.4rem, 11.5vw, 9.4rem);
    letter-spacing: -0.055em;
    line-height: 0.95;
  }

  article {
    padding-block: 40px;
    border-top: 1px solid var(--line);
  }

  .top {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 28px 44px;
    align-items: center;
  }

  .top.plain {
    grid-template-columns: minmax(0, 1fr);
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 10;
    border-radius: var(--radius);
    background: var(--surface);
    object-fit: cover;
    object-position: top;
  }

  .text {
    display: grid;
    gap: 14px;
    justify-items: start;
    max-width: 62ch;
  }

  .text p {
    text-wrap: pretty;
  }

  .kind {
    color: var(--muted);
    font-size: 16px;
  }

  h2 {
    font-size: clamp(1.9rem, 3.6vw, 3rem);
  }

  .plain h2 {
    font-size: clamp(2.1rem, 5.6vw, 4.4rem);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
  }

  .actions > .more {
    background: var(--accent);
    color: var(--on-accent);
  }

  .panel {
    display: grid;
    gap: 34px;
    margin-top: 24px;
    padding: 34px;
    border-radius: var(--radius);
    background: var(--surface);
  }

  .about {
    max-width: 58ch;
    font-size: clamp(1.15rem, 1.8vw, 1.45rem);
    line-height: 1.4;
    text-wrap: pretty;
  }

  .numbers {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 22px 28px;
  }

  .numbers > div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
  }

  dd {
    font-size: clamp(1.8rem, 3.4vw, 2.8rem);
    font-weight: 700;
    letter-spacing: -0.045em;
    line-height: 1.1;
  }

  dt {
    color: var(--muted);
    font-size: 16px;
  }

  .blocks {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 28px 40px;
  }

  .blocks p {
    max-width: 62ch;
    text-wrap: pretty;
  }

  h3 {
    margin-bottom: 8px;
    font-size: 1.3rem;
    letter-spacing: -0.025em;
    line-height: 1.2;
  }

  .built p {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 20px;
    font-size: 1.2rem;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  .built h3 {
    color: var(--muted);
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0;
  }

  .close {
    justify-self: start;
  }

  @media (max-width: 700px) {
    .page {
      padding-top: calc(var(--nav) + env(safe-area-inset-top, 0px) + 28px);
    }

    h1 {
      margin-bottom: 28px;
    }

    article {
      padding-block: 26px 30px;
    }

    .top {
      grid-template-columns: minmax(0, 1fr);
      gap: 20px;
    }

    .panel {
      margin-top: 16px;
      padding: 22px 20px;
      gap: 28px;
    }

    .numbers {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>
