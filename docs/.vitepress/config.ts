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

function readFrontmatter(filePath: string): Record<string, any> {
  const content = fs.readFileSync(filePath, 'utf-8')
  if (!content.startsWith('---\n')) return {}
  const end = content.indexOf('\n---', 4)
  if (end === -1) return {}
  return parseYamlBlock(content.slice(4, end))
}

function parseYamlBlock(block: string): Record<string, any> {
  const result: Record<string, any> = {}
  let currentKey: string | null = null
  for (const rawLine of block.split('\n')) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue
    const item = rawLine.match(/^(\s*)-\s+(.*)$/)
    if (item && currentKey) {
      const val = item[2].trim().replace(/^["']|["']$/g, '')
      if (!Array.isArray(result[currentKey])) result[currentKey] = []
      result[currentKey].push(val)
      continue
    }
    const m = rawLine.match(/^([\w-]+):\s*(.*)$/)
    if (m) {
      currentKey = m[1]
      const val = m[2].trim()
      if (val === 'true') result[currentKey] = true
      else if (val === 'false') result[currentKey] = false
      else if (val === '') result[currentKey] = []
      else result[currentKey] = val.replace(/^["']|["']$/g, '')
    }
  }
  return result
}

interface PageMeta {
  file: string
  link: string
  route?: string
  text: string
  category: string
  subcategory?: string
  order: number
  tags: string[]
  nav: boolean
  icon?: string
}

function linkFromPath(relPath: string, route?: string): string {
  if (route) return route
  if (relPath.toLowerCase() === 'index.md') return '/'
  const parts = relPath
    .replace(/\.md$/, '')
    .split(path.sep)
    .filter(Boolean)
    .map(p => p.replace(/ /g, '-'))
  if (parts.length > 1 && parts[parts.length - 1] === parts[parts.length - 2]) {
    parts.pop()
  }
  let link = '/' + parts.join('/')
  if (link !== '/') link += '/'
  return link
}

function collectPages(): PageMeta[] {
  const pages: PageMeta[] = []
  function walk(dir: string, base: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const e of entries) {
      const full = path.join(dir, e.name)
      if (e.isDirectory()) {
        walk(full, `${base}/${e.name}`)
      } else if (e.name.endsWith('.md')) {
        const meta = readFrontmatter(full)
        const link = linkFromPath(base === '' ? e.name : `${base}/${e.name}`, meta.route)
        pages.push({
          file: e.name,
          link,
          route: meta.route,
          text: meta.text || titleCase(e.name),
          category: meta.category || 'Uncategorized',
          subcategory: meta.subcategory,
          order: Number(meta.order) ?? 999,
          tags: Array.isArray(meta.tags) ? meta.tags : [],
          nav: meta.nav === true,
          icon: meta.icon
        })
      }
    }
  }
  walk(docsRoot, '')
  return pages.sort((a, b) => a.order - b.order || a.text.localeCompare(b.text))
}

const pages = collectPages()

// Top nav: pages flagged nav: true in frontmatter, ordered by order field.
const nav = pages
  .filter(p => p.nav)
  .sort((a, b) => a.order - b.order || a.text.localeCompare(b.text))
  .map(p => ({ text: p.text, link: p.link }))

function sidebarItemText(p: PageMeta): string {
  if (!p.icon) return p.text
  const name = p.icon.split('/').pop() || p.icon
  return `<span class="sidebar-icon icon-${name}" aria-hidden="true"></span>${p.text}`
}

// Sidebar: group by category; Mods category further split by subcategory.
function buildSidebar(): any[] {
  const byCategory: Record<string, PageMeta[]> = {}
  for (const p of pages) {
    if (!byCategory[p.category]) byCategory[p.category] = []
    byCategory[p.category].push(p)
  }

  const categoryOrder = ['Home', 'Getting Started', 'Reference', 'Mods', 'Community']
  const orderedCats = Object.keys(byCategory).sort(
    (a, b) => (categoryOrder.indexOf(a) ?? 99) - (categoryOrder.indexOf(b) ?? 99)
  )

  const sidebar: any[] = []
  for (const cat of orderedCats) {
    if (cat === 'Home') continue
    const catPages = byCategory[cat].sort((a, b) => a.order - b.order || a.text.localeCompare(b.text))
    if (cat === 'Mods') {
      const bySub: Record<string, PageMeta[]> = {}
      for (const p of catPages) {
        const sub = p.subcategory || 'Other'
        if (!bySub[sub]) bySub[sub] = []
        bySub[sub].push(p)
      }
      const modItems: any[] = []
      for (const [sub, subs] of Object.entries(bySub)) {
        modItems.push({
          text: sub,
          items: subs.map(p => ({ text: p.text, link: p.link })),
          collapsed: true
        })
      }
      sidebar.push({ text: 'Mods', items: [{ text: 'Mods', link: '/mods/' }, ...modItems] })
    } else {
      sidebar.push({
        text: cat,
        items: catPages.map(p => ({ text: sidebarItemText(p), link: p.link }))
      })
    }
  }
  return sidebar
}

const sidebar = buildSidebar()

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
