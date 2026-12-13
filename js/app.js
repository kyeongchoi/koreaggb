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
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'%3E%3Crect width='640' height='400' fill='%23f6f5f0'/%3E%3Cellipse cx='320' cy='200' rx='118' ry='72' transform='rotate(-22 320 200)' fill='none' stroke='%23111318' stroke-opacity='0.22' stroke-width='4'/%3E%3Ccircle cx='240' cy='166' r='9' fill='%232546ec'/%3E%3Ccircle cx='340' cy='128' r='9' fill='%23f04b32'/%3E%3Ccircle cx='426' cy='180' r='9' fill='%232546ec'/%3E%3Ccircle cx='366' cy='266' r='9' fill='%23111318'/%3E%3Ccircle cx='258' cy='252' r='9' fill='%232546ec'/%3E%3C/svg%3E";

const CATEGORY_MAP = Object.fromEntries(RESOURCE_CATEGORIES.map((c) => [c.id, c.label]));
const RESOURCE_BY_ID = new Map(GEOGEBRA_RESOURCES.map((r) => [r.id, r]));

const QUICK_NAV_ITEMS = [
  { kind: "nav", label: "대표 지오지브라 작품집", sub: "섹션 01", href: "#featured" },
  { kind: "nav", label: "인터랙티브 자료실 (142+)", sub: "섹션 02", href: "#resources" },
  { kind: "nav", label: "동영상 강의 & 사용법 가이드", sub: "섹션 03", href: "#lectures" },
  { kind: "nav", label: "연구소 출간 도서 & 연계 교재", sub: "섹션 04", href: "#books" },
  { kind: "nav", label: "공식 커뮤니티 (네이버 카페 · 밴드)", sub: "섹션 05", href: "#community" },
  { kind: "nav", label: "한국지오지브라연구소 소개 & 연혁", sub: "섹션 06", href: "#about" },
];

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
  cmdOpen: false,
  cmdItems: [],
  cmdSelectedIdx: 0,
};

// ============================================================================
// 0. Theme Toggle, Scroll Effects, Spotlight & Living Math Canvas
// ============================================================================
function initTheme() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  if (!toggleBtn) return;

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
    try {
      localStorage.setItem("kgi-theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const initial = document.documentElement.getAttribute("data-theme") || "light";
  toggleBtn.setAttribute("aria-pressed", String(initial === "dark"));

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(next === "dark" ? "다크 스튜디오 모드로 전환되었습니다." : "라이트 에디토리얼 모드로 전환되었습니다.");
  });
}

function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const header = document.querySelector(".site-header");

  const updateScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (header) header.classList.toggle("scrolled", scrollTop > 18);
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Scroll-driven reveal for editorial sections
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }
}

function initCardSpotlight() {
  document.addEventListener(
    "pointermove",
    (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );
}

function initMathCanvas() {
  const canvas = document.getElementById("mathCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let pointerX = 0.5;
  let pointerY = 0.5;
  let targetX = 0.5;
  let targetY = 0.5;
  let rafId = null;

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      if (width > 0 && height > 0) {
        targetX = Math.max(0, Math.min(1, e.clientX / window.innerWidth));
        targetY = Math.max(0, Math.min(1, e.clientY / window.innerHeight));
      }
    },
    { passive: true }
  );

  resize();

  const drawFrame = (time) => {
    const t = prefersReduced ? 0 : time * 0.00032;
    pointerX += (targetX - pointerX) * 0.04;
    pointerY += (targetY - pointerY) * 0.04;

    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const lineColor = isDark ? "rgba(94, 129, 255, 0.14)" : "rgba(37, 70, 236, 0.09)";
    const axisColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(17, 19, 24, 0.055)";
    const nodePrimary = isDark ? "rgba(94, 129, 255, 0.52)" : "rgba(37, 70, 236, 0.38)";
    const nodeSignal = isDark ? "rgba(255, 99, 71, 0.65)" : "rgba(240, 75, 50, 0.55)";

    const cx = width * (0.28 + (pointerX - 0.5) * 0.04);
    const cy = height * (0.48 + (pointerY - 0.5) * 0.04);

    // Subtle drafting axes crosshairs
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, height);
    ctx.stroke();

    // Parametric orbital harmonic curves inspired by GeoGebra geometry
    const baseR = Math.min(width, height) * 0.44;
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.15;

    for (let ring = 0; ring < 3; ring++) {
      const rx = baseR * (0.68 + ring * 0.24);
      const ry = rx * (0.46 + ring * 0.08);
      const rot = -0.42 + ring * 0.28 + Math.sin(t + ring) * 0.06;

      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const theta = (i / 140) * Math.PI * 2;
        const px = Math.cos(theta) * rx;
        const py = Math.sin(theta) * ry;
        const x = cx + px * Math.cos(rot) - py * Math.sin(rot);
        const y = cy + px * Math.sin(rot) + py * Math.cos(rot);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Focal orbital point traveling along curve
      const phase = t * (1.2 - ring * 0.25) + ring * 2.1;
      const fx = Math.cos(phase) * rx;
      const fy = Math.sin(phase) * ry;
      const gx = cx + fx * Math.cos(rot) - fy * Math.sin(rot);
      const gy = cy + fx * Math.sin(rot) + fy * Math.cos(rot);

      ctx.beginPath();
      ctx.arc(gx, gy, ring === 1 ? 4 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = ring === 1 ? nodeSignal : nodePrimary;
      ctx.fill();
    }

    if (!prefersReduced) {
      rafId = requestAnimationFrame(drawFrame);
    }
  };

  if (prefersReduced) {
    drawFrame(0);
  } else {
    rafId = requestAnimationFrame(drawFrame);
  }

  // Pause animation when tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (prefersReduced) return;
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(drawFrame);
    }
  });
}

// ============================================================================
// 1. Mobile Drawer & Navigation
// ============================================================================
function initNavigation() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");

  const closeDrawer = () => {
    if (!drawer || !menuBtn) return;
    drawer.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
  };

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    });

    drawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", closeDrawer);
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
            ▶ 바로 실행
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
// 3. Featured Collections (Asymmetric Bento Grid)
// ============================================================================
function renderFeaturedCollections() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;

  grid.innerHTML = FEATURED_COLLECTIONS.map(
    (item) => `
      <button type="button" class="featured-card spotlight-card" data-featured-id="${escapeHtml(item.id)}">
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
          <div class="featured-foot">
            <span>컬렉션 열기</span>
            <span class="featured-foot-arrow" aria-hidden="true">↗</span>
          </div>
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
        <p style="margin: 0 0 10px; font-weight: 700; color: var(--ink-900)">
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
        <button type="button" class="resource-card spotlight-card" data-resource-id="${escapeHtml(item.id)}">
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
        <article class="video-card spotlight-card">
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
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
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
          <span class="syllabus-arrow" aria-hidden="true">↗</span>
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
          <span class="syllabus-num teal mono">${escapeHtml(lec.num)}</span>
          <div class="syllabus-info">
            <div class="syllabus-title">${escapeHtml(lec.title)}</div>
            <div class="syllabus-ref">${escapeHtml(lec.ref)}</div>
          </div>
          <span class="syllabus-arrow" aria-hidden="true">↗</span>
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
        <article class="guide-card spotlight-card">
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
        <article class="book-card spotlight-card">
          <div class="book-header">
            <div class="book-spine" style="background: ${escapeHtml(book.color)}" aria-hidden="true">
              GGB
            </div>
            <div style="flex: 1; min-width: 0">
              <span class="badge badge-brand" style="margin-bottom: 7px">${escapeHtml(book.tag)}</span>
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
            <div class="stage-iframe-loading">
              <span>GeoGebra Book 미리보기를 불러오는 중입니다...</span>
              <span style="font-size: 0.78rem">전체 목차는 아래 <strong>GeoGebra 원본에서 열기</strong>에서 확인하세요.</span>
            </div>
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
  if (!state.cmdOpen) document.body.style.overflow = "";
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
// 9. Command Palette Quick Search (⌘K / Ctrl+K)
// ============================================================================
function buildCommandResults(query) {
  const q = query.trim().toLowerCase();
  const items = [];

  if (!q) {
    // Show featured resources + quick navigation when empty
    FEATURED_COLLECTIONS.slice(0, 4).forEach((f) => {
      items.push({
        group: "추천 작품집",
        kind: "resource",
        label: f.title,
        sub: "GeoGebra Book",
        badgeClass: "badge-book",
        badgeText: "Book",
        resource: RESOURCE_BY_ID.get(f.id) || f,
      });
    });
    QUICK_NAV_ITEMS.forEach((n) => {
      items.push({
        group: "빠른 섹션 이동",
        kind: "nav",
        label: n.label,
        sub: n.sub,
        badgeClass: "badge-brand",
        badgeText: "이동",
        href: n.href,
      });
    });
    return items;
  }

  // Search 142+ GeoGebra Resources
  const matchedResources = GEOGEBRA_RESOURCES.filter((r) => {
    const hay = `${r.title} ${r.id} ${CATEGORY_MAP[r.category] || ""}`.toLowerCase();
    return hay.includes(q);
  }).slice(0, 12);

  matchedResources.forEach((r) => {
    const isBook = r.type === "book";
    items.push({
      group: "인터랙티브 자료실",
      kind: "resource",
      label: r.title,
      sub: `${CATEGORY_MAP[r.category] || ""} · ${r.id}`,
      badgeClass: isBook ? "badge-book" : "badge-activity",
      badgeText: isBook ? "Book" : "Activity",
      resource: r,
    });
  });

  // Search Books
  BOOKS.filter((b) => `${b.title} ${b.tag} ${b.desc}`.toLowerCase().includes(q))
    .slice(0, 5)
    .forEach((b) => {
      items.push({
        group: "연구소 출간 도서",
        kind: b.ggbId ? "resource" : "nav",
        label: b.title,
        sub: b.tag,
        badgeClass: "badge-brand",
        badgeText: "도서",
        resource: b.ggbId ? RESOURCE_BY_ID.get(b.ggbId) : null,
        href: "#books",
      });
    });

  // Search Quick Nav
  QUICK_NAV_ITEMS.filter((n) => n.label.toLowerCase().includes(q)).forEach((n) => {
    items.push({
      group: "페이지 섹션",
      kind: "nav",
      label: n.label,
      sub: n.sub,
      badgeClass: "badge-brand",
      badgeText: "이동",
      href: n.href,
    });
  });

  return items;
}

function renderCommandResults(query = "") {
  const resultsEl = document.getElementById("cmdResults");
  const countEl = document.getElementById("cmdCount");
  if (!resultsEl) return;

  state.cmdItems = buildCommandResults(query);
  state.cmdSelectedIdx = 0;

  if (countEl) {
    countEl.textContent = query.trim()
      ? `${state.cmdItems.length}건 검색됨`
      : `${GEOGEBRA_RESOURCES.length}개 자료 · ${BOOKS.length}권 도서 인덱스`;
  }

  if (state.cmdItems.length === 0) {
    resultsEl.innerHTML = `
      <div class="cmd-empty">
        '<strong>${escapeHtml(query)}</strong>'에 일치하는 자료나 도서가 없습니다.
      </div>
    `;
    return;
  }

  let currentGroup = "";
  const html = [];
  state.cmdItems.forEach((item, idx) => {
    if (item.group !== currentGroup) {
      currentGroup = item.group;
      html.push(`<div class="cmd-group-label">${escapeHtml(currentGroup)}</div>`);
    }
    html.push(`
      <button
        type="button"
        class="cmd-item ${idx === state.cmdSelectedIdx ? "selected" : ""}"
        role="option"
        aria-selected="${idx === state.cmdSelectedIdx}"
        data-cmd-idx="${idx}"
      >
        <span class="cmd-item-main">
          <span class="badge ${item.badgeClass}">${escapeHtml(item.badgeText)}</span>
          <span class="cmd-item-title">${escapeHtml(item.label)}</span>
        </span>
        <span class="cmd-item-sub mono">${escapeHtml(item.sub)}</span>
      </button>
    `);
  });

  resultsEl.innerHTML = html.join("");

  resultsEl.querySelectorAll(".cmd-item").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      state.cmdSelectedIdx = Number(el.dataset.cmdIdx);
      updateCmdHighlight();
    });
    el.addEventListener("click", () => {
      executeCommandItem(Number(el.dataset.cmdIdx));
    });
  });
}

function updateCmdHighlight() {
  const resultsEl = document.getElementById("cmdResults");
  if (!resultsEl) return;
  resultsEl.querySelectorAll(".cmd-item").forEach((el) => {
    const isSel = Number(el.dataset.cmdIdx) === state.cmdSelectedIdx;
    el.classList.toggle("selected", isSel);
    el.setAttribute("aria-selected", String(isSel));
    if (isSel) el.scrollIntoView({ block: "nearest" });
  });
}

function executeCommandItem(idx) {
  const item = state.cmdItems[idx];
  if (!item) return;
  closeCommandPalette();

  if (item.kind === "resource" && item.resource) {
    openViewerModal(item.resource);
  } else if (item.href) {
    const target = document.querySelector(item.href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }
}

function openCommandPalette() {
  const modal = document.getElementById("commandModal");
  const input = document.getElementById("cmdSearchInput");
  if (!modal || !input) return;

  state.cmdOpen = true;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  input.value = "";
  renderCommandResults("");
  requestAnimationFrame(() => input.focus());
}

function closeCommandPalette() {
  const modal = document.getElementById("commandModal");
  if (!modal) return;

  state.cmdOpen = false;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!state.activeModalItem) document.body.style.overflow = "";
}

function initCommandPalette() {
  const modal = document.getElementById("commandModal");
  const input = document.getElementById("cmdSearchInput");
  const closeBtn = document.getElementById("cmdCloseBtn");
  const triggers = [
    document.getElementById("openCmdBtn"),
    document.getElementById("mobileCmdBtn"),
    document.getElementById("resourcesQuickSearchBtn"),
  ].filter(Boolean);

  triggers.forEach((btn) => btn.addEventListener("click", openCommandPalette));
  if (closeBtn) closeBtn.addEventListener("click", closeCommandPalette);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCommandPalette();
    });
  }

  if (input) {
    input.addEventListener("input", (e) => {
      renderCommandResults(e.target.value);
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (state.cmdOpen) closeCommandPalette();
      else openCommandPalette();
      return;
    }

    if (e.key === "Escape") {
      if (state.cmdOpen) {
        closeCommandPalette();
      } else if (state.activeModalItem) {
        closeViewerModal();
      }
      return;
    }

    if (!state.cmdOpen || state.cmdItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      state.cmdSelectedIdx = (state.cmdSelectedIdx + 1) % state.cmdItems.length;
      updateCmdHighlight();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.cmdSelectedIdx =
        (state.cmdSelectedIdx - 1 + state.cmdItems.length) % state.cmdItems.length;
      updateCmdHighlight();
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeCommandItem(state.cmdSelectedIdx);
    }
  });
}

// ============================================================================
// Bootstrap
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initScrollEffects();
  initCardSpotlight();
  initMathCanvas();
  initNavigation();
  initHeroStage();
  renderFeaturedCollections();
  initResourceLibrary();
  renderLecturesSection();
  renderBookCategories();
  renderBooks();
  renderCommunityAndTimeline();
  initModal();
  initCommandPalette();
});
