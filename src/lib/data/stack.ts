import type { StackGroup } from '$lib/types';

export const stackGroups: StackGroup[] = [
  { title: 'Languages', items: ['TypeScript', 'Python', 'Swift', 'SQL'] },
  {
    title: 'Web',
    items: ['Svelte', 'React', 'Next.js', 'Node.js', 'GraphQL'],
  },
  {
    title: 'Data',
    items: ['PostgreSQL', 'Google Cloud', 'Firebase', 'PostHog'],
  },
  {
    title: 'AI',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face'],
  },
];
