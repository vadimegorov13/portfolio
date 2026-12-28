<script lang="ts">
  import { projectLinks } from '$lib/data/projects';
  import type { Project } from '$lib/types';
  import Icon from './Icon.svelte';

  let { project }: { project: Project } = $props();
</script>

{#each projectLinks(project) as link (link.href)}
  <a class="pill" href={link.href} target="_blank" rel="noopener noreferrer"
    >{link.label}<Icon name="out" size={16} /></a
  >
{/each}
