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

function buildItems(dir: string, base: string): any[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const items: any[] = []
  for (const e of entries) {
    if (e.isFile() && e.name.endsWith('.md')) {
      const name = e.name.replace(/\.md$/, '')
      const link = name.toLowerCase() === 'index' ? `${base}/` : `${base}/${name}`
      items.push({ text: titleCase(e.name), link })
    } else if (e.isDirectory()) {
      const sub = buildItems(path.join(dir, e.name), `${base}/${e.name}`)
      if (sub.length) items.push({ text: titleCase(e.name), items: sub, collapsed: true })
    }
  }
  return items
}

// Nav from specific pages
const nav: any[] = [
  { text: 'Home', link: '/' },
  { text: 'Installation', link: '/installation/' },
  { text: 'FAQ', link: '/faq/' },
  { text: 'Downloads', link: '/downloads/' },
  { text: 'Changelog', link: '/changelog/' }
]

// Sidebar grouped by top-level folder; root files as one group
const sidebar: any[] = []
const rootFiles = mdFiles(docsRoot).filter(n => n.toLowerCase() !== 'index.md')
if (rootFiles.length) {
  sidebar.push({
    text: 'Pages',
    items: rootFiles.map(n => {
      const name = n.replace(/\.md$/, '')
      return { text: titleCase(n), link: `/${name}` }
    })
  })
}
for (const e of fs.readdirSync(docsRoot, { withFileTypes: true })) {
  if (e.isDirectory()) {
    const items = buildItems(path.join(docsRoot, e.name), `/${e.name}`)
    if (items.length) sidebar.push({ text: titleCase(e.name), items })
  }
}

export default defineConfig({
  title: 'Mycelium Docs',
  description: 'Documentation for the Spore mod collection',
  base: process.env.DOCS_BASE || (process.env.VERCEL ? '/' : '/SporeBrowserDocs/'),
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
    sidebar,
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
