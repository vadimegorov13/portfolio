<script lang="ts">
  import { stackGroups } from '$lib/data/stack';
</script>

<section id="stack" class="section">
  <h2>Tools</h2>
  <dl>
    {#each stackGroups as group (group.title)}
      <div>
        <dt>{group.title}</dt>
        <dd>
          {#each group.items as tool (tool)}<span>{tool}</span>
          {/each}
        </dd>
      </div>
    {/each}
  </dl>
</section>

<style>
  dl > div {
    display: grid;
    grid-template-columns: 11rem minmax(0, 1fr);
    gap: 4px 20px;
    align-items: baseline;
    padding: 13px 0;
    border-top: 1px solid var(--line);
  }

  dt {
    color: var(--muted);
    font-size: 16px;
  }

  dd {
    display: flex;
    flex-wrap: wrap;
    gap: 0 24px;
    font-size: clamp(1.4rem, 2.7vw, 2.2rem);
    font-weight: 600;
    letter-spacing: -0.025em;
    line-height: 1.25;
  }

  @media (max-width: 700px) {
    dl > div {
      grid-template-columns: minmax(0, 1fr);
    }

    dd {
      gap: 0 18px;
    }
  }
</style>
