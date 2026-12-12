"use strict";

const root = document.documentElement;
const base = new URL(".", document.currentScript.src);
const asset = path => new URL(path, base).href;
const byId = id => document.getElementById(id);
const modal = byId("project-modal");
const nav = byId("navigation");
const msg = {
  en: {
    about: "About", projects: "Projects", publications: "Publications", education: "Education",
    contact: "Contact", cv: "View CV", email: "Email", selected: "Selected projects", top: "Back to top",
    skip: "Skip to content", dark: "Use dark mode", light: "Use light mode", menu: "Menu",
    layout: "Project layout", grid: "Grid view", list: "List view", close: "Close project",
    paper: "Read paper", copy: "Copy email address", copied: "Copied", copyManually: "Select the address to copy it",
    invitation: "I welcome questions about my projects and ideas for research collaborations.",
    landscape: "The Edinburgh skyline seen from Calton Hill", projectLink: "Project link"
  },
  zh: {
    about: "关于我", projects: "项目", publications: "论文", education: "教育经历",
    contact: "联系", cv: "查看简历", email: "邮件", selected: "精选项目", top: "返回顶部",
    skip: "跳至正文", dark: "切换到深色模式", light: "切换到浅色模式", menu: "菜单",
    layout: "项目布局", grid: "网格视图", list: "列表视图", close: "关闭项目详情",
    paper: "阅读论文", copy: "复制邮箱地址", copied: "已复制", copyManually: "请选中邮箱地址后复制",
    invitation: "如果你对这些项目有疑问，或有研究合作的想法，欢迎给我写信。",
    landscape: "从卡尔顿山眺望爱丁堡", projectLink: "项目链接"
  }
};

function preference(key, value) {
  try {
    if (value !== undefined) localStorage.setItem("hz-" + key, value);
    return localStorage.getItem("hz-" + key);
  } catch {
    return null;
  }
}

let language = preference("lang") === "zh" ? "zh" : "en";
const text = key => msg[language][key];

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function external(label, href, className) {
  const link = element("a", className, label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function hint(button, label) {
  button.title = label;
  button.setAttribute("aria-label", label);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  const toggle = byId("theme");
  toggle.querySelector("use").setAttribute("href", dark ? "#sun" : "#moon");
  hint(toggle, text(dark ? "light" : "dark"));
}

function setView(view) {
  byId("project-list").classList.toggle("list", view === "list");
  document.querySelectorAll("[data-view]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  });
}

function showLandscape() {
  const landscape = byId("landscape");
  landscape.src = asset("assets/edinburgh.webp");
  landscape.hidden = false;
  byId("portrait").hidden = true;
}

byId("portrait").addEventListener("error", showLandscape);

function renderBio() {
  const english = language === "en";
  byId("primary-name").textContent = english ? profile.name : profile.chineseName;
  byId("alt-name").textContent = english ? profile.chineseName : profile.name;
  byId("alt-name").lang = english ? "zh-CN" : "en";
  byId("intro-text").textContent = profile.introduction[language];
  const bio = byId("bio-text");
  bio.textContent = profile.background[language];
  // Link school names wherever they occur in the biographical text.
  for (const school of education) {
    const name = school.school[language];
    const part = Array.from(bio.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.data.includes(name));
    if (!part) continue;
    const start = part.data.indexOf(name);
    part.replaceWith(part.data.slice(0, start), external(name, school.link), part.data.slice(start + name.length));
  }
  const landscape = byId("landscape");
  const portrait = byId("portrait");
  landscape.alt = text("landscape");
  portrait.alt = profile.name;
  if (!profile.portrait || (portrait.complete && !portrait.naturalWidth && portrait.src === asset(profile.portrait))) {
    showLandscape();
  } else if (portrait.src !== asset(profile.portrait)) {
    portrait.src = asset(profile.portrait);
  }
  byId("cv").href = asset(profile.cv);
  byId("github-link").href = profile.github;
  byId("email-link").href = byId("address").href = "mailto:" + profile.email;
  byId("address").textContent = profile.email;
  byId("copyright").textContent = "© " + new Date().getFullYear() + " " + profile.name;
}

function showProject(project) {
  byId("detail-heading").textContent = project.title;
  byId("detail-image").src = asset(project.image);
  const body = byId("details");
  body.replaceChildren(element("p", "tools", project.tools.join("  ·  ")));
  project.detail[language].forEach(paragraph => body.append(element("p", "", paragraph)));
  if (project.link) body.append(external(project.linkLabel?.[language] || text("projectLink"), project.link));
  modal.showModal();
  modal.scrollTop = 0;
}

function projectButton(project) {
  const button = element("button", "project");
  button.setAttribute("aria-haspopup", "dialog");
  const image = element("img");
  image.src = asset(project.image);
  image.alt = "";
  const cover = element("span", "cover");
  cover.append(image);
  const caption = element("span", "project-caption");
  const title = element("span", "project-title", project.title);
  title.insertAdjacentHTML("beforeend", '<svg aria-hidden="true"><use href="#plus"/></svg>');
  caption.append(title, element("span", "summary", project.summary[language]));
  button.append(cover, caption);
  button.addEventListener("click", () => showProject(project));
  return button;
}

function publication(paper) {
  const entry = element("article", "paper");
  const link = "https://doi.org/" + paper.doi;
  const heading = element("h3");
  heading.append(external(paper.title, link));
  const byline = element("p", "byline", [paper.authors, paper.venue, paper.year].join("  ·  "));
  const controls = element("div", "paper-controls");
  const citation = element("details");
  citation.append(element("summary", "", "BibTeX"), element("pre", "", paper.bibtex));
  controls.append(external(text("paper"), link, "paper-link"), citation);
  entry.append(heading, byline, element("p", "", paper.summary[language]), controls);
  return entry;
}

function schoolEntry(item) {
  const row = element("article", "school");
  const program = element("div");
  const title = element("h3");
  title.append(external(item.school[language], item.link));
  program.append(title, element("p", "", item.degree[language]));
  const place = element("div", "place");
  place.append(element("span", "", item.dates), element("p", "", item.location[language]));
  row.append(program, place);
  return row;
}

function render() {
  root.lang = language === "en" ? "en" : "zh-CN";
  document.title = language === "en" ? profile.name + " · AI Research" : profile.chineseName + " · 人工智能研究";
  byId("language").textContent = language === "en" ? "中文" : "EN";
  byId("language").lang = language === "en" ? "zh-CN" : "en";
  byId("feedback").textContent = "";
  document.querySelectorAll("[data-label]").forEach(node => node.textContent = text(node.dataset.label));
  document.querySelectorAll("[data-hint]").forEach(node => hint(node, text(node.dataset.hint)));
  setTheme(root.dataset.theme || "light");
  renderBio();
  byId("project-list").replaceChildren(...projects.map(projectButton));
  byId("papers").replaceChildren(...publications.map(publication));
  byId("schools").replaceChildren(...education.map(schoolEntry));
  updateNavigation();
}

function menu(open) {
  nav.classList.toggle("open", open);
  byId("menu-button").setAttribute("aria-expanded", String(open));
  byId("menu-button").querySelector("use").setAttribute("href", open ? "#close" : "#menu");
}

function updateNavigation() {
  const sections = Array.from(document.querySelectorAll("main section"));
  let active = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .32).pop();
  if (window.scrollY + innerHeight >= root.scrollHeight - 2) {
    const requested = sections.find(section => "#" + section.id === location.hash);
    active = requested && requested.getBoundingClientRect().top >= 0 ? requested : sections.at(-1);
  }
  for (const link of nav.children) {
    if (link.hash === "#" + active?.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

byId("theme").addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  preference("theme", root.dataset.theme);
});
byId("language").addEventListener("click", () => {
  language = language === "en" ? "zh" : "en";
  preference("lang", language);
  render();
});
document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    setView(button.dataset.view);
    preference("view", button.dataset.view);
  });
});
byId("menu-button").addEventListener("click", () => menu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (nav.classList.contains("open") && !event.target.closest("#menu-button")) menu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    menu(false);
    byId("menu-button").focus();
  }
});
modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  const bounds = modal.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) modal.close();
});

let feedbackTimer;
byId("copy-email").addEventListener("click", async () => {
  clearTimeout(feedbackTimer);
  try {
    await navigator.clipboard.writeText(profile.email);
    byId("feedback").textContent = text("copied");
  } catch {
    byId("feedback").textContent = text("copyManually");
  }
  feedbackTimer = setTimeout(() => byId("feedback").textContent = "", 3200);
});
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", updateNavigation);
setView(preference("view") || "grid");
render();
