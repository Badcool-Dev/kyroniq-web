// Shared by the browser and the static-page builder. Only the three locale
// homepages belong to this package. The existing site owns all other routes.
const kySite = (() => {
  const origin = 'https://kyroniq.ai'
  const locales = {
    en: { folder: 'en-us', prefix: '/en-us/' },
    el: { folder: 'el-gr', prefix: '/' },
    bg: { folder: 'bg-bg', prefix: '/bg-bg/' },
  }
  const greek = {
    company: 'etaireia',
    contact: 'el-gr/epikoinonia',
    privacy: 'nomika/politiki-aporritou',
    terms: 'nomika/oroi-xrisis',
    cookies: 'nomika/cookies',
    solutions: 'lyseis',
  }
  const routes = {
    demo: 'demo',
    contact: 'contact',
    company: 'company',
    privacy: 'legal/privacy-policy',
    terms: 'legal/terms-of-use',
    cookies: 'legal/cookies',
    solutions: 'solutions',
    login: 'https://portal.kyroniq.gr/',
    film: 'https://www.youtube.com/watch?v=k31XUEev9B0',
  }

  function home(language) {
    return origin + '/' + locales[language].folder + '/'
  }

  function productPage(language, path, greekPath) {
    const slug = language === 'el' && greekPath ? greekPath : path
    return new URL(slug, origin + locales[language].prefix).href
  }

  function destination(language, key) {
    if (!Object.hasOwn(routes, key)) throw new Error('Unknown destination ' + key)
    return productPage(language, routes[key], greek[key])
  }

  function initialLanguage(doc) {
    if (doc.documentElement.hasAttribute('data-static')) return doc.documentElement.lang
    const requested = new URL(doc.URL).searchParams.get('lang')
    return Object.hasOwn(locales, requested) ? requested : 'en'
  }

  function asset(name) {
    return (document.documentElement.dataset.assets || '') + name
  }

  // Bind plain text and real hrefs at build time as well as after a language
  // switch. Form data and custom demo notes never become URL parameters.
  function localize(doc, language, copy) {
    const root = doc.documentElement
    const staticPage = root.hasAttribute('data-static')
    root.lang = language
    doc.title = 'KYRONIQ — ' + copy.heading + ' ' + copy.accent
    doc.querySelector('meta[name=description]').content = copy.description
    for (const element of doc.querySelectorAll('[data-t]')) {
      const key = element.dataset.t
      if (typeof copy[key] !== 'string') throw new Error('Missing translation ' + language + '.' + key)
      element.textContent = copy[key]
    }
    for (const element of doc.querySelectorAll('[data-link]')) {
      element.setAttribute('href', destination(language, element.dataset.link))
    }
    // Opening a solution link in another tab must keep its group and locale.
    for (const link of doc.querySelectorAll('a[data-scope]')) {
      const first = link.dataset.scope === '1' ? 'manufacturing' : 'production'
      const locale = staticPage ? '' : 'lang=' + language + '&'
      link.setAttribute('href', '?' + locale + 'solution=' + first + '#solutions')
    }
    for (const link of doc.querySelectorAll('#locales a')) {
      const locale = locales[link.lang]
      link.setAttribute('href', staticPage ? '../' + locale.folder + '/' : '?lang=' + link.lang)
      link.setAttribute('aria-current', String(link.lang === language))
    }
    doc.querySelector('.lang span').textContent = language.toUpperCase()
    for (const [selector, key] of [
      ['.lang', 'language'],
      ['.toggle', 'menu'],
      ['#closePreview', 'close'],
      ['#zoom', 'zoom'],
      ['#dashboard', 'enlarge'],
      ['#enlarge', 'enlarge'],
      ['#frames', 'modules'],
    ])
      doc.querySelector(selector).setAttribute('aria-label', copy[key])
  }
  return { origin, locales, home, productPage, destination, initialLanguage, asset, localize }
})()

if (typeof module !== 'undefined') module.exports = kySite
