import { answer } from "./src/answer.mjs";
import { search, modules, allDocs } from "./src/kb.mjs";
import { summarize, SAMPLE_TRANSCRIPT } from "./src/meeting.mjs";
import { PRODUCT } from "./src/persona.mjs";
import { GUIDE, GUIDE_INTRO } from "./src/persona.mjs";
import { chapters, features } from "./src/curriculum.mjs";
import { guidesForCites } from "./src/guide-links.mjs";

/* 把服务端的 /api/* 就地实现一遍。浏览器里跑，没有 Node，也不发网络请求。 */

const sessions = new Map();
function session(id) {
  const key = String(id || "default").slice(0, 64);
  if (!sessions.has(key)) sessions.set(key, { steps: [], qa: [] });
  return sessions.get(key);
}

const reply = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });

function sessionMarkdown(s) {
  const L = ["# " + PRODUCT + " 培训记录", "", "## 讲解进度（" + s.steps.length + "/" + chapters.length + "）", ""];
  for (const c of chapters) L.push("- [" + (s.steps.includes(c.key) ? "x" : " ") + "] " + c.title);
  L.push("", "## 问答记录（" + s.qa.length + " 条）", "");
  s.qa.forEach((x, i) => {
    L.push("### Q" + (i + 1) + ". " + x.q, "", x.a, "", "> 置信度：" + (x.confidence === "high" ? "资料覆盖" : "资料未覆盖") + "｜依据：" + (x.cites.join("、") || "无"), "");
  });
  return L.join("\n");
}

async function route(pathname, query, body) {
  if (pathname === "/api/status") {
    return reply({ product: PRODUCT, llm: { enabled: false, model: "" }, docs: allDocs().length, static: true });
  }
  if (pathname === "/api/guide") {
    return reply({ intro: GUIDE_INTRO, steps: GUIDE, chapters, features });
  }
  if (pathname === "/api/modules") return reply(modules());
  if (pathname === "/api/search") return reply(search(query.get("q") || "", 5));
  if (pathname === "/api/meeting/sample") return reply({ text: SAMPLE_TRANSCRIPT });

  if (pathname === "/api/ask") {
    const q = String(body.question || "").trim().slice(0, 500);
    if (!q) return reply({ error: "问题不能为空" }, 400);
    const r = await answer({ question: q, history: Array.isArray(body.history) ? body.history : [] });
    const s = session(body.sessionId);
    s.qa.push({ q, a: r.text, confidence: r.confidence, cites: (r.cites || []).map((c) => c.title) });
    return reply({
      text: r.text,
      mode: r.mode,
      note: r.note || "",
      confidence: r.confidence,
      cites: (r.cites || []).map(({ id, module, title, score }) => ({ id, module, title, score })),
      guides: guidesForCites(r.cites || [], q)
    });
  }

  if (pathname === "/api/guide/progress") {
    if (!chapters.some((c) => c.key === body?.key)) return reply({ error: "无效的讲解章节" }, 400);
    const s = session(body.sessionId);
    if (body.key && !s.steps.includes(body.key)) s.steps.push(String(body.key));
    return reply({ steps: s.steps });
  }

  if (pathname === "/api/session/export") {
    return reply({ markdown: sessionMarkdown(session(body.sessionId)), file: "（静态演示版仅在页面上展示，不写文件）" });
  }

  if (pathname === "/api/meeting") {
    const text = String(body.transcript || "").trim();
    if (text.length < 10) return reply({ error: "会议内容太短" }, 400);
    const r = await summarize(text);
    return reply({ ...r, file: "（静态演示版仅在页面上展示，不写文件）" });
  }

  if (pathname.startsWith("/api/voice/")) {
    return reply({ error: "静态演示版没有本地语音模型，讲解使用浏览器音色", ready: false }, 200);
  }

  return reply({ error: "not found" }, 404);
}

const nativeFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input.url;
  const parsed = new URL(url, location.href);
  if (!parsed.pathname.startsWith("/api/")) return nativeFetch(input, init);

  let body = {};
  if (init?.body) {
    try {
      body = JSON.parse(init.body);
    } catch {
      return reply({ error: "JSON 格式错误" }, 400);
    }
  }
  try {
    return await route(parsed.pathname, parsed.searchParams, body);
  } catch (e) {
    return reply({ error: e.message || "服务异常" }, 500);
  }
};

document.documentElement.dataset.demo = "static";
