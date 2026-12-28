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

function slugify(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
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

function cleanDescription(value: string): string {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`[\]]/g, '')
    .trim()
}

function extractDescription(content: string): string | undefined {
  const body = content.replace(/^---\n[\s\S]*?\n---\n/, '')
  const lines = body.split('\n')
  let i = 0
  while (i < lines.length && !lines[i].trim()) i++
  if (i < lines.length && /^#{1,6}\s/.test(lines[i].trim())) i++

  let fallback: string | undefined
  for (; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue
    if (/^(#{1,6}\s|```|---)/.test(line)) continue
    if (/^\||^> /.test(line)) continue
    if (/^[-*+] /.test(line)) {
      fallback ??= line.replace(/^[-*+] /, '')
      continue
    }
    let paragraph = line
    let j = i + 1
    while (j < lines.length) {
      const next = lines[j].trim()
      if (!next || next.startsWith('#') || next.startsWith('```') || next.startsWith('---')) break
      paragraph += ` ${next}`
      j++
    }
    const clean = cleanDescription(paragraph)
    if (clean) return clean.slice(0, 160)
  }
  return fallback ? cleanDescription(fallback).slice(0, 160) : undefined
}

function readPage(filePath: string): { meta: Record<string, any>; description?: string } {
  const meta = readFrontmatter(filePath)
  const content = fs.readFileSync(filePath, 'utf-8')
  return {
    meta,
    description: extractDescription(content)
  }
}

interface PageMeta {
  link: string
  title: string
  order: number
  icon?: string
  nav: boolean
  isIndex: boolean
  description?: string
}

interface CategoryNode {
  name: string
  title: string
  order: number
  icon?: string
  link: string
  pages: PageMeta[]
  children: CategoryNode[]
}

function normalizeRoute(route: string): string {
  if (route === '/') return '/'
  return route.endsWith('/') ? route : `${route}/`
}

function deriveLink(relFile: string): string {
  const parts = relFile.replace(/\.md$/, '').split('/').filter(Boolean)
  if (parts[parts.length - 1] === 'index') parts.pop()
  const link = '/' + parts.join('/')
  return link === '/' ? '/' : `${link}/`
}

function hasMarkdown(dir: string): boolean {
  return fs.readdirSync(dir, { withFileTypes: true }).some(e => e.isFile() && e.name.endsWith('.md'))
}

function readCategory(dir: string, relDir: string): CategoryNode {
  const indexPath = path.join(dir, 'index.md')
  if (!fs.existsSync(indexPath)) {
    if (hasMarkdown(dir)) throw new Error(`Missing index.md in category folder: ${dir}`)
    throw new Error(`Not a category folder (no index.md): ${dir}`)
  }

  const indexMeta = readFrontmatter(indexPath)
  const folderName = path.basename(dir)
  const title = indexMeta.text || indexMeta.title || titleCase(folderName)
  const link = normalizeRoute(indexMeta.route || deriveLink(`${relDir}/index.md`))
  const index: PageMeta = {
    link,
    title,
    order: Number(indexMeta.order) ?? 999,
    icon: indexMeta.icon,
    nav: indexMeta.nav === true,
    isIndex: true
  }

  const pages: PageMeta[] = []
  const children: CategoryNode[] = []

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      const childIndex = path.join(full, 'index.md')
      if (!fs.existsSync(childIndex)) {
        if (hasMarkdown(full)) throw new Error(`Missing index.md in category folder: ${full}`)
        continue
      }
      children.push(readCategory(full, relDir ? `${relDir}/${entry.name}` : entry.name))
    } else if (entry.name.endsWith('.md') && entry.name !== 'index.md') {
      const { meta, description } = readPage(full)
      pages.push({
        link: normalizeRoute(meta.route || deriveLink(`${relDir}/${entry.name}`)),
        title: meta.text || titleCase(entry.name.replace(/\.md$/, '')),
        order: Number(meta.order) ?? 999,
        icon: meta.icon,
        nav: meta.nav === true,
        isIndex: false,
        description
      })
    }
  }

  pages.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
  children.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))

  return { name: folderName, title, order: index.order, icon: index.icon, link, pages, children }
}

function buildSite() {
  const homeMeta = readFrontmatter(path.join(docsRoot, 'index.md'))
  const home: PageMeta = {
    link: '/',
    title: homeMeta.text || 'Home',
    order: Number(homeMeta.order) ?? 0,
    icon: homeMeta.icon,
    nav: homeMeta.nav === true,
    isIndex: true
  }

  const categories: CategoryNode[] = []
  for (const entry of fs.readdirSync(docsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const dir = path.join(docsRoot, entry.name)
    if (!fs.existsSync(path.join(dir, 'index.md'))) continue
    categories.push(readCategory(dir, entry.name))
  }

  const rootPages = fs
    .readdirSync(docsRoot, { withFileTypes: true })
    .filter(e => e.isFile() && e.name.endsWith('.md') && e.name !== 'index.md')
    .map(e => e.name)

  if (rootPages.length) {
    throw new Error(`Pages must be inside a category folder with index.md: ${rootPages.join(', ')}`)
  }

  categories.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
  return { home, categories }
}

const { home, categories } = buildSite()

const allPages: PageMeta[] = []
function collectPages(node: CategoryNode) {
  allPages.push(...node.pages)
  node.children.forEach(collectPages)
}
categories.forEach(collectPages)

function itemText(text: string, icon?: string): string {
  if (!icon) return text
  const name = icon.split('/').pop() || icon
  return `<span class="sidebar-icon icon-${name}" aria-hidden="true"></span>${text}`
}

function pageItem(p: PageMeta) {
  const link = p.isIndex ? p.link : p.link.replace(/\/$/, '')
  return { text: itemText(p.title, p.icon), link }
}

function categoryItems(node: CategoryNode): any[] {
  const items: any[] = []
  for (const child of node.children) {
    items.push({
      text: itemText(child.title, child.icon),
      link: child.link,
      items: categoryItems(child),
      collapsed: true
    })
  }
  items.push(...node.pages.map(pageItem))
  return items
}

const sidebar = categories.map(cat => ({
  text: itemText(cat.title, cat.icon),
  link: cat.link,
  items: categoryItems(cat)
}))

const nav = [home, ...allPages.filter(p => p.nav && !p.isIndex)]
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
  .map(p => ({ text: itemText(p.title, p.icon), link: p.link }))

const nodeByDir = new Map<string, CategoryNode>()
function register(node: CategoryNode, dir: string) {
  nodeByDir.set(dir, node)
  node.children.forEach(child => register(child, dir ? `${dir}/${child.name}` : child.name))
}
categories.forEach(cat => register(cat, cat.name))

function iconSpan(icon?: string): string {
  if (!icon) return ''
  const name = icon.split('/').pop() || icon
  return `<span class="sidebar-icon icon-${name}" aria-hidden="true"></span>`
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function card(
  title: string,
  icon: string | undefined,
  link: string,
  description?: string
): string {
  return `<a class="category-card" href="${link}">
  <span class="category-card-icon">${iconSpan(icon)}</span>
  <span class="category-card-body">
    <span class="category-card-title">${escapeHtml(title)}</span>
    ${description ? `<span class="category-card-desc">${escapeHtml(description)}</span>` : ''}
  </span>
</a>`
}

function descendantPages(node: CategoryNode, out: PageMeta[] = []): PageMeta[] {
  out.push(...node.pages)
  node.children.forEach(child => descendantPages(child, out))
  return out
}

function renderListing(node: CategoryNode): string {
  const sections: string[] = ['<div class="category-listing">']
  const pages = descendantPages(node)
  if (pages.length) {
    sections.push('<h2>Pages</h2>')
    sections.push('<div class="category-cards">')
    for (const p of pages) {
      sections.push(card(p.title, p.icon, p.link, p.description))
    }
    sections.push('</div>')
  }
  sections.push('</div>')
  return sections.join('\n')
}

export default defineConfig({
  title: 'Mycelium Docs',
  description: 'Documentation for the Spore mod collection',
  base: process.env.DOCS_BASE || '/',
  cleanUrls: true,
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/assets/icons/favicon.ico' }]],
  vite: {
    plugins: [
      {
        name: 'category-cards',
        enforce: 'pre',
transform(code, id) {
        const file = id.split('?')[0]
        if (!file.endsWith('.md')) return
        const rel = path.relative(docsRoot, file).replace(/\\/g, '/')
        if (rel === 'index.md' || !rel.endsWith('/index.md')) return
        const node = nodeByDir.get(rel.slice(0, -'/index.md'.length))
        if (!node || code.includes('class="category-listing"')) return
        const listing = renderListing(node)
        const fmMatch = code.match(/^---\n[\s\S]*?\n---\n/)
        const fm = fmMatch ? fmMatch[0] : ''
        const body = fm ? code.slice(fm.length) : code
        const modifiedBody = body.replace(/^(\s*#\s+.+?)(\n|$)/, `$1\n\n${listing}\n`)
        return { code: fm + modifiedBody }
      }
      }
    ]
  },
  transformPageData(pageData) {
    if (pageData.relativePath === 'index.md' || pageData.relativePath?.endsWith('/index.md')) {
      pageData.frontmatter = { ...(pageData.frontmatter || {}), prev: false, next: false }
    }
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
  transformHtml(code, _id, ctx) {
    const frontmatter = ctx.pageData.frontmatter || {}
    const icon = frontmatter.icon as string | undefined
    const fallbackTitle = frontmatter.text || ctx.pageData.title || titleCase(ctx.pageData.relativePath?.split('/').pop() || '')
    const marker = code.search(/class="[^"]*\bvp-doc[^"]*"/)
    if (marker === -1) return code
    const afterMarker = code.slice(marker)
    const h1Match = afterMarker.match(/<h1[^>]*>.*?<\/h1>/s)
    if (h1Match) {
      const h1 = h1Match[0]
      const openTag = h1.match(/<h1[^>]*>/)![0]
      const replacement = openTag + iconSpan(icon) + h1.slice(openTag.length)
      return code.slice(0, marker + h1Match.index!) + replacement + code.slice(marker + h1Match.index! + h1.length)
    }
    const divMatch = afterMarker.match(/><div>/)
    if (!divMatch) return code
    const insertAt = marker + divMatch.index! + divMatch[0].length
    const id = slugify(fallbackTitle)
    const h1 = `<h1 id="${id}" tabindex="-1">${iconSpan(icon)}${fallbackTitle} <a class="header-anchor" href="#${id}" aria-label="Permalink">​</a></h1>`
    const withH1 = code.slice(0, insertAt) + h1 + code.slice(insertAt)
    return withH1.replace(/<title>[^<]*<\/title>/, `<title>${fallbackTitle} | Mycelium Docs</title>`)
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