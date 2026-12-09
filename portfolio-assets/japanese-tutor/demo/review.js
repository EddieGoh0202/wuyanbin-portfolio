const storageKey = 'japanese-tutor.daily-review.v1'
const fields = {
  grammar: ['pattern', 'example', 'explanation'],
  highlights: ['sentence', 'explanation'],
  vocabulary: ['term', 'reading', 'meaning', 'example'],
  mistakes: ['original', 'correction', 'explanation'],
}
const keys = {
  grammar: ['pattern'],
  highlights: ['sentence'],
  vocabulary: ['term', 'reading'],
  mistakes: ['original', 'correction'],
}
const emptyNotes = {
  grammar: '完成更多对话后，这里会整理对话中出现的语法用法。',
  highlights: '这里会收录你在对话中用得自然、适合复用的表达。',
  mistakes: '目前没有记录到明确的表达错点。',
  vocabulary: '这里会收录与实际讨论内容相关的词汇和例句。',
}

function localDate(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

function emptyReview(date) {
  return { date, rounds: 0, topics: [], grammar: [], highlights: [], vocabulary: [], mistakes: [] }
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function cleanTopics(value) {
  return Array.isArray(value) ? value.map(cleanText).filter(Boolean) : []
}

function cleanEntries(category, entries) {
  if (!Array.isArray(entries)) return []
  return entries.flatMap(entry => {
    const values = fields[category].map(field => [field, cleanText(entry?.[field])])
    if (values.some(([field, value]) => field !== 'reading' && !value)) return []
    const item = Object.fromEntries(values)
    if (category === 'mistakes') {
      item.count = Number.isSafeInteger(entry?.count) && entry.count > 0 ? entry.count : 1
    }
    return [item]
  })
}

function readReview(date) {
  try {
    const value = JSON.parse(window.localStorage.getItem(storageKey))
    if (value?.date !== date || !Number.isSafeInteger(value.rounds) || value.rounds < 1) return null
    const review = emptyReview(date)
    review.rounds = value.rounds
    review.topics = cleanTopics(value.topics)
    for (const category of Object.keys(fields)) {
      review[category] = cleanEntries(category, value[category])
    }
    return review
  } catch {
    return null
  }
}

function normalized(text) {
  return text.normalize('NFKC').replace(/[\s。！？!?]+/g, '').toLowerCase()
}

function entryKey(category, item) {
  return keys[category].map(field => normalized(item[field])).join('\n')
}

export function initializeReview(makeElement) {
  const summary = document.querySelector('#review-summary')
  const topics = document.querySelector('#review-topics')
  const empty = document.querySelector('#review-empty')
  const content = document.querySelector('#review-content')
  const tabs = [...content.querySelectorAll('[data-review-tab]')]
  const panels = Object.fromEntries(tabs.map(tab => [
    tab.dataset.reviewTab, document.getElementById(tab.getAttribute('aria-controls')),
  ]))
  let current = readReview(localDate()) ?? emptyReview(localDate())
  let dayTimer
  let storageAvailable = true

  function selectTab(active) {
    for (const tab of tabs) {
      const selected = tab === active
      tab.setAttribute('aria-selected', String(selected))
      tab.tabIndex = selected ? 0 : -1
      panels[tab.dataset.reviewTab].hidden = !selected
    }
  }

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => selectTab(tab))
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key]
      if (next === undefined) return
      event.preventDefault()
      selectTab(tabs[next])
      tabs[next].focus()
    })
  }

  function japanese(tag, className, text) {
    const element = makeElement(tag, className, text)
    element.lang = 'ja'
    return element
  }

  function labeledExample(label, sentence) {
    const line = makeElement('p', 'review-example')
    line.append(makeElement('span', 'review-label', label), japanese('span', '', sentence))
    return line
  }

  function renderEntry(category, entry) {
    const item = makeElement('li', 'review-entry')
    if (category === 'grammar') {
      item.append(
        japanese('strong', 'review-item-title', entry.pattern),
        makeElement('p', 'review-note', entry.explanation),
        labeledExample('例句', entry.example),
      )
    } else if (category === 'highlights') {
      item.append(
        japanese('strong', 'review-item-title', entry.sentence),
        makeElement('p', 'review-note', entry.explanation),
      )
    } else if (category === 'vocabulary') {
      const title = japanese('strong', 'review-item-title', entry.term)
      if (entry.reading && entry.reading !== entry.term) {
        title.append(japanese('span', 'review-reading', entry.reading))
      }
      item.append(title, makeElement('p', 'review-note', entry.meaning), labeledExample('例句', entry.example))
    } else {
      const title = entry.count > 1 ? `出现 ${entry.count} 次` : '建议改法'
      item.append(
        makeElement('strong', 'review-item-title', title),
        labeledExample('原句', entry.original),
        labeledExample('建议', entry.correction),
        makeElement('p', 'review-note', entry.explanation),
      )
    }
    return item
  }

  function render() {
    empty.hidden = current.rounds > 0
    content.hidden = !empty.hidden
    const issueCount = current.mistakes.reduce((total, entry) => total + entry.count, 0)
    summary.textContent = current.rounds
      ? `已完成 ${current.rounds} 轮 · 记录 ${issueCount} 次表达错点${storageAvailable ? '' : ' · 仅保存在当前页面'}`
      : '完成一轮对话后自动整理。'
    topics.replaceChildren(...current.topics.map(topic => makeElement('li', '', topic)))
    topics.hidden = !current.topics.length
    for (const [category, panel] of Object.entries(panels)) {
      const entries = current[category]
      if (!entries.length) {
        panel.replaceChildren(makeElement('p', 'review-note', emptyNotes[category]))
        continue
      }
      const list = makeElement('ul', 'review-list')
      list.append(...entries.map(entry => renderEntry(category, entry)))
      panel.replaceChildren(list)
    }
  }

  function refreshDay() {
    const now = new Date()
    const date = localDate(now)
    if (date !== current.date) {
      current = readReview(date) ?? emptyReview(date)
      selectTab(tabs[0])
      render()
    }
    clearTimeout(dayTimer)
    const nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    dayTimer = setTimeout(refreshDay, nextDay - now)
  }

  window.addEventListener('storage', event => {
    if (event.key !== storageKey || !storageAvailable) return
    refreshDay()
    current = readReview(current.date) ?? emptyReview(current.date)
    render()
  })
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshDay()
  })
  refreshDay()
  render()

  function record(review, feedback) {
    refreshDay()
    if (storageAvailable) current = readReview(current.date) ?? current
    current.rounds += 1
    const topicMap = new Map(current.topics.map(topic => [normalized(topic), topic]))
    for (const topic of cleanTopics(review?.topics)) topicMap.set(normalized(topic), topic)
    current.topics = [...topicMap.values()]
    for (const category of Object.keys(fields)) {
      const input = category === 'mistakes' ? [feedback] : review?.[category]
      const previous = new Map(current[category].map(item => [entryKey(category, item), item]))
      const added = new Map()
      for (const item of cleanEntries(category, input)) {
        const key = entryKey(category, item)
        if (category === 'mistakes') item.count = (previous.get(key)?.count ?? 0) + 1
        previous.delete(key)
        added.set(key, item)
      }
      current[category] = [...added.values(), ...previous.values()]
    }
    try {
      if (storageAvailable) window.localStorage.setItem(storageKey, JSON.stringify(current))
    } catch {
      storageAvailable = false
    }
    render()
  }

  return { record }
}
