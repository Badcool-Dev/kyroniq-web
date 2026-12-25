// The same guide opens from a product section or from its shareable URL.
;(() => {
  const reader = $('#guideReader'),
    list = $('#guideList')
  const groupButtons = () => all('#guideGroups button')
  const category = (n) => groupButtons()[n].textContent
  const groupTopics = (n) => guideTopics.filter((topic) => topic.group === n)
  const find = (hash) => guideTopics.find((item) => '#guide-' + item.id === hash)
  let current, origin

  function node(type, value, className) {
    const element = document.createElement(type)
    if (value) element.textContent = value
    if (className) element.className = className
    return element
  }
  function summaries() {
    const group = groupButtons().findIndex((button) => button.getAttribute('aria-pressed') === 'true')
    list.dataset.group = group
    list.replaceChildren(
      ...groupTopics(group).map((topic, i) => {
        const [title, brief] = topic[lang][0]
        const link = node('a', null, 'guideLink')
        link.href = '#guide-' + topic.id
        link.setAttribute('aria-haspopup', 'dialog')
        link.style.setProperty('--order', i)
        const icon = node('span', null, 'guideIcon')
        icon.innerHTML =
          '<svg aria-hidden="true"><use href="' +
          kySite.asset('ui.svg') +
          '#i-' +
          topic.icon +
          '"/></svg>'
        const label = node('span')
        label.append(node('strong', title), node('span', brief, 'guideBrief'))
        link.append(icon, label)
        return link
      })
    )
  }
  function read(topic) {
    current = topic
    const [[title, brief], ...sections] = topic[lang]
    const group = groupTopics(topic.group)
    const next = group[(group.indexOf(topic) + 1) % group.length]
    $('#guideTitle').textContent = title
    $('#guideLead').textContent = brief
    $('#guideCategory').textContent = category(topic.group)
    $('#guideBody').replaceChildren(
      ...sections.map(([key, detail]) => {
        const section = node('section')
        section.append(node('h3', key), node('p', detail))
        return section
      })
    )
    const source = kySite.productPage(lang, topic.path, topic.greek)
    $('#guideSource').href = source
    $('#guideClose').setAttribute('aria-label', copy.close)
    const nextButton = $('#guideNext')
    nextButton.replaceChildren(node('span', copy.nextGuide), node('strong', next[lang][0][0] + ' →'))
    nextButton.onclick = () => {
      history.replaceState(history.state, '', '#guide-' + next.id)
      read(next)
    }
    if (!reader.open) reader.showModal()
    reader.scrollTop = 0
    $('#guideTitle').focus({ preventScroll: true })
    if (canMove())
      $('#guideArticle').animate(
        [
          { opacity: 0.3, transform: 'translateY(7px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 270, easing: 'ease-out' }
      )
  }
  function dismiss() {
    if (!reader.open) return
    reader.close()
    if (origin?.isConnected && origin.getClientRects().length) origin.focus({ preventScroll: true })
    else if (!catalog.open) {
      groupButtons()[current.group]?.click()
      $('#technical').scrollIntoView({ block: 'start', behavior: 'instant' })
      list.querySelector('a[href="#guide-' + current.id + '"]')?.focus({ preventScroll: true })
    }
    origin = null
  }
  function close() {
    if (history.state?.guideOpen) history.back()
    else {
      history.replaceState(null, '', '#technical')
      dismiss()
    }
  }
  function route() {
    const topic = find(location.hash)
    if (topic) read(topic)
    else dismiss()
  }
  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey ||
      event.button !== 0
    )
      return
    const link = event.target.closest('a[href^="#guide-"]')
    const topic = link && find(link.hash)
    if (!topic) return
    event.preventDefault()
    origin = link.closest('header') ? link.closest('.drop')?.querySelector('.down') || link : link
    if (link.closest('#primaryLinks')) origin = document.getElementById($('#primaryLinks').getAttribute('aria-labelledby'))
    if (link.closest('header') && !desktop.matches) origin = $('.toggle')
    history.pushState({ guideOpen: true }, '', link.hash)
    read(topic)
  })
  reader.addEventListener('cancel', (e) => {
    e.preventDefault()
    close()
  })
  reader.addEventListener('click', (e) => {
    if (e.target === reader) close()
  })
  $('#guideClose').onclick = close
  document.addEventListener('guidegroup', summaries)
  document.addEventListener('localechange', summaries)
  window.addEventListener('hashchange', route)
  summaries()
  route()
})()

// The static fallback also covers an interrupted script download.
if (
  document.getElementById('productIndex') &&
  typeof kyGlass !== 'undefined' &&
  document.querySelector('#guideList a')
) {
  document.getElementById('productIndex').remove()
  document.documentElement.removeAttribute('data-fallback')
}
