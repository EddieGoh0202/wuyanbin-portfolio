// 静态演示版：没有后端代理模型请求，统一按「未配置模型」处理。
export function llmStatus() {
  return { enabled: false, model: "", baseUrl: "" };
}

export async function chat() {
  return { ok: false, reason: "静态演示版未接入模型" };
}
