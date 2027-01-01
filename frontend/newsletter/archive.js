const {lang,translate} = window.siteLocale;
const topics = [
  { id: "opensource", name: "오픈소스·오픈모델 동향과 실전 적용", short: "오픈소스·오픈모델" },
  { id: "ai", name: "AI 시장 환경 분석", short: "AI 시장" },
  { id: "capital", name: "자본 흐름과 거시환경", short: "자본 흐름" },
  { id: "business", name: "국내외 비즈니스 성공과 실패모델 분석", short: "비즈니스 모델" }
];

const byId = (id) => document.getElementById(id);
const [latestGrid, filters, search, month, sort, topicFilters, reset, status, results, range] =
  ["latest-grid", "filters", "search", "month", "sort", "topic-filters", "reset-filters", "status", "results", "archive-range"].map(byId);
let catalog = [];
let activeTopic = "";
let page = 1;
const size = 10;
function paginate(count) {
  const pages = Math.max(1, Math.ceil(count / size));
  page = Math.min(page, pages);
  const nav = byId("pagination");
  nav.replaceChildren();
  nav.hidden = pages === 1;
  if (nav.hidden) return;
  function add(n, label) {
    const link = element("a", label || String(n));
    const params = filterParams();
    if (n > 1) params.set("page", n);
    else params.delete("page");
    link.href = "?" + params + "#archive";
    if (page === n) link.setAttribute("aria-current","page");
    nav.append(link);
  }
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  if (page > 1) add(page - 1, "‹");
  for(let n=start;n<=Math.min(start+4,pages);n++) add(n);
  if (page < pages) add(page + 1, "›");
}
let months = [];

function element(tag, value, css) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (css) node.className = css;
  return node;
}

function dateLabel(date) {
  return date.replaceAll("-", ".");
}

function monthLabel(date) {
  const [year, value] = date.split("-");
  return new Intl.DateTimeFormat(lang,{year:"numeric",month:"long"}).format(new Date(+year,+value-1,1));
}

function time(date, css) {
  const node = element("time", dateLabel(date), css);
  node.dateTime = date;
  return node;
}

function topicFor(id) { return topics.find((topic) => topic.id === id); }

function entryLink(entry, css, from = "") {
  const anchor = element("a", "", css);
  const url = new URL(`./letters/${entry.id}.html`, location.href);
  if (from) url.searchParams.set("from", from);
  if(entry.koOnly) anchor.setAttribute("data-local","");
  anchor.dataset.edition = entry.id;
  anchor.href = url;
  anchor.dataset.topic = entry.topic;
  return anchor;
}

function renderLatest() {
  const cards = catalog.slice(0, 1).map((entry) => {
    const topic = topicFor(entry.topic);
    const link = entryLink(entry, "latest-card", filterParams().toString());
    link.append(
      element("span", topic.name, "topic-label"),
      element("h3", entry.title, "latest-title"),
      element("p", entry.summary, "latest-summary"),
      time(entry.date, "latest-date")
    );
    return link;
  });
  latestGrid.replaceChildren(...cards);
  latestGrid.closest("section").hidden = !cards.length;
}

function readFilters() {
  const params = new URLSearchParams(location.search);
  page = Math.max(1, Math.floor(Number(params.get("page"))) || 1);
  search.value = (params.get("q") || "").slice(0, 120);
  activeTopic = topicFor(params.get("topic"))?.id || "";
  month.value = months.includes(params.get("month")) ? params.get("month") : "";
  sort.value = params.get("sort") === "oldest" ? "oldest" : "newest";
}

function filterParams() {
  const params = new URLSearchParams();
  if (search.value.trim()) params.set("q", search.value.trim());
  if (activeTopic) params.set("topic", activeTopic);
  if (month.value) params.set("month", month.value);
  if (sort.value === "oldest") params.set("sort", "oldest");
  if (page > 1) params.set("page",page);
  return params;
}

function updateFilters() {
  page = 1;
  const url = new URL(location.href);
  url.search = filterParams().toString();
  if (url.href !== location.href) history.replaceState(null, "", url);
  render();
}

function render() {
  const tokens = search.value.normalize("NFKC").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const selectedMonth = month.value;
  const filtered = catalog.filter((edition) =>
    (!activeTopic || edition.topic === activeTopic) &&
    (!selectedMonth || edition.date.startsWith(selectedMonth)) &&
    tokens.every((token) => edition.searchable.includes(token))
  );
  if (sort.value === "oldest") filtered.sort((a, b) => a.date.localeCompare(b.date));
  paginate(filtered.length);
  const params = filterParams();
  const returnQuery = params.toString();
  for (const button of topicFilters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeTopic));
  }
  reset.hidden = !returnQuery;
  status.textContent = `${filtered.length}편`;

  const groups = new Map();
  for (const entry of filtered.slice((page-1)*size,page*size)) {
    const yearMonth = entry.date.slice(0, 7);
    if (!groups.has(yearMonth)) groups.set(yearMonth, []);
    groups.get(yearMonth).push(entry);
  }
  const sections = Array.from(groups, ([yearMonth, entries]) => {
    const group = element("section", "", "month-group");
    const heading = element("h3", monthLabel(yearMonth), "month-title");
    const list = element("ul", "", "edition-list");
    for (const entry of entries) {
      const row = element("li");
      const anchor = entryLink(entry, "archive-link", returnQuery || "archive");
      const meta = element("div", "", "row-meta");
      meta.append(time(entry.date), element("span", topicFor(entry.topic).short, "topic-label"));
      const copy = element("div");
      const title = element("h4", entry.title);
      if (entry.variant) title.append(element("span", entry.variant, "edition-variant"));
      copy.append(title);
      if (entry.summary) copy.append(element("p", entry.summary));
      anchor.append(meta, copy);
      row.append(anchor);
      list.append(row);
    }
    group.append(heading, list);
    return group;
  });
  if (!sections.length) {
    const empty = element("div", "", "empty");
    empty.append(element("p", catalog.length ? "검색 조건에 맞는 레터가 없습니다." : "등록된 레터가 없습니다."));
    sections.push(empty);
  }
  results.replaceChildren(...sections);
}

async function init() {
  const response = await fetch("./data/catalog.json", { cache: "no-cache" });
  if (!response.ok) throw new Error("Catalog unavailable");
  const data = await response.json();
  if (data.schemaVersion !== 1) throw new Error("Unknown catalog version");
  catalog = data.editions
    .filter((entry) => topicFor(entry.topic))
    .map((entry) => ({
      ...entry,
      title: entry.translations?.[lang]?.title || translate(entry.title),
      summary: entry.translations?.[lang]?.summary || translate(entry.summary),
      searchable: [entry.title, entry.summary, topicFor(entry.topic).name, entry.date, entry.searchText, translate(entry.title), translate(entry.summary), translate(topicFor(entry.topic).name), entry.translations?.[lang]?.searchText]
        .join(" ").normalize("NFKC").toLowerCase()
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
  months = [...new Set(catalog.map((entry) => entry.date.slice(0, 7)))];
  for (const value of months) {
    const option = element("option", monthLabel(value));
    option.value = value;
    month.append(option);
  }
  for (const topic of [{ id: "", short: "전체 주제" }, ...topics]) {
    const button = element("button", topic.short);
    button.type = "button";
    button.dataset.filter = topic.id;
    button.addEventListener("click", () => {
      activeTopic = topic.id;
      updateFilters();
    });
    topicFilters.append(button);
  }
  if (catalog.length) {
    const first = dateLabel(catalog.at(-1).date);
    const last = dateLabel(catalog[0].date);
    range.textContent = first === last ? first : `${first}–${last}`;
  }
  filters.addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", updateFilters);
  month.addEventListener("change", updateFilters);
  sort.addEventListener("change", updateFilters);
  reset.addEventListener("click", () => {
    filters.reset();
    activeTopic = "";
    updateFilters();
    search.focus();
  });
  window.addEventListener("popstate", () => {
    readFilters();
    render();
  });
  readFilters();
  renderLatest();
  render();
  filters.hidden = !catalog.length;
  showEdition();
  if (location.hash === "#archive") byId("archive").scrollIntoView();
}

init().catch(() => {
  status.textContent = "발행 목록을 불러오지 못했습니다.";
  const retry = element("button", "다시 불러오기", "text-button");
  retry.type = "button";
  retry.addEventListener("click", () => location.reload());
  results.replaceChildren(retry);
});

const stage = byId("post-stage");
const latestSection = latestGrid.closest("section");
const archiveSection = byId("archive");
const archiveTitle = document.title;
let pending;

async function showEdition() {
  pending?.abort();
  const entry = catalog.find(item => location.hash === "#post-" + item.id);
  stage.hidden = !entry;
  latestSection.hidden = Boolean(entry) || !catalog.length;
  archiveSection.hidden = Boolean(entry);
  stage.replaceChildren();
  if (!entry) {
    document.title = archiveTitle;
    if (location.hash === "#archive") archiveSection.scrollIntoView();
    return;
  }
  const request = new AbortController();
  pending = request;
  document.querySelector("title").toggleAttribute("data-local", !!entry.koOnly);
  document.title = entry.title + " — 뉴스레터";
  stage.append(element("p", "본문을 불러오는 중입니다."));
  const url = new URL("./letters/" + entry.id + ".html", location.href);
  try {
    const response = await fetch(url, {signal: request.signal});
    if (!response.ok) throw new Error("Unavailable edition");
    const doc = new DOMParser().parseFromString(await response.text(), "text/html");
    const article = doc.querySelector("article[data-letter]");
    if (!article) throw new Error("Missing article");
    if (request.signal.aborted) return;
    for (const link of article.querySelectorAll("[data-back]")) link.href = "#archive";
    window.siteLocale.prepare?.(article);
    stage.replaceChildren(article);
    article.querySelector(".post-title")?.focus({preventScroll:true});
    stage.scrollIntoView();
  } catch (error) {
    if (request.signal.aborted) return;
    const direct = element("a", "게시글 직접 열기");
    direct.href = url.href;
    const back = element("a", "목록으로 돌아가기");
    back.href = "#archive";
    stage.replaceChildren(direct, " · ", back);
  }
}

window.addEventListener("hashchange", showEdition);
