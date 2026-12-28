import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Mycelium Docs',
  description: 'Documentation for the Spore mod collection',
  base: process.env.DOCS_BASE || (process.env.VERCEL ? '/' : '/SporeBrowserDocs/'),
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    search: { provider: 'local' },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Mods', link: '/Mods' },
      { text: 'Gallery', link: '/Gallery' },
      { text: 'Installation', link: '/Installation/Installation' },
      { text: 'Reference', link: '/Troubleshooting' }
    ],
    sidebar: [
      { text: 'Getting Started', items: [
        { text: 'Main', link: '/Main' },
        { text: 'Installation', link: '/Installation/Installation' },
        { text: 'Requirements', link: '/Requirements' },
        { text: 'User Guide', link: '/UserGuide' }
      ]},
      { text: 'Mods', items: [
        { text: 'Mods Index', link: '/Mods' },
        { text: 'SporeSettings', link: '/Mods/Utility/SporeSettings' },
        { text: 'Infinite Scale', link: '/Mods/Editor/InfiniteScale' },
        { text: 'Parts: Grox', link: '/Mods/Parts/Parts-Grox' },
        { text: 'Parts: Cells', link: '/Mods/Parts/Parts-Cells' },
        { text: 'Parts: Tribal', link: '/Mods/Parts/Parts-Tribal' },
        { text: 'Cell Stage+', link: '/Mods/Gameplay/CellStagePlus' },
        { text: 'Creature Stage+', link: '/Mods/Gameplay/CreatureStagePlus' },
        { text: 'Tribal Stage+', link: '/Mods/Gameplay/TribalStagePlus' },
        { text: 'HD Textures', link: '/Mods/Visual/HdTextures' },
        { text: 'Spore Refined Graphics', link: '/Mods/Visual/Spore Refined Graphics' },
        { text: 'Clean Snap', link: '/Mods/Editor/CleanSnap' },
        { text: 'Infinite Complexity', link: '/Mods/Editor/Infinite Complexity' },
        { text: 'Micro Nudge', link: '/Mods/Editor/Micro Nudge' },
        { text: 'Pose Save', link: '/Mods/Editor/PoseSave' },
        { text: 'Skin Lock', link: '/Mods/Editor/SkinLock' },
        { text: 'Sub-Assembly Groups', link: '/Mods/Editor/Sub-Assembly Groups' },
        { text: 'Safe Check', link: '/Mods/QoL/SafeCheck' },
        { text: 'Undo History', link: '/Mods/QoL/Undo History' }
      ]},
      { text: 'Reference', items: [
        { text: 'Downloads', link: '/Downloads' },
        { text: 'Changelog', link: '/Changelog' },
        { text: 'Troubleshooting', link: '/Troubleshooting' },
        { text: 'FAQ', link: '/FAQ' },
        { text: 'Gallery', link: '/Gallery' }
      ]}
    ],
    footer: {
      message: 'Fan-made project. Not affiliated with or endorsed by EA or Maxis.',
      copyright: 'Copyright © devvyyxyz'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/devvyyxyz' }
    ],
    outline: { level: [2, 3] }
  }
})
