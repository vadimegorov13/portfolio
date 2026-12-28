<script lang="ts">
  import { onMount } from 'svelte';
  import { duration, experience } from '$lib/data/experience';
  import { motionOk, reveal } from '$lib/reveal';
  import Icon from './Icon.svelte';

  let active = $state(0);
  let open = $state(false);
  // moving with the arrow keys is instant; clicks and swipes animate
  let instant = $state(false);
  const folds: HTMLElement[] = $state([]);
  const tabs: HTMLElement[] = $state([]);

  function go(to: number, byKey = false) {
    instant = byKey;
    active = (to + experience.length) % experience.length;
  }

  function toggle(e: MouseEvent & { currentTarget: HTMLElement }) {
    open = !open;
    if (open) void reveal(folds[active], e.currentTarget);
  }

  // only the first picture loads with the page; the rest when they get near
  let section: HTMLElement;
  let near = $state(false);
  onMount(() => {
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near = true;
      watch.disconnect();
    });
    watch.observe(section);
    return () => watch.disconnect();
  });

  // arrow keys move between jobs, as in any set of tabs
  function onkeydown(e: KeyboardEvent) {
    const last = experience.length - 1;
    const to = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to, true);
    tabs[active]?.focus();
  }

  // phones: swipe the picture to the next job
  let swipe: { id: number; x: number; at: number } | null = null;

  function onpointerdown(e: PointerEvent) {
    if (e.pointerType === 'mouse' || swipe) return;
    swipe = { id: e.pointerId, x: e.clientX, at: performance.now() };
  }

  function follow(e: PointerEvent & { currentTarget: HTMLElement }) {
    if (swipe?.id !== e.pointerId) return;
    const dx = e.clientX - swipe.x;
    if (Math.abs(dx) > 8 && !e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.setPointerCapture(e.pointerId);
    // moves less than the finger, so it feels attached but not loose
    if (motionOk()) {
      e.currentTarget.style.transition = 'none';
      e.currentTarget.style.transform = `translateX(${dx * 0.35}px)`;
    }
  }

  function release(e: PointerEvent & { currentTarget: HTMLElement }) {
    if (swipe?.id !== e.pointerId) return;
    const dx = e.clientX - swipe.x;
    const speed = Math.abs(dx) / (performance.now() - swipe.at);
    swipe = null;
    e.currentTarget.style.transition = '';
    e.currentTarget.style.transform = '';
    if (e.type === 'pointercancel') return;
    if (Math.abs(dx) > 60 || (Math.abs(dx) > 16 && speed > 0.3))
      go(active + (dx < 0 ? 1 : -1));
  }
</script>

<section id="experience" class="section" bind:this={section}>
  <h2>Experience</h2>

  <div class="jobs" class:instant>
    {#each experience as job, i (job.role + job.dates)}
      <div
        class="job"
        class:on={i === active}
        class:after={i > active}
        id="job-{i}"
        role="tabpanel"
        aria-labelledby="job-tab-{i}"
      >
        <h3><span>{job.headline ?? job.role}</span></h3>
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          class="photo"
          {onpointerdown}
          onpointermove={follow}
          onpointerup={release}
          onpointercancel={release}
        >
          <img
            src={i === 0 || near
              ? `/experience/${job.img}-1200.webp`
              : undefined}
            srcset={i === 0 || near
              ? `/experience/${job.img}-800.webp 800w, /experience/${job.img}-1200.webp 1200w`
              : undefined}
            sizes="(max-width: 700px) 100vw, min(66vw, 840px)"
            alt={job.imgAlt}
            style:object-position={job.imgPosition}
            loading="lazy"
            draggable="false"
          />
        </div>
        <a
          class="logo"
          href={job.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/experience/{job.logo}" alt={job.org} />
          {#if job.team}<span>{job.team}</span>{/if}
          <i class="out"><Icon name="out" size={22} /></i>
        </a>
        <button
          type="button"
          class="fact"
          aria-expanded={open}
          aria-controls="job-more-{i}"
          onclick={toggle}
        >
          <b>{duration(job.dates)}</b>
          <span class="what">{job.fact}</span>
          <span class="more"
            ><span class="plus"></span>{open ? 'Read less' : 'Read more'}</span
          >
        </button>
      </div>
    {/each}
  </div>

  <div class="tabs" role="tablist" aria-label="Jobs">
    {#each experience as job, i (job.role + job.dates)}
      <button
        bind:this={tabs[i]}
        type="button"
        role="tab"
        id="job-tab-{i}"
        aria-controls="job-{i}"
        aria-selected={i === active}
        tabindex={i === active ? 0 : -1}
        onclick={() => go(i)}
        {onkeydown}><span>{job.tab}</span><small>{job.short}</small></button
      >
    {/each}
  </div>

  <div class="details">
    {#each experience as job, i (job.role + job.dates)}
      <div
        bind:this={folds[i]}
        class="fold"
        class:open={open && i === active}
        id="job-more-{i}"
      >
        <div>
          <div class="panel">
            <div class="lead">
              <p>{job.summary}</p>
              <small
                >{job.role}<br />{job.org}{job.team ? `, ${job.team}` : ''}<br
                />{job.dates}</small
              >
            </div>
            <ul>
              {#each job.points as point (point)}
                <li>{point}</li>
              {/each}
            </ul>
          </div>
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .section {
    container-type: inline-size;
  }

  /* every job sits in the same place; the headline rolls and the picture wipes
     when the active one changes */
  .jobs,
  .details {
    display: grid;
  }

  .job,
  .fold {
    grid-area: 1 / 1;
    min-width: 0;
  }

  .job {
    display: grid;
    grid-template-columns: minmax(0, 2.15fr) minmax(0, 1fr);
    grid-template-rows: auto 1fr 1.35fr;
    gap: var(--gap);
    visibility: hidden;
    transition: visibility 0s 600ms;
  }

  .instant :global(*),
  .instant .job {
    transition-duration: 0s;
    transition-delay: 0s;
  }

  .fold {
    align-self: start;
  }

  .job.on {
    z-index: 1;
    visibility: visible;
    transition: none;
  }

  h3 {
    grid-column: 1 / -1;
    margin-bottom: 2px;
    padding-bottom: 0.12em;
    overflow: clip;
    font-size: min(9.4cqw, 126px);
    letter-spacing: -0.055em;
    line-height: 1.08;
    white-space: nowrap;
  }

  h3 span {
    display: block;
    transform: translateY(-112%);
    transition: transform 600ms var(--ease-out);
  }

  .job.after h3 span {
    transform: translateY(112%);
  }

  .job.on h3 span {
    transform: none;
  }

  .photo {
    grid-row: 2 / 4;
    height: clamp(300px, 100svh - 396px, min(42cqw, 520px));
    overflow: hidden;
    border-radius: var(--radius);
    clip-path: inset(0 100% 0 0 round var(--radius));
    touch-action: pan-y;
    transition:
      clip-path 600ms var(--ease-out),
      transform 300ms var(--ease-out);
  }

  .job.after .photo {
    clip-path: inset(0 0 0 100% round var(--radius));
  }

  .job.on .photo {
    clip-path: inset(0 round var(--radius));
  }

  .photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.1);
    transition: transform 700ms var(--ease-out);
  }

  .job.on .photo img {
    transform: none;
  }

  .logo,
  .fact {
    border-radius: var(--radius);
    opacity: 0;
    transition:
      opacity 260ms ease,
      transform 160ms var(--ease-out);
  }

  .job.on :is(.logo, .fact) {
    opacity: 1;
  }

  .logo:active,
  .fact:active {
    transform: scale(0.98);
  }

  .logo {
    position: relative;
    display: grid;
    gap: 12px;
    place-content: center;
    justify-items: center;
    padding: 24px;
    background: #fff;
    color: #23413a;
    font-size: clamp(16px, 1.6cqw, 19px);
    font-weight: 600;
    line-height: 1.2;
    text-align: center;
    -webkit-touch-callout: none;
  }

  .logo img {
    width: 100%;
    max-width: 300px;
    max-height: 92px;
    object-fit: contain;
    transition: transform 300ms var(--ease-spring);
  }

  .out {
    position: absolute;
    top: 12px;
    right: 12px;
    transition: transform 300ms var(--ease-spring);
  }

  .fact {
    display: flex;
    flex-direction: column;
    padding: 20px 24px;
    background: var(--accent);
    color: var(--on-accent);
    text-align: left;
  }

  .fact b {
    font-size: min(5.2cqw, 62px);
    letter-spacing: -0.05em;
    line-height: 1;
  }

  .what {
    margin-block: auto 12px;
    padding-top: 10px;
    font-size: clamp(18px, 1.85cqw, 22px);
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.2;
    text-wrap: pretty;
  }

  .fact:focus-visible {
    outline-color: var(--ink);
  }

  @media (hover: hover) and (pointer: fine) {
    .logo:hover img {
      transform: scale(1.05);
    }

    .logo:hover .out {
      transform: translate(3px, -3px);
    }

    .fact:hover .plus {
      transform: scale(1.25);
    }

    .tabs button:not([aria-selected='true']):hover {
      background: color-mix(in srgb, var(--ink) 14%, var(--surface));
    }
  }

  .plus {
    transition: transform 200ms var(--ease-out);
  }

  .tabs {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: var(--gap);
    margin-top: var(--gap);
  }

  .tabs button {
    display: grid;
    align-content: center;
    min-height: 66px;
    padding: 6px;
    line-height: 1.2;
    border-radius: var(--radius);
    background: var(--surface);
    font-size: 18px;
    font-weight: 600;
    transition:
      background-color 200ms ease,
      color 200ms ease,
      transform 160ms var(--ease-out);
  }

  .tabs small {
    color: var(--muted);
    font-size: 15px;
    font-weight: 500;
    transition: color 200ms ease;
  }

  .tabs [aria-selected='true'] small {
    color: inherit;
  }

  .tabs button:active {
    transform: scale(0.97);
  }

  .tabs button[aria-selected='true'] {
    background: var(--ink);
    color: var(--bg);
  }

  .panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: 28px 56px;
    margin-top: var(--gap);
    padding: 34px;
    border-radius: var(--radius);
    background: var(--surface);
  }

  .lead {
    display: flex;
    flex-direction: column;
    gap: 24px;
    justify-content: space-between;
  }

  .lead p {
    font-size: clamp(1.35rem, 2.3cqw, 1.8rem);
    font-weight: 600;
    letter-spacing: -0.025em;
    line-height: 1.22;
    text-wrap: pretty;
  }

  .lead small {
    color: var(--muted);
    font-size: 16px;
  }

  li {
    padding-block: 13px;
    border-top: 1px solid var(--line);
    text-wrap: pretty;
  }

  li:first-child {
    padding-top: 0;
    border: 0;
  }

  li:last-child {
    padding-bottom: 0;
  }

  @media (max-width: 700px) {
    /* the details open right under the button that opens them */
    .section {
      display: flex;
      flex-direction: column;
    }

    .tabs {
      order: 1;
    }

    .job {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto auto minmax(214px, auto);
      gap: 8px;
    }

    h3 {
      margin: 0;
      font-size: 9.8cqw;
    }

    .photo {
      grid-area: 2 / 1 / 3 / 3;
      height: 66cqw;
      min-height: 0;
    }

    .logo {
      padding: 16px 10px;
    }

    .fact {
      padding: 16px;
    }

    .fact b {
      font-size: 8.4cqw;
    }

    .what {
      font-size: 17px;
    }

    .tabs {
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 8px;
      margin-top: 8px;
    }

    .tabs button {
      grid-column: span 2;
      min-height: 58px;
      font-size: 16px;
    }

    .tabs button:nth-child(n + 4) {
      grid-column: span 3;
    }

    .panel {
      grid-template-columns: minmax(0, 1fr);
      margin-top: 8px;
      padding: 22px 20px;
    }
  }
</style>
