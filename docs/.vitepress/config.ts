import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'devvyyxyz Spore Mods',
  description: 'Documentation for the Spore mod collection',
  base: '/SporeBrowserDocs/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Mods', link: '/Mods' },
      { text: 'Installation', link: '/Installation' }
    ],
    sidebar: [
      { text: 'Getting Started', items: [
        { text: 'Main', link: '/Main' },
        { text: 'Installation', link: '/Installation' },
        { text: 'Requirements', link: '/Requirements' },
        { text: 'User Guide', link: '/UserGuide' }
      ]},
      { text: 'Mods', items: [
        { text: 'Mods Index', link: '/Mods' },
        { text: 'SporeSettings', link: '/SporeSettings' },
        { text: 'Infinite Scale', link: '/InfiniteScale' },
        { text: 'Parts: Grox', link: '/Parts-Grox' },
        { text: 'Parts: Cells', link: '/Parts-Cells' },
        { text: 'Parts: Tribal', link: '/Parts-Tribal' },
        { text: 'Cell Stage+', link: '/CellStagePlus' },
        { text: 'Creature Stage+', link: '/CreatureStagePlus' },
        { text: 'Tribal Stage+', link: '/TribalStagePlus' },
        { text: 'HD Textures', link: '/HdTextures' }
      ]},
      { text: 'Reference', items: [
        { text: 'Downloads', link: '/Downloads' },
        { text: 'Troubleshooting', link: '/Troubleshooting' },
        { text: 'FAQ', link: '/FAQ' }
      ]}
    ]
  }
})
