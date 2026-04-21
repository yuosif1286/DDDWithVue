// scripts/generate-modules-index.ts
// Auto-generates src/modules/index.ts based on modules.config.json
import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'node:url'

// ESM-safe project root
const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const modulesDir = path.join(projectRoot, '../src/modules')
const configPath = path.join(modulesDir, 'modules.config.json')
const outputPath = path.join(modulesDir, 'index.ts')

// Read module config
const config = JSON.parse(fs.readFileSync(configPath, 'utf8')) as Record<string, boolean>

// Get all actual module dirs
const moduleNames = fs
  .readdirSync(modulesDir, { withFileTypes: true })
  .filter(
    d => d.isDirectory() &&
      fs.existsSync(path.join(modulesDir, d.name, 'index.ts'))
  )
  .map(d => d.name)

// Build imports for enabled modules only
const enabled = moduleNames.filter(m => config[m])
const importLines = enabled.map(m => `import { ${m}Module } from './${m}'`)
const exportLines = [
  'export const modules = [',
  ...enabled.map(m => `  ${m}Module,`),
  ']',
]

// File header
const header = `// GENERATED FILE. DO NOT EDIT.
// Run scripts/generate-modules-index.ts to update.
`

const content = [
  header,
  ...importLines,
  '',
  ...exportLines,
  '',
].join('\n')

fs.writeFileSync(outputPath, content)
console.log('Generated:', outputPath)

// Generate a simple SVG "hand" image for each enabled module and log it
const assetsDir = path.join(projectRoot, '../src/assets/generated')
if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true })

enabled.forEach((moduleName) => {
  const fileName = `${moduleName}-hand.svg`
  const outPath = path.join(assetsDir, fileName)
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">\n` +
    `  <rect width="100%" height="100%" fill="#ffffff"/>\n` +
    `  <text x="50%" y="48%" font-size="80" text-anchor="middle" dominant-baseline="middle">✋</text>\n` +
    `  <text x="50%" y="88%" font-size="14" text-anchor="middle" fill="#333">${moduleName}</text>\n` +
    `</svg>`

  fs.writeFileSync(outPath, svg, 'utf8')
  console.log(`Module image generated: ${path.relative(projectRoot, outPath)}`)
})
