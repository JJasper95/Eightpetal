import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Eightpetal',
      sidebar: [
        { label: 'Welcome', slug: 'index' },
        {
          label: 'Chapters',
          autogenerate: { directory: 'chapters' },
        },
      ],
    }),
  ],
});
