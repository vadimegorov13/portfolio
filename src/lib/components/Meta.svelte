<script lang="ts">
  import { page } from '$app/state';
  import { MetaTags } from 'svelte-meta-tags';

  // Title and description of a page, and the preview card shown when someone
  // shares its link (static/share.jpg).
  let { title, description }: { title: string; description: string } = $props();
  const url = $derived(page.url.origin + page.url.pathname);
</script>

<MetaTags
  {title}
  {description}
  canonical={url}
  openGraph={{
    type: 'website',
    site_name: 'Vadim Egorov',
    url,
    title,
    description,
    images: [
      {
        url: `${page.url.origin}/share.jpg`,
        width: 1200,
        height: 630,
        alt: 'Vadim Egorov, software engineer and M.S. student in AI',
      },
    ],
  }}
  twitter={{ cardType: 'summary_large_image' }}
/>
