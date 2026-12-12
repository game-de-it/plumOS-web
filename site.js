const siteRoot = new URL(".", document.currentScript.src);
const repoRoot = "https://github.com/game-de-it/";
const language = document.documentElement.lang;
const page = document.body.dataset.page;
const pagePaths = { home: "", devices: "devices/", repositories: "repositories/" };
const otherLanguage = language === "en" ? "ja" : "en";
const rufusLink = '<a href="https://rufus.ie/en/">Rufus</a>';
const imagerLink = '<a href="https://www.raspberrypi.com/documentation/computers/imager.html">Raspberry Pi Imager</a>';

const copy = {
  en: {
    latest: "Latest releases",
    home: "Home", devices: "Device catalog", repositories: "Repository index",
    skip: "Skip to content", navigation: "Main navigation", categories: "Project categories",
    homeHeading: "Firmware for handhelds<br>and music players", photoCaption: "Running on hardware",
    handhelds: "Gaming handhelds", music: "Music players", related: "Related projects",
    resources: "Handheld resources", resourceTypes: "Device files and source code", archive: "Legacy plumOS",
    archiveNote: "Support and updates have ended for these projects.",
    originalLogoCredit: "Original plum logo by JL",
    browseDevices: "Browse devices", searchRepositories: "Search repositories",
    catalogHeading: "Find your<br>device", catalogIntro: "Supported models, installation methods and ROM/BIOS storage",
    catalogBootClaim: "plumOS can boot in approximately 8.6 seconds on any supported device.",
    catalogBootNote: "Timing measured on an Anbernic RG353M during restart, from kernel start to frontend readiness.",
    chipset: "SoC", platform: "Device or platform", install: "Installation", base: "Base OS",
    format: "Contents", displayModel: "Display model", finalRelease: "Final release",
    sdImage: "Write an SD card image", sdArchive: "Extract to the SD card", sharedImage: "Write a shared SD card image",
    imageInstallNote: `Use a tool such as ${rufusLink} (Windows) or ${imagerLink}`,
    archiveInstallNote: "Copy the extracted files and folders to the SD card root using File Explorer (Windows) or Finder (macOS).",
    romStorage: "ROM/BIOS storage", sd1Fat: "SD1 FAT32 volume", sdCardFat: "SD card FAT32 volume",
    cardUse: "Card layout",
    sd2Preferred: "SD2 FAT32 (optional, takes priority)",
    sd2FolderPriority: "SD2 FAT32 (optional, existing folders take priority)",
    sd2Ext4FolderPriority: "SD2 FAT32 or ext4 (optional, existing folders take priority)",
    network: "Network", display: "Display", controls: "Controls",
    frontend: "Interface", files: "File transfer", sdCard: "SD card", apps: "Built-in apps",
    power: "Power", deviceTests: "Models listed in device tests", firstBoot: "First boot",
    requires: "Required firmware", emulation: "Emulation",
    userGuide: "User guide", deviceGuide: "Device support", overview: "Project overview", releases: "Releases",
    officialWebsite: "Official website",
    searchLabel: "Search repositories", searchPlaceholder: "Device, SoC, or repository name",
    noResults: "No matching repositories.", brandImageAlt: "Four handhelds running plumOS-RK3566"
  },
  ja: {
    latest: "最新リリース",
    home: "トップ", devices: "機種カタログ", repositories: "リポジトリ索引",
    skip: "本文へ移動", navigation: "メインメニュー", categories: "プロジェクトの分類",
    homeHeading: "携帯ゲーム機と<br>音楽プレイヤーのCFW", photoCaption: "実機での動作",
    handhelds: "携帯ゲーム機", music: "音楽プレイヤー", related: "関連プロジェクト",
    resources: "ハンドヘルド資料", resourceTypes: "機種別ファイルと開発用ソース", archive: "旧plumOS",
    archiveNote: "旧plumOSのサポートと更新は終了しています。",
    originalLogoCredit: "初代すももロゴ制作 JLさん",
    browseDevices: "対応機種を見る", searchRepositories: "リポジトリを探す",
    catalogHeading: "対応機種から<br>plumOSを探す", catalogIntro: "対応機種と導入方法、ROM/BIOSの格納先",
    catalogBootClaim: "plumOSはどの機種でも約8.6秒で起動することができます",
    catalogBootNote: "計測条件はAnbernic RG353Mの再起動時で、カーネル起動からフロントエンド準備完了までです。",
    chipset: "SoC", platform: "対象機種・環境", install: "導入方法", base: "ベースOS",
    format: "内容", displayModel: "画面再現", finalRelease: "最終版",
    sdImage: "SDカードにイメージを書き込み", sdArchive: "SDカードにアーカイブを展開", sharedImage: "SDカードに共通イメージを書き込み",
    imageInstallNote: `書き込みツールの例は ${rufusLink}（Windows）や ${imagerLink}`,
    archiveInstallNote: "展開した中身をエクスプローラー（Windows）またはFinder（macOS）でSDカードの直下にコピーします。",
    romStorage: "ROM/BIOSの格納先", sd1Fat: "SD1のFAT32領域", sdCardFat: "SDカードのFAT32領域",
    cardUse: "カード構成",
    sd2Preferred: "SD2のFAT32領域（任意・優先）",
    sd2FolderPriority: "SD2のFAT32領域（任意・フォルダー単位で優先）",
    sd2Ext4FolderPriority: "SD2のFAT32またはext4領域（任意・フォルダー単位で優先）",
    network: "ネットワーク", display: "画面解像度", controls: "操作",
    frontend: "画面構成", files: "ファイル転送", sdCard: "SDカード", apps: "内蔵アプリ",
    power: "電源管理", deviceTests: "実機確認の記載がある機種", firstBoot: "初回起動",
    requires: "必要なファームウェア", emulation: "エミュレーション",
    userGuide: "利用ガイド", deviceGuide: "機種別の対応状況", overview: "プロジェクト概要", releases: "リリース",
    officialWebsite: "公式サイト",
    searchLabel: "リポジトリを検索", searchPlaceholder: "機種名、SoC、リポジトリ名",
    noResults: "一致するリポジトリがありません。", brandImageAlt: "plumOS-RK3566が動作する4台の携帯ゲーム機"
  }
}[language];

function localized(value) {
  return Array.isArray(value) ? value[language === "en" ? 0 : 1] : value;
}

function pageUrl(destination, locale = language, hash = "") {
  const directory = (locale === "ja" ? "ja/" : "") + pagePaths[destination];
  return new URL(directory + (siteRoot.protocol === "file:" ? "index.html" : "") + hash, siteRoot).href;
}

function assetUrl(image) {
  return new URL(`assets/${image}.webp`, siteRoot).href;
}

const legacyPreview = new URLSearchParams(location.search).get("design");
const legacyDestination = { a: "home", b: "devices", c: "repositories" }[legacyPreview];

if (page === "home" && Object.hasOwn(pagePaths, legacyDestination)) {
  location.replace(pageUrl(legacyDestination, language, location.hash));
} else {
  renderSite();
}

function renderSite() {
  const oppositeUrl = pageUrl(page, otherLanguage);
  const wordmark = `<a class="wordmark" href="${pageUrl("home")}" aria-label="plumOS — ${copy.home}"><img class="wordmark-plum" src="${assetUrl("plum-mark-outline")}" width="36" height="36" alt="">plumOS</a>`;
  const header = `
    <a class="skip-link" href="#main">${copy.skip}</a>
    <header class="site-header">
      <div class="shell header-inner">
        ${wordmark}
        <nav aria-label="${copy.navigation}">
          ${Object.keys(pagePaths).map((destination) => `<a href="${pageUrl(destination)}"${destination === page ? ' aria-current="page"' : ""}>${copy[destination]}</a>`).join("")}
        </nav>
        <div class="header-actions">
          <a class="language-link" href="${oppositeUrl}" hreflang="${otherLanguage}" lang="${otherLanguage}">${otherLanguage === "ja" ? "日本語" : "English"}</a>
          <a class="profile-link" href="https://github.com/game-de-it">GitHub</a>
        </div>
      </div>
    </header>`;

  const footer = `<footer class="site-footer"><div class="shell footer-inner">
    ${wordmark}
    <div class="footer-details">
      <p>${copy.originalLogoCredit} <a href="https://x.com/JL_0w0">@JL_0w0</a></p>
      <a href="https://github.com/game-de-it">game-de-it on GitHub</a>
    </div>
  </div></footer>`;

  const renderPage = { home: home, devices: catalog, repositories: repositoryIndex };
  document.body.insertAdjacentHTML("afterbegin", header + `<main id="main" tabindex="-1">${renderPage[page]()}</main>` + footer);
  document.body.classList.add({home: "design-a", devices: "design-b", repositories: "design-c"}[page]);

  const languageLink = document.querySelector(".language-link");
  function updateLanguageLink() {
    languageLink.href = pageUrl(page, otherLanguage, location.hash);
  }
  updateLanguageLink();
  window.addEventListener("hashchange", updateLanguageLink);

  if (page === "repositories") setupSearch();
  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}

function releaseList() {
  if (typeof latestReleases === "undefined") return "";
  const projects = [...projectGroups.handhelds, ...projectGroups.music, ...projectGroups.related];
  const dates = new Intl.DateTimeFormat(language, {
    timeZone: "Asia/Tokyo", year: "numeric", month: "short", day: "numeric"
  });
  const entries = latestReleases.map(({ repo, tag, published }) => {
    const item = projects.find(project => project.repo === repo);
    if (!item) return "";
    const url = repoRoot + repo + "/releases/tag/" + encodeURIComponent(tag);
    const version = tag.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    return `<li><a href="${url}">
      <strong>${localized(item.name || item.device)}</strong>
      <span class="release-version">${version}</span>
      <time datetime="${published}">${dates.format(new Date(published))}</time>
    </a></li>`;
  }).join("");
  if (!entries) return "";
  return `<section class="shell recent-releases" id="releases" aria-labelledby="releases-title">
    <h2 id="releases-title">${copy.latest}</h2>
    <ul>${entries}</ul>
  </section>`;
}

function home() {
  return `<section class="brand-hero">
    <div class="shell brand-grid">
      <div class="brand-copy">
        <h1>plumOS</h1>
        <p class="brand-headline">${copy.homeHeading}</p>
        <div class="hero-actions">
          <a class="button primary" href="${pageUrl("devices")}">${copy.browseDevices}</a>
          <a class="button secondary" href="${pageUrl("repositories")}">${copy.searchRepositories}</a>
        </div>
      </div>
      <figure class="brand-photo">
        <img src="${assetUrl("handhelds")}" alt="${copy.brandImageAlt}">
        <figcaption><span>plumOS-RK3566</span><span>${copy.photoCaption}</span></figcaption>
      </figure>
    </div>
  </section>
  ${releaseList()}
  <nav class="shell home-sections" aria-label="${copy.categories}">
    <a href="${pageUrl("devices", language, "#music")}"><strong>${copy.music}</strong><span>Innioasis Y1 · Y2 · HIDIZS AP30</span></a>
    <a href="${pageUrl("devices", language, "#related")}"><strong>${copy.related}</strong><span>RetroS3 Watch · Playload Handheld · GAFE</span></a>
    <a href="${pageUrl("repositories", language, "#resources")}"><strong>${copy.resources}</strong><span>${copy.resourceTypes}</span></a>
    <a href="${pageUrl("repositories", language, "#archive")}"><strong>${copy.archive}</strong><span>${copy.archiveNote}</span></a>
  </nav>`;
}

function categoryNav(groups, cssClass) {
  return `<nav class="${cssClass}" aria-label="${copy.categories}">${groups.map((group) => {
    const hash = `#${group}`;
    const href = page === "devices" && group === "resources" ? pageUrl("repositories", language, hash) : hash;
    return `<a href="${href}">${copy[group]} <span>${projectGroups[group].length}</span></a>`;
  }).join("")}</nav>`;
}

function catalog() {
  const groups = ["handhelds", "music", "related"];
  const featured = ["plumOS-mini-PLUS", "plumOS-A30", "plumOS-TRIMUI-S"]
    .map((repo) => projectGroups.handhelds.find((item) => item.repo === repo));
  return `<section class="catalog-hero shell">
    <div class="catalog-heading">
      <div>
        <h1>${copy.catalogHeading}</h1>
        <p class="catalog-boot-claim">${copy.catalogBootClaim}</p>
        <p class="catalog-boot-note">${copy.catalogBootNote}</p>
      </div>
      <p class="intro">${copy.catalogIntro}</p>
    </div>
    <div class="device-showcase">
      ${featured.map((item) => `<a href="#${item.repo}" class="showcase-card">
        <img src="${assetUrl(item.image)}" alt="">
        <span><strong>${item.showcaseName || localized(item.device)}</strong><small>${item.chip}</small></span>
      </a>`).join("")}
    </div>
    ${categoryNav([...groups, "resources"], "catalog-nav")}
  </section>
  ${releaseList()}
  <div class="shell">${groups.map((group) => projectSection(group, catalogCard)).join("")}</div>`;
}

function repositoryIndex() {
  const groups = Object.keys(projectGroups);
  return `<section class="index-hero">
    <div class="shell index-hero-inner">
      <div>
        <h1>${copy.repositories}</h1>
        ${categoryNav(groups, "index-totals")}
      </div>
      <img src="${assetUrl("boot")}" alt="plumOS" class="boot-screen">
    </div>
  </section>
  ${releaseList()}
  <div class="shell">
    <form id="search" role="search">
      <label for="query">${copy.searchLabel}</label>
      <div class="search-field"><i aria-hidden="true"></i><input id="query" type="search" placeholder="${copy.searchPlaceholder}" autocomplete="off"></div>
      <output id="match-count" for="query" aria-live="polite"></output>
    </form>
    <p id="empty" hidden>${copy.noResults}</p>
    ${groups.map((group) => projectSection(group, repositoryRow)).join("")}
  </div>`;
}

function projectSection(group, renderProject) {
  return `<section class="project-section" id="${group}" aria-labelledby="${group}-title">
    <header class="section-heading">
      <h2 id="${group}-title">${copy[group]} <span class="section-count">${projectGroups[group].length}</span></h2>
      ${group === "archive" ? `<p>${copy.archiveNote}</p>` : ""}
    </header>
    <div class="project-list">${projectGroups[group].map(renderProject).join("")}</div>
  </section>`;
}

function projectLink(item) {
  const url = item.website || repoRoot + item.repo;
  const label = item.website ? copy.officialWebsite : "GitHub";
  const name = item.website ? localized(item.name || item.repo) : item.repo;
  return `<a class="repo-link" href="${url}" aria-label="${name} — ${label}">${label}</a>`;
}

function guideLink(item) {
  const guides = item.guides || ["docs/user/README.md", "docs/user/README.ja.md"];
  const path = item.reference || `blob/${item.branch || "main"}/${localized(guides)}`;
  const label = copy[item.guideLabel || "userGuide"];
  return `<a class="guide-link" href="${repoRoot}${item.repo}/${path}" aria-label="${localized(item.name || item.device)} — ${label}">${label}</a>`;
}

function romStorageLabel({ card, volume, secondary }) {
  const primary = copy[card] + (volume ? ` <code>${volume}</code>` : "");
  return secondary ? `${primary}<br>${copy[secondary]}` : primary;
}

function catalogCard(item) {
  const title = localized(item.name || item.device);
  const photoClass = item.image?.startsWith("voxel-") ? "photo-voxel" : `photo-${item.image}`;
  const photo = item.image ? `<img class="card-photo ${photoClass}" src="${assetUrl(item.image)}" alt="" loading="lazy">` : "";
  const linkedPhoto = photo && item.website
    ? `<a class="card-photo-link" href="${item.website}" aria-label="${title} — ${copy.officialWebsite}">${photo}</a>`
    : photo;
  const installNote = item.install === "sdArchive" ? copy.archiveInstallNote : copy.imageInstallNote;
  const facts = [
    item.name && item.device && ["platform", localized(item.device)],
    item.chip && ["chipset", item.chip],
    item.install && ["install", `${copy[item.install]}<small class="install-note">${installNote}</small>`],
    item.romStorage && ["romStorage", romStorageLabel(item.romStorage)],
    !item.romStorage && item.fact && [item.fact[0], localized(item.fact[1])]
  ].filter(Boolean);

  return `<article class="project-card${item.image ? " has-photo" : ""}" id="${item.repo}">
    ${linkedPhoto}
    <div class="card-body">
      <h3>${title}</h3>
      ${title !== item.repo ? `<p class="device-name">${item.repo}</p>` : ""}
      <dl class="project-facts">${facts.map(([label, value]) => `<div><dt>${copy[label]}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <div class="card-links">${item.install || item.guides || item.reference ? guideLink(item) : ""}${projectLink(item)}</div>
    </div>
  </article>`;
}

function repositoryRow(item) {
  const detail = item.fact || (item.base && ["base", item.base]);
  return `<article class="project-card" id="${item.repo}">
    <div class="card-body">
      <h3>${item.repo}</h3>
      ${item.device ? `<p class="device-name">${localized(item.device)}</p>` : ""}
      ${item.chip ? `<span class="chip">${item.chip}</span>` : ""}
      ${detail ? `<dl class="index-detail"><dt>${copy[detail[0]]}</dt><dd>${localized(detail[1])}</dd></dl>` : ""}
      ${projectLink(item)}
    </div>
  </article>`;
}

function normalize(value) {
  return value.normalize("NFKC").toLowerCase();
}

function setupSearch() {
  const search = document.querySelector("#search");
  const query = document.querySelector("#query");
  const count = document.querySelector("#match-count");
  const empty = document.querySelector("#empty");
  const releases = document.getElementById("releases");
  const entries = Object.entries(projectGroups).map(([group, items]) => ({
    section: document.getElementById(group),
    cards: items.map((item) => ({
      card: document.getElementById(item.repo),
      text: normalize([item.repo, item.name, item.device, item.chip, item.chip?.replaceAll(" ", ""), item.fact?.[1], item.base].flat().join(" "))
    }))
  }));

  function filterProjects() {
    const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    if (releases) releases.hidden = terms.length > 0;
    let total = 0;
    for (const { section, cards } of entries) {
      let matches = 0;
      for (const { card, text } of cards) {
        const visible = terms.every((term) => text.includes(term));
        card.hidden = !visible;
        if (visible) matches++;
      }
      section.hidden = matches === 0;
      section.querySelector(".section-count").textContent = matches;
      total += matches;
    }
    count.value = language === "ja" ? `${total}件` : `${total} ${total === 1 ? "result" : "results"}`;
    empty.hidden = total !== 0;
  }

  query.addEventListener("input", filterProjects);
  search.addEventListener("submit", (event) => event.preventDefault());
  for (const link of document.querySelectorAll(".index-totals a")) {
    link.addEventListener("click", () => {
      if (!document.getElementById(link.hash.slice(1))?.hidden) return;
      query.value = "";
      filterProjects();
    });
  }
  filterProjects();
}
