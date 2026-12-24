import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

const repository = 'https://github.com/vanam-san/wails-template-vue-tailwind'

export default defineConfig({
  site: 'https://vanam-san.github.io',
  base: '/wails-template-vue-tailwind',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Wails Vue Tailwind',
      description:
        'A Wails v3 desktop app template with Go, Vue 3, TypeScript, Tailwind CSS v4, and shadcn-vue.',
      social: [{ icon: 'github', label: 'GitHub', href: repository }],
      // Pages written by sync-docs.mjs set their own editUrl.
      editLink: { baseUrl: `${repository}/edit/master/website/` },
      customCss: ['./src/styles/theme.css'],
      components: { Head: './src/components/Head.astro' },
      // The Docker guides link to the desktop viewer on the reader's own computer.
      plugins: [starlightLinksValidator({ errorOnLocalLinks: false })],
      sidebar: [
        { label: 'Getting started', slug: 'getting-started' },
        { label: 'Features', items: [{ autogenerate: { directory: 'features' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Project', items: [{ autogenerate: { directory: 'project' } }] },
      ],
    }),
  ],
})
