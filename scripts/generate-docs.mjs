import { writeFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const mods = JSON.parse(readFileSync(join(root, 'docs/data/mods.json'), 'utf8'))
const repo = process.env.GITHUB_REPOSITORY || 'devvyyxyz/SporeBrowserDocs'
const token = process.env.GITHUB_TOKEN

async function fetchReleases() {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  })
  if (!res.ok) throw new Error(`releases ${res.status}`)
  return res.json()
}

const releases = await fetchReleases().catch(() => [])

// Changelog
const changelog = ['# Changelog', '']
for (const r of releases) {
  changelog.push(`## ${r.tag_name} — ${r.name || ''}`)
  changelog.push('')
  changelog.push(r.body || '_No notes_')
  changelog.push('')
}
writeFileSync(join(root, 'docs/Changelog.md'), changelog.join('\n'))

// Downloads
const downloads = ['# Downloads', '', 'All mods are distributed through the project\'s Releases page.', '', '## Latest release', '']
if (releases[0]) {
  downloads.push(`- [${releases[0].tag_name}](${releases[0].html_url})`)
  downloads.push('')
  downloads.push('### Assets')
  for (const a of releases[0].assets || []) {
    downloads.push(`- [${a.name}](${a.browser_download_url})`)
  }
}
downloads.push('')
downloads.push('## Mod packages')
downloads.push('')
downloads.push('| Mod | Package file |')
downloads.push('| --- | --- |')
for (const m of mods) downloads.push(`| ${m.name} | \`${m.package}\` |`)
writeFileSync(join(root, 'docs/Downloads.md'), downloads.join('\n') + '\n')

// Mods index
const byCat = {}
for (const m of mods) (byCat[m.category] ||= []).push(m)
const modsIndex = ['# Mods', '', 'Index of every mod in the collection.', '']
for (const [cat, items] of Object.entries(byCat)) {
  modsIndex.push(`## ${cat}`)
  modsIndex.push('')
  for (const m of items) modsIndex.push(`- [${m.name}](${m.path}) — requires: ${m.requires.join(', ')}`)
  modsIndex.push('')
}
writeFileSync(join(root, 'docs/Mods.md'), modsIndex.join('\n'))

// Requirements/compat
const req = ['# Requirements', '', '## Per-mod requirements', '', '| Mod | Requires |', '| --- | --- |']
for (const m of mods) req.push(`| ${m.name} | ${m.requires.join(', ')} |`)
writeFileSync(join(root, 'docs/Requirements.md'), req.join('\n') + '\n')

console.log('Generated docs pages')
