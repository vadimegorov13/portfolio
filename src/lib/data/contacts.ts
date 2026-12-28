import type { Contact } from '$lib/types';

export const EMAIL = 'vadegor00@gmail.com';

export const contacts: Contact[] = [
  {
    name: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: 'email',
    motion: 'wiggle',
  },
  {
    name: 'GitHub',
    value: 'vadimegorov13',
    href: 'https://github.com/vadimegorov13',
    icon: 'github',
    motion: 'spin',
  },
  {
    name: 'LinkedIn',
    value: 'vadimegorov13',
    href: 'https://www.linkedin.com/in/vadimegorov13/',
    icon: 'linkedin',
    motion: 'hop',
  },
];
