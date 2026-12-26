const translations = {
  "en": {
    "metaDescription": "Zihang Li’s personal website. Creator of VOLK-ML, an interactive platform for understanding AI and learning to work with it.",
    "backTop": "Back to top",
    "mainNav": "Main navigation",
    "languageSelector": "Language selector",
    "navVolk": "VOLK-ML",
    "navProjects": "Projects",
    "navExperience": "Experience",
    "greeting": "Hi, I’m Zihang Li, a University of Zurich graduate working on human–AI interaction.",
    "featuredNumber": "01 / CURRENT PROJECT",
    "volkFull": "Vivid Online Learning Kit for Machine Learning",
    "volkTitle": "Learn AI by <em>exploring it.</em>",
    "volkCopy": "I’m building VOLK-ML so that people can understand how AI works and learn to collaborate with it. Instead of only reading explanations, learners make predictions, change conditions, compare results, and build tools of their own.",
    "openVolk": "Explore VOLK-ML",
    "volkSource": "View source",
    "museumTitle": "Museum",
    "museumCopy": "Interactive exhibits introduce the mechanisms, capabilities and limits of AI through concrete examples.",
    "exploreTitle": "Explore",
    "exploreCopy": "Run controlled experiments with machine learning models, change one variable, and examine the evidence.",
    "buildTitle": "Build",
    "buildCopy": "Create AI assistants and workflows, connect data and tools, and turn discoveries into practical projects.",
    "experienceNumber": "03 / ACADEMIC & RESEARCH EXPERIENCE",
    "experienceTitle": "From language to <em>intelligent systems.</em>",
    "experienceCopy": "My background connects linguistics, machine learning, and human-centred AI.",
    "maTitle": "MA Digital Linguistics · University of Zurich",
    "maDescription": "Completed my master’s in 2026, focusing on computational linguistics, multimodal learning, and information retrieval.",
    "cirTitle": "Composed Image Retrieval Research",
    "cirDescription": "Studied how synthetic query rewriting and training–evaluation style alignment affect retrieval, alongside controlled ablations of instance-aware contrastive learning.",
    "baTitle": "BA English Literature · Minzu University of China",
    "baDescription": "Training in language and the humanities shaped my attention to context, meaning, and people.",
    "projectsNumber": "02 / OTHER PROJECTS",
    "projectsTitle": "Other <em>research and projects.</em>",
    "allProjects": "View all projects",
    "cirLabel": "01 / MULTIMODAL RETRIEVAL",
    "projectCir": "Controlled experiments on intent-aware synthetic rewriting, query style, and cross-dataset transfer in composed image retrieval.",
    "thesis": "Thesis",
    "code": "Code",
    "ragLabel": "02 / RAG & FULL-STACK AI · LIVE DEMO ↗",
    "projectRag": "An end-to-end RAG prototype spanning web collection, retrieval, reranking, FastAPI, and React",
    "ragAria": "Open the UZH-RAG live demo",
    "contactNumber": "04 / GET IN TOUCH",
    "contactTitle": "Interested in learning, AI systems,<br />or <em>human–AI interaction?</em>",
    "backToTop": "BACK TO TOP ↑"
  },
  "zh": {
    "metaDescription": "Zihang Li的个人主页。VOLK-ML 创作者，探索如何通过互动学习理解 AI 并学会与 AI 协作。",
    "backTop": "回到顶部",
    "mainNav": "主导航",
    "languageSelector": "语言选择",
    "navVolk": "VOLK-ML",
    "navProjects": "其他项目",
    "navExperience": "经历",
    "greeting": "你好，我是Zihang Li，毕业于苏黎世大学，目前关注人机交互。",
    "featuredNumber": "01 / 当前项目",
    "volkFull": "Vivid Online Learning Kit for Machine Learning",
    "volkTitle": "在<em>探索</em>中理解 AI。",
    "volkCopy": "我正在开发 VOLK-ML，希望让人们理解 AI 的工作原理，学会与 AI 协作。学习者不只是阅读解释，还能自己提出预测、改变条件、比较结果，并构建自己的工具。",
    "openVolk": "体验 VOLK-ML",
    "volkSource": "查看源码",
    "museumTitle": "Museum · 博物馆",
    "museumCopy": "通过具体案例与互动展品，理解 AI 的机制、能力与局限。",
    "exploreTitle": "Explore · 探索",
    "exploreCopy": "用机器学习模型开展对照实验，改变一个变量，观察并分析证据。",
    "buildTitle": "Build · 构建",
    "buildCopy": "构建 AI 助手与工作流，连接数据与工具，将发现转化为实践项目。",
    "experienceNumber": "03 / 学术与研究经历",
    "experienceTitle": "从语言出发，走向<em>智能系统。</em>",
    "experienceCopy": "我的学习与研究背景连接语言学、机器学习和以人为中心的 AI。",
    "maTitle": "数字语言学硕士 · 苏黎世大学",
    "maDescription": "2026 年完成硕士学位，主要学习计算语言学、多模态学习和信息检索。",
    "cirTitle": "组合图像检索研究",
    "cirDescription": "研究合成查询改写及训练与评估文本风格的一致性对检索的影响，并对实例感知对比学习开展受控消融实验。",
    "baTitle": "英语文学学士 · 中央民族大学",
    "baDescription": "语言与人文训练塑造了我对语境、意义和人的关注。",
    "projectsNumber": "02 / 其他项目",
    "projectsTitle": "其他<em>研究与项目。</em>",
    "allProjects": "查看全部项目",
    "cirLabel": "01 / 多模态检索",
    "projectCir": "通过受控实验分析组合图像检索中的意图感知合成改写、查询风格和跨数据集迁移。",
    "thesis": "论文",
    "code": "源码",
    "ragLabel": "02 / 检索增强生成与全栈 AI · 在线演示 ↗",
    "projectRag": "从网页采集、检索与重排到 FastAPI + React 前端的完整 RAG 原型",
    "ragAria": "打开 UZH-RAG 在线演示",
    "contactNumber": "04 / 保持联系",
    "contactTitle": "对学习、AI 系统或<br /><em>人机交互</em>感兴趣？",
    "backToTop": "回到顶部 ↑"
  }
};

function setLanguage(language, persist = true) {
  const lang = translations[language] ? language : "en";
  const strings = translations[lang];

  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = strings[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = strings[element.dataset.i18nHtml];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", strings[element.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", strings[element.dataset.i18nContent]);
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (persist) localStorage.setItem("portfolio-language", lang);
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

const savedLanguage = localStorage.getItem("portfolio-language");
const systemLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
const systemLanguage = systemLanguages.some((language) =>
  language.toLowerCase().startsWith("zh")
) ? "zh" : "en";

setLanguage(savedLanguage || systemLanguage, false);
