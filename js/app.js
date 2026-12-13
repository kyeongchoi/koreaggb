import {
  RESOURCE_CATEGORIES,
  HERO_SHOWCASE,
  FEATURED_COLLECTIONS,
  GEOGEBRA_RESOURCES,
} from "../data/resources.js";
import {
  WORKSHOP_VIDEOS,
  BASIC_LECTURES,
  DRAWING_LECTURES,
  USAGE_GUIDES,
  BOOK_CATEGORIES,
  BOOKS,
  BAND_HASHTAGS,
  INSTITUTE_TIMELINE,
} from "../data/content.js";

// ============================================================================
// Constants & Helpers
// ============================================================================
const PAGE_SIZE = 16;

const FALLBACK_THUMB =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23eef2ff'/%3E%3Cstop offset='100%25' stop-color='%23e2e8f0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='400' fill='url(%23g)'/%3E%3Cellipse cx='320' cy='200' rx='110' ry='68' transform='rotate(-22 320 200)' fill='none' stroke='%234f46e5' stroke-width='6' opacity='0.35'/%3E%3Ccircle cx='245' cy='165' r='10' fill='%234f46e5' opacity='0.55'/%3E%3Ccircle cx='340' cy='128' r='10' fill='%234f46e5' opacity='0.55'/%3E%3Ccircle cx='420' cy='180' r='10' fill='%234f46e5' opacity='0.55'/%3E%3Ccircle cx='365' cy='265' r='10' fill='%234f46e5' opacity='0.55'/%3E%3Ccircle cx='260' cy='252' r='10' fill='%234f46e5' opacity='0.55'/%3E%3C/svg%3E";

const CATEGORY_MAP = Object.fromEntries(RESOURCE_CATEGORIES.map((c) => [c.id, c.label]));
const RESOURCE_BY_ID = new Map(GEOGEBRA_RESOURCES.map((r) => [r.id, r]));

function ggbEmbedUrl(id, width = 960, height = 560) {
  return `https://www.geogebra.org/material/iframe/id/${encodeURIComponent(
    id
  )}/width/${width}/height/${height}/border/ffffff/sfsb/true/smb/false/stb/false/stbh/false/ai/false/asb/false/sri/true/rc/false/ld/false/sdz/true/ctl/false`;
}

function ggbPageUrl(id) {
  return `https://www.geogebra.org/m/${encodeURIComponent(id)}`;
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// ============================================================================
// State
// ============================================================================
const state = {
  heroIndex: 0,
  heroLive: false,
  category: "all",
  type: "all",
  query: "",
  visibleCount: PAGE_SIZE,
  bookCategory: "all",
  activeModalItem: null,
};

// ============================================================================
// 1. Mobile Drawer & Navigation
// ============================================================================
function initNavigation() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  // Highlight active nav link on scroll
  const sections = ["featured", "resources", "lectures", "books", "community", "about"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

// ============================================================================
// 2. Hero Live GeoGebra Stage
// ============================================================================
function renderHeroStage() {
  const item = HERO_SHOWCASE[state.heroIndex];
  const titleBar = document.getElementById("stageTitleBar");
  const viewport = document.getElementById("stageViewport");
  const switcher = document.getElementById("stageSwitcher");

  if (!item || !viewport || !switcher) return;

  titleBar.textContent = item.title;

  if (state.heroLive) {
    viewport.innerHTML = `
      <div class="stage-iframe-loading">
        <span>GeoGebra 인터랙티브 모델을 불러오는 중입니다...</span>
        <a href="${ggbPageUrl(item.id)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          새 창에서 직접 열기 ↗
        </a>
      </div>
      <iframe
        class="stage-iframe"
        src="${ggbEmbedUrl(item.id, 780, 500)}"
        title="${escapeHtml(item.title)} — GeoGebra 인터랙티브 체험"
        allowfullscreen
        loading="lazy"
      ></iframe>
    `;
  } else {
    viewport.innerHTML = `
      <div class="stage-preview">
        <img
          src="${escapeHtml(item.thumb)}"
          alt="${escapeHtml(item.title)}"
          class="stage-preview-img"
          onerror="this.src='${FALLBACK_THUMB}'"
        />
        <div class="stage-preview-overlay">
          <div class="stage-preview-text">
            <span class="stage-preview-tag">${escapeHtml(item.tag)}</span>
            <h2 class="stage-preview-title">${escapeHtml(item.title)}</h2>
            <p class="stage-preview-desc">${escapeHtml(item.desc)}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="launchHeroAppletBtn">
            ▶ 바로 조작
          </button>
        </div>
      </div>
    `;

    const launchBtn = document.getElementById("launchHeroAppletBtn");
    if (launchBtn) {
      launchBtn.addEventListener("click", () => {
        state.heroLive = true;
        renderHeroStage();
      });
    }
  }

  switcher.innerHTML = HERO_SHOWCASE.map(
    (entry, idx) => `
      <button
        type="button"
        class="stage-tab ${idx === state.heroIndex ? "active" : ""}"
        role="tab"
        aria-selected="${idx === state.heroIndex}"
        data-hero-idx="${idx}"
      >
        ${escapeHtml(entry.shortLabel)}
      </button>
    `
  ).join("");

  switcher.querySelectorAll(".stage-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.heroIndex = Number(btn.dataset.heroIdx);
      state.heroLive = false;
      renderHeroStage();
    });
  });
}

function initHeroStage() {
  renderHeroStage();
  const expandBtn = document.getElementById("stageExpandBtn");
  if (expandBtn) {
    expandBtn.addEventListener("click", () => {
      const current = HERO_SHOWCASE[state.heroIndex];
      const resource = RESOURCE_BY_ID.get(current.id) || {
        id: current.id,
        title: current.title,
        type: "activity",
        thumb: current.thumb,
        category: "science",
      };
      openViewerModal(resource);
    });
  }
}

// ============================================================================
// 3. Featured Collections
// ============================================================================
function renderFeaturedCollections() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;

  grid.innerHTML = FEATURED_COLLECTIONS.map(
    (item) => `
      <button type="button" class="featured-card" data-featured-id="${escapeHtml(item.id)}">
        <div class="featured-thumb-wrap">
          <img
            src="${escapeHtml(item.thumb)}"
            alt="${escapeHtml(item.title)}"
            class="featured-thumb"
            loading="lazy"
            onerror="this.src='${FALLBACK_THUMB}'"
          />
          <span class="badge badge-book resource-type-pill">GeoGebra Book</span>
        </div>
        <div class="featured-body">
          <span class="badge badge-brand" style="align-self: flex-start">
            ${escapeHtml(CATEGORY_MAP[item.category] || "추천 작품")}
          </span>
          <h3 class="featured-title">${escapeHtml(item.title)}</h3>
          <p class="featured-desc">${escapeHtml(item.desc)}</p>
        </div>
      </button>
    `
  ).join("");

  grid.querySelectorAll(".featured-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.featuredId;
      const featured = FEATURED_COLLECTIONS.find((f) => f.id === id);
      const resource = RESOURCE_BY_ID.get(id) || featured;
      if (resource) {
        openViewerModal({ ...resource, desc: featured?.desc });
      }
    });
  });
}

// ============================================================================
// 4. GeoGebra Interactive Resource Library
// ============================================================================
function getFilteredResources() {
  const q = state.query.trim().toLowerCase();
  return GEOGEBRA_RESOURCES.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.type !== "all" && item.type !== state.type) return false;
    if (q) {
      const hay = `${item.title} ${item.id} ${CATEGORY_MAP[item.category] || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderCategoryPills() {
  const container = document.getElementById("categoryPills");
  if (!container) return;

  const counts = { all: 0 };
  GEOGEBRA_RESOURCES.forEach((item) => {
    if (state.type !== "all" && item.type !== state.type) return;
    counts.all += 1;
    counts[item.category] = (counts[item.category] || 0) + 1;
  });

  container.innerHTML = RESOURCE_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="cat-pill ${state.category === cat.id ? "active" : ""}"
        data-category="${cat.id}"
      >
        <span>${escapeHtml(cat.label)}</span>
        <span class="count mono">${counts[cat.id] || 0}</span>
      </button>
    `
  ).join("");

  container.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.category = pill.dataset.category;
      state.visibleCount = PAGE_SIZE;
      renderCategoryPills();
      renderResources();
    });
  });
}

function renderResources() {
  const grid = document.getElementById("resourcesGrid");
  const countEl = document.getElementById("resultsCount");
  const resetBtn = document.getElementById("resetFilterBtn");
  const loadMoreWrap = document.getElementById("loadMoreWrap");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const loadMoreStatus = document.getElementById("loadMoreStatus");

  if (!grid) return;

  const filtered = getFilteredResources();
  const visible = filtered.slice(0, state.visibleCount);
  const hasActiveFilter =
    state.category !== "all" || state.type !== "all" || state.query.trim().length > 0;

  if (countEl) {
    countEl.textContent = hasActiveFilter
      ? `검색 결과 ${filtered.length}개 (전체 ${GEOGEBRA_RESOURCES.length}개 중)`
      : `총 ${filtered.length}개 인터랙티브 자료`;
  }

  if (resetBtn) {
    resetBtn.style.display = hasActiveFilter ? "inline-flex" : "none";
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p style="margin: 0 0 12px; font-weight: 700; color: var(--ink-900)">
          조건에 일치하는 지오지브라 자료가 없습니다.
        </p>
        <p style="margin: 0; font-size: 0.9rem">
          다른 검색어를 입력하거나 카테고리를 '전체 자료'로 변경해 보세요.
        </p>
      </div>
    `;
    loadMoreWrap.style.display = "none";
    return;
  }

  grid.innerHTML = visible
    .map((item) => {
      const isBook = item.type === "book";
      const thumbSrc = item.thumb || FALLBACK_THUMB;
      return `
        <button type="button" class="resource-card" data-resource-id="${escapeHtml(item.id)}">
          <div class="resource-thumb-wrap">
            <img
              src="${escapeHtml(thumbSrc)}"
              alt="${escapeHtml(item.title)}"
              class="resource-thumb"
              loading="lazy"
              onerror="this.src='${FALLBACK_THUMB}'"
            />
            <span class="badge ${isBook ? "badge-book" : "badge-activity"} resource-type-pill">
              ${isBook ? "책 · Book" : "활동 · Activity"}
            </span>
            <span class="resource-play-hint">
              ${isBook ? "작품집 보기 ↗" : "바로 체험 ▶"}
            </span>
          </div>
          <div class="resource-body">
            <h3 class="resource-title">${escapeHtml(item.title)}</h3>
            <div class="resource-meta">
              <span>${escapeHtml(CATEGORY_MAP[item.category] || "")}</span>
              <span class="mono">${escapeHtml(item.id)}</span>
            </div>
          </div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".resource-card").forEach((card) => {
    card.addEventListener("click", () => {
      const resource = RESOURCE_BY_ID.get(card.dataset.resourceId);
      if (resource) openViewerModal(resource);
    });
  });

  if (visible.length < filtered.length) {
    loadMoreWrap.style.display = "flex";
    const remaining = filtered.length - visible.length;
    loadMoreBtn.textContent = `자료 더 보기 (+${Math.min(PAGE_SIZE, remaining)}개)`;
    loadMoreStatus.textContent = `${visible.length} / ${filtered.length}개 표시 중`;
  } else {
    loadMoreWrap.style.display = "none";
  }
}

function initResourceLibrary() {
  const searchInput = document.getElementById("resourceSearch");
  const typeToggle = document.getElementById("typeToggle");
  const resetBtn = document.getElementById("resetFilterBtn");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const showAllBtn = document.getElementById("showAllBtn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      state.visibleCount = PAGE_SIZE;
      renderResources();
    });
  }

  if (typeToggle) {
    typeToggle.querySelectorAll(".type-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.type = btn.dataset.type;
        state.visibleCount = PAGE_SIZE;
        typeToggle.querySelectorAll(".type-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCategoryPills();
        renderResources();
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.category = "all";
      state.type = "all";
      state.query = "";
      state.visibleCount = PAGE_SIZE;
      if (searchInput) searchInput.value = "";
      if (typeToggle) {
        typeToggle.querySelectorAll(".type-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.type === "all");
        });
      }
      renderCategoryPills();
      renderResources();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      state.visibleCount += PAGE_SIZE;
      renderResources();
    });
  }

  if (showAllBtn) {
    showAllBtn.addEventListener("click", () => {
      state.visibleCount = GEOGEBRA_RESOURCES.length;
      renderResources();
    });
  }

  renderCategoryPills();
  renderResources();
}

// ============================================================================
// 5. Lectures & Usage Guides
// ============================================================================
function renderLecturesSection() {
  const videoGrid = document.getElementById("workshopVideosGrid");
  if (videoGrid) {
    videoGrid.innerHTML = WORKSHOP_VIDEOS.map(
      (v) => `
        <article class="video-card">
          <div class="video-frame-wrap" data-video-container="${escapeHtml(v.id)}">
            <button
              type="button"
              class="video-facade"
              data-play-video="${escapeHtml(v.id)}"
              data-video-title="${escapeHtml(v.title)}"
              aria-label="${escapeHtml(v.title)} 재생"
            >
              <img
                src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg"
                alt="${escapeHtml(v.title)}"
                class="video-facade-thumb"
                loading="lazy"
                onerror="this.src='${FALLBACK_THUMB}'"
              />
              <span class="video-facade-play" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </span>
            </button>
          </div>
          <div class="video-card-body">
            <h4 class="video-card-title">${escapeHtml(v.title)}</h4>
            <p class="video-card-meta">${escapeHtml(v.desc)}</p>
            <a
              href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}"
              target="_blank"
              rel="noopener noreferrer"
              class="video-card-link"
            >
              YouTube에서 바로 보기 ↗
            </a>
          </div>
        </article>
      `
    ).join("");

    videoGrid.querySelectorAll("[data-play-video]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const videoId = btn.dataset.playVideo;
        const videoTitle = btn.dataset.videoTitle || "지오지브라 강의";
        const wrap = btn.closest(".video-frame-wrap");
        if (!wrap) return;
        wrap.innerHTML = `
          <div class="stage-iframe-loading">
            <span>YouTube 영상을 불러오는 중입니다...</span>
          </div>
          <iframe
            src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0"
            title="${escapeHtml(videoTitle)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        `;
      });
    });
  }

  const basicGrid = document.getElementById("basicSyllabusGrid");
  if (basicGrid) {
    basicGrid.innerHTML = BASIC_LECTURES.map(
      (lec) => `
        <a
          href="https://cafe.naver.com/geogebra"
          target="_blank"
          rel="noopener noreferrer"
          class="syllabus-item"
        >
          <span class="syllabus-num mono">${escapeHtml(lec.num)}</span>
          <div class="syllabus-info">
            <div class="syllabus-title">${escapeHtml(lec.title)}</div>
            <div class="syllabus-ref">${escapeHtml(lec.ref)}</div>
          </div>
          <span style="color: var(--ink-400); font-weight: 700">↗</span>
        </a>
      `
    ).join("");
  }

  const drawingGrid = document.getElementById("drawingSyllabusGrid");
  if (drawingGrid) {
    drawingGrid.innerHTML = DRAWING_LECTURES.map(
      (lec) => `
        <a
          href="https://cafe.naver.com/geogebra"
          target="_blank"
          rel="noopener noreferrer"
          class="syllabus-item"
        >
          <span class="syllabus-num mono" style="background: var(--teal-600)">${escapeHtml(lec.num)}</span>
          <div class="syllabus-info">
            <div class="syllabus-title">${escapeHtml(lec.title)}</div>
            <div class="syllabus-ref">${escapeHtml(lec.ref)}</div>
          </div>
          <span style="color: var(--ink-400); font-weight: 700">↗</span>
        </a>
      `
    ).join("");
  }

  const guidesGrid = document.getElementById("guidesGrid");
  if (guidesGrid) {
    guidesGrid.innerHTML = USAGE_GUIDES.map((g) => {
      const actionHtml = g.ggbId
        ? `<button type="button" class="guide-link" style="border:0;background:none;padding:0;cursor:pointer" data-guide-ggb="${escapeHtml(
            g.ggbId
          )}">${escapeHtml(g.linkLabel)} →</button>`
        : `<a href="${escapeHtml(
            g.url
          )}" target="_blank" rel="noopener noreferrer" class="guide-link">${escapeHtml(
            g.linkLabel
          )} ↗</a>`;

      return `
        <article class="guide-card">
          <span class="badge badge-brand" style="align-self: flex-start">${escapeHtml(g.badge)}</span>
          <h3>${escapeHtml(g.title)}</h3>
          <p>${escapeHtml(g.desc)}</p>
          ${actionHtml}
        </article>
      `;
    }).join("");

    guidesGrid.querySelectorAll("[data-guide-ggb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const resource = RESOURCE_BY_ID.get(btn.dataset.guideGgb);
        if (resource) openViewerModal(resource);
      });
    });
  }

  // Tab switching
  const tabBtns = document.querySelectorAll("#lectures .tab-btn");
  const tabPanels = document.querySelectorAll("#lectures .tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${target}`);
      });
    });
  });
}

// ============================================================================
// 6. Books Catalog
// ============================================================================
function renderBookCategories() {
  const container = document.getElementById("bookCategoryPills");
  if (!container) return;

  container.innerHTML = BOOK_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="cat-pill ${state.bookCategory === cat.id ? "active" : ""}"
        data-book-cat="${cat.id}"
      >
        ${escapeHtml(cat.label)}
      </button>
    `
  ).join("");

  container.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bookCategory = btn.dataset.bookCat;
      renderBookCategories();
      renderBooks();
    });
  });
}

function renderBooks() {
  const grid = document.getElementById("booksGrid");
  if (!grid) return;

  const list =
    state.bookCategory === "all"
      ? BOOKS
      : BOOKS.filter((b) => b.category === state.bookCategory);

  grid.innerHTML = list
    .map(
      (book) => `
        <article class="book-card">
          <div class="book-header">
            <div class="book-spine" style="background: ${escapeHtml(book.color)}" aria-hidden="true">
              GGB
            </div>
            <div style="flex: 1; min-width: 0">
              <span class="badge badge-brand" style="margin-bottom: 6px">${escapeHtml(book.tag)}</span>
              <h3 class="book-title">${escapeHtml(book.title)}</h3>
            </div>
          </div>
          <p class="book-desc">${escapeHtml(book.desc)}</p>
          <div class="book-actions">
            ${
              book.ggbId
                ? `<button type="button" class="btn btn-primary btn-sm" data-book-ggb="${escapeHtml(
                    book.ggbId
                  )}">연계 GeoGebra Book</button>`
                : ""
            }
            <a
              href="https://cafe.naver.com/geogebra"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary btn-sm"
            >
              카페 책소개 ↗
            </a>
          </div>
        </article>
      `
    )
    .join("");

  grid.querySelectorAll("[data-book-ggb]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const resource = RESOURCE_BY_ID.get(btn.dataset.bookGgb);
      if (resource) openViewerModal(resource);
    });
  });
}

// ============================================================================
// 7. Community Tags & Institute Timeline
// ============================================================================
function renderCommunityAndTimeline() {
  const tagCloud = document.getElementById("bandTagCloud");
  if (tagCloud) {
    tagCloud.innerHTML = BAND_HASHTAGS.map(
      (tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`
    ).join("");
  }

  const timeline = document.getElementById("timelineList");
  if (timeline) {
    timeline.innerHTML = INSTITUTE_TIMELINE.map(
      (item) => `
        <div class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-year mono">${escapeHtml(item.year)}</div>
          <h4 class="timeline-title">${escapeHtml(item.title)}</h4>
          <p class="timeline-desc">${escapeHtml(item.desc)}</p>
        </div>
      `
    ).join("");
  }
}

// ============================================================================
// 8. Interactive GeoGebra Viewer Modal
// ============================================================================
function openViewerModal(item) {
  const modal = document.getElementById("viewerModal");
  const titleEl = document.getElementById("modalTitle");
  const badgeEl = document.getElementById("modalTypeBadge");
  const bodyEl = document.getElementById("modalBody");
  const metaEl = document.getElementById("modalMeta");
  const originalLink = document.getElementById("modalOriginalLink");

  if (!modal || !bodyEl) return;

  state.activeModalItem = item;
  const isBook = item.type === "book";
  const pageUrl = ggbPageUrl(item.id);

  titleEl.textContent = item.title;
  badgeEl.textContent = isBook ? "책 · GeoGebra Book" : "활동 · Interactive";
  badgeEl.className = `badge ${isBook ? "badge-book" : "badge-activity"}`;
  metaEl.textContent = `GeoGebra ID: ${item.id} · ${CATEGORY_MAP[item.category] || "자료"}`;
  originalLink.href = pageUrl;

  if (isBook) {
    const thumbSrc = item.thumb || FALLBACK_THUMB;
    const bookDesc =
      item.desc ||
      "여러 개의 인터랙티브 지오지브라 활동이 장(Chapter)별로 수록된 GeoGebra Book입니다. 아래 버튼을 눌러 전체 목차와 인터랙티브 페이지를 탐색하세요.";
    bodyEl.innerHTML = `
      <div class="modal-book-view">
        <div class="modal-book-cover">
          <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(item.title)}" onerror="this.src='${FALLBACK_THUMB}'" />
        </div>
        <div class="modal-book-info">
          <span class="badge badge-book">GeoGebra Book 컬렉션</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(bookDesc)}</p>
          <div style="display: flex; flex-wrap: wrap; gap: 10px">
            <a href="${pageUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              GeoGebra Book 전체 열기 ↗
            </a>
            <button type="button" class="btn btn-secondary" id="tryEmbedBookBtn">
              이 창에서 미리보기
            </button>
          </div>
        </div>
      </div>
    `;

    const tryBtn = document.getElementById("tryEmbedBookBtn");
    if (tryBtn) {
      tryBtn.addEventListener("click", () => {
        bodyEl.innerHTML = `
          <div class="modal-iframe-wrap">
            <iframe
              class="modal-iframe"
              src="${ggbEmbedUrl(item.id, 980, 600)}"
              title="${escapeHtml(item.title)}"
              allowfullscreen
            ></iframe>
          </div>
        `;
      });
    }
  } else {
    bodyEl.innerHTML = `
      <div class="modal-iframe-wrap">
        <div class="stage-iframe-loading">
          <span>GeoGebra 인터랙티브 화면을 불러오는 중입니다...</span>
          <span style="font-size: 0.78rem">외부 프레임이 제한된 환경이라면 아래 <strong>GeoGebra 원본에서 열기</strong>를 눌러주세요.</span>
        </div>
        <iframe
          class="modal-iframe"
          src="${ggbEmbedUrl(item.id, 980, 600)}"
          title="${escapeHtml(item.title)} — GeoGebra 인터랙티브"
          allowfullscreen
        ></iframe>
      </div>
    `;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeViewerModal() {
  const modal = document.getElementById("viewerModal");
  const bodyEl = document.getElementById("modalBody");
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (bodyEl) bodyEl.innerHTML = "";
  state.activeModalItem = null;
}

function initModal() {
  const modal = document.getElementById("viewerModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const copyBtn = document.getElementById("modalCopyBtn");

  if (closeBtn) closeBtn.addEventListener("click", closeViewerModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeViewerModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.activeModalItem) {
      closeViewerModal();
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!state.activeModalItem) return;
      const url = ggbPageUrl(state.activeModalItem.id);
      try {
        await navigator.clipboard.writeText(url);
        showToast("GeoGebra 링크가 클립보드에 복사되었습니다.");
      } catch {
        showToast(url);
      }
    });
  }
}

// ============================================================================
// Bootstrap
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroStage();
  renderFeaturedCollections();
  initResourceLibrary();
  renderLecturesSection();
  renderBookCategories();
  renderBooks();
  renderCommunityAndTimeline();
  initModal();
});
