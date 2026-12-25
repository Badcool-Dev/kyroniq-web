// Local, illustrative scenarios. All vendor links require a user action.
;(() => {
  const t = (k) => copy[k]
  const icon = (n) =>
    '<svg aria-hidden="true"><use href="' + kySite.asset('ui.svg') + '#i-' + n + '"/></svg>'
  // Indices correspond to the localized who/title/story/metric copy and district artwork.
  const examples = [
    { slug: 'production', module: 2, systems: 'ERP · Power BI · SQL Server', icon: 'boxes' },
    { slug: 'finance', module: 4, systems: 'Microsoft 365 · ERP · Entra ID', icon: 'file-check-2' },
    { slug: 'hr', module: 3, systems: 'Teams · Entra ID', icon: 'users' },
    { slug: 'sales', module: 1, systems: 'Microsoft 365 · Teams · SharePoint', icon: 'inbox' },
    { slug: 'it-support', module: 0, systems: 'Zammad · Active Directory · FortiGate', icon: 'monitor-check' },
    { slug: 'management', module: 2, systems: 'ERP · Power BI', icon: 'chart-no-axes-combined' },
    { slug: 'manufacturing', module: 4, systems: 'SharePoint · Microsoft 365', icon: 'settings-2' },
    { slug: 'professional-services', module: 1, systems: 'Teams · SharePoint', icon: 'building-2' },
    { slug: 'public-sector', module: 4, systems: 'Ollama · Active Directory', icon: 'shield' },
    { slug: 'multinational-groups', module: 5, systems: 'Entra ID · Ollama · OpenAI', icon: 'globe' },
  ]
  const trustIDs = ['control', 'hosting', 'models'],
    panels = ['securityPanel', 'deploymentPanel', 'modelPanel']
  const animate = (node, d = 10) => {
    if (!canMove()) return
    node.getAnimations().forEach((x) => x.cancel())
    node.animate(
      [
        { opacity: 0.38, transform: 'translateY(' + d + 'px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 420, easing: 'cubic-bezier(.16,.76,.19,1)' }
    )
  }
  function linkedTeam() {
    const slug = new URL(location.href).searchParams.get('solution')
    return Math.max(0, examples.findIndex(item => item.slug === slug))
  }
  function address(index) {
    const url = new URL(location.href)
    url.searchParams.set('solution', examples[index].slug)
    url.hash = 'solutions'
    return url
  }
  function rememberTeam() {
    history.replaceState(history.state, '', address(team))
  }
  let team = linkedTeam(),
    trust = 0,
    rule = 0,
    priority = 0,
    mode = 0
  const last = [0, 6],
    scope = () => Number(team >= 6)
  last[scope()] = team
  function syncRail(el, n, move = true) {
    const buttons = el.querySelectorAll('button')
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)))
    kyGlass.place(el, buttons[n], move)
  }
  function makeRail(id, labels, n, fn, icons = []) {
    const el = $(id)
    el.innerHTML =
      '<span class="lens9" aria-hidden="true"></span>' +
      labels
        .map(
          (v, i) =>
            '<button type="button" value="' +
            i +
            '">' +
            (icons[i] ? icon(icons[i]) : '') +
            v +
            '</button>'
        )
        .join('')
    syncRail(el, n, false)
    el.onclick = (e) => {
      const hit = e.target.closest('button')
      if (!hit || hit.getAttribute('aria-pressed') === 'true') return
      syncRail(el, +hit.value)
      fn(+hit.value)
    }
    el.onkeydown = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || !e.target.matches('button')) return
      const list = el.querySelectorAll('button'),
        l = list.length,
        idx = +e.target.value
      const next = {
        ArrowLeft: (idx + l - 1) % l,
        ArrowRight: (idx + 1) % l,
        ArrowUp: (idx + l - 1) % l,
        ArrowDown: (idx + 1) % l,
        Home: 0,
        End: l - 1,
      }[e.key]
      if (next == null) return
      e.preventDefault()
      list[next].focus({ preventScroll: true })
      list[next].click()
    }
  }
  let guideGroup = 0
  function guideGroupChanged(n) {
    guideGroup = n
    signal('guidegroup')
  }
  const rails = all('.rail9,#teams,#policies,#priorities')
  const align = (list = rails) =>
    list.forEach((el) => {
      const hit = el.querySelector('button[aria-pressed=true]')
      if (hit) syncRail(el, +hit.value, false)
    })
  const observer = new ResizeObserver((entries) => align(entries.map((e) => e.target)))
  rails.forEach((el) => {
    observer.observe(el)
    kyGlass.bindRail(el)
  })
  document.fonts.ready.then(() => align())
  function sceneText(move = true) {
    const i = team,
      idx = examples[i].module
    last[scope()] = i
    $('#sceneCopy').innerHTML =
      '<h3>' +
      t('title' + i) +
      '</h3><p>' +
      t('story' + i) +
      '</p><div class="measure">' +
      icon('timer') +
      '<span><b>' +
      t('measure') +
      '</b>' +
      t('metric' + i) +
      '</span></div>'
    $('#sceneModule').textContent = copy.items[idx][0]
    $('#sceneTools').textContent = examples[i].systems
    $('#tailored').textContent = t('tailor') + ' · ' + t('who' + i)
    const world = $('#world')
    world.innerHTML = district(i)
    if (move && canMove()) {
      animate($('#sceneCopy'))
      world.querySelector('svg').animate(
        [
          { transform: 'translateY(14px) scale(.92)', opacity: 0.16 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 690, easing: 'cubic-bezier(.18,.79,.18,1)' }
      )
      animate($('.sceneLegend'), 3)
    }
  }
  function group(index, move = true) {
    team = last[index]
    const start = index ? 6 : 0
    makeRail(
      '#teams',
      Array.from({ length: index ? 4 : 6 }, (_, i) => t('who' + (start + i))),
      team - start,
      (n) => {
        team = start + n
        rememberTeam()
        sceneText()
      },
      examples.slice(start).map((example) => example.icon)
    )
    sceneText(move)
  }
  $('#sceneShot').onclick = () => showImage(examples[team].module, false, moduleOrder)
  function factRow(label, body, ico) {
    return (
      '<div class="rowFact">' +
      (ico ? icon(ico) : '') +
      '<div><b>' +
      label +
      '</b><p>' +
      body +
      '</p></div></div>'
    )
  }
  function log() {
    $('#log').innerHTML =
      '<h4>' +
      t('action' + rule) +
      '</h4>' +
      factRow(t('identity'), t('actor' + rule), 'fingerprint') +
      factRow(t('policy'), t('check' + rule), 'lock-keyhole') +
      factRow(t('audit'), t('record' + rule), 'history') +
      '<span class="status9 s' +
      rule +
      '">' +
      icon(rule === 2 ? 'timer' : 'shield-check') +
      t('status' + rule) +
      '</span>'
    animate($('#log'), 6)
  }
  const titles = () => [copy.hosted, copy.local]
  const factors = [
    ['base', 'infra', 'server'],
    ['prepare', 'prep', 'network'],
    ['operate', 'ops', 'settings-2'],
  ]
  function deployment() {
    $('#configuration').innerHTML =
      '<div class="meta9">' +
      icon(priority ? 'server' : 'cloud') +
      t('fit') +
      '</div><h4>' +
      titles()[priority] +
      '</h4>' +
      factors.map(([title, k, ic]) => factRow(t(title), t(k + priority), ic)).join('') +
      '<a class="btn light" href="#demo" aria-haspopup="dialog" id="adopt">' +
      t('usePlan') +
      '</a>'
    $('#deployExample').dataset.host = titles()[priority]
    signal('hostchange')
    animate($('#configuration'))
  }
  function matrix() {
    $('#compareTable').innerHTML =
      '<table><thead><tr><th>' +
      copy.deployment +
      '</th>' +
      titles()
        .map((v) => '<th scope="col">' + v + '</th>')
        .join('') +
      '</tr></thead><tbody>' +
      factors
        .map(
          ([l, k]) =>
            '<tr><th scope="row">' +
            t(l) +
            '</th><td>' +
            t(k + 0) +
            '</td><td>' +
            t(k + 1) +
            '</td></tr>'
        )
        .join('') +
      '</tbody></table><p>' +
      t('common') +
      '</p>'
  }
  function changeTrust(n, move = true) {
    trust = n
    panels.forEach((p, i) => ($('#' + p).hidden = n !== i))
    syncRail($('#trustNav'), n, move)
    syncRail($('#traceNav'), rule, false)
    if (move) animate($('#' + panels[n]))
  }
  // Show a routing decision using sample policies, without provider calls.
  function model() {
    const local = mode === 2,
      vendor = $('#vendor')
    $('.vendors').hidden = local
    const destination = local ? 'Ollama' : vendor.value
    const route = mode === 0 ? 'Ollama<i></i>' : ''
    $('#modelLine').innerHTML =
      '<span class="kMark" aria-label="KYRONIQ" role="img"></span><i></i>' +
      route +
      toolIcon(local ? 13 : 10 + vendor.selectedIndex) +
      destination
    $('#routeExplanation').innerHTML = factRow(
      t('routeTitle' + mode),
      t('routeText' + mode).replace('{provider}', destination),
      ['refresh-ccw', 'cloud', 'lock-keyhole'][mode]
    )
  }
  $('#vendor').onchange = () => {
    model()
    animate($('#modelLine'), 4)
  }
  const planner = createDemoPlanner({
    examples,
    titles,
    animate,
    getTeam: () => team,
    getHost: () => priority,
  })
  function init() {
    all('[data-name]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.name)))
    makeRail('#scope', [t('teams'), t('sectors')], scope(), i => {
      group(i)
      rememberTeam()
    })
    group(scope(), false)
    makeRail('#trustNav', [copy.security, copy.deployment, 'Model Center'], trust, (n) => {
      changeTrust(n)
      history.replaceState(null, '', '#' + trustIDs[n])
    })
    makeRail(
      '#traceNav',
      [0, 1, 2].map((n) => t('trace' + n)),
      rule,
      (n) => {
        rule = n
        log()
      }
    )
    makeRail(
      '#priorities',
      [t('choice0'), t('choice1')],
      priority,
      (n) => {
        priority = n
        planner.selectHost(n)
        deployment()
      },
      ['cloud', 'server']
    )
    makeRail(
      '#policies',
      [t('mode0'), t('mode1'), t('status0')],
      mode,
      (n) => {
        mode = n
        model()
        animate($('#modelLine'), 4)
      },
      ['layers', 'cloud', 'server']
    )
    makeRail(
      '#guideGroups',
      [copy.platform, t('aiModules'), t('operations')],
      guideGroup,
      guideGroupChanged
    )
    kyGlass.faq()
    planner.refresh()
    log()
    matrix()
    deployment()
    model()
    changeTrust(trust, false)
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a')
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (a.hasAttribute('data-scope')) {
      const i = Number(a.dataset.scope)
      e.preventDefault()
      const target = address(last[i])
      if (target.href !== location.href) history.pushState(null, '', target)
      syncRail($('#scope'), i)
      group(i)
      $('#solutions').scrollIntoView({block:'start', behavior:canMove() ? 'smooth':'instant'})
    }
    if (a.getAttribute('href') === '#demo') {
      e.preventDefault()
      planner.open(a)
      return
    }
    const index = trustIDs.indexOf(a.hash.slice(1))
    if (index >= 0) changeTrust(index)
  })
  function syncHash() {
    const hash = location.hash.slice(1)
    if (hash === 'demo') {
      planner.open()
      return
    }
    planner.close()
    if (hash === 'solutions') {
      const next = linkedTeam()
      if (next !== team) {
        team = next
        last[scope()] = team
        syncRail($('#scope'), scope(), false)
        group(scope(), false)
      }
    }
    const i = trustIDs.indexOf(hash)
    if (i >= 0 && i !== trust) changeTrust(i)
  }
  document.addEventListener('localechange', init)
  window.addEventListener('hashchange', syncHash)
  // Two entries can have the same section hash and different solution queries.
  window.addEventListener('popstate', syncHash)
  init()
  syncHash()
  const lightSurfaces = all('.landscape,.slab9')
  const motionVisibility = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.target.toggleAttribute('data-in-view', entry.isIntersecting)
  })
  for (const node of all('#world,#modelLine')) motionVisibility.observe(node)
  for (const surface of lightSurfaces)
    surface.addEventListener(
      'pointermove',
      (e) => {
        if (canMove() && e.pointerType === 'mouse') reflect(surface, e, 'glass')
      },
      { passive: true }
    )
})()
