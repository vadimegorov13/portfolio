<script lang="ts">
  import { page } from '$app/state';
  import Meta from '$components/Meta.svelte';

  const missing = $derived(page.status === 404);
</script>

<Meta
  title="{missing ? 'Page not found' : 'Something broke'} | Vadim Egorov"
  description="This page isn't available."
/>

<div class="error">
  <h1>{page.status}</h1>
  <p>
    {missing
      ? "There's no page at this address."
      : 'Something broke on this page. Reloading may fix it.'}
  </p>
  <div>
    <a class="pill" href="/">Home</a>
    <a class="pill" href="/projects">Projects</a>
  </div>
</div>

<style>
  .error {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 22px;
    min-height: calc(100svh - 100px);
    padding: calc(var(--nav) + 20px) var(--edge-r) 40px var(--edge-l);
    text-align: center;
  }

  h1 {
    font-size: clamp(8rem, 32vw, 26rem);
    letter-spacing: -0.06em;
    line-height: 0.85;
  }

  p {
    font-size: 1.3rem;
  }

  div div {
    display: flex;
    gap: 8px;
  }
</style>
