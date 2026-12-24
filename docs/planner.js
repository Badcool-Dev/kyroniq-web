// The brief stays in this dialog. Only explicit copy and download actions export it.
function createDemoPlanner({ examples, titles, animate, getTeam, getHost, selectTeam }) {
  const t = (key) => copy[key]
  const plan = $('#demo')
  const timePreference = kyGlass.reel(t)
  let preferred = 2,
    planTeam = -1,
    manual = false,
    returnHash = ''
  function agenda() {
    const m = examples[planTeam].module,
      scope = t('who' + planTeam)
    $('#agendaText').innerHTML = [
      ['05', t('first'), scope],
      ['15', t('then'), copy.items[m][0]],
      ['10', t('last'), [...titles(), t('both')][preferred]],
    ]
      .map(
        ([time, label, sub]) =>
          '<div class="agendaLine"><span>' +
          time +
          ' <small>min</small></span><div><b>' +
          label +
          '</b><p>' +
          sub +
          '</p></div></div>'
      )
      .join('')
    $('#briefStatus').textContent = ''
  }
  function planFor(i) {
    if (planTeam !== i || !manual) {
      $('#demoSystems').value = examples[i].systems
      $('#demoGoal').value = t('title' + i) + ' ' + t('story' + i)
      manual = false
    }
    planTeam = i
    $('#demoWho').value = i
    $('#demoHost').value = preferred
    agenda()
  }
  function demo(el) {
    if (plan.open) return
    if (el?.id === 'adopt') preferred = getHost()
    $('#demoWho').innerHTML = examples
      .map((_, i) => '<option value="' + i + '">' + t('who' + i) + '</option>')
      .join('')
    $('#demoHost').innerHTML = [...titles(), t('both')]
      .map((v, i) => '<option value="' + i + '">' + v + '</option>')
      .join('')
    planFor(el?.id === 'tailored' || planTeam < 0 || !manual ? getTeam() : planTeam)
    returnHash = location.hash === '#demo' ? '' : location.hash
    if (location.hash !== '#demo') history.replaceState(null, '', '#demo')
    timePreference.refresh()
    plan.showModal()
    plan.scrollTop = 0
    $('#dismissDemo').focus({ preventScroll: true })
    animate($('.planner'))
  }
  $('#demoWho').onchange = (e) => {
    const next = Number(e.target.value)
    selectTeam(next)
    planFor(next)
  }
  $('#demoHost').onchange = (e) => {
    preferred = +e.target.value
    agenda()
  }
  $('#demoSystems').oninput = $('#demoGoal').oninput = () => {
    manual = true
    $('#briefStatus').textContent = ''
  }
  $('#dismissDemo').onclick = () => plan.close()
  plan.onclick = (e) => {
    if (e.target === plan) plan.close()
  }
  plan.addEventListener('close', () => {
    if (location.hash === '#demo')
      history.replaceState(null, '', returnHash || location.pathname + location.search)
  })
  function brief() {
    const lines = [
      'KYRONIQ · ' + t('plan'),
      t('who' + planTeam),
      $('#demoGoal').value,
      t('systems') + ' — ' + $('#demoSystems').value,
      t('modules') + ' — ' + copy.items[examples[planTeam].module][0],
      t('wherePlan') + ' — ' + [...titles(), t('both')][preferred],
      t('measure') + ' — ' + t('metric' + planTeam),
    ]
    if (timePreference.value()) lines.push('', t('wish') + ' — ' + timePreference.value(), t('timeNote'))
    return lines.join('\n')
  }
  $('#copyBrief').onclick = async () => {
    try {
      await navigator.clipboard.writeText(brief())
      $('#briefStatus').textContent = t('copied')
    } catch {
      $('#briefStatus').textContent = t('blocked')
    }
  }
  $('#saveBrief').onclick = () => {
    const link = document.createElement('a')
    link.download = 'KYRONIQ-' + lang + '.txt'
    link.href = URL.createObjectURL(new Blob(['\ufeff' + brief()], { type: 'text/plain;charset=utf-8' }))
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 4000)
  }

  return {
    open: demo,
    close() {
      if (plan.open) plan.close()
    },
    selectHost(index) {
      preferred = index
    },
    refresh() {
      $('#dismissDemo').setAttribute('aria-label', copy.close)
      timePreference.refresh()
    },
  }
}
