import { initializeReview } from './review.js'
import { practiceReply } from './dialogue.mjs'

const scenes = {
  cafe: {
    title: '咖啡店点单',
    description: '你是顾客。用日语点一杯想喝的饮料。',
    partner: '咖啡店店员',
    avatar: '店',
    opening: 'いらっしゃいませ。ご注文はお決まりですか？',
    translation: '欢迎光临。您想好要点什么了吗？',
    suggestions: ['カフェラテを一つください。', 'おすすめは何ですか？'],
    phrases: [
      ['アイスでお願いします。', '请做成冰的。'],
      ['店内で飲みます。', '我在店里喝。'],
      ['お会計をお願いします。', '麻烦结账。'],
    ],
  },
  travel: {
    title: '车站问路',
    description: '你是旅客。用日语询问怎么到达目的地。',
    partner: '车站工作人员',
    avatar: '駅',
    opening: 'こんにちは。どちらまで行かれますか？',
    translation: '您好。您要去哪里呢？',
    suggestions: ['東京駅に行きたいです。', '新宿へはどうやって行きますか？'],
    phrases: [
      ['何番線ですか？', '请问是几号站台？'],
      ['乗り換えはありますか？', '需要换乘吗？'],
      ['どのくらいかかりますか？', '大约要多久？'],
    ],
  },
  intro: {
    title: '初次见面',
    description: '和新朋友打招呼，聊一聊名字、家乡和兴趣。',
    partner: '新朋友',
    avatar: '友',
    opening: 'はじめまして。お名前は何ですか？',
    translation: '初次见面。请问您叫什么名字？',
    suggestions: ['はじめまして。林と申します。', '私は田中です。よろしくお願いします。'],
    phrases: [
      ['中国から来ました。', '我来自中国。'],
      ['趣味は映画を見ることです。', '我的爱好是看电影。'],
      ['よろしくお願いします。', '请多关照。'],
    ],
  },
}

const elements = Object.fromEntries(
  [...document.querySelectorAll('[id]')].map(element => [element.id, element]),
)
const sceneButtons = [...document.querySelectorAll('.scenario-button')]
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
const canRecord = Boolean(SpeechRecognition)
const speechSynthesis = window.speechSynthesis
const canSpeak = Boolean(speechSynthesis && window.SpeechSynthesisUtterance)
const maxLength = elements.message.maxLength
let sceneId = 'cafe'
let history = []
let recording = null
let playing = null
let autoplay = canSpeak

function makeElement(tag, className, content) {
  const element = document.createElement(tag)
  if (className) element.className = className
  if (content !== undefined) element.textContent = content
  return element
}

const dailyReview = initializeReview(makeElement)

function soundIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use')
  svg.setAttribute('class', 'icon')
  svg.setAttribute('aria-hidden', 'true')
  use.setAttribute('href', '#icon-sound')
  svg.append(use)
  return svg
}

function status(message, error = false) {
  const indicator = elements['speech-status']
  indicator.textContent = message
  indicator.dataset.state = error ? 'error' : 'ready'
}

function idleStatus() {
  if (!canRecord) return '当前浏览器无法使用语音识别，你可以输入日语继续练习。'
  return '准备就绪 · 浏览器日语识别'
}

function updateControls() {
  const listening = Boolean(recording && !recording.starting && !recording.stopping)
  elements.mic.disabled = !canRecord || Boolean(recording?.starting || recording?.stopping)
  elements.mic.setAttribute('aria-pressed', String(listening))
  elements.mic.querySelector('span').textContent = recording?.starting
    ? '正在启用…'
    : recording?.stopping ? '正在识别…' : listening ? '结束说话' : '开始说话'
  elements['composer-note'].hidden = !canRecord
  elements.send.disabled = Boolean(recording) || !elements.message.value.trim()
  elements.autoplay.disabled = !canSpeak
  elements.autoplay.setAttribute('aria-pressed', String(autoplay))
}

function stopPlayback() {
  if (!canSpeak) return
  playing = null
  speechSynthesis.cancel()
}

function speak(text) {
  if (!canSpeak || recording) return
  const voice = speechSynthesis.getVoices().find(item => /^ja(?:-|$)/i.test(item.lang))
  stopPlayback()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ja-JP'
  if (voice) utterance.voice = voice
  utterance.rate = elements.level.value === 'beginner' ? 0.88 : 1
  playing = utterance
  utterance.onend = () => {
    if (playing === utterance) playing = null
  }
  utterance.onerror = event => {
    if (playing !== utterance) return
    playing = null
    if (event.error !== 'canceled' && event.error !== 'interrupted') {
      status('日语朗读失败。请检查浏览器或系统的日语语音设置。', true)
    }
  }
  speechSynthesis.speak(utterance)
}

function appendMessage(role, text, translation) {
  const scene = scenes[sceneId]
  const assistant = role === 'assistant'
  const article = makeElement('article', 'message ' + role)
  const avatar = makeElement('div', 'avatar', assistant ? scene.avatar : '我')
  avatar.setAttribute('aria-hidden', 'true')
  const body = makeElement('div', 'message-body')
  const meta = makeElement('div', 'message-meta')
  meta.append(makeElement('strong', '', assistant ? scene.partner : '你'))
  if (assistant && canSpeak) {
    const play = makeElement('button', 'play-button')
    play.type = 'button'
    play.title = '朗读这句话'
    play.setAttribute('aria-label', '朗读这句话')
    play.append(soundIcon())
    play.addEventListener('click', () => speak(text))
    meta.append(play)
  }
  const bubble = makeElement('div', 'bubble')
  const japanese = makeElement('p', 'japanese', text)
  japanese.lang = 'ja'
  bubble.append(japanese)
  if (translation) bubble.append(makeElement('p', 'translation', translation))
  body.append(meta, bubble)
  article.append(avatar, body)
  elements.messages.append(article)
  elements.messages.scrollTop = elements.messages.scrollHeight
  return article
}

function showCoaching(feedback, suggestions) {
  elements.feedback.replaceChildren()
  elements.feedback.hidden = !feedback
  if (feedback) {
    const original = makeElement('span', '', feedback.original)
    const correction = makeElement('span', '', feedback.correction)
    original.lang = correction.lang = 'ja'
    const originalLine = makeElement('p', '', '原句　')
    const correctionLine = makeElement('p', '', '建议　')
    originalLine.append(original)
    correctionLine.append(correction)
    elements.feedback.append(
      makeElement('strong', '', '表达纠正'),
      originalLine,
      correctionLine,
      makeElement('p', 'feedback-explanation', feedback.explanation),
    )
  }
  elements.suggestions.replaceChildren(...suggestions.map(text => {
    const button = makeElement('button', 'suggestion', text)
    button.type = 'button'
    button.lang = 'ja'
    button.addEventListener('click', () => {
      elements.message.value = text
      elements.message.focus()
      updateControls()
    })
    return button
  }))
}

function showPhrases(phrases) {
  elements.phrases.replaceChildren(...phrases.map(([japanese, translation]) => {
    const item = makeElement('li')
    const button = makeElement('button', 'phrase-button')
    const copy = makeElement('span', 'phrase-copy')
    const phrase = makeElement('strong', '', japanese)
    phrase.lang = 'ja'
    const play = makeElement('span', 'phrase-play')
    play.append(soundIcon())
    copy.append(phrase, makeElement('small', '', translation))
    button.type = 'button'
    button.disabled = !canSpeak
    button.append(copy, play)
    button.addEventListener('click', () => speak(japanese))
    item.append(button)
    return item
  }))
}

function resetScene(nextScene = sceneId) {
  cancelRecording()
  stopPlayback()
  sceneId = nextScene
  history = []
  const scene = scenes[sceneId]
  elements['scene-title'].textContent = scene.title
  elements['scene-description'].textContent = scene.description
  elements['partner-label'].textContent = '你与' + scene.partner
  elements.message.value = ''
  elements.messages.replaceChildren()
  for (const button of sceneButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.scenario === sceneId))
  }
  appendMessage('assistant', scene.opening, scene.translation)
  history.push({ role: 'assistant', text: scene.opening })
  showCoaching(null, scene.suggestions)
  showPhrases(scene.phrases)
  status(idleStatus())
  updateControls()
}

function sendMessage(text) {
  const message = text.trim()
  if (!message || recording) return
  if (message.length > maxLength) {
    status('这句话超过了 ' + maxLength + ' 个字符。请分成几句练习。', true)
    return
  }
  const result = practiceReply({
    scenario: sceneId,
    level: elements.level.value,
    history: history.slice(-10),
    message,
  })
  appendMessage('user', message)
  elements.message.value = ''
  history.push({ role: 'user', text: message }, { role: 'assistant', text: result.reply })
  appendMessage('assistant', result.reply, result.translation)
  showCoaching(result.feedback, result.suggestions)
  status(idleStatus())
  dailyReview.record(result.review, result.feedback)
  updateControls()
  if (autoplay) speak(result.reply)
}

const recognitionErrors = {
  'not-allowed': '麦克风权限未获允许。请在浏览器中允许访问麦克风，或改用文字输入。',
  'service-not-allowed': '浏览器未启用语音识别服务。请尝试桌面版 Chrome 或使用文字输入。',
  'audio-capture': '未找到可用的麦克风。请检查设备，或使用文字输入。',
  'no-speech': '没有听到日语。请靠近麦克风再试一次。',
  'network': '浏览器无法连接语音识别服务。请检查网络，或使用文字输入。',
  'language-not-supported': '当前浏览器的语音服务不支持日语。',
}

function startBrowserRecording() {
  let recognition
  try {
    recognition = new SpeechRecognition()
  } catch {
    status('无法初始化语音识别，请使用文字输入。', true)
    return
  }
  const session = { recognition, transcript: '', error: '', starting: true, stopping: false }
  recording = session
  recognition.lang = 'ja-JP'
  recognition.continuous = false
  recognition.interimResults = true
  recognition.onstart = () => {
    if (recording !== session) return
    session.starting = false
    status('正在听，请说日语。')
    updateControls()
  }
  recognition.onresult = event => {
    if (recording !== session) return
    const final = []
    const interim = []
    for (let index = 0; index < event.results.length; index += 1) {
      const result = event.results[index]
      const text = result[0].transcript.trim()
      if (text) (result.isFinal ? final : interim).push(text)
    }
    session.transcript = final.join(' ')
    const transcript = [...final, ...interim].join(' ')
    if (transcript) status('听到 · ' + transcript)
  }
  recognition.onerror = event => {
    if (recording !== session) return
    session.error = recognitionErrors[event.error] || '语音识别未完成。请重试或使用文字输入。'
    status(session.error, true)
  }
  recognition.onend = () => {
    if (recording !== session) return
    recording = null
    updateControls()
    if (session.transcript) {
      sendMessage(session.transcript)
    } else {
      status(session.error || recognitionErrors['no-speech'], true)
    }
  }
  status('正在启用麦克风…')
  updateControls()
  try {
    recognition.start()
  } catch {
    recording = null
    status('麦克风启动失败。请检查权限，或使用文字输入。', true)
    updateControls()
  }
}

function cancelRecording() {
  const session = recording
  recording = null
  session?.recognition.abort()
}

function stopRecording(session) {
  if (recording !== session || session.starting || session.stopping) return
  session.stopping = true
  status('正在识别这一句…')
  updateControls()
  session.recognition.stop()
}

elements.mic.addEventListener('click', () => {
  if (recording) {
    stopRecording(recording)
  } else if (canRecord) {
    stopPlayback()
    startBrowserRecording()
  }
})
elements['text-form'].addEventListener('submit', event => {
  event.preventDefault()
  sendMessage(elements.message.value)
})
elements.message.addEventListener('input', updateControls)
elements.autoplay.addEventListener('click', () => {
  autoplay = !autoplay
  if (!autoplay) stopPlayback()
  updateControls()
})
elements.reset.addEventListener('click', () => resetScene())
for (const button of sceneButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.scenario !== sceneId) resetScene(button.dataset.scenario)
  })
}

resetScene()
