<script lang="ts">
  import { onMount } from 'svelte';
  import { playIntro } from '$lib/intro';

  let hero: HTMLElement;
  onMount(() => void playIntro(hero));
</script>

<div class="hero" bind:this={hero}>
  <h1 aria-label="Vadim Egorov">
    <span>Vadim</span>
    <img
      src="/vadim.webp"
      alt=""
      width="1000"
      height="1292"
      fetchpriority="high"
    />
    <span>Egorov</span>
  </h1>
  <p>Software engineer, M.S. student in AI</p>
</div>

<style>
  .hero {
    container-type: size;
    position: relative;
    height: max(600px, 100svh);
    overflow: hidden;
  }

  /* the photo is in the exact middle and the two names hang off its sides */
  h1 {
    position: absolute;
    inset: 48% 0 auto;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 2cqw;
    align-items: center;
    font-size: 12.4cqw;
    line-height: 0.98;
    translate: 0 -50%;
  }

  h1 span:first-child {
    justify-self: end;
  }

  h1 span:last-child {
    justify-self: start;
  }

  img {
    width: 19cqw;
    height: 25cqw;
    border-radius: 1.2cqw;
    object-fit: cover;
  }

  h1 > * {
    transition: transform 400ms var(--ease-out);
  }

  p {
    position: absolute;
    inset: calc(48% + 12.5cqw + clamp(24px, 6cqh, 56px)) 20px auto;
    font-size: clamp(18px, 1.9cqw, 30px);
    font-weight: 500;
    letter-spacing: -0.02em;
    text-align: center;
  }

  /* the photo comes forward and the name makes room for it */
  @media (hover: hover) and (pointer: fine) {
    h1:hover img {
      transform: scale(1.1);
    }

    h1:hover span:first-child {
      transform: translateX(-1cqw);
    }

    h1:hover span:last-child {
      transform: translateX(1cqw);
    }
  }

  @media (max-width: 700px) {
    .hero {
      display: grid;
      align-content: center;
      height: max(540px, 100svh);
      padding-top: var(--nav);
    }

    h1 {
      position: static;
      grid-template-columns: auto;
      gap: 3cqw;
      justify-items: center;
      font-size: min(25cqw, 15cqh);
      translate: none;
    }

    h1 span:is(:first-child, :last-child) {
      justify-self: center;
    }

    img {
      width: min(52cqw, 31cqh);
      height: min(48cqw, 29cqh);
      border-radius: 10px;
      object-position: 50% 12%;
    }

    p {
      position: static;
      margin-top: 26px;
      font-size: 19px;
    }
  }
</style>
