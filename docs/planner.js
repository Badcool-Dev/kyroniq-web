// The brief stays in this dialog. Only explicit copy and download actions export it.
function createDemoPlanner({ examples, titles, animate, getTeam, getHost }) {
  const t = (key) => copy[key]
  const plan = $('#demo')
  const timePreference = kyGlass.reel(t)
  // The dialog owns its drafts. Only the two explicitly edited fields are kept.
  const drafts = new Map()
  const systems = $('#demoSystems')
  const goal = $('#demoGoal')
  let preferred = 2
  let planTeam = -1
  let opener = null
  let returning = false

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
    const draft = drafts.get(i)
    systems.value = draft?.systems ?? examples[i].systems
    goal.value = draft?.goal ?? t('title' + i) + ' ' + t('story' + i)
    $('#resetBrief').hidden = !draft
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
    planFor(el?.id === 'tailored' || planTeam < 0 ? getTeam() : planTeam)
    if (location.hash !== '#demo') {
      opener = el?.closest('#primaryLinks')
        ? document.getElementById($('#primaryLinks').getAttribute('aria-labelledby'))
        : el?.closest('header') ? $('.toggle') : el
      history.pushState({ plannerOpen: true }, '', '#demo')
    }
    returning = false
    timePreference.refresh()
    plan.showModal()
    plan.scrollTop = 0
    $('#dismissDemo').focus({ preventScroll: true })
    animate($('.planner'))
  }
  $('#demoWho').onchange = e => planFor(Number(e.target.value))
  $('#demoHost').onchange = (e) => {
    preferred = +e.target.value
    agenda()
  }
  function edit(field, value) {
    drafts.set(planTeam, { ...drafts.get(planTeam), [field]: value })
    $('#resetBrief').hidden = false
    $('#briefStatus').textContent = ''
  }
  systems.oninput = () => edit('systems', systems.value)
  goal.oninput = () => edit('goal', goal.value)
  $('#resetBrief').onclick = () => {
    drafts.delete(planTeam)
    planFor(planTeam)
    systems.focus({preventScroll:true})
  }
  function hide() {
    if (!plan.open) return
    plan.close()
    if (opener?.isConnected) opener.focus({preventScroll:true})
  }
  function dismiss() {
    if (returning) return
    if (history.state?.plannerOpen) {
      returning = true
      history.back()
    } else {
      history.replaceState(null, '', '#solutions')
      hide()
      $('#solutions').scrollIntoView({block:'start'})
      $('#tailored').focus({preventScroll:true})
    }
  }
  $('#dismissDemo').onclick = dismiss
  plan.addEventListener('cancel', e => {
    e.preventDefault()
    dismiss()
  })
  plan.onclick = e => { if (e.target === plan) dismiss() }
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
    close: hide,
    selectHost(index) {
      preferred = index
    },
    refresh() {
      $('#dismissDemo').setAttribute('aria-label', copy.close)
      timePreference.refresh()
    },
  }
}
