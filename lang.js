const I18N = {
  ko: {
    "intro.title": "Hi, I'm just a curious animal in the IT world",
    "intro.desc": "Datadog에서 Sales Engineer로 고객의 기술 도입을 돕고 있습니다. 평소 무심코 지나쳤던 기술적 원리와 개념들을 깊이 공부해 정리하고 소개합니다!",
    "social.linkedin": "LinkedIn에서 소통하기",
    "social.velog": "Velog 아카이브 (64편)",
    "post1.title": "AI 추론이란 무엇인가?? (feat. Gemini 4와 Thinking Level)",
    "post1.hook": "AI는 왜 어떤 때는 1초 만에 답하고, 어떤 때는 한참을 고민할까요? 그 뒤에서 벌어지는 확률과 GPU의 이야기.",
    "post2.title": "AI Agent의 운영 관리는 일반 애플리케이션과 어떻게 다를까??",
    "post2.hook": "HTTP 200 OK. 에러 로그는 0건. 그런데 고객에게는 완전히 틀린 답이 나갔습니다.",
    "post3.title": "Application Instrumentation 이란??",
    "post4.title": "Software 개발에서 꼭 알아야하는 인프라 메트릭",
    "post4.hook": "CPU 100%와 OOM 킬러. 우리가 대시보드에서 무심코 넘겨보는 숫자 아래에는 수십억 개의 트랜지스터가 뛰고 있습니다.",
    "post5.title": "Istio 도입 후 503 connection refused 에러 트러블슈팅",
    "post6.title": "Pod와 Container의 차이",
    "post7.title": "Container의 격리된 환경의 의미",
    "post8.title": "Time_WAIT Socket 이란 ?",
    "ui.readmore": "더 읽어보기",
    "playbooks.label": "Playbooks & Kits (Upcoming)",
    "pb1.desc": "AI Agent의 Silent Failure를 검증하기 위한 OpenTelemetry GenAI 트레이싱 및 Evaluation 체크리스트 모음.",
    "pb2.desc": "Kubernetes, Istio, TCP 소켓, APM 현장에서 자주 만나는 장애 패턴을 재현과 함께 정리한 실전 노트.",
    "article.back": "← 전체 글 목록으로",
    "article.title": "AI 추론이란 무엇인가?? (feat. Gemini 4와 Thinking Level)"
  },
  en: {
    "intro.title": "Hi, I'm just a curious animal in the IT world",
    "intro.desc": "I work as a Sales Engineer at Datadog, helping customers adopt technology effectively. Here, I dig into technical principles and concepts that are easy to overlook and share what I learn!",
    "social.linkedin": "Connect on LinkedIn",
    "social.velog": "Velog Archive (64 posts)",
    "post1.title": "What is AI Inference?? (feat. Gemini 4 & Thinking Level)",
    "post1.hook": "Why does AI answer in a second sometimes, and pause to think the next? Inside the probabilities and GPU mechanics behind inference.",
    "post2.title": "How is AI Agent Operations Different from Traditional Apps??",
    "post2.hook": "HTTP 200 OK. Zero error logs. Yet the user got a completely wrong answer.",
    "post3.title": "What is Application Instrumentation??",
    "post4.title": "Essential Infrastructure Metrics Every Software Engineer Should Know",
    "post4.hook": "CPU at 100% and the OOM killer. Beneath the dashboard numbers we glance past, billions of transistors are racing.",
    "post5.title": "Troubleshooting 503 Connection Refused Errors After Adopting Istio",
    "post6.title": "Difference Between a Pod and a Container",
    "post7.title": "What Does Container Isolation Really Mean?",
    "post8.title": "What is a TIME_WAIT Socket?",
    "ui.readmore": "Read more",
    "playbooks.label": "Playbooks & Kits (Upcoming)",
    "pb1.desc": "OpenTelemetry GenAI tracing and Evaluation checklists designed to catch silent failures in production AI agents.",
    "pb2.desc": "Field notes covering recurring Kubernetes, Istio, TCP socket, and APM incident patterns with reproducible steps.",
    "article.back": "← Back to all writing",
    "article.title": "What is AI Inference?? (feat. Gemini 4 & Thinking Level)"
  },
  zh: {
    "intro.title": "Hi, I'm just a curious animal in the IT world",
    "intro.desc": "目前在 Datadog 担任 Sales Engineer，帮助客户顺利落地技术方案。在这里，我深入研究平时容易被忽略的技术原理与底层概念，并整理分享出来！",
    "social.linkedin": "在 LinkedIn 联系我",
    "social.velog": "Velog 归档（64篇）",
    "post1.title": "什么是 AI 推理（Inference）??（以 Gemini 4 与 Thinking Level 为例）",
    "post1.hook": "为什么 AI 有时一秒作答，有时却要停下来思考半天？揭开推理背后的概率分布与 GPU 机制。",
    "post2.title": "AI Agent 的运维管理与传统应用有何不同??",
    "post2.hook": "HTTP 200 OK，零错误日志，但用户拿到的却是一个完全错误的答案。",
    "post3.title": "什么是 Application Instrumentation（应用埋点/插桩）??",
    "post4.title": "软件工程师必须掌握的基础设施指标",
    "post4.hook": "CPU 100% 与 OOM Killer。在我们随手扫过的监控数字之下，数十亿颗晶体管正在高速运转。",
    "post5.title": "引入 Istio 后 503 connection refused 故障排查实录",
    "post6.title": "Pod 与 Container 的区别",
    "post7.title": "容器隔离环境的真正含义",
    "post8.title": "什么是 TIME_WAIT Socket？",
    "ui.readmore": "阅读全文",
    "playbooks.label": "Playbooks & Kits（筹备中）",
    "pb1.desc": "用于检测生产环境 AI Agent 静默失败的 OpenTelemetry GenAI 链路追踪与 Evaluation 检查清单。",
    "pb2.desc": "汇总 Kubernetes、Istio、TCP Socket 与 APM 现场高频故障模式及复现步骤的实战笔记。",
    "article.back": "← 返回文章列表",
    "article.title": "什么是 AI 推理（Inference）??（以 Gemini 4 与 Thinking Level 为例）"
  }
};

function applyLang(lang) {
  const safeLang = I18N[lang] ? lang : "ko";
  localStorage.setItem("jisu_lang", safeLang);
  document.documentElement.lang = safeLang === "zh" ? "zh-CN" : safeLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[safeLang][key]) {
      el.textContent = I18N[safeLang][key];
    }
  });

  document.querySelectorAll(".lang-content").forEach((block) => {
    block.classList.toggle("active", block.getAttribute("data-lang") === safeLang);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-set-lang") === safeLang);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("jisu_lang") || "ko";
  applyLang(saved);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });
});
