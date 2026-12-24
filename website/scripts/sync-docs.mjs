// Builds site pages from the repository's Markdown so each guide has one source.
// New files in docs/ and docs/generated/ are picked up automatically.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const website = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const root = path.resolve(website, '..')
const content = path.join(website, 'src/content/docs')
const screenshots = path.join(website, 'src/assets/screenshots')
const base = '/wails-template-vue-tailwind'
const repository = 'https://github.com/vanam-san/wails-template-vue-tailwind'

const slug = (file) =>
  path.basename(file, '.md').toLowerCase().replaceAll('_', '-')
const markdownIn = (directory) =>
  readdirSync(path.join(root, directory))
    .filter((file) => file.endsWith('.md'))
    .map((file) => `${directory}/${file}`)

// Repository path -> site route.
const pages = new Map([
  ...markdownIn('docs').map((file) => [file, `guides/${slug(file)}`]),
  ...markdownIn('docs/generated').map((file) => [file, `reference/${slug(file)}`]),
  ...['CHANGELOG.md', 'CONTRIBUTING.md', 'SECURITY.md'].map((file) => [
    file,
    `project/${slug(file)}`,
  ]),
])
// The hand-written getting started page covers the README's setup sections.
const routes = new Map([...pages, ['README.md', 'getting-started']])

function rewriteLink(source, target) {
  if (/^([a-z][a-z\d+.-]*:|#|\/)/i.test(target)) return target
  const [file, hash] = target.split('#')
  const resolved = path.posix.join(path.posix.dirname(source), file)
  if (!existsSync(path.join(root, resolved))) {
    throw new Error(`${source} links to a missing file: ${target}`)
  }
  const route = routes.get(resolved)
  const url = route
    ? `${base}/${route}/`
    : `${repository}/blob/master/${resolved}`
  return hash ? `${url}#${hash}` : url
}

function convert(source) {
  const markdown = readFileSync(path.join(root, source), 'utf8').replaceAll(
    '\r\n',
    '\n',
  )
  const heading = markdown.match(/^# (.+)\n/)
  if (!heading) throw new Error(`${source} must start with a level-one heading`)

  // Odd entries are fenced code blocks. Only prose links should change.
  const body = markdown
    .slice(heading[0].length)
    .split(/(^ *```[\s\S]*?^ *```$)/m)
    .map((part, index) => {
      if (index % 2 === 0) {
        return part.replace(
          /\]\(([^)\s]+)\)/g,
          (_, target) => `](${rewriteLink(source, target)})`,
        )
      }
      const diagram = part.match(/^```mermaid\n([\s\S]*)\n```$/)
      if (!diagram) return part
      const escaped = diagram[1]
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
      return `<pre class="mermaid">\n${escaped}\n</pre>`
    })
    .join('')

  const frontmatter = [
    `title: ${JSON.stringify(heading[1])}`,
    `editUrl: ${repository}/edit/master/${source}`,
    // Commit file lists would crowd out useful search results.
    ...(source.endsWith('/technical-log.md') ? ['pagefind: false'] : []),
  ]
  return `---\n${frontmatter.join('\n')}\n---\n${body}`
}

for (const directory of ['guides', 'reference', 'project']) {
  rmSync(path.join(content, directory), { recursive: true, force: true })
}
for (const [source, route] of pages) {
  const output = path.join(content, `${route}.md`)
  mkdirSync(path.dirname(output), { recursive: true })
  writeFileSync(output, convert(source))
}
rmSync(screenshots, { recursive: true, force: true })
cpSync(path.join(root, 'docs/screenshots'), screenshots, { recursive: true })

console.log(`Synced ${pages.size} pages from the repository.`)
