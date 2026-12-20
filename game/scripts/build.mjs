import { build } from 'esbuild'
import fs from 'node:fs'
const compiled = await build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify: true,
  legalComments: 'inline',
  write: false,
})
const game =
  '/*!\n' + fs.readFileSync('node_modules/three/LICENSE', 'utf8') + '*/\n' + compiled.outputFiles[0].text
const startup = fs.readFileSync('scripts/start.js', 'utf8')
const css = fs.readFileSync('src/style.css', 'utf8')
const html = fs.readFileSync('index.html', 'utf8')
const cssTag = '<link rel="stylesheet" href="./src/style.css">'
const startTag = '<script src="./scripts/start.js"></script>'
const gameTag = '<script type="module" src="./src/main.ts"></script>'
for (const part of [cssTag, startTag, gameTag])
  if (!html.includes(part)) throw Error('Build tag missing ' + part)
const inline = (js) => '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>'
fs.mkdirSync('dist', { recursive: true })
const track = 'audio/stratospheric-dogfight.mp3'
const song = fs.readFileSync(track)
const offline = html
  .replace('./' + track, () => 'data:audio/mpeg;base64,' + song.toString('base64'))
  .replace(cssTag, () => '<style>' + css + '</style>')
  .replace(startTag, () => inline(startup))
  .replace(gameTag, () => inline(game))
fs.writeFileSync('dist/Dead-Current-v0.02.10.html', offline)
if (process.argv.includes('--site')) {
  const dir = '../dist/'
  fs.mkdirSync(dir + 'audio', { recursive: true })
  fs.writeFileSync(dir + track, song)
  fs.writeFileSync(dir + 'game-00210.js', game)
  fs.writeFileSync(dir + 'start-00210.js', startup)
  fs.writeFileSync(
    dir + 'index.html',
    html
      .replace(cssTag, () => '<style>' + css + '</style>')
      .replace(startTag, '<script src="./start-00210.js"></script>')
      .replace(gameTag, '<script defer src="./game-00210.js"></script>'),
  )
}
