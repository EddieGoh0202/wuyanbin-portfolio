import { practiceReview } from "./practice-review.mjs"

const scenarios = {
  cafe: {
    role: "咖啡店店员",
    turns: [
      {
        reply: "いらっしゃいませ。ご注文はお決まりですか？",
        translation: "欢迎光临。您想好要点什么了吗？",
        accept: /コーヒー|ラテ|カプチーノ|紅茶|ミルクティー|抹茶|ジュース|お茶|カフェオレ|エスプレッソ/,
        suggestions: ["ホットコーヒーをください。", "アイスラテをお願いします。"],
        intermediate: "おすすめのドリンクは何ですか？",
      },
      {
        reply: "かしこまりました。サイズはどうなさいますか？",
        translation: "好的。您想要什么杯型？",
        accept: /サイズ|エス|エム|エル|小さ|大き|普通|レギュラー|トール|\b[sml]\b/i,
        suggestions: ["Mサイズでお願いします。", "小さいサイズをください。"],
        intermediate: "一番小さいサイズでお願いします。",
      },
      {
        reply: "店内でお召し上がりですか、お持ち帰りですか？",
        translation: "您是在店里喝，还是带走？",
        accept: /店内|ここで|持ち帰|テイクアウト|イートイン|このまま/,
        suggestions: ["店内でお願いします。", "持ち帰りでお願いします。"],
        intermediate: "持ち帰りにしていただけますか？",
      },
      {
        reply: "お会計はこちらです。お支払いはどうなさいますか？",
        translation: "请在这边结账。您想怎么支付？",
        accept: /カード|現金|電子マネー|支払|ペイ|クレジット/,
        suggestions: ["カードでお願いします。", "現金で払います。"],
        intermediate: "交通系ICカードで支払えますか？",
      },
      {
        reply: "ありがとうございました。どうぞ、よい一日を！",
        translation: "感谢光临，祝您今天愉快！",
        suggestions: ["ありがとうございます。"],
        intermediate: "ごちそうさまでした。また来ます。",
      },
    ],
  },
  travel: {
    role: "车站工作人员",
    turns: [
      {
        reply: "こんにちは。どちらまで行かれますか？",
        translation: "您好。您要去哪里？",
        accept: /東京|新宿|渋谷|浅草|大阪|京都|空港|駅|まで|行きた/,
        suggestions: ["東京駅まで行きたいです。", "新宿に行きたいです。"],
        intermediate: "浅草まで一番早く行ける方法を教えてください。",
      },
      {
        reply: "電車で行けます。切符は片道ですか、往復ですか？",
        translation: "可以坐电车去。您要买单程票还是往返票？",
        accept: /片道|往復|行きだけ|帰りも/,
        suggestions: ["片道でお願いします。", "往復の切符をください。"],
        intermediate: "今日は片道だけで大丈夫です。",
      },
      {
        reply: "切符はこちらです。ほかに何かお困りですか？",
        translation: "这是您的车票。还有什么需要帮助的吗？",
        accept: /ホーム|何番|乗り場|どこ|もうない|大丈夫|ありがとう/,
        suggestions: ["何番ホームですか？", "ありがとうございます。"],
        intermediate: "何番ホームから乗ればいいですか？",
      },
      {
        reply: "お気をつけて！",
        translation: "路上小心！",
        suggestions: ["わかりました。ありがとうございます。"],
        intermediate: "助かりました。ありがとうございます。",
      },
    ],
  },
  intro: {
    role: "刚认识的日语会话伙伴",
    turns: [
      {
        reply: "はじめまして。お名前は何ですか？",
        translation: "初次见面。你叫什么名字？",
        accept: /です|申します|いいます|言います|名前は|^(?!こんにちは|はじめまして|こんばんは|わかりません|分かりません)[\p{Script=Han}\p{Script=Katakana}a-zA-Z]{1,15}[。！!]?$/u,
        suggestions: ["私はリンです。", "リンといいます。"],
        intermediate: "はじめまして、リンと申します。",
      },
      {
        reply: "よろしくお願いします。ご出身はどちらですか？",
        translation: "请多关照。你是哪里人？",
        accept: /出身|から来|中国|日本|韓国|台湾|北京|上海|広州|東京|大阪|香港/,
        suggestions: ["中国出身です。", "上海から来ました。"],
        intermediate: "上海で生まれて、北京で育ちました。",
      },
      {
        reply: "そうなんですね。休みの日は何をしますか？",
        translation: "原来是这样。休息的时候你一般做什么？",
        accept: /好き|趣味|読|見|観|聴|聞|料理|食べ|ゲーム|運動|旅行|散歩|寝|します|行きます/,
        suggestions: ["映画を見ます。", "休みの日は本を読みます。"],
        intermediate: "時間があるときは映画を見たり、散歩したりします。",
      },
      {
        reply: "いいですね。お話できて楽しかったです。また話しましょう！",
        translation: "真不错。跟你聊天很开心，我们下次再聊吧！",
        suggestions: ["こちらこそ、ありがとうございます。"],
        intermediate: "こちらこそ楽しかったです。またお話ししましょう。",
      },
    ],
  },
}

const corrections = [
  [/くださいでした|くださいです/, "ください", "「ください」已经是礼貌的请求表达，后面不用加「です」。"],
  [/(駅|空港|新宿|渋谷|大阪|東京|京都)を行きたい/, "$1に行きたい", "用「に」标记想去的地点，也可以用「へ」。"],
  [/中国から出身です/, "中国出身です", "表示来自哪里时可用「中国出身です」或「中国から来ました」。"],
]

function createFeedback(message) {
  for (const [pattern, replacement, explanation] of corrections) {
    const match = message.match(pattern)
    if (!match) continue
    return { original: match[0], correction: match[0].replace(pattern, replacement), explanation }
  }
  return null
}

function turnResult(turn, level, feedback, preface = {}) {
  const suggestions = level === "intermediate"
    ? [turn.intermediate, ...turn.suggestions.slice(0, 1)]
    : turn.suggestions
  return {
    reply: (preface.reply ?? "") + turn.reply,
    translation: (preface.translation ?? "") + turn.translation,
    feedback,
    suggestions,
  }
}

export function practiceReply({ scenario, level, history, message }) {
  const result = playScenario({ scenario, level, history, message })
  return { ...result, review: practiceReview(scenario, message, result.reply, result.feedback) }
}

function playScenario({ scenario, level, history, message }) {
  const { turns } = scenarios[scenario]
  const previous = history.findLast(entry => entry.role === "assistant")
  const activeIndex = Math.max(0, turns.findIndex(turn => previous?.text.endsWith(turn.reply)))
  const active = turns[activeIndex]
  const normalized = message.normalize("NFKC").replace(/\s/g, "")
  const feedback = createFeedback(message)

  if (/聞こえ|もう一度|ゆっくり|分かりません|わかりません|どういう意味/.test(normalized)) {
    return turnResult(active, level, feedback, {
      reply: "もちろんです。もう一度お伝えしますね。",
      translation: "当然可以。我再说一遍。",
    })
  }
  if (scenario === "cafe" && activeIndex === 0 && /おすすめ|何が人気/.test(normalized)) {
    return turnResult(active, level, feedback, {
      reply: "カフェラテが人気ですよ。",
      translation: "拿铁很受欢迎。",
    })
  }
  if (scenario === "travel" && activeIndex === 2 && active.accept.test(normalized)) {
    const wantsPlatform = /ホーム|何番|乗り場|どこ/.test(normalized)
    return turnResult(turns.at(-1), level, feedback, wantsPlatform
      ? { reply: "乗り場は二番ホームです。", translation: "请到二号站台乘车。" }
      : { reply: "どういたしまして。", translation: "不客气。" })
  }
  if (!active.accept) {
    return turnResult(turns[0], level, feedback, {
      reply: "では、もう一度練習してみましょう。",
      translation: "那我们再练习一次吧。",
    })
  }
  if (active.accept.test(normalized)) {
    return turnResult(turns[activeIndex + 1], level, feedback)
  }
  return turnResult(active, level, feedback, {
    reply: "すみません、もう少し詳しく教えていただけますか？",
    translation: "请问能再具体说一点吗？",
  })
}
