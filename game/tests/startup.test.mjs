import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const js = fs.readFileSync('scripts/start.js', 'utf8')
function run() {
  const nodes = {},
    events = {}
  const node = (id) =>
    (nodes[id] ??= { hidden: false, style: {}, firstElementChild: { style: {} }, querySelector: node })
  const html=fs.readFileSync('index.html','utf8')
  for (const id of ['safeBoot','retryBoot']) {
    node(id).hidden=html.includes('id="'+id+'" hidden')
  }
  let timer = null,
    redirect = ''
  const window = {
    addEventListener: (name, handler) => {
      events[name] = handler
    },
  }
  vm.runInNewContext(js, {
    window,
    document: { getElementById: node },
    setTimeout: (fn) => {
      timer = fn
      return 1
    },
    clearTimeout: () => (timer = null),
    location: { protocol: 'https:', href: 'https://example.org/?touch=1', replace: (s) => (redirect = s) },
    URL,
  })
  return { node, events, boot: window.dcStartup, timeout: () => timer?.(), target: () => redirect }
}
test('no-script launch includes an actionable web link', () => {
  const html = fs.readFileSync('index.html', 'utf8')
  assert.match(html, /id="browserLink" href="https:\/\/dead-current-millhaven\.[^"]+"/)
  assert.doesNotMatch(html, /Loading Mercer Street/)
})
test('a slow step exposes recovery, while a later successful start hides the panel', () => {
  const { node, boot, timeout, target } = run()
  boot.status('Adding weather', 71)
  assert.equal(node('safeBoot').hidden, true)
  timeout()
  assert.equal(node('safeBoot').hidden, false)
  node('safeBoot').onclick()
  assert.equal(target(), 'https://example.org/?touch=1&low=1')
  boot.ready()
  assert.equal(node('boot').hidden, true)
})
test('a script error displays recovery instead of an endless status', () => {
  const { node, events, boot } = run()
  events.error({ target: { tagName: 'SCRIPT' } })
  boot.ready()
  assert.equal(node('boot').hidden, false)
  assert.equal(node('retryBoot').hidden, false)
  assert.match(node('bootStage').textContent, /couldn’t start/)
})
test('graphics interruption can reopen recovery after loading', () => {
  const { node, boot } = run()
  boot.ready()
  boot.fail('Graphics interrupted', 'Restart')
  assert.equal(node('boot').hidden, false)
  assert.equal(node('bootStage').textContent, 'Graphics interrupted')
})
