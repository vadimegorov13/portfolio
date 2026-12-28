<script lang="ts">
  import Meta from '$components/Meta.svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import Contact from '$components/Contact.svelte';
  import { education } from '$lib/data/education';
  import { duration, experience } from '$lib/data/experience';
  import { reveal } from '$lib/reveal';

  // the newest job starts open, so it's clear the rest can be opened too
  const open = new SvelteSet<number>([0]);
  const folds: HTMLElement[] = $state([]);

  function toggle(i: number, opener: Element) {
    if (open.delete(i)) return;
    open.add(i);
    void reveal(folds[i], opener);
  }
</script>

<Meta
  title="About | Vadim Egorov"
  description="Vadim Egorov is a software engineer and M.S. student in AI at the University of Alaska Anchorage."
/>

<div class="intro">
  <img src="/vadim.webp" alt="Vadim Egorov" width="1000" height="1292" />
  <div>
    <h1>Hi, I'm Vadim.</h1>
    <p>
      A software engineer who likes turning messy problems into things that are
      simple to use.
    </p>
  </div>
</div>

<section id="experience" class="section">
  <h2>Experience</h2>
  <ol class="rows">
    {#each experience as job, i (job.role + job.dates)}
      {@const isOpen = open.has(i)}
      <li>
        <h3>
          <button
            type="button"
            class="job"
            aria-expanded={isOpen}
            aria-controls="about-job-{i}"
            onclick={(e) => toggle(i, e.currentTarget)}
          >
            <span class="role">{job.role}</span>
            <span class="where">{job.org}</span>
            <span class="when"
              >{job.dates}<span class="comma">,&nbsp;</span><br />{duration(
                job.dates
              )}</span
            >
            <span class="plus"></span>
          </button>
        </h3>
        <div
          bind:this={folds[i]}
          class="fold"
          class:open={isOpen}
          id="about-job-{i}"
        >
          <div>
            <div class="more-text">
              <p>{job.summary}</p>
              <ul>
                {#each job.points as point (point)}
                  <li>{point}</li>
                {/each}
              </ul>
            </div>
          </div>
        </div>
      </li>
    {/each}
  </ol>
</section>

<section id="education" class="section">
  <h2>Education</h2>
  <div class="degrees">
    {#each education as ed (ed.degree)}
      <div class="degree">
        <b>{ed.degree}</b>
        <div>
          <h3>
            {#if ed.href}
              <a href={ed.href} target="_blank" rel="noopener noreferrer"
                >{ed.field}</a
              >
            {:else}
              {ed.field}
            {/if}
          </h3>
          <p>{ed.school}<br />{ed.dates}</p>
        </div>
      </div>
    {/each}
  </div>
</section>

<Contact />

<style>
  .intro {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
    gap: 28px 5vw;
    align-items: end;
    max-width: calc(1240px + var(--edge-l) + var(--edge-r));
    margin-inline: auto;
    padding: calc(var(--nav) + 40px) var(--edge-r) 0 var(--edge-l);
  }

  .intro img {
    width: 100%;
    height: min(66svh, 600px);
    border-radius: var(--radius);
    object-fit: cover;
    object-position: 50% 15%;
  }

  h1 {
    font-size: clamp(3.4rem, 9.6vw, 8.4rem);
    letter-spacing: -0.055em;
    line-height: 0.92;
  }

  .intro p {
    max-width: 30ch;
    margin-top: 24px;
    font-size: clamp(1.3rem, 2.3vw, 1.9rem);
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1.25;
    text-wrap: pretty;
  }

  .rows > li {
    border-top: 1px solid var(--line);
  }

  .rows > li:last-child {
    border-bottom: 1px solid var(--line);
  }

  .job {
    display: grid;
    grid-template-columns: minmax(0, 1.7fr) minmax(0, 1.2fr) 11.5rem 16px;
    gap: 4px 28px;
    align-items: center;
    width: 100%;
    padding: 20px 0;
    font-size: 17px;
    font-weight: 400;
    letter-spacing: 0;
    line-height: 1.35;
    text-align: left;
    transition: opacity 160ms ease;
  }

  .job:active {
    opacity: 0.6;
  }

  .role {
    font-size: clamp(1.35rem, 2.3vw, 1.8rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.12;
  }

  .job .plus {
    transition: scale 160ms var(--ease-out);
  }

  .where,
  .when {
    color: var(--muted);
  }

  .comma {
    display: none;
  }

  @media (hover: hover) and (pointer: fine) {
    .job:hover .plus {
      scale: 1.35;
    }
  }

  .more-text {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
    gap: 18px 56px;
    padding: 6px 44px 34px 0;
  }

  .more-text > p {
    font-size: 1.2rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.3;
    text-wrap: pretty;
  }

  .more-text ul {
    display: grid;
    gap: 10px;
    padding-left: 1.1em;
    list-style: disc;
  }

  .more-text ul li {
    text-wrap: pretty;
  }

  .more-text ul li::marker {
    color: var(--accent);
  }

  .degrees {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--gap);
  }

  .degree {
    display: flex;
    flex-direction: column;
    gap: 60px;
    justify-content: space-between;
    padding: 26px;
    border-radius: var(--radius);
    background: var(--surface);
  }

  .degree b {
    font-size: clamp(3.4rem, 7.4vw, 6.2rem);
    letter-spacing: -0.055em;
    line-height: 0.9;
  }

  .degree h3 {
    margin-bottom: 8px;
    font-size: 1.4rem;
    letter-spacing: -0.03em;
    line-height: 1.15;
  }

  .degree p {
    color: var(--muted);
  }

  .degree a {
    /* a bigger target without moving the text */
    display: inline-block;
    margin: -10px 0;
    padding: 10px 0;
    text-decoration: underline;
    text-decoration-color: var(--line);
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;
    transition: text-decoration-color 160ms ease;
  }

  @media (hover: hover) and (pointer: fine) {
    .degree a:hover {
      text-decoration-color: currentColor;
    }
  }

  @media (max-width: 700px) {
    .intro {
      grid-template-columns: minmax(0, 1fr);
      padding-top: calc(var(--nav) + env(safe-area-inset-top, 0px) + 12px);
    }

    .intro img {
      height: 48svh;
    }

    .intro p {
      margin-top: 14px;
    }

    .job {
      grid-template-columns: minmax(0, 1fr) 16px;
      padding: 16px 0;
    }

    .job > :is(.role, .where, .when) {
      grid-column: 1;
    }

    .when br {
      display: none;
    }

    .comma {
      display: inline;
    }

    .job .plus {
      grid-area: 1 / 2 / 4 / 3;
    }

    .more-text {
      grid-template-columns: minmax(0, 1fr);
      padding: 2px 0 26px;
    }

    .degrees {
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
    }

    .degree {
      gap: 34px;
      padding: 20px;
    }
  }
</style>
