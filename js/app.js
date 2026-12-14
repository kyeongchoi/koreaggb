(() => {
  "use strict";

  const CONFIG = window.GIK_CONFIG || {};
  const GAS_URL = (CONFIG.GAS_WEB_APP_URL || "").trim();
  const IS_LIVE_GAS = GAS_URL.startsWith("https://script.google.com/");
  const LOCAL_STORAGE_KEY = "gik_demo_notices_v1";
  const GEOGEBRA_PROFILE_URL = "https://www.geogebra.org/u/kyeong";

  /* --------------------------------------------------------------------------
   * 1. Curated GeoGebra Resources (Direct /m/ links from geogebra.org/u/kyeong)
   * ------------------------------------------------------------------------*/
  const RESOURCES = [
    {
      category: "curriculum",
      categoryLabel: "교과 수학·기하",
      type: "활동 (Activity)",
      title: "코사인 그래프의 형성 원리",
      description:
        "단위원 위의 동점 움직임과 코사인 함수 그래프가 어떻게 형성되는지 직접 조작하며 원리를 탐구하는 동적 애플릿입니다.",
      keywords: ["코사인 그래프", "삼각함수", "단위원"],
      url: "https://www.geogebra.org/m/wbyyp5es",
      thumb:
        "https://www.geogebra.org/resource/qhfvjnwh/Bmy1EKVitOoF60cJ/material-qhfvjnwh-thumb.png",
    },
    {
      category: "curriculum",
      categoryLabel: "교과 수학·기하",
      type: "활동 (Activity)",
      title: "함수 그래프 맞추기 게임",
      description:
        "주어진 그래프의 개형과 특징을 관찰하고 알맞은 함수식을 직접 찾아보며 함수 개념을 익히는 참여형 활동입니다.",
      keywords: ["함수 그래프", "게임형 학습", "함수식"],
      url: "https://www.geogebra.org/m/MzrZDHbD",
      thumb:
        "https://www.geogebra.org/resource/xnma4hk7/8iF1PXjK3hsE3uvM/material-xnma4hk7-thumb.png",
    },
    {
      category: "curriculum",
      categoryLabel: "교과 수학·기하",
      type: "책 (Book)",
      title: "Ellipse and Hyperbola (타원과 쌍곡선)",
      description:
        "이차곡선 중 타원과 쌍곡선의 기하학적 정의, 초점의 성질, 작도 원리를 단계별 애플릿으로 정리한 GeoGebra Book입니다.",
      keywords: ["타원", "쌍곡선", "이차곡선"],
      url: "https://www.geogebra.org/m/bhar2aye",
      thumb:
        "https://www.geogebra.org/resource/ffckmzdh/6Fc3gr8Na5SWzd06/material-ffckmzdh-thumb.png",
    },
    {
      category: "3d-prob",
      categoryLabel: "3D·확률·분석",
      type: "책 (Book)",
      title: "뫼비우스의 띠와 클라인 병",
      description:
        "안과 밖의 구분이 없는 위상수학의 대표 곡면인 뫼비우스의 띠와 클라인 병을 3차원 공간에서 회전하며 탐구합니다.",
      keywords: ["뫼비우스의 띠", "클라인 병", "3D 위상수학"],
      url: "https://www.geogebra.org/m/dsnuxy4q",
      thumb:
        "https://www.geogebra.org/resource/h4ejgtvj/c0gDrX0A1zttSTOI/material-h4ejgtvj-thumb.png",
    },
    {
      category: "3d-prob",
      categoryLabel: "3D·확률·분석",
      type: "활동 (Activity)",
      title: "세종시 소방서 - 보로노이 분석",
      description:
        "실제 도시 공간 데이터를 바탕으로 보로노이 다이어그램을 작도하여 시설 배치와 영역 분할의 수학적 원리를 분석합니다.",
      keywords: ["보로노이 다이어그램", "공간 분석", "실생활 수학"],
      url: "https://www.geogebra.org/m/zxnhdf9s",
      thumb:
        "https://www.geogebra.org/resource/zxnhdf9s/Tgk1TfttF6L0cSZy/material-zxnhdf9s-thumb.png",
    },
    {
      category: "3d-prob",
      categoryLabel: "3D·확률·분석",
      type: "활동 (Activity)",
      title: "주사위 굴리기 확률 실험",
      description:
        "반복 시행을 통해 주사위 눈의 출현 빈도와 상대도수가 수학적 확률에 수렴하는 과정을 시각적으로 확인합니다.",
      keywords: ["확률 실험", "주사위", "상대도수"],
      url: "https://www.geogebra.org/m/r3m3vbmg",
      thumb:
        "https://www.geogebra.org/resource/cgg2x97z/EO9Cjd2wdEB7sHSz/material-cgg2x97z-thumb.png",
    },
    {
      category: "steam",
      categoryLabel: "예술·STEAM 융합",
      type: "책 (Book)",
      title: "한국의 문화 유산 지오지브라 모델링",
      description:
        "우리나라 전통 건축과 문화유산 속에 담긴 기하학적 비례와 대칭 구조를 지오지브라로 정교하게 모델링한 자료집입니다.",
      keywords: ["한국 문화유산", "전통 건축", "STEAM 모델링"],
      url: "https://www.geogebra.org/m/wehtqdub",
      thumb:
        "https://www.geogebra.org/resource/qmyxsdg8/CUUnNsvmG64sZ2iN/material-qmyxsdg8-thumb.png",
    },
    {
      category: "steam",
      categoryLabel: "예술·STEAM 융합",
      type: "책 (Book)",
      title: "고흐 작품 지오지브라 작도 (20작품)",
      description:
        "빈센트 반 고흐의 대표 명화 20작품을 지오지브라의 기하 작도와 수식으로 재해석한 수학·예술 융합 컬렉션입니다.",
      keywords: ["고흐 명화", "20작품", "수학·예술 융합"],
      url: "https://www.geogebra.org/m/bfyfqch7",
      thumb:
        "https://www.geogebra.org/resource/xhrcv6sy/pMf48f7gaLwsEgKC/material-xhrcv6sy-thumb.png",
    },
    {
      category: "steam",
      categoryLabel: "예술·STEAM 융합",
      type: "책 (Book)",
      title: "체스판과 체스말",
      description:
        "체스판의 격자 구조와 입체 체스말을 지오지브라 3D 회전체 및 기하 모델링 기법으로 구현한 창의 프로젝트입니다.",
      keywords: ["체스판", "3D 회전체", "창의 모델링"],
      url: "https://www.geogebra.org/m/fny8ycpg",
      thumb:
        "https://www.geogebra.org/resource/kzrhqz3d/3DNPzjeQzBJlb5TQ/material-kzrhqz3d-thumb.png",
    },
  ];

  /* --------------------------------------------------------------------------
   * 2. Default Demo Notices (used only before GAS_WEB_APP_URL is configured)
   * ------------------------------------------------------------------------*/
  const DEFAULT_DEMO_NOTICES = [
    {
      id: "demo-1",
      title: "한국 지오지브라 연구소 공식 웹사이트 오픈 안내",
      category: "공지",
      content:
        "한국 지오지브라 연구소 웹사이트가 새롭게 개편되었습니다.\n\nGeoGebra 공식 자료실(geogebra.org/u/kyeong)의 주요 학습자료와 웹 계산기 체험, 교사 연수 및 연구소 공지사항을 한곳에서 편리하게 확인하실 수 있습니다.\n\n관련 문의는 kyeong@mokwon.ac.kr로 연락해 주시기 바랍니다.",
      link: "https://www.geogebra.org/u/kyeong",
      pinned: true,
      createdAt: "2026-12-10",
    },
    {
      id: "demo-2",
      title: "지오지브라 3D 모델링 및 AI 연계 수학교육 자료 업데이트",
      category: "자료",
      content:
        "천구, 구면 삼각형, 곡면의 교차 등 3D 기하학 자료와 확률·통계 시뮬레이션(퀸컹크스, 큰 수의 법칙), 예술 융합 명화 작도 컬렉션이 자료실에 정리되었습니다.\n\n수업 및 탐구 활동에 자유롭게 활용해 보시기 바랍니다.",
      link: "https://www.geogebra.org/u/kyeong",
      pinned: false,
      createdAt: "2026-12-05",
    },
    {
      id: "demo-3",
      title: "초·중등 수학교사 대상 지오지브라 활용 연수 안내",
      category: "연수",
      content:
        "학교 현장에서 바로 적용할 수 있는 지오지브라 동적 학습자료 제작 및 수업 설계 연수를 안내드립니다.\n\n단체 연수 및 특강 문의는 공식 이메일(kyeong@mokwon.ac.kr)로 신청해 주세요.",
      link: "",
      pinned: false,
      createdAt: "2026-11-28",
    },
  ];

  /* --------------------------------------------------------------------------
   * 3. State
   * ------------------------------------------------------------------------*/
  let notices = [];
  let activeNoticeCategory = "전체";
  let noticeSearchQuery = "";
  let activeResourceFilter = "all";
  let adminPassword = "";
  let isAdminAuthenticated = false;

  /* --------------------------------------------------------------------------
   * 4. DOM Elements
   * ------------------------------------------------------------------------*/
  const el = {
    currentYear: document.getElementById("currentYear"),
    menuToggle: document.getElementById("menuToggle"),
    navLinks: document.getElementById("navLinks"),
    heroCanvas: document.getElementById("heroCanvas"),
    // Notices
    syncStatusBadge: document.getElementById("syncStatusBadge"),
    noticeList: document.getElementById("noticeList"),
    noticeFilterPills: document.getElementById("noticeFilterPills"),
    noticeSearchInput: document.getElementById("noticeSearchInput"),
    // Detail modal
    noticeDetailModal: document.getElementById("noticeDetailModal"),
    detailModalCategory: document.getElementById("detailModalCategory"),
    detailModalDate: document.getElementById("detailModalDate"),
    detailModalTitle: document.getElementById("detailModalTitle"),
    detailModalContent: document.getElementById("detailModalContent"),
    detailModalLinkWrap: document.getElementById("detailModalLinkWrap"),
    detailModalLink: document.getElementById("detailModalLink"),
    // Admin modal
    openAdminBtn: document.getElementById("openAdminBtn"),
    adminModal: document.getElementById("adminModal"),
    adminStatusBox: document.getElementById("adminStatusBox"),
    adminLoginView: document.getElementById("adminLoginView"),
    adminLoginForm: document.getElementById("adminLoginForm"),
    adminPasswordInput: document.getElementById("adminPasswordInput"),
    adminLoginBtn: document.getElementById("adminLoginBtn"),
    adminLoginHint: document.getElementById("adminLoginHint"),
    adminDashboardView: document.getElementById("adminDashboardView"),
    adminLogoutBtn: document.getElementById("adminLogoutBtn"),
    noticeForm: document.getElementById("noticeForm"),
    editNoticeId: document.getElementById("editNoticeId"),
    noticeCategoryInput: document.getElementById("noticeCategoryInput"),
    noticePinnedInput: document.getElementById("noticePinnedInput"),
    noticeTitleInput: document.getElementById("noticeTitleInput"),
    noticeContentInput: document.getElementById("noticeContentInput"),
    noticeLinkInput: document.getElementById("noticeLinkInput"),
    saveNoticeBtn: document.getElementById("saveNoticeBtn"),
    cancelEditBtn: document.getElementById("cancelEditBtn"),
    adminFormMessage: document.getElementById("adminFormMessage"),
    adminNoticeList: document.getElementById("adminNoticeList"),
    // Resources & Lab
    resourceFilterPills: document.getElementById("resourceFilterPills"),
    resourceGrid: document.getElementById("resourceGrid"),
    labTabs: document.getElementById("labTabs"),
    ggbLabContainer: document.getElementById("ggbLabContainer"),
    ggbLabPlaceholder: document.getElementById("ggbLabPlaceholder"),
    labPlaceholderTitle: document.getElementById("labPlaceholderTitle"),
    startLabBtn: document.getElementById("startLabBtn"),
  };

  /* --------------------------------------------------------------------------
   * 5. Utilities
   * ------------------------------------------------------------------------*/
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(dateStr) {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return String(dateStr).slice(0, 10);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}.${m}.${day}`;
  }

  function sortNotices(list) {
    return [...list].sort((a, b) => {
      const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    });
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
   * 6. Hero Geometric Canvas Animation
   * ------------------------------------------------------------------------*/
  function initHeroCanvas() {
    const canvas = el.heroCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let angle = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Subtle coordinate grid
      ctx.strokeStyle = "rgba(82, 82, 224, 0.06)";
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Dynamic cosine wave
      ctx.beginPath();
      ctx.strokeStyle = "rgba(82, 82, 224, 0.18)";
      ctx.lineWidth = 2;
      const midY = height * 0.72;
      for (let x = 0; x <= width; x += 6) {
        const y = midY + Math.cos(x * 0.012 + angle) * 34;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Dynamic circumcircle & rotating triangle
      const cx = width * 0.82;
      const cy = height * 0.34;
      const r = Math.min(width, height) * 0.18;
      if (r > 35) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(14, 165, 233, 0.22)";
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const pts = [0, 2.15, 4.35].map((offset) => ({
          x: cx + Math.cos(angle * 0.6 + offset) * r,
          y: cy + Math.sin(angle * 0.6 + offset) * r,
        }));

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        ctx.lineTo(pts[1].x, pts[1].y);
        ctx.lineTo(pts[2].x, pts[2].y);
        ctx.closePath();
        ctx.strokeStyle = "rgba(82, 82, 224, 0.24)";
        ctx.stroke();

        pts.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(82, 82, 224, 0.55)";
          ctx.fill();
        });
      }

      angle += 0.008;
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  /* --------------------------------------------------------------------------
   * 7. GeoGebra Resources & Interactive Lab
   * ------------------------------------------------------------------------*/
  function renderResources() {
    if (!el.resourceGrid) return;
    const filtered =
      activeResourceFilter === "all"
        ? RESOURCES
        : RESOURCES.filter((item) => item.category === activeResourceFilter);

    el.resourceGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="resource-card">
          ${
            item.thumb
              ? `<a
                  href="${escapeHtml(item.url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="resource-thumb-link"
                  aria-label="${escapeHtml(item.title)} 지오지브라에서 보기"
                >
                  <img
                    src="${escapeHtml(item.thumb)}"
                    alt="${escapeHtml(item.title)} 미리보기"
                    class="resource-thumb"
                    loading="lazy"
                  />
                </a>`
              : ""
          }
          <div class="resource-body">
            <div>
              <div class="resource-meta">
                <span class="resource-tag">${escapeHtml(item.categoryLabel)}</span>
                <span class="resource-type">${escapeHtml(item.type)}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.description)}</p>
              <div class="resource-keywords">
                ${item.keywords.map((kw) => `<span>#${escapeHtml(kw)}</span>`).join("")}
              </div>
            </div>
            <a
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="resource-link"
            >
              지오지브라에서 바로 보기 ↗
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  function loadDeployGgbScript() {
    if (window.GGBApplet) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-ggb-deploy="true"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error("deployggb.js load failed")), {
          once: true,
        });
        return;
      }
      const script = document.createElement("script");
      script.src = "https://www.geogebra.org/apps/deployggb.js";
      script.async = true;
      script.dataset.ggbDeploy = "true";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("deployggb.js load failed"));
      document.head.appendChild(script);
    });
  }

  function initInteractiveLab() {
    if (!el.labTabs || !el.ggbLabContainer) return;
    const apps = {
      graphing: {
        label: "그래픽 계산기 (Graphing)",
        appName: "graphing",
        fallbackUrl: "https://www.geogebra.org/graphing?embed&lang=ko",
      },
      geometry: {
        label: "기하 (Geometry)",
        appName: "geometry",
        fallbackUrl: "https://www.geogebra.org/geometry?embed&lang=ko",
      },
      "3d": {
        label: "3차원 계산기 (3D)",
        appName: "3d",
        fallbackUrl: "https://www.geogebra.org/3d?embed&lang=ko",
      },
      classic: {
        label: "클래식 (Classic)",
        appName: "classic",
        fallbackUrl: "https://www.geogebra.org/classic?embed&lang=ko",
      },
    };

    let selectedApp = "graphing";
    let isLabStarted = false;

    async function launchLab(appKey) {
      const target = apps[appKey];
      if (!target) return;
      isLabStarted = true;

      if (el.startLabBtn) {
        el.startLabBtn.disabled = true;
        el.startLabBtn.textContent = "한국어 지오지브라 불러오는 중...";
      }

      try {
        await loadDeployGgbScript();
        if (el.ggbLabPlaceholder) el.ggbLabPlaceholder.hidden = true;
        el.ggbLabContainer.hidden = false;
        el.ggbLabContainer.innerHTML = "";

        const hostId = "ggb-applet-host";
        const hostDiv = document.createElement("div");
        hostDiv.id = hostId;
        el.ggbLabContainer.appendChild(hostDiv);

        const rect = el.ggbLabContainer.getBoundingClientRect();
        const width = Math.max(Math.floor(rect.width), 320);
        const height = Math.max(Math.floor(rect.height), 540);

        const params = {
          appName: target.appName,
          width,
          height,
          showToolBar: true,
          showAlgebraInput: true,
          showMenuBar: true,
          language: "ko",
          country: "KR",
        };

        const applet = new window.GGBApplet(params, true);
        applet.inject(hostId);
      } catch {
        // Fallback to iframe if deployggb.js fails
        if (el.ggbLabPlaceholder) el.ggbLabPlaceholder.hidden = true;
        el.ggbLabContainer.hidden = false;
        el.ggbLabContainer.innerHTML = `<iframe title="GeoGebra 웹 계산기" src="${escapeHtml(
          target.fallbackUrl
        )}" allowfullscreen></iframe>`;
      } finally {
        if (el.startLabBtn) {
          el.startLabBtn.disabled = false;
          el.startLabBtn.textContent = "지오지브라 웹 계산기 시작하기";
        }
      }
    }

    el.startLabBtn?.addEventListener("click", () => {
      launchLab(selectedApp);
    });

    el.labTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".lab-tab");
      if (!btn) return;
      const appKey = btn.dataset.app;
      if (!apps[appKey]) return;

      selectedApp = appKey;
      el.labTabs.querySelectorAll(".lab-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (isLabStarted) {
        launchLab(appKey);
      } else if (el.labPlaceholderTitle) {
        el.labPlaceholderTitle.textContent = apps[appKey].label;
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 8. Notice Data Layer (Google Apps Script API + Local Demo Fallback)
   * ------------------------------------------------------------------------*/
  function loadLocalNotices() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return sortNotices(parsed);
      }
    } catch {
      // ignore storage error
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_DEMO_NOTICES));
    return sortNotices(DEFAULT_DEMO_NOTICES);
  }

  function saveLocalNotices(list) {
    const sorted = sortNotices(list);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sorted));
    return sorted;
  }

  async function gasPost(payload) {
    // Use text/plain to avoid CORS preflight with Google Apps Script Web Apps
    const res = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`서버 응답 오류 (${res.status})`);
    }
    const data = await res.json();
    if (!data.ok) {
      throw new Error(data.error || "요청 처리에 실패했습니다.");
    }
    return data;
  }

  async function fetchNotices() {
    updateSyncBadge();

    if (!IS_LIVE_GAS) {
      notices = loadLocalNotices();
      renderNotices();
      renderAdminNoticeList();
      return;
    }

    el.noticeList.innerHTML = `<div class="notice-loading">Google Apps Script에서 공지사항을 불러오는 중입니다...</div>`;

    try {
      const url = `${GAS_URL}${GAS_URL.includes("?") ? "&" : "?"}action=list&t=${Date.now()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data.ok || !Array.isArray(data.notices)) {
        throw new Error(data.error || "잘못된 응답 형식");
      }
      notices = sortNotices(data.notices);
      renderNotices();
      renderAdminNoticeList();
    } catch (err) {
      el.noticeList.innerHTML = `
        <div class="notice-empty">
          공지사항을 불러오지 못했습니다. Google Apps Script 배포 URL과 권한 설정을 확인해 주세요.<br />
          <small>(${escapeHtml(err.message)})</small>
        </div>
      `;
    }
  }

  function updateSyncBadge() {
    if (!el.syncStatusBadge) return;
    if (IS_LIVE_GAS) {
      el.syncStatusBadge.textContent = "● Google Apps Script 연동됨";
      el.syncStatusBadge.className = "sync-badge live";
    } else {
      el.syncStatusBadge.textContent = "● 데모 모드 (GAS 미연동)";
      el.syncStatusBadge.className = "sync-badge demo";
    }
  }

  /* --------------------------------------------------------------------------
   * 9. Notice Rendering & Detail View
   * ------------------------------------------------------------------------*/
  function renderNotices() {
    if (!el.noticeList) return;
    const q = noticeSearchQuery.trim().toLowerCase();
    const filtered = notices.filter((item) => {
      const catMatch =
        activeNoticeCategory === "전체" || item.category === activeNoticeCategory;
      const textMatch =
        !q ||
        String(item.title || "").toLowerCase().includes(q) ||
        String(item.content || "").toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (filtered.length === 0) {
      el.noticeList.innerHTML = `<div class="notice-empty">표시할 공지사항이 없습니다.</div>`;
      return;
    }

    el.noticeList.innerHTML = filtered
      .map(
        (item) => `
        <button
          type="button"
          class="notice-item ${item.pinned ? "is-pinned" : ""}"
          data-notice-id="${escapeHtml(item.id)}"
        >
          <span class="notice-badges">
            ${item.pinned ? `<span class="pin-tag">고정</span>` : ""}
            <span class="notice-badge" data-cat="${escapeHtml(item.category || "공지")}">
              ${escapeHtml(item.category || "공지")}
            </span>
          </span>
          <span class="notice-title-wrap">
            <span class="notice-title">${escapeHtml(item.title)}</span>
            <span class="notice-excerpt">${escapeHtml(String(item.content || "").replace(/\s+/g, " "))}</span>
          </span>
          <span class="notice-date">${escapeHtml(formatDate(item.createdAt))}</span>
        </button>
      `
      )
      .join("");
  }

  function openNoticeDetail(id) {
    const item = notices.find((n) => String(n.id) === String(id));
    if (!item) return;

    el.detailModalCategory.textContent = item.category || "공지";
    el.detailModalCategory.setAttribute("data-cat", item.category || "공지");
    el.detailModalDate.textContent = formatDate(item.createdAt);
    el.detailModalTitle.textContent = item.title || "";
    el.detailModalContent.textContent = item.content || "";

    if (item.link && /^https?:\/\//i.test(item.link)) {
      el.detailModalLink.href = item.link;
      el.detailModalLinkWrap.hidden = false;
    } else {
      el.detailModalLinkWrap.hidden = true;
    }

    openModal(el.noticeDetailModal);
  }

  /* --------------------------------------------------------------------------
   * 10. Notice Admin Panel (Google Apps Script CRUD)
   * ------------------------------------------------------------------------*/
  function updateAdminStatusBox() {
    if (!el.adminStatusBox) return;
    if (IS_LIVE_GAS) {
      el.adminStatusBox.className = "admin-status-box live";
      el.adminStatusBox.innerHTML =
        "<strong>Google Apps Script 실시간 연동 중</strong><br />등록·수정·삭제한 공지사항은 연결된 Google 스프레드시트에 즉시 반영됩니다.";
      el.adminLoginHint.textContent =
        "Apps Script의 스크립트 속성(ADMIN_PASSWORD)에 저장된 비밀번호를 입력하세요.";
    } else {
      el.adminStatusBox.className = "admin-status-box demo";
      el.adminStatusBox.innerHTML =
        "<strong>로컬 데모 모드</strong> — <code>js/config.js</code>에 Google Apps Script 배포 URL을 입력하면 실시간 구글 시트 연동으로 전환됩니다.";
      el.adminLoginHint.textContent = `현재 데모 모드 테스트 비밀번호: ${CONFIG.DEMO_ADMIN_PASSWORD || "admin1234"}`;
    }
  }

  function setAdminFormMessage(text, type = "") {
    el.adminFormMessage.textContent = text;
    el.adminFormMessage.className = `form-message ${type}`.trim();
  }

  function resetNoticeForm() {
    el.editNoticeId.value = "";
    el.noticeCategoryInput.value = "공지";
    el.noticePinnedInput.checked = false;
    el.noticeTitleInput.value = "";
    el.noticeContentInput.value = "";
    el.noticeLinkInput.value = "";
    el.saveNoticeBtn.textContent = "공지 등록";
    el.cancelEditBtn.hidden = true;
  }

  function renderAdminNoticeList() {
    if (!el.adminNoticeList) return;
    if (notices.length === 0) {
      el.adminNoticeList.innerHTML = `<p class="form-hint">등록된 공지사항이 없습니다.</p>`;
      return;
    }

    el.adminNoticeList.innerHTML = notices
      .map(
        (item) => `
        <div class="admin-notice-row">
          <div class="admin-notice-row-info">
            <strong>${item.pinned ? "📌 " : ""}[${escapeHtml(item.category || "공지")}] ${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(formatDate(item.createdAt))}</small>
          </div>
          <div class="admin-row-actions">
            <button type="button" class="btn-outline-sm" data-admin-edit="${escapeHtml(item.id)}">수정</button>
            <button type="button" class="btn-danger-sm" data-admin-delete="${escapeHtml(item.id)}">삭제</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    const inputPw = el.adminPasswordInput.value.trim();
    if (!inputPw) return;

    el.adminLoginBtn.disabled = true;
    el.adminLoginBtn.textContent = "확인 중...";

    try {
      if (IS_LIVE_GAS) {
        await gasPost({ action: "verify", password: inputPw });
      } else {
        const expected = CONFIG.DEMO_ADMIN_PASSWORD || "admin1234";
        if (inputPw !== expected) {
          throw new Error("데모 비밀번호가 일치하지 않습니다.");
        }
      }

      adminPassword = inputPw;
      isAdminAuthenticated = true;
      el.adminPasswordInput.value = "";
      el.adminLoginView.hidden = true;
      el.adminDashboardView.hidden = false;
      setAdminFormMessage("");
      renderAdminNoticeList();
    } catch (err) {
      el.adminLoginHint.textContent = `인증 실패: ${err.message}`;
      el.adminLoginHint.style.color = "#dc2626";
    } finally {
      el.adminLoginBtn.disabled = false;
      el.adminLoginBtn.textContent = "로그인";
    }
  }

  async function handleSaveNotice(e) {
    e.preventDefault();
    if (!isAdminAuthenticated) return;

    const id = el.editNoticeId.value.trim();
    const payloadNotice = {
      title: el.noticeTitleInput.value.trim(),
      category: el.noticeCategoryInput.value,
      pinned: el.noticePinnedInput.checked,
      content: el.noticeContentInput.value.trim(),
      link: el.noticeLinkInput.value.trim(),
    };

    if (!payloadNotice.title || !payloadNotice.content) {
      setAdminFormMessage("제목과 내용을 모두 입력해 주세요.", "error");
      return;
    }

    el.saveNoticeBtn.disabled = true;
    setAdminFormMessage("저장하는 중입니다...");

    try {
      if (IS_LIVE_GAS) {
        const action = id ? "update" : "create";
        const res = await gasPost({
          action,
          password: adminPassword,
          id,
          ...payloadNotice,
        });
        notices = sortNotices(res.notices || []);
      } else {
        const today = new Date().toISOString().slice(0, 10);
        if (id) {
          notices = saveLocalNotices(
            notices.map((n) => (n.id === id ? { ...n, ...payloadNotice } : n))
          );
        } else {
          notices = saveLocalNotices([
            {
              id: `demo-${Date.now()}`,
              ...payloadNotice,
              createdAt: today,
            },
            ...notices,
          ]);
        }
      }

      renderNotices();
      renderAdminNoticeList();
      resetNoticeForm();
      setAdminFormMessage(
        id ? "공지사항이 수정되었습니다." : "새 공지사항이 등록되었습니다.",
        "success"
      );
    } catch (err) {
      setAdminFormMessage(`저장 실패: ${err.message}`, "error");
    } finally {
      el.saveNoticeBtn.disabled = false;
    }
  }

  async function handleDeleteNotice(id) {
    if (!isAdminAuthenticated) return;
    if (!window.confirm("이 공지사항을 삭제하시겠습니까?")) return;

    setAdminFormMessage("삭제하는 중입니다...");

    try {
      if (IS_LIVE_GAS) {
        const res = await gasPost({
          action: "delete",
          password: adminPassword,
          id,
        });
        notices = sortNotices(res.notices || []);
      } else {
        notices = saveLocalNotices(notices.filter((n) => String(n.id) !== String(id)));
      }

      if (el.editNoticeId.value === String(id)) {
        resetNoticeForm();
      }
      renderNotices();
      renderAdminNoticeList();
      setAdminFormMessage("공지사항이 삭제되었습니다.", "success");
    } catch (err) {
      setAdminFormMessage(`삭제 실패: ${err.message}`, "error");
    }
  }

  function startEditNotice(id) {
    const item = notices.find((n) => String(n.id) === String(id));
    if (!item) return;

    el.editNoticeId.value = item.id;
    el.noticeCategoryInput.value = item.category || "공지";
    el.noticePinnedInput.checked = Boolean(item.pinned);
    el.noticeTitleInput.value = item.title || "";
    el.noticeContentInput.value = item.content || "";
    el.noticeLinkInput.value = item.link || "";
    el.saveNoticeBtn.textContent = "공지 수정 저장";
    el.cancelEditBtn.hidden = false;
    setAdminFormMessage("수정 모드입니다. 내용을 변경한 뒤 저장해 주세요.");
    el.noticeTitleInput.focus();
  }

  /* --------------------------------------------------------------------------
   * 11. Event Bindings & Init
   * ------------------------------------------------------------------------*/
  function bindEvents() {
    // Mobile menu
    if (el.menuToggle && el.navLinks) {
      el.menuToggle.addEventListener("click", () => {
        const open = el.navLinks.classList.toggle("open");
        el.menuToggle.setAttribute("aria-expanded", String(open));
      });
      el.navLinks.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          el.navLinks.classList.remove("open");
          el.menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Notice category filter
    el.noticeFilterPills?.addEventListener("click", (e) => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      activeNoticeCategory = pill.dataset.category || "전체";
      el.noticeFilterPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderNotices();
    });

    // Notice search
    el.noticeSearchInput?.addEventListener("input", (e) => {
      noticeSearchQuery = e.target.value || "";
      renderNotices();
    });

    // Notice detail open
    el.noticeList?.addEventListener("click", (e) => {
      const btn = e.target.closest(".notice-item");
      if (!btn) return;
      openNoticeDetail(btn.dataset.noticeId);
    });

    // Resource category filter
    el.resourceFilterPills?.addEventListener("click", (e) => {
      const pill = e.target.closest(".pill");
      if (!pill) return;
      activeResourceFilter = pill.dataset.filter || "all";
      el.resourceFilterPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderResources();
    });

    // Admin modal open
    el.openAdminBtn?.addEventListener("click", () => {
      updateAdminStatusBox();
      el.adminLoginHint.style.color = "";
      openModal(el.adminModal);
    });

    // Admin login / logout / form
    el.adminLoginForm?.addEventListener("submit", handleAdminLogin);
    el.adminLogoutBtn?.addEventListener("click", () => {
      adminPassword = "";
      isAdminAuthenticated = false;
      resetNoticeForm();
      el.adminDashboardView.hidden = true;
      el.adminLoginView.hidden = false;
      updateAdminStatusBox();
    });

    el.noticeForm?.addEventListener("submit", handleSaveNotice);
    el.cancelEditBtn?.addEventListener("click", () => {
      resetNoticeForm();
      setAdminFormMessage("");
    });

    el.adminNoticeList?.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-admin-edit]");
      if (editBtn) {
        startEditNotice(editBtn.dataset.adminEdit);
        return;
      }
      const delBtn = e.target.closest("[data-admin-delete]");
      if (delBtn) {
        handleDeleteNotice(delBtn.dataset.adminDelete);
      }
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.closeModal);
        closeModal(target);
      });
    });

    [el.noticeDetailModal, el.adminModal].forEach((backdrop) => {
      backdrop?.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(el.noticeDetailModal);
        closeModal(el.adminModal);
      }
    });
  }

  function init() {
    if (el.currentYear) {
      el.currentYear.textContent = String(new Date().getFullYear());
    }
    initHeroCanvas();
    renderResources();
    initInteractiveLab();
    bindEvents();
    fetchNotices();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
