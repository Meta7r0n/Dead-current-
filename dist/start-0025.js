// Run separately from the 3D engine. Without scripting, the HTML keeps a browser link.
;(function () {
  var byId = function (id) {
    return document.getElementById(id)
  }
  var boot = byId('boot'),
    stage = byId('bootStage'),
    detail = byId('bootDetail')
  var meter = boot.querySelector('.boot-meter'),
    bar = meter.firstElementChild
  var retry = byId('retryBoot'),
    safe = byId('safeBoot'),
    link = byId('browserLink')
  var stopped = false,
    finished = false,
    timer
  link.hidden = true
  retry.onclick = function () {
    location.reload()
  }
  safe.onclick = function () {
    var target = new URL(location.href)
    target.searchParams.set('low', '1')
    if (target.href === location.href) location.reload()
    else location.replace(target.href)
  }
  function offer() {
    retry.hidden = false
    safe.hidden = false
    link.hidden = location.protocol !== 'file:'
  }
  function status(label, percent) {
    if (stopped || finished) return
    stage.textContent = label
    meter.hidden = false
    bar.style.width = percent + '%'
    detail.textContent = 'Mercer Street  /  Millhaven, NJ'
    clearTimeout(timer)
    timer = setTimeout(function () {
      if (!stopped && !finished) {
        detail.textContent =
          'This step is taking longer than expected. You can keep waiting or retry with low graphics.'
        offer()
      }
    }, 12000)
  }
  function fail(label, reason) {
    if (stopped) return
    stopped = true
    clearTimeout(timer)
    boot.hidden = false
    stage.textContent = label
    detail.textContent = reason
    meter.hidden = true
    offer()
  }
  window.dcStartup = {
    status: status,
    fail: fail,
    stopped: function () {
      return stopped
    },
    ready: function () {
      if (stopped) return
      finished = true
      clearTimeout(timer)
      boot.hidden = true
    },
  }
  window.addEventListener(
    'error',
    function (ev) {
      if (!finished && (ev.target === window || ev.target.tagName === 'SCRIPT')) {
        fail(
          'Game code couldn’t start',
          'Open the private link in Safari or a current desktop browser, then retry.',
        )
      }
    },
    true,
  )
  status('Starting the game', 6)
})()
