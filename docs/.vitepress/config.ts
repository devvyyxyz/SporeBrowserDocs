import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'

const docsRoot = path.resolve(__dirname, '..')

function titleCase(s: string) {
  return s
    .replace(/\.md$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
}

function mdFiles(dir: string) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(e => e.isFile() && e.name.endsWith('.md'))
    .map(e => e.name)
}

function modItem(file: string, folder: string): { text: string; link: string } | null {
  const name = file.replace(/\.md$/, '')
  const link = `/${folder}/${name.toLowerCase().replace(/ /g, '-')}`
  return { text: titleCase(file), link }
}

// Explicit page metadata so nav/sidebar ordering is controlled, not random.
function buildModsItems(): any[] {
  const categories = [
    { dir: 'Mods/Editor', base: '/mods/editor', label: 'Editor' },
    { dir: 'Mods/Gameplay', base: '/mods/gameplay', label: 'Gameplay' },
    { dir: 'Mods/Parts', base: '/mods/parts', label: 'Parts' },
    { dir: 'Mods/QoL', base: '/mods/qol', label: 'Quality of Life' },
    { dir: 'Mods/Utility', base: '/mods/utility', label: 'Utility' },
    { dir: 'Mods/Visual', base: '/mods/visual', label: 'Visual' }
  ]
  const items: any[] = []
  for (const cat of categories) {
    const fullDir = path.join(docsRoot, cat.dir)
    if (!fs.existsSync(fullDir)) continue
    const files = mdFiles(fullDir).sort((a, b) => a.localeCompare(b))
    const modItems = files.map(f => modItem(f, cat.base.slice(1))).filter(Boolean)
    if (modItems.length) {
      items.push({ text: cat.label, items: modItems, collapsed: true })
    }
  }
  return items
}

// Nav
const nav: any[] = [
  { text: 'Home', link: '/' },
  { text: 'Installation', link: '/installation/' },
  { text: 'FAQ', link: '/faq/' },
  { text: 'Downloads', link: '/downloads/' },
  { text: 'Changelog', link: '/changelog/' }
]

// Sidebar built from explicit metadata, grouped and ordered.
// Sidebar built from explicit metadata, grouped and ordered.
const sidebarGroups = [
  {
    text: 'Getting Started',
    items: [
      { text: 'Home', link: '/' },
      { text: 'Installation', link: '/installation/' },
      { text: 'Requirements', link: '/requirements/' },
      { text: 'User Guide', link: '/user-guide/' }
    ]
  },
  {
    text: 'Reference',
    items: [
      { text: 'FAQ', link: '/faq/' },
      { text: 'Troubleshooting', link: '/troubleshooting/' },
      { text: 'Downloads', link: '/downloads/' },
      { text: 'Changelog', link: '/changelog/' },
      { text: 'Gallery', link: '/gallery/' }
    ]
  },
  {
    text: 'Mods',
    items: [
      { text: 'Mods', link: '/mods/' },
      ...buildModsItems()
    ]
  }
]

export default defineConfig({
  title: 'Mycelium Docs',
  description: 'Documentation for the Spore mod collection',
  base: process.env.DOCS_BASE || '/',
  cleanUrls: true,
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/assets/icons/favicon.ico' }]],
  transformPageData(pageData) {
    if (!pageData.title) {
      const m = pageData.content?.match(/^#\s+(.+)$/m)
      if (m) pageData.title = m[1].trim()
    }
    if (!pageData.description) {
      const lines = (pageData.content || '').split('\n')
      let found = false
      for (const line of lines) {
        const t = line.trim()
        if (!t || t.startsWith('#') || t.startsWith('---') || t.startsWith('```')) continue
        pageData.description = t.replace(/[*_`\[\]]/g, '').slice(0, 160)
        found = true
        break
      }
      if (!found) pageData.description = 'Documentation for the Spore mod collection.'
    }
  },
  themeConfig: {
    logo: {
      src: '/assets/images/galaxy-neutral.png',
      alt: 'Mycelium Docs'
    },
    search: { provider: 'local' },
    nav,
    sidebar: sidebarGroups,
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
