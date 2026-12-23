/* job.aidodo.kr — 글로벌 AI 고용·체류 사례 & 실시간 경험 리뷰 허브 (1단계: 사례·공식 창구·리뷰·기업 DB 조회 전용) */
(function () {
  "use strict";

  var LANGS = ["ko", "en", "vi", "ja", "zh"];
  var I18N = window.JOB_I18N || {};
  var params = new URLSearchParams(location.search);

  function resolveApi() {
    var p = params.get("api");
    if (p && (/^https:\/\/api\.aidodo\.kr$/.test(p) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(p))) return p.replace(/\/+$/, "");
    return "https://api.aidodo.kr";
  }
  var API = resolveApi();

  var state = {
    lang: "ko",
    cases: [],
    caseMeta: null,
    caseFilters: { country: "", situation: "", q: "" },
    expanded: {},
    caseLimit: 6,
    careerLimit: 8,
    helpLimit: 6,
    reviews: [],
    reviewTotal: 0,
    reviewsLoaded: false,
    helpfulDone: {},
    roadmap: null,
    pool: null,
    member: null,
    youthRegion: "",
    careerRegion: "",
    careerTheme: "",
    settleCity: "kr-seoul",
    helpCountry: "",
    helpSit: "",
    ddayCountry: "KR",
    scamCountry: "KR",
    interview: null,
    interviewSel: { country: "JP", track: "it" },
    reviewCountryFilter: "",
    reviewSitFilter: "",
    reviewSort: "recent",
    reviewQ: "",
    casesCache: {},
    casesKey: "",
    roadmapCache: {}
  };

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v === null || v === undefined ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.en || {};
    var s = dict[key];
    if (s === undefined) s = (I18N.en || {})[key];
    if (s === undefined) s = (I18N.ko || {})[key];
    if (s === undefined) return key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]); });
    return s;
  }
  function fmt(n) { return Number(n || 0).toLocaleString("en-US"); }

  async function api(path, opts) {
    opts = opts || {};
    var headers = Object.assign({ accept: "application/json" }, opts.headers || {});
    if (opts.body !== undefined) headers["content-type"] = "application/json";
    try {
      var res = await fetch(API + path, {
        method: opts.method || "GET",
        headers: headers,
        body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
        credentials: "include"
      });
      var data = null;
      try { data = await res.json(); } catch (e) { data = null; }
      return { ok: res.ok, status: res.status, data: data || {} };
    } catch (e) {
      return { ok: false, status: 0, data: {}, networkError: true };
    }
  }

  /* ── drawer ─────────────────────────────────────────── */
  function openRail() {
    var r = $("jobRail"), v = $("railVeil"), b = $("railOpen");
    if (r) r.classList.add("open");
    if (v) v.classList.remove("hidden");
    if (b) b.setAttribute("aria-expanded", "true");
  }
  function closeRail() {
    var r = $("jobRail"), v = $("railVeil"), b = $("railOpen");
    if (r) r.classList.remove("open");
    if (v) v.classList.add("hidden");
    if (b) b.setAttribute("aria-expanded", "false");
  }

  /* ── language ───────────────────────────────────────── */
  function applyStaticLang() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    var sel = $("langSelect");
    if (sel) sel.value = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var dict = I18N[state.lang] || {};
      var v = dict[k];
      if (v === undefined) v = (I18N.en || {})[k];
      if (v === undefined) return;
      el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      var dict = I18N[state.lang] || {};
      var v = dict[k];
      if (v === undefined) v = (I18N.en || {})[k];
      if (v !== undefined) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      var dict = I18N[state.lang] || {};
      var v = dict[k];
      if (v === undefined) v = (I18N.en || {})[k];
      if (v !== undefined) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-title");
      var dict = I18N[state.lang] || {};
      var v = dict[k];
      if (v === undefined) v = (I18N.en || {})[k];
      if (v !== undefined) el.setAttribute("title", v);
    });
  }
  function langUrl(lang) {
    var u = new URL(location.href);
    if (lang === "ko") u.searchParams.delete("lang"); else u.searchParams.set("lang", lang);
    return u.toString();
  }
  function applyLang(lang, opts) {
    opts = opts || {};
    var next = LANGS.indexOf(lang) >= 0 ? lang : "ko";
    var prev = state.lang;
    state.lang = next;
    try { localStorage.setItem("job_lang", state.lang); } catch (e) {}
    try {
      var url = langUrl(state.lang);
      if (opts.push) history.pushState({ lang: state.lang }, "", url);
      else history.replaceState({ lang: state.lang }, "", url);
    } catch (e) {}
    applyStaticLang();
    renderPrinciples();
    renderChannels();
    renderCareers();
    renderSettle();
    renderHelp();
    renderDday();
    renderScam();
    renderPool();
    if (state.interview) loadInterview();
    if (prev !== state.lang) {
      // 언어를 바꿨을 때 캐시가 없으면 옛 언어 사례·로드맵이 남아 보이지 않게 즉시 로딩 표시로 바꾼다.
      var ck0 = caseCacheKey();
      var listEl = $("caseList");
      if (!state.casesCache[ck0]) {
        if (listEl) { listEl.setAttribute("aria-busy", "true"); listEl.innerHTML = '<p class="case-empty">' + esc(t("casesLoading")) + '</p>'; }
        var cc0 = $("caseCount"); if (cc0) cc0.textContent = "…";
      }
      if (!state.roadmapCache[state.lang]) {
        var sb = $("stageCards"); if (sb) sb.innerHTML = '<p class="review-empty">' + esc(t("mapLoading")) + '</p>';
        var pb = $("processList"); if (pb) pb.innerHTML = "";
      }
    }
    if (state.casesCache[caseCacheKey()]) applyCasesPayload(state.casesCache[caseCacheKey()]);
    if (state.roadmapCache[state.lang]) applyRoadmapPayload(state.roadmapCache[state.lang]);
    loadCases();
    loadRoadmap();
    if (state.reviewsLoaded) loadReviews();
    renderMember();
  }

  /* ── principles ─────────────────────────────────────── */
  function renderPrinciples() {
    var box = $("principleList");
    if (!box) return;
    var html = "";
    for (var i = 1; i <= 5; i += 1) {
      html += '<div class="info"><span class="pill gold">0' + i + '</span><h3>' + esc(t("pri" + i + "t")) + '</h3><p>' + esc(t("pri" + i + "d")) + '</p></div>';
    }
    box.innerHTML = html;
  }

  /* ── 통합회원 세션 · 헤더 로그인 링크 ─────────────────── */
  /* /v1/account/session?probe=1 실제 응답: { ok, authenticated, user:{id,email,name,...}, roles, activeRole, ... } — member 필드는 없다. */
  function memberFromSession(s) {
    if (!s || !s.authenticated) return null;
    if (s.member) return s.member;
    if (s.user) return s.user;
    return s;
  }
  async function loadSession() {
    try {
      var acc = window.aidodoAccount;
      if (acc && acc.getSession) {
        var cur = acc.getSession();
        var m0 = memberFromSession(cur);
        if (m0) { state.member = m0; return; }
      }
    } catch (e) {}
    // 통합회원 세션 쿠키(aidodo_sid, .aidodo.kr) — 이메일 계정도 같은 쿠키로 인증된다.
    var r = await api("/v1/account/session?probe=1");
    var m1 = (r.ok && r.data) ? memberFromSession(r.data) : null;
    if (!m1) {
      // 위젯이 아직 세션을 불러오는 중일 수 있으므로 위젯 갱신을 한 번 기다려 다시 확인한다.
      try {
        var acc2 = window.aidodoAccount;
        if (acc2 && acc2.refresh) {
          var s2 = await acc2.refresh();
          m1 = memberFromSession(s2);
        }
      } catch (e) {}
    }
    state.member = m1;
  }
  function reviewLoginHref(withProvider) {
    var base = location.href.split("#")[0];
    var href = "https://cloud.aidodo.kr/account/?site=job&next=" + encodeURIComponent(base + "#reviews") + "&lang=" + encodeURIComponent(state.lang);
    if (withProvider) href += "&provider=google";
    return href;
  }
  /** 외부 AIDODO 패밀리(Pay·Pro·KAMF·Trade·Cloud·CS 등)로 이동해도 현재 선택 언어를 승계한다. */
  function syncFamilyLinks() {
    var hosts = ["pay.aidodo.kr", "pro.aidodo.kr", "kamf.aidodo.kr", "trade.aidodo.kr", "cloud.aidodo.kr", "cs.aidodo.kr", "b2b.aidodo.kr", "bpo.aidodo.kr", "showcase.aidodo.kr", "geo.aidodo.kr", "axc.aidodo.kr"];
    document.querySelectorAll('a[href]').forEach(function (a) {
      var raw = a.getAttribute("href") || "";
      if (!/^https:\/\//.test(raw)) return;
      var ok = hosts.some(function (h) { return raw.indexOf("//" + h) >= 0; });
      if (!ok) return;
      try {
        var u = new URL(raw);
        u.searchParams.set("lang", state.lang);
        a.setAttribute("href", u.toString());
      } catch (e) {}
    });
  }
  /** 정책: 리뷰 작성은 로그인한 통합회원만 — 비로그인은 작성 폼 대신 로그인 유도 카드를 보여 준다. */
  function renderReviewGate() {
    var form = $("reviewForm"), gate = $("reviewGate"), rl = $("reviewLogin");
    var signed = Boolean(state.member);
    if (form) form.hidden = !signed;
    if (gate) gate.hidden = signed;
    if (rl) rl.setAttribute("href", reviewLoginHref(true));
  }
  function renderMember() {
    var top = $("topLogin");
    if (state.member) {
      if (top) { top.setAttribute("href", "https://cloud.aidodo.kr/account/?site=job&lang=" + encodeURIComponent(state.lang)); top.textContent = t("navMyAccount"); }
    } else {
      if (top) { top.setAttribute("href", "https://cloud.aidodo.kr/account/?site=job&next=" + encodeURIComponent(location.href.split("#")[0]) + "&lang=" + encodeURIComponent(state.lang)); top.textContent = t("navTopLogin"); }
    }
    renderReviewGate();
    syncFamilyLinks();
  }

  /* ── cases ──────────────────────────────────────────── */
  function caseCacheKey() {
    var f = state.caseFilters;
    return state.lang + "|" + (f.country || "") + "|" + (f.situation || "") + "|" + (f.q || "");
  }
  function applyCasesPayload(data) {
    state.cases = data.cases || [];
    state.caseMeta = data.meta || state.caseMeta;
    var total = data.total || state.cases.length;
    var sc = $("statCases"); if (sc) sc.textContent = String(total);
    var cc = $("caseCount"); if (cc) cc.textContent = t("caseCountTpl", { n: data.count !== undefined ? data.count : state.cases.length });
    renderCaseChips();
    renderCases();
    var listEl = $("caseList"); if (listEl) listEl.removeAttribute("aria-busy");
  }
  async function loadCases() {
    var f = state.caseFilters;
    var qs = new URLSearchParams();
    qs.set("lang", state.lang);
    if (f.country) qs.set("country", f.country);
    if (f.situation) qs.set("situation", f.situation);
    if (f.q) qs.set("q", f.q);
    var wantLang = state.lang;
    var key = caseCacheKey();
    if (state.casesKey && state.casesKey !== key) state.caseLimit = 6;
    var listEl = $("caseList");
    if (state.casesCache[key]) applyCasesPayload(state.casesCache[key]);
    else if (listEl && (!state.cases.length || !state.casesKey || state.casesKey.split("|")[0] !== wantLang)) listEl.innerHTML = '<p class="case-empty">' + esc(t("casesLoading")) + '</p>';
    var r = await api("/v1/job/cases?" + qs.toString());
    if (state.lang !== wantLang) return; // 언어가 바뀐 뒤 도착한 옛 언어 응답은 버린다
    if (!r.ok || !r.data || !r.data.ok) {
      if (listEl && !state.casesCache[key]) listEl.innerHTML = '<div class="case-empty">' + esc(t("caseError")) + ' <button class="btn sm" type="button" id="caseRetry">' + esc(t("retry")) + '</button></div>';
      var rb = $("caseRetry"); if (rb) rb.addEventListener("click", loadCases);
      return;
    }
    state.casesCache[key] = r.data;
    state.casesKey = key;
    applyCasesPayload(r.data);
  }
  function renderCaseChips() {
    var meta = state.caseMeta; if (!meta) return;
    var cBox = $("countryChips"), sBox = $("situationChips");
    if (cBox) {
      var ch = '<button type="button" class="fchip" data-country="" aria-pressed="' + (state.caseFilters.country === "" ? "true" : "false") + '">' + esc(t("filterAll")) + '</button>';
      (meta.countries || []).forEach(function (c) {
        ch += '<button type="button" class="fchip" data-country="' + esc(c.code) + '" aria-pressed="' + (state.caseFilters.country === c.code ? "true" : "false") + '">' + esc(c.flag || "") + ' ' + esc(c.name) + '<small>' + esc(c.count) + '</small></button>';
      });
      cBox.innerHTML = ch;
      cBox.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.caseFilters.country = this.getAttribute("data-country") || ""; loadCases(); });
      });
    }
    if (sBox) {
      var sh = '<button type="button" class="fchip" data-situation="" aria-pressed="' + (state.caseFilters.situation === "" ? "true" : "false") + '">' + esc(t("filterAll")) + '</button>';
      (meta.situations || []).forEach(function (s) {
        sh += '<button type="button" class="fchip" data-situation="' + esc(s.key) + '" aria-pressed="' + (state.caseFilters.situation === s.key ? "true" : "false") + '">' + esc(s.label) + '<small>' + esc(s.count) + '</small></button>';
      });
      sBox.innerHTML = sh;
      sBox.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.caseFilters.situation = this.getAttribute("data-situation") || ""; loadCases(); });
      });
    }
  }
  function countryName(code) {
    var list = (state.caseMeta && state.caseMeta.countries) || [];
    for (var i = 0; i < list.length; i += 1) if (list[i].code === code) return { flag: list[i].flag || "", name: list[i].name || code };
    return { flag: "", name: code === "GLOBAL" ? t("optOther") : code };
  }
  function situationName(key) {
    var list = (state.caseMeta && state.caseMeta.situations) || [];
    for (var i = 0; i < list.length; i += 1) if (list[i].key === key) return list[i].label || key;
    var m = { immigration_office: "sitImmigration", visa_application: "sitVisa", local_work: "sitWork", visa_free_warning: "sitVisaFree", checklist: "sitChecklist" };
    return m[key] ? t(m[key]) : key;
  }
  function renderCases() {
    var listEl = $("caseList"), empty = $("caseEmpty");
    if (!listEl) return;
    if (!state.cases.length) {
      listEl.innerHTML = "";
      if (empty) empty.classList.remove("hidden");
      var more0 = $("caseMore"); if (more0) more0.classList.add("hidden");
      return;
    }
    if (empty) empty.classList.add("hidden");
    var visibleCases = state.cases.slice(0, state.caseLimit || 6);
    var html = "";
    visibleCases.forEach(function (c) {
      var cn = countryName(c.country);
      var open = Boolean(state.expanded[c.id]);
      html += '<article class="case-card' + (open ? " open" : "") + '" data-id="' + esc(c.id) + '">';
      html += '<div class="case-top"><span class="case-flag">' + esc(cn.flag) + '</span><span class="pill blue">' + esc(c.visa) + '</span><span class="pill gray">' + esc(situationName(c.situation)) + '</span></div>';
      html += '<h3 class="case-title">' + esc(c.title) + '</h3>';
      html += '<p class="case-sum">' + esc(c.summary) + '</p>';
      if (open) {
        html += '<div class="case-detail">';
        if (c.steps && c.steps.length) {
          html += '<div><p class="case-h">' + esc(t("lblSteps")) + '</p><ol class="case-ol">' + c.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol></div>';
        }
        if (c.documents && c.documents.length) {
          html += '<div><p class="case-h">' + esc(t("lblDocs")) + '</p><ul class="case-ul">' + c.documents.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join("") + '</ul></div>';
        }
        if (c.cautions && c.cautions.length) {
          html += '<div><p class="case-h">' + esc(t("lblCautions")) + '</p><ul class="case-ul case-caution">' + c.cautions.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join("") + '</ul></div>';
        }
        if (c.official_links && c.official_links.length) {
          html += '<div><p class="case-h">' + esc(t("lblLinks")) + '</p><div class="case-links">' + c.official_links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join("") + '</div></div>';
        }
        if (c.sources && c.sources.length) {
          html += '<div><p class="case-h">' + esc(t("lblSources")) + '</p><div class="case-links">' + c.sources.map(function (s) { return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc((s.id ? "[" + s.id + "] " : "") + (s.label || "")) + ' ↗</a>'; }).join("") + '</div></div>';
        }
        html += '</div>';
      }
      html += '<div class="case-foot"><span class="case-checked">' + esc(t("lblChecked")) + ' ' + esc(c.checked_at || "") + '</span><div class="case-actions">';
      html += '<button type="button" class="btn sm" data-toggle="' + esc(c.id) + '">' + esc(open ? t("btnClose") : t("btnDetail")) + '</button>';
      html += '<button type="button" class="btn sm primary" data-review-case="' + esc(c.id) + '">' + esc(t("btnWriteReview")) + '</button>';
      html += '</div></div></article>';
    });
    listEl.innerHTML = html;
    var moreBox = $("caseMore"), moreBtn = $("caseMoreBtn");
    if (moreBox && moreBtn) {
      if (state.cases.length > visibleCases.length) {
        moreBox.classList.remove("hidden");
        moreBtn.textContent = t("moreCasesTpl", { shown: visibleCases.length, total: state.cases.length });
      } else {
        moreBox.classList.add("hidden");
      }
    }
    listEl.querySelectorAll("[data-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = this.getAttribute("data-toggle");
        state.expanded[id] = !state.expanded[id];
        renderCases();
      });
    });
    listEl.querySelectorAll("[data-review-case]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = this.getAttribute("data-review-case");
        var c = state.cases.filter(function (x) { return x.id === id; })[0];
        if (!c) return;
        var rvC = $("rvCountry"), rvV = $("rvVisa"), rvS = $("rvSituation");
        if (rvC) rvC.value = c.country;
        if (rvV) rvV.value = c.visa;
        if (rvS) rvS.value = c.situation;
        var target = $("reviews");
        if (target) target.scrollIntoView({ behavior: "smooth" });
        renderReviewGate();
        if (state.member) {
          var content = $("rvContent"); if (content) setTimeout(function () { content.focus(); }, 350);
        } else {
          var gateLogin = $("reviewLogin"); if (gateLogin) setTimeout(function () { gateLogin.focus(); }, 350);
        }
      });
    });
  }

  /* ── reviews ────────────────────────────────────────── */
  async function loadReviews() {
    var qs = new URLSearchParams();
    qs.set("lang", state.lang);
    if (state.reviewCountryFilter) qs.set("country", state.reviewCountryFilter);
    if (state.reviewSitFilter) qs.set("situation", state.reviewSitFilter);
    if (state.reviewQ) qs.set("q", state.reviewQ);
    qs.set("sort", state.reviewSort);
    qs.set("limit", "30");
    var listEl = $("reviewList");
    if (listEl && !state.reviewsLoaded) listEl.innerHTML = '<p class="review-empty">' + esc(t("revLoading")) + '</p>';
    var r = await api("/v1/job/reviews?" + qs.toString());
    state.reviewsLoaded = true;
    if (!r.ok || !r.data || !r.data.ok) {
      if (listEl) listEl.innerHTML = '<p class="review-empty">' + esc(t("caseError")) + '</p>';
      return;
    }
    state.reviews = r.data.reviews || [];
    state.reviewTotal = r.data.total || 0;
    var rc = $("reviewCount"); if (rc) rc.textContent = t("revCountTpl", { n: state.reviewTotal });
    renderReviews();
  }
  function renderReviews() {
    var listEl = $("reviewList");
    if (!listEl) return;
    if (!state.reviews.length) {
      listEl.innerHTML = '<p class="review-empty">' + esc(t("revEmpty")) + '</p>';
      return;
    }
    var html = "";
    state.reviews.forEach(function (rv) {
      var cn = countryName(rv.country);
      var done = state.helpfulDone[rv.id];
      html += '<article class="review-item" data-id="' + esc(rv.id) + '">';
      html += '<div class="review-top"><span>' + esc(cn.flag) + '</span><span class="pill blue">' + esc(rv.visa) + '</span><span class="pill gray">' + esc(situationName(rv.situation)) + '</span>' + (rv.member_attached ? '<span class="pill green">' + esc(t("revAttached")) + '</span>' : '') + '</div>';
      if (rv.title) html += '<h3 class="review-title">' + esc(rv.title) + '</h3>';
      html += '<p class="review-content">' + esc(rv.content) + '</p>';
      html += '<div class="review-meta"><span class="who">' + esc(rv.author_name || "") + '</span><span>' + esc((rv.created_at || "").slice(0, 10)) + '</span>';
      html += '<button type="button" class="helpful-btn" data-helpful="' + esc(rv.id) + '"' + (done ? ' disabled' : '') + '>' + esc(done ? t("revHelpfulDone") : t("revHelpful")) + ' · <b class="hc">' + esc(rv.helpful_count || 0) + '</b></button>';
      html += '</div></article>';
    });
    listEl.innerHTML = html;
    listEl.querySelectorAll("[data-helpful]").forEach(function (b) {
      b.addEventListener("click", async function () {
        var id = this.getAttribute("data-helpful");
        this.disabled = true;
        var res = await api("/v1/job/reviews/" + encodeURIComponent(id) + "/helpful", { method: "POST" });
        if (res.ok && res.data && res.data.ok) {
          state.helpfulDone[id] = true;
          state.reviews = state.reviews.map(function (x) {
            if (x.id === id) x = Object.assign({}, x, { helpful_count: res.data.helpful_count });
            return x;
          });
          renderReviews();
        } else {
          this.disabled = false;
          showMsg("reviewMsg", "err", t("revRate"));
        }
      });
    });
  }
  function showMsg(id, kind, text) {
    var box = $(id);
    if (!box) return;
    box.className = "form-msg " + kind;
    box.textContent = text;
    box.classList.remove("hidden");
  }
  async function submitReview(ev) {
    ev.preventDefault();
    var msg = $("reviewMsg");
    if (msg) msg.classList.add("hidden");
    if (!state.member) {
      renderReviewGate();
      showMsg("reviewMsg", "err", t("revLoginRequired"));
      return;
    }
    var consent = $("rvConsent");
    if (consent && !consent.checked) { showMsg("reviewMsg", "err", t("revNeedConsent")); return; }
    var body = {
      country: $("rvCountry").value,
      visa: ($("rvVisa").value || "").trim(),
      situation: $("rvSituation").value,
      title: ($("rvTitle").value || "").trim(),
      content: ($("rvContent").value || "").trim(),
      author_name: ($("rvAuthor").value || "").trim(),
      lang: state.lang
    };
    var btn = $("reviewSubmit");
    if (btn) btn.disabled = true;
    var r = await api("/v1/job/reviews", { method: "POST", body: body });
    if (btn) btn.disabled = false;
    if (r.ok && r.data && r.data.ok) {
      showMsg("reviewMsg", "ok", t("revSuccess"));
      var c = $("rvContent"), ti = $("rvTitle"); if (c) c.value = ""; if (ti) ti.value = "";
      state.reviewsLoaded = true;
      loadReviews();
    } else if (r.status === 401) {
      state.member = null;
      renderMember();
      showMsg("reviewMsg", "err", t("revLoginRequired"));
    } else if (r.status === 429) {
      showMsg("reviewMsg", "err", t("revRate"));
    } else {
      var reason = "";
      if (state.lang === "ko") reason = r.data.reason || "";
      else reason = r.data.reason_en || r.data.reason || "";
      if (!reason && r.data && r.data.fields) reason = Object.keys(r.data.fields).map(function (k) { return k + ": " + r.data.fields[k]; }).join(", ");
      if (!reason && r.data && r.data.error) reason = r.data.error;
      showMsg("reviewMsg", "err", t("revErrorPrefix") + (reason || "error"));
    }
  }

  /* ── companies (read-only) ──────────────────────────── */
  function renderPool() {
    var el = $("compPool");
    var total = state.unifiedTotal || (state.pool && state.pool.unified_total) || 0;
    var ub = (state.unified && state.unified.breakdown) || (state.pool && state.pool.unified_breakdown) || null;
    if (el && total && ub) {
      el.textContent = t("compPoolUnifiedTpl", {
        total: fmt(total), short: liveShort(Number(total)),
        overture: fmt(ub.overture_rows), stores: fmt(ub.stores), leads: fmt(ub.leads),
        kr: fmt(ub.kr_companies), pub: fmt(ub.public_institutions), g2b: fmt(ub.g2b_awards)
      });
    }
    var sp = $("statPool");
    if (sp) sp.textContent = liveShort(state.unifiedTotal) || defaultPoolShort();
  }
  function defaultPoolShort() {
    if (state.lang === "ko") return "1.16억+";
    if (state.lang === "ja") return "1.16億+";
    if (state.lang === "zh") return "1.16亿+";
    if (state.lang === "vi") return "116 triệu+";
    return "116M+";
  }
  /* ── 통합 기업 정보 실시간 총합 — /v1/public/stats.unified_total (어드민·aidodo.kr·kamf 와 같은 값) ── */
  var PUBLIC_STATS_URL = "https://api.aidodo.kr/v1/public/stats";
  function liveShort(n) {
    if (typeof n !== "number" || !isFinite(n)) return "";
    if (state.lang === "ko") return n >= 1e8 ? (Math.floor(n / 1e6) / 100).toFixed(2) + "억+" : Math.floor(n / 1e4).toLocaleString("ko-KR") + "만+";
    if (state.lang === "ja") return n >= 1e8 ? (Math.floor(n / 1e6) / 100).toFixed(2) + "億+" : Math.floor(n / 1e4).toLocaleString("en-US") + "万+";
    if (state.lang === "zh") return n >= 1e8 ? (Math.floor(n / 1e6) / 100).toFixed(2) + "亿+" : Math.floor(n / 1e4).toLocaleString("en-US") + "万+";
    if (state.lang === "vi") return n >= 1e8 ? Math.floor(n / 1e6) + " triệu+" : Math.floor(n / 1e3) + "K+";
    return n >= 1e8 ? Math.floor(n / 1e6) + "M+" : Math.floor(n / 1e3) + "K+";
  }
  async function loadUnifiedPool() {
    try {
      var res = await fetch(PUBLIC_STATS_URL, { cache: "no-store" });
      if (!res.ok) return;
      var d = await res.json();
      if (!d || d.ok === false || d.unified_total == null) return;
      state.unifiedTotal = Number(d.unified_total);
      state.unified = d.unified || null;
      var sp = $("statPool");
      if (sp) {
        sp.textContent = liveShort(state.unifiedTotal);
        var ub = (d.unified && d.unified.breakdown) || {};
        sp.title = t("statPoolTitleTpl", {
          total: fmt(state.unifiedTotal), overture: fmt(ub.overture_rows), stores: fmt(ub.stores),
          leads: fmt(ub.leads), kr: fmt(ub.kr_companies), pub: fmt(ub.public_institutions), g2b: fmt(ub.g2b_awards)
        });
      }
      renderPool();
    } catch (e) { /* 실패하면 기본 표기 유지 */ }
  }
  async function loadPool() {
    var r = await api("/v1/job/companies");
    if (r.ok && r.data && r.data.pool) { state.pool = r.data.pool; renderPool(); }
  }
  async function searchCompanies() {
    var q = ($("compSearch").value || "").trim();
    var country = ($("compCountry").value || "");
    var listEl = $("companyList");
    if (!listEl) return;
    if (q.length < 2) { listEl.innerHTML = '<p class="review-empty">' + esc(t("compNeedQuery")) + '</p>'; return; }
    listEl.innerHTML = '<p class="review-empty">' + esc(t("compLoading")) + '</p>';
    var qs = new URLSearchParams();
    qs.set("q", q);
    if (country) qs.set("country", country);
    qs.set("limit", "8");
    var r = await api("/v1/job/companies?" + qs.toString());
    if (!r.ok || !r.data || !r.data.ok) { listEl.innerHTML = '<p class="review-empty">' + esc(t("caseError")) + '</p>'; return; }
    if (r.data.pool) { state.pool = r.data.pool; renderPool(); }
    var items = r.data.items || [];
    if (!items.length) { listEl.innerHTML = '<p class="review-empty">' + esc(t("compEmpty")) + '</p>'; return; }
    listEl.innerHTML = items.map(function (c) {
      var cn = countryName(c.country || "");
      return '<div class="company-item"><b>' + esc(c.name) + '</b><span class="cmeta"><span class="pill gray">' + esc(cn.flag) + ' ' + esc(cn.name) + '</span>' + (c.category ? '<span class="pill">' + esc(c.category) + '</span>' : '') + (c.badge ? '<span class="pill blue">' + esc(c.badge) + '</span>' : '') + (c.city ? '<span>' + esc(c.city) + '</span>' : '') + '</span></div>';
    }).join("");
  }

  /* ── roadmap ────────────────────────────────────────── */
  function applyRoadmapPayload(data) {
    var stageBox = $("stageCards"), procBox = $("processList");
    if (!stageBox) return;
    state.roadmap = data;
    var sh = "";
    (data.stages || []).forEach(function (s) {
      var live = s.status === "live";
      sh += '<div class="stage-card ' + (live ? "is-live" : "is-locked") + '">';
      sh += '<span class="stage-badge">' + esc(live ? t("mapStage1") : t("mapStageLocked")) + '</span>';
      sh += '<h3>' + esc(s.title) + '</h3>';
      sh += '<p>' + esc(s.summary) + '</p>';
      if (s.items && s.items.length) sh += '<ul>' + s.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join("") + '</ul>';
      sh += '</div>';
    });
    stageBox.innerHTML = sh;
    if (procBox) {
      procBox.innerHTML = (data.process || []).map(function (p) {
        return '<li><span class="pn">' + esc(p.n) + '</span><b>' + esc(p.title) + '</b><span>' + esc(p.desc) + '</span></li>';
      }).join("");
    }
  }
  async function loadRoadmap() {
    var stageBox = $("stageCards"), procBox = $("processList");
    if (!stageBox) return;
    var wantLang = state.lang;
    if (state.roadmapCache[wantLang]) applyRoadmapPayload(state.roadmapCache[wantLang]);
    else if (!state.roadmap) stageBox.innerHTML = '<p class="review-empty">' + esc(t("mapLoading")) + '</p>';
    var r = await api("/v1/job/roadmap?lang=" + encodeURIComponent(wantLang));
    if (state.lang !== wantLang) return;
    if (!r.ok || !r.data || !r.data.ok) {
      if (!state.roadmapCache[wantLang]) stageBox.innerHTML = '<p class="review-empty">' + esc(t("caseError")) + '</p>';
      return;
    }
    state.roadmapCache[wantLang] = r.data;
    applyRoadmapPayload(r.data);
  }

  /* ── 🌍 글로벌 청년 · 공식 채용 채널 큐레이션 ─────────── */
  var CHANNELS = [
    { key: "worldjob", name: "WorldJob+ 월드잡플러스", nameKey: "chNameWorldjob", url: "https://www.worldjob.or.kr", region: "KR", host: "worldjob.or.kr", descKey: "chWorldjob" },
    { key: "kotra", name: "KOTRA", url: "https://www.kotra.or.kr", region: "KR", host: "kotra.or.kr", descKey: "chKotra" },
    { key: "investkorea", name: "Invest KOREA 채용지원", nameKey: "chNameInvest", url: "https://www.investkorea.org/ik-kr/cntnts/i-262/web.do", region: "KR", host: "investkorea.org", descKey: "chInvest" },
    { key: "gtf", name: "Global Talent Fair", url: "https://jffis.kotra.biz", region: "KR", host: "jffis.kotra.biz", descKey: "chGtf" },
    { key: "work24", name: "고용24", nameKey: "chNameWork24", url: "https://www.work24.go.kr", region: "KR", host: "work24.go.kr", descKey: "chWork24" },
    { key: "eures", name: "EURES", url: "https://eures.europa.eu", region: "EU", host: "eures.europa.eu", descKey: "chEures" },
    { key: "hellowork", name: "HelloWork 外国人雇用サービス", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/gaikokujin/index.html", region: "JP", host: "mhlw.go.jp", descKey: "chHelloWork" },
    { key: "usajobs", name: "USAJOBS", url: "https://www.usajobs.gov", region: "US", host: "usajobs.gov", descKey: "chUsajobs" },
    { key: "careeronestop", name: "CareerOneStop", url: "https://www.careeronestop.org", region: "US", host: "careeronestop.org", descKey: "chCareerOneStop" },
    { key: "workforceau", name: "Workforce Australia", url: "https://www.workforceaustralia.gov.au", region: "AU", host: "workforceaustralia.gov.au", descKey: "chWorkforceAu" },
    { key: "makeitde", name: "Make it in Germany", url: "https://www.make-it-in-germany.com/en/jobs", region: "DE", host: "make-it-in-germany.com", descKey: "chMakeItDe" }
  ];
  // 공식 정부·공공 채널만 노출한다(민간 잡보드 LinkedIn·Indeed 는 제외).
  var YOUTH_REGIONS = ["KR", "EU", "JP", "US", "AU", "DE"];
  function regionLabel(code) {
    var m = { KR: "regionKR", EU: "regionEU", JP: "regionJP", US: "regionUS", AU: "regionAU", DE: "regionDE", GLOBAL: "regionGLOBAL" };
    return t(m[code] || code);
  }
  function renderChannels() {
    var box = $("channelList"), chips = $("youthRegionChips");
    if (chips) {
      var ch = '<button type="button" class="fchip" data-region="" aria-pressed="' + (state.youthRegion === "" ? "true" : "false") + '">' + esc(t("regionAll")) + '<small>' + CHANNELS.length + '</small></button>';
      YOUTH_REGIONS.forEach(function (r) {
        var n = CHANNELS.filter(function (c) { return c.region === r; }).length;
        ch += '<button type="button" class="fchip" data-region="' + esc(r) + '" aria-pressed="' + (state.youthRegion === r ? "true" : "false") + '">' + esc(regionLabel(r)) + '<small>' + n + '</small></button>';
      });
      chips.innerHTML = ch;
      chips.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.youthRegion = this.getAttribute("data-region") || ""; renderChannels(); });
      });
    }
    if (!box) return;
    var list = CHANNELS.filter(function (c) { return !state.youthRegion || c.region === state.youthRegion; });
    box.innerHTML = list.map(function (c) {
      return '<a class="channel-card" href="' + esc(c.url) + '" target="_blank" rel="noopener" data-channel="' + esc(c.key) + '" data-region="' + esc(c.region) + '">' +
        '<div class="channel-top"><span class="pill gray">' + esc(regionLabel(c.region)) + '</span><span class="channel-name">' + esc(c.nameKey ? t(c.nameKey) : c.name) + '</span></div>' +
        '<span class="channel-desc">' + esc(t(c.descKey)) + '</span>' +
        '<span class="channel-url">' + esc(c.host) + ' ↗</span></a>';
    }).join("");
  }

  /* ── 🏢 대기업·외국계 공식 채용관 (국가·테마 필터) ────── */
  var CAREERS = window.JOB_CAREERS || [];
  var CAREER_REGIONS = ["KR", "US", "JP", "EU", "AU", "VN", "GLOBAL"];
  var CAREER_THEMES = ["tech", "auto", "it", "finance", "consumer", "public"];
  function themeLabel(k) { return t("theme" + k.charAt(0).toUpperCase() + k.slice(1)); }
  function careerLoc(c) {
    var m = c.name || {}, d = c.desc || {}, lg = state.lang;
    return { name: m[lg] || m.en || m.ko || c.key, desc: d[lg] || d.en || d.ko || "" };
  }
  function careerHost(c) {
    try { return new URL(c.url).host.replace(/^www\./, ""); } catch (e) { return ""; }
  }
  function renderCareers() {
    var rBox = $("careerRegionChips"), tBox = $("careerThemeChips"), listEl = $("careerList"), empty = $("careerEmpty"), cnt = $("careerCount");
    if (rBox) {
      var rh = '<button type="button" class="fchip" data-career-region="" aria-pressed="' + (state.careerRegion === "" ? "true" : "false") + '">' + esc(t("regionAll")) + '<small>' + CAREERS.length + '</small></button>';
      CAREER_REGIONS.forEach(function (r) {
        var n = CAREERS.filter(function (c) { return c.region === r; }).length;
        rh += '<button type="button" class="fchip" data-career-region="' + esc(r) + '" aria-pressed="' + (state.careerRegion === r ? "true" : "false") + '">' + esc(regionLabel(r)) + '<small>' + n + '</small></button>';
      });
      rBox.innerHTML = rh;
      rBox.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.careerRegion = this.getAttribute("data-career-region") || ""; state.careerLimit = 8; renderCareers(); });
      });
    }
    if (tBox) {
      var th = '<button type="button" class="fchip" data-career-theme="" aria-pressed="' + (state.careerTheme === "" ? "true" : "false") + '">' + esc(t("themeAll")) + '<small>' + CAREERS.length + '</small></button>';
      CAREER_THEMES.forEach(function (k) {
        var n = CAREERS.filter(function (c) { return c.theme === k; }).length;
        th += '<button type="button" class="fchip" data-career-theme="' + esc(k) + '" aria-pressed="' + (state.careerTheme === k ? "true" : "false") + '">' + esc(themeLabel(k)) + '<small>' + n + '</small></button>';
      });
      tBox.innerHTML = th;
      tBox.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.careerTheme = this.getAttribute("data-career-theme") || ""; state.careerLimit = 8; renderCareers(); });
      });
    }
    if (!listEl) return;
    var list = CAREERS.filter(function (c) {
      return (!state.careerRegion || c.region === state.careerRegion) && (!state.careerTheme || c.theme === state.careerTheme);
    });
    if (cnt) cnt.textContent = t("careerCountTpl", { n: list.length });
    if (!list.length) { listEl.innerHTML = ""; if (empty) empty.classList.remove("hidden"); var crm0 = $("careerMore"); if (crm0) crm0.classList.add("hidden"); return; }
    if (empty) empty.classList.add("hidden");
    var visibleCareers = list.slice(0, state.careerLimit || 8);
    listEl.innerHTML = visibleCareers.map(function (c) {
      var loc = careerLoc(c);
      return '<a class="channel-card career-card" href="' + esc(c.url) + '" target="_blank" rel="noopener" data-career="' + esc(c.key) + '" data-region="' + esc(c.region) + '" data-theme="' + esc(c.theme) + '">' +
        '<div class="channel-top"><span class="pill gray">' + esc(regionLabel(c.region)) + '</span><span class="pill gold">' + esc(themeLabel(c.theme)) + '</span></div>' +
        '<span class="channel-name">' + esc(loc.name) + '</span>' +
        '<span class="channel-desc">' + esc(loc.desc) + '</span>' +
        '<span class="channel-url">' + esc(careerHost(c)) + ' ↗</span></a>';
    }).join("");
    var crm = $("careerMore"), crmB = $("careerMoreBtn");
    if (crm && crmB) {
      if (list.length > visibleCareers.length) {
        crm.classList.remove("hidden");
        crmB.textContent = t("moreCareersTpl", { shown: visibleCareers.length, total: list.length });
      } else {
        crm.classList.add("hidden");
      }
    }
  }

  /* ── 🏙️ 도시별 방값 · 의료 · 초기 정착 가이드 ─────────── */
  function settleStore() {
    try { return JSON.parse(localStorage.getItem("job_settle_v1") || "{}") || {}; } catch (e) { return {}; }
  }
  function saveSettleStore(o) { try { localStorage.setItem("job_settle_v1", JSON.stringify(o)); } catch (e) {} }
  function settleCityStore() {
    try { return localStorage.getItem("job_settle_city_v1") || ""; } catch (e) { return ""; }
  }
  function settleCityPref() { try { localStorage.setItem("job_settle_city_v1", state.settleCity); } catch (e) {} }
  function settleData() {
    var all = window.JOB_SETTLE || {};
    return all[state.lang] || all.en || all.ko || { cities: [], links: {} };
  }
  function currentSettleCity() {
    var cities = settleData().cities || [];
    for (var i = 0; i < cities.length; i += 1) if (cities[i].id === state.settleCity) return cities[i];
    return cities[0] || null;
  }
  function renderSettle() {
    var d = settleData(), cities = d.cities || [], box = $("settleCities");
    if (!cities.length) return;
    var cur = currentSettleCity();
    if (!cur || cur.id !== state.settleCity) state.settleCity = cities[0].id;
    if (box) {
      box.innerHTML = cities.map(function (c) {
        return '<button type="button" class="fchip settle-city" data-city="' + esc(c.id) + '" aria-pressed="' + (c.id === state.settleCity ? "true" : "false") + '">' + esc(c.flag) + ' ' + esc(c.name) + '</button>';
      }).join("");
      box.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.settleCity = this.getAttribute("data-city") || state.settleCity; settleCityPref(); renderSettle(); });
      });
    }
    var c = currentSettleCity();
    if (!c) return;
    var head = $("settleHead");
    if (head) {
      head.innerHTML = '<div class="settle-head-top"><span class="settle-flag" aria-hidden="true">' + esc(c.flag) + '</span>' +
        '<div class="settle-head-name"><h4>' + esc(c.name) + '</h4><span class="pill gray">' + esc(t("country" + c.country)) + '</span></div>' +
        '<span class="settle-eme"><b>☎ ' + esc(t("setEmergencyLabel")) + '</b> ' + esc(c.emergency) + '<small>' + esc(c.emergencyNote || "") + '</small></span></div>' +
        '<p class="settle-tag">' + esc(c.tagline || "") + '</p>';
    }
    var hb = $("settleHousingBody");
    if (hb) {
      var h = c.housing || {};
      hb.innerHTML = '<div class="settle-rent"><span class="case-h">' + esc(t("setRentLabel")) + '</span><p>' + esc(h.rent || "") + '</p></div>' +
        '<p class="case-h">' + esc(t("setRoutesH")) + '</p><ol class="case-ol settle-list">' + (h.routes || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ol>' +
        '<p class="case-h">' + esc(t("setScamsH")) + '</p><ul class="case-ul case-caution settle-list">' + (h.scams || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>';
    }
    var mb = $("settleMedicalBody");
    if (mb) {
      var m = c.medical || {};
      mb.innerHTML = '<div class="settle-kv"><span class="case-h">' + esc(t("setInsLabel")) + '</span><p>' + esc(m.insurance || "") + '</p></div>' +
        '<div class="settle-kv"><span class="case-h">' + esc(t("setHospLabel")) + '</span><p>' + esc(m.hospital || "") + '</p></div>' +
        '<div class="settle-kv"><span class="case-h">' + esc(t("setLangLabel")) + '</span><p>' + esc(m.language || "") + '</p></div>' +
        '<p class="case-h">' + esc(t("setMedTipsH")) + '</p><ul class="case-ul settle-list">' + (m.tips || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>';
    }
    var cb = $("settleChecklistBody");
    if (cb) {
      var store = settleStore(), done = store[c.id] || [], items = c.checklist || [];
      var html = '<div class="settle-progress"><span class="count-pill" id="settleProgress">' + esc(t("setProgressTpl", { n: done.length, m: items.length })) + '</span>' +
        '<button type="button" class="btn sm" id="settleReset">' + esc(t("setReset")) + '</button></div><div class="settle-checks">';
      html += items.map(function (it, i) {
        var id = "st_" + c.id + "_" + i, ck = done.indexOf(i) >= 0;
        return '<label class="settle-check" for="' + id + '"><input type="checkbox" id="' + id + '" data-settle-item="' + i + '"' + (ck ? " checked" : "") + '>' +
          '<span class="settle-day">' + esc(it.day) + '</span><span class="settle-ck"><b>' + esc(it.title) + '</b><em>' + esc(it.desc) + '</em></span></label>';
      }).join("") + '</div><p class="youth-note">' + esc(t("setCheckNote")) + '</p>';
      cb.innerHTML = html;
      cb.querySelectorAll("[data-settle-item]").forEach(function (el) {
        el.addEventListener("change", function () {
          var i = Number(this.getAttribute("data-settle-item"));
          var st = settleStore(), arr = st[c.id] || [];
          if (this.checked) { if (arr.indexOf(i) < 0) arr.push(i); }
          else arr = arr.filter(function (x) { return x !== i; });
          st[c.id] = arr;
          saveSettleStore(st);
          var pEl = $("settleProgress");
          if (pEl) pEl.textContent = t("setProgressTpl", { n: arr.length, m: items.length });
        });
      });
      var rb = $("settleReset");
      if (rb) rb.addEventListener("click", function () { var st = settleStore(); delete st[c.id]; saveSettleStore(st); renderSettle(); });
    }
    var ob = $("settleOfficial");
    if (ob) {
      var links = (d.links || {})[c.country] || [];
      ob.innerHTML = links.length ? ('<span class="case-h">' + esc(t("setLinksH")) + '</span><div class="case-links">' + links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join("") + '</div>') : "";
    }
  }

  /* ── ☎️ 8개국 공식 호소처 80카드 ───────────────────────── */
  function locText(v) {
    if (v === null || v === undefined) return "";
    if (typeof v === "string") return v;
    return v[state.lang] || v.en || v.ko || "";
  }
  function telHref(num) { return "tel:" + String(num || "").replace(/[^\d+]/g, ""); }
  var HELP_ORDER = ["KR", "JP", "VN", "US", "DE", "AU", "SG", "AE"];
  function renderHelp() {
    var H = window.JOB_HELP, box = $("helpList");
    if (!H || !H.countries || !box) return;
    var sits = H.situations || [];
    var cOrder = HELP_ORDER.filter(function (k) { return H.countries[k]; });
    var total = 0;
    cOrder.forEach(function (k) { total += Object.keys(H.countries[k].cards || {}).length; });
    var cBox = $("helpCountryChips");
    if (cBox) {
      var ch = '<button type="button" class="fchip" data-help-country="" aria-pressed="' + (state.helpCountry === "" ? "true" : "false") + '">' + esc(t("helpAll")) + '<small>' + total + '</small></button>';
      cOrder.forEach(function (k) {
        var c = H.countries[k], n = Object.keys(c.cards || {}).length;
        ch += '<button type="button" class="fchip" data-help-country="' + esc(k) + '" aria-pressed="' + (state.helpCountry === k ? "true" : "false") + '">' + esc(c.flag) + ' ' + esc(locText(c.name)) + '<small>' + n + '</small></button>';
      });
      cBox.innerHTML = ch;
      cBox.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.helpCountry = this.getAttribute("data-help-country") || ""; state.helpLimit = 6; renderHelp(); });
      });
    }
    var sBox = $("helpSitChips");
    if (sBox) {
      var sh = '<button type="button" class="fchip" data-help-sit="" aria-pressed="' + (state.helpSit === "" ? "true" : "false") + '">' + esc(t("helpAll")) + '<small>' + total + '</small></button>';
      sits.forEach(function (s) {
        sh += '<button type="button" class="fchip" data-help-sit="' + esc(s.id) + '" aria-pressed="' + (state.helpSit === s.id ? "true" : "false") + '">' + esc(s.icon) + ' ' + esc(locText(s.label)) + '<small>' + cOrder.length + '</small></button>';
      });
      sBox.innerHTML = sh;
      sBox.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.helpSit = this.getAttribute("data-help-sit") || ""; state.helpLimit = 6; renderHelp(); });
      });
    }
    var cards = [];
    cOrder.forEach(function (k) {
      if (state.helpCountry && state.helpCountry !== k) return;
      var c = H.countries[k];
      sits.forEach(function (s) {
        if (state.helpSit && state.helpSit !== s.id) return;
        if (c.cards && c.cards[s.id]) cards.push({ key: k, country: c, sit: s, card: c.cards[s.id] });
      });
    });
    var cnt = $("helpCount"); if (cnt) cnt.textContent = t("helpCountTpl", { n: cards.length });
    var empty = $("helpEmpty");
    if (!cards.length) { box.innerHTML = ""; if (empty) empty.classList.remove("hidden"); var hm0 = $("helpMore"); if (hm0) hm0.classList.add("hidden"); return; }
    if (empty) empty.classList.add("hidden");
    var visibleCards = cards.slice(0, state.helpLimit || 6);
    box.innerHTML = visibleCards.map(function (item) {
      var c = item.country, card = item.card, ag = (c.agencies || {})[card.a] || {};
      var phones = ag.phones || [];
      var phoneHtml = phones.length
        ? '<div class="help-phones">' + phones.map(function (p) {
            return '<a class="help-tel" href="' + esc(telHref(p.num)) + '"><span aria-hidden="true">☎</span> ' + esc(p.num) + (p.tag ? ' <small>' + esc(locText(p.tag)) + '</small>' : '') + '</a>';
          }).join("") + '</div>'
        : '<p class="help-nophone">' + esc(t("helpNoPhone")) + '</p>';
      var say = card.say || "";
      var note = locText(card.note);
      var url = ag.url || "";
      return '<article class="help-card card" data-help-country="' + esc(item.key) + '" data-help-sit="' + esc(item.sit.id) + '">' +
        '<div class="help-top"><span class="pill gray">' + esc(c.flag) + ' ' + esc(locText(c.name)) + '</span><span class="pill gold">' + esc(item.sit.icon) + ' ' + esc(locText(item.sit.label)) + '</span></div>' +
        '<h3 class="help-inst">' + esc(locText(ag.name)) + '</h3>' + phoneHtml +
        '<dl class="help-meta">' +
          '<div><dt>' + esc(t("helpHours")) + '</dt><dd>' + esc(locText(ag.hours)) + '</dd></div>' +
          '<div><dt>' + esc(t("helpLangs")) + '</dt><dd>' + esc(locText(ag.langs)) + '</dd></div>' +
          '<div><dt>' + esc(t("helpDocs")) + '</dt><dd>' + esc(locText(card.docs)) + '</dd></div>' +
        '</dl>' +
        (say ? '<div class="help-say" data-i18n-ignore="1"><span class="case-h">' + esc(t("helpSay")) + '</span><p>“' + esc(say) + '”</p></div>' : '') +
        (note ? '<p class="help-note">' + esc(t("helpNote")) + ' · ' + esc(note) + '</p>' : '') +
        (url ? '<div class="help-foot"><a class="btn sm" href="' + esc(url) + '" target="_blank" rel="noopener">↗ ' + esc(t("helpOfficial")) + '<span class="help-host">' + esc(ag.site || "") + '</span></a></div>' : '') +
      '</article>';
    }).join("");
    var hm = $("helpMore"), hmB = $("helpMoreBtn");
    if (hm && hmB) {
      if (cards.length > visibleCards.length) {
        hm.classList.remove("hidden");
        hmB.textContent = t("moreHelpTpl", { shown: visibleCards.length, total: cards.length });
      } else {
        hm.classList.add("hidden");
      }
    }
  }

  /* ── 🗓️ 비자·정착 D-day 체크리스트 ─────────────────────── */
  function ddayStore() { try { return JSON.parse(localStorage.getItem("job_dday_v1") || "{}") || {}; } catch (e) { return {}; } }
  function saveDdayStore(o) { try { localStorage.setItem("job_dday_v1", JSON.stringify(o)); } catch (e) {} }
  function renderDday() {
    var D = window.JOB_DDAY;
    if (!D || !D.countries) return;
    var order = (D.order || Object.keys(D.countries)).filter(function (k) { return D.countries[k]; });
    if (!order.length) return;
    if (order.indexOf(state.ddayCountry) < 0) state.ddayCountry = order[0];
    var cBox = $("ddayCountries");
    if (cBox) {
      cBox.innerHTML = order.map(function (k) {
        var c = D.countries[k];
        return '<button type="button" class="fchip" data-dday-country="' + esc(k) + '" aria-pressed="' + (state.ddayCountry === k ? "true" : "false") + '">' + esc(c.flag) + ' ' + esc(locText(c.name)) + '</button>';
      }).join("");
      cBox.querySelectorAll(".fchip").forEach(function (b) {
        b.addEventListener("click", function () { state.ddayCountry = this.getAttribute("data-dday-country") || state.ddayCountry; renderDday(); });
      });
    }
    var c = D.countries[state.ddayCountry];
    if (!c) return;
    var store = ddayStore(), done = store[state.ddayCountry] || [], items = c.items || [];
    var head = $("ddayHead");
    if (head) {
      head.innerHTML = '<span class="settle-flag" aria-hidden="true">' + esc(c.flag) + '</span>' +
        '<div class="dday-head-name"><h4>' + esc(locText(c.name)) + '</h4><span class="pill gray">' + esc(D.checked || "2026-12-21") + '</span></div>' +
        '<div class="dday-progress"><span class="count-pill" id="ddayProgress">' + esc(t("ddayProgressTpl", { n: done.length, m: items.length })) + '</span>' +
        '<button type="button" class="btn sm" id="ddayReset">' + esc(t("ddayReset")) + '</button></div>';
    }
    var list = $("ddayList");
    if (list) {
      list.innerHTML = items.map(function (it, i) {
        var id = "dd_" + state.ddayCountry + "_" + i, ck = done.indexOf(i) >= 0;
        var dayTxt = it.day === "pre" ? t("ddayPre") : (it.day === "any" ? t("ddayAny") : it.day);
        return '<label class="dday-item" for="' + id + '" data-day="' + esc(it.day) + '"><input type="checkbox" id="' + id + '" data-dday-item="' + i + '"' + (ck ? " checked" : "") + '>' +
          '<span class="dday-day">' + esc(dayTxt) + '</span><span class="dday-ck"><b>' + esc(locText(it.title)) + '</b><em>' + esc(locText(it.desc)) + '</em></span></label>';
      }).join("");
      list.querySelectorAll("[data-dday-item]").forEach(function (el) {
        el.addEventListener("change", function () {
          var i = Number(this.getAttribute("data-dday-item"));
          var st = ddayStore(), arr = st[state.ddayCountry] || [];
          if (this.checked) { if (arr.indexOf(i) < 0) arr.push(i); } else arr = arr.filter(function (x) { return x !== i; });
          st[state.ddayCountry] = arr; saveDdayStore(st);
          var p = $("ddayProgress"); if (p) p.textContent = t("ddayProgressTpl", { n: arr.length, m: items.length });
        });
      });
    }
    var rb = $("ddayReset");
    if (rb) rb.addEventListener("click", function () { var st = ddayStore(); delete st[state.ddayCountry]; saveDdayStore(st); renderDday(); });
  }

  /* ── 🛡️ 사기·블랙기업 10신호 자가진단 ───────────────────── */
  function scamStore() { try { return JSON.parse(localStorage.getItem("job_scam_v1") || "[]") || []; } catch (e) { return []; } }
  function saveScamStore(a) { try { localStorage.setItem("job_scam_v1", JSON.stringify(a)); } catch (e) {} }
  function scamLevel(n) { if (n === 0) return 0; if (n <= 2) return 1; if (n <= 5) return 2; return 3; }
  function renderScam() {
    var S = window.JOB_SCAM, list = $("scamList");
    if (!S || !list) return;
    var checked = scamStore();
    list.innerHTML = (S.items || []).map(function (it) {
      var ck = checked.indexOf(it.id) >= 0, id = "sc_" + it.id;
      return '<label class="scam-item" for="' + id + '"><input type="checkbox" id="' + id + '" data-scam-id="' + it.id + '"' + (ck ? " checked" : "") + '>' +
        '<span class="scam-ico" aria-hidden="true">' + esc(it.icon) + '</span><span class="scam-ck"><b>' + esc(locText(it.title)) + '</b><em>' + esc(locText(it.desc)) + '</em></span></label>';
    }).join("");
    list.querySelectorAll("[data-scam-id]").forEach(function (el) {
      el.addEventListener("change", function () {
        var id = Number(this.getAttribute("data-scam-id"));
        var arr = scamStore();
        if (this.checked) { if (arr.indexOf(id) < 0) arr.push(id); } else arr = arr.filter(function (x) { return x !== id; });
        saveScamStore(arr); renderScamResult();
      });
    });
    var rb = $("scamReset");
    if (rb && !rb.getAttribute("data-scam-bound")) {
      rb.setAttribute("data-scam-bound", "1");
      rb.addEventListener("click", function () { saveScamStore([]); renderScam(); });
    }
    renderScamResult();
  }
  function renderScamResult() {
    var box = $("scamResult");
    if (!box) return;
    var S = window.JOB_SCAM || { items: [] }, H = window.JOB_HELP || { countries: {}, situations: [] };
    var checked = scamStore(), n = checked.length, lvl = scamLevel(n);
    var score = $("scamScore"); if (score) score.textContent = t("scamScoreTpl", { n: n });
    var order = HELP_ORDER.filter(function (k) { return (H.countries || {})[k]; });
    if (!order.length) { box.innerHTML = ""; return; }
    if (order.indexOf(state.scamCountry) < 0) state.scamCountry = order[0];
    var c = H.countries[state.scamCountry];
    var sitSet = [];
    (S.items || []).forEach(function (it) { if (checked.indexOf(it.id) >= 0 && sitSet.indexOf(it.sit) < 0) sitSet.push(it.sit); });
    var picks = [];
    sitSet.forEach(function (s) { if (c.cards && c.cards[s] && picks.indexOf(s) < 0) picks.push(s); });
    ["wage", "broker", "passport", "visa", "emergency"].forEach(function (s) { if (picks.length < 3 && c.cards && c.cards[s] && picks.indexOf(s) < 0) picks.push(s); });
    picks = picks.slice(0, 3);
    var hot = picks.map(function (s) {
      var card = c.cards[s], ag = (c.agencies || {})[card.a] || {};
      var sit = (H.situations || []).filter(function (x) { return x.id === s; })[0] || { icon: "", label: s };
      var phones = ag.phones || [];
      var ph = phones.length
        ? '<div class="help-phones">' + phones.map(function (p) {
            return '<a class="help-tel" href="' + esc(telHref(p.num)) + '"><span aria-hidden="true">☎</span> ' + esc(p.num) + (p.tag ? ' <small>' + esc(locText(p.tag)) + '</small>' : '') + '</a>';
          }).join("") + '</div>'
        : '<p class="help-nophone">' + esc(t("helpNoPhone")) + '</p>';
      return '<div class="scam-hl-card"><span class="pill gold">' + esc(sit.icon) + ' ' + esc(locText(sit.label)) + '</span>' +
        '<b>' + esc(locText(ag.name)) + '</b>' + ph + '<small>' + esc(locText(ag.hours)) + '</small></div>';
    }).join("");
    var sel = order.map(function (k) {
      var cc = H.countries[k];
      return '<option value="' + esc(k) + '"' + (k === state.scamCountry ? " selected" : "") + '>' + esc(cc.flag) + ' ' + esc(locText(cc.name)) + '</option>';
    }).join("");
    box.innerHTML = '<h3>' + esc(t("scamResultH")) + '</h3>' +
      '<div class="scam-level lv' + lvl + '"><b>' + esc(t("scamLevel" + lvl + "T")) + '</b><p>' + esc(t("scamLevel" + lvl + "D")) + '</p></div>' +
      '<label class="scam-country"><span>' + esc(t("scamCountryLabel")) + '</span><select id="scamCountry">' + sel + '</select></label>' +
      '<p class="case-h">' + esc(t("scamHotlinesH")) + '</p><div class="scam-hl">' + hot + '</div>' +
      '<p class="scam-pro">' + esc(t("scamProText")) + '</p>' +
      '<div class="scam-links"><a class="btn sm dark" href="#help" id="scamMoreHelp">' + esc(t("helpMore")) + '</a>' +
      '<a class="btn sm" href="https://pro.aidodo.kr/" target="_blank" rel="noopener">' + esc(t("scamProCta")) + '</a></div>' +
      '<p class="scam-disc">' + esc(t("scamDisc")) + '</p>';
    var sc = $("scamCountry");
    if (sc) sc.addEventListener("change", function () { state.scamCountry = this.value; renderScamResult(); });
    var more = $("scamMoreHelp");
    if (more) more.addEventListener("click", function () { state.helpCountry = state.scamCountry; state.helpSit = ""; renderHelp(); });
  }

  /* ── 🎤 AI 모의 사전면접 ─────────────────────────────── */
  var IV_TYPES = { self_intro: "ivTypeSelf", job: "ivTypeJob", language: "ivTypeLang", visa: "ivTypeVisa", closing: "ivTypeClose" };
  function ivStoreKey() { return "job_iv_v1_" + state.interviewSel.country + "_" + state.interviewSel.track; }
  function loadIvStore() {
    try { return JSON.parse(localStorage.getItem(ivStoreKey()) || "{}") || {}; } catch (e) { return {}; }
  }
  function saveIvStore(obj) { try { localStorage.setItem(ivStoreKey(), JSON.stringify(obj)); } catch (e) {} }
  async function loadInterview() {
    var box = $("ivResult");
    if (!box) return;
    var c = $("ivCountry"), tr = $("ivTrack");
    if (c) state.interviewSel.country = c.value;
    if (tr) state.interviewSel.track = tr.value;
    box.innerHTML = '<p class="review-empty">' + esc(t("ivLoading")) + '</p>';
    var qs = new URLSearchParams();
    qs.set("country", state.interviewSel.country);
    qs.set("track", state.interviewSel.track);
    qs.set("lang", state.lang);
    var r = await api("/v1/job/interview?" + qs.toString());
    if (!r.ok || !r.data || !r.data.ok) {
      state.interview = null;
      box.innerHTML = '<p class="review-empty">' + esc(t("ivError")) + '</p>';
      return;
    }
    state.interview = r.data;
    state.ivStore = loadIvStore();
    renderInterview();
  }
  function renderInterview() {
    var box = $("ivResult"), prog = $("ivProgress");
    var d = state.interview;
    if (!box || !d) return;
    var store = loadIvStore();
    var total = 0, done = 0;
    var html = '<div class="iv-meta"><span class="pill blue">' + esc(d.country_name) + '</span><span class="pill gray">' + esc(d.track_label) + '</span><span>' + esc(d.disclaimer || "") + '</span></div>';
    (d.questions || []).forEach(function (q) {
      var key = "q" + q.n;
      var saved = store[key] || { cp: [], text: "" };
      html += '<div class="iv-q" data-q="' + esc(q.n) + '">';
      html += '<div class="iv-q-top"><span class="pill gold">Q' + esc(q.n) + '</span><span class="pill gray">' + esc(t(IV_TYPES[q.type] || "ivTypeJob")) + '</span></div>';
      html += '<p class="iv-q-text">' + esc(q.question) + '</p>';
      html += '<p class="case-h">' + esc(t("ivCps")) + '</p><div class="iv-cps">';
      (q.checkpoints || []).forEach(function (cp, i) {
        var cid = "ivcp_" + q.n + "_" + i;
        var checked = (saved.cp || []).indexOf(i) >= 0;
        total += 1; if (checked) done += 1;
        html += '<label for="' + cid + '"><input type="checkbox" id="' + cid + '" data-iv-cp="' + esc(q.n) + '|' + i + '"' + (checked ? " checked" : "") + '><span>' + esc(cp) + '</span></label>';
      });
      html += '</div>';
      html += '<label><span>' + esc(t("ivAnswer")) + '</span><textarea data-iv-ans="' + esc(q.n) + '" maxlength="1200" placeholder="' + esc(t("ivAnswerPh")) + '">' + esc(saved.text || "") + '</textarea></label>';
      html += '</div>';
    });
    if ((d.visa_checks || []).length) {
      html += '<div class="iv-visa"><h4>' + esc(t("ivVisaChecks")) + '</h4><ul>' + d.visa_checks.map(function (v) { return '<li><b>' + esc(v.visa) + '</b> — ' + esc(v.note) + '</li>'; }).join("") + '</ul></div>';
    }
    if (d.stage2_note) html += '<p class="iv-disclaimer">🔒 ' + esc(d.stage2_note) + '</p>';
    box.innerHTML = html;
    if (prog) {
      prog.classList.remove("hidden");
      prog.textContent = t("ivProgressTpl", { n: done, m: total });
    }
    box.querySelectorAll("[data-iv-cp]").forEach(function (el) {
      el.addEventListener("change", function () {
        var parts = this.getAttribute("data-iv-cp").split("|");
        var store2 = loadIvStore();
        var key = "q" + parts[0];
        var saved = store2[key] || { cp: [], text: "" };
        var i = Number(parts[1]);
        saved.cp = saved.cp || [];
        if (this.checked) { if (saved.cp.indexOf(i) < 0) saved.cp.push(i); }
        else saved.cp = saved.cp.filter(function (x) { return x !== i; });
        store2[key] = saved;
        saveIvStore(store2);
        var dn = 0, tt = 0;
        (state.interview.questions || []).forEach(function (q) {
          var s2 = store2["q" + q.n] || { cp: [] };
          tt += (q.checkpoints || []).length;
          dn += (s2.cp || []).length;
        });
        var pEl = $("ivProgress"); if (pEl) pEl.textContent = t("ivProgressTpl", { n: dn, m: tt });
      });
    });
    box.querySelectorAll("[data-iv-ans]").forEach(function (el) {
      el.addEventListener("input", function () {
        var store2 = loadIvStore();
        var key = "q" + this.getAttribute("data-iv-ans");
        var saved = store2[key] || { cp: [], text: "" };
        saved.text = this.value.slice(0, 1200);
        store2[key] = saved;
        saveIvStore(store2);
      });
    });
  }

  /* ── 접힘(details) 안 앵커로 이동하면 먼저 펼치고 스크롤 ── */
  function openHashTarget(hash, scroll) {
    var id = String(hash || location.hash || "").replace(/^#/, "");
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    var d = el.closest ? el.closest("details") : null;
    if (d && !d.open) d.open = true;
    if (scroll) {
      var go = function () { try { el.scrollIntoView(); } catch (e) {} };
      setTimeout(go, 20);
      setTimeout(go, 650);
    }
  }
  function bindHashDetails() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      var a = t && t.closest ? t.closest('a[href^="#"]') : null;
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (href.length < 2) return;
      var el = document.getElementById(href.slice(1));
      if (!el) return;
      var d = el.closest ? el.closest("details") : null;
      if (d && !d.open) {
        d.open = true;
        setTimeout(function () { try { el.scrollIntoView(); } catch (err) {} }, 30);
        setTimeout(function () { try { el.scrollIntoView(); } catch (err) {} }, 650);
      }
    });
    window.addEventListener("hashchange", function () { openHashTarget(location.hash, true); });
    if (location.hash) setTimeout(function () { openHashTarget(location.hash, true); }, 60);
  }

  /* ── init ───────────────────────────────────────────── */
  function bind() {
    bindHashDetails();
    var cmb = $("caseMoreBtn"); if (cmb) cmb.addEventListener("click", function () { state.caseLimit = (state.caseLimit || 6) + 6; renderCases(); });
    var crb = $("careerMoreBtn"); if (crb) crb.addEventListener("click", function () { state.careerLimit = (state.careerLimit || 8) + 8; renderCareers(); });
    var hmb = $("helpMoreBtn"); if (hmb) hmb.addEventListener("click", function () { state.helpLimit = (state.helpLimit || 6) + 6; renderHelp(); });
    var ro = $("railOpen"); if (ro) ro.addEventListener("click", function () { var r = $("jobRail"); if (r && r.classList.contains("open")) closeRail(); else openRail(); });
    document.querySelectorAll("[data-rail-close]").forEach(function (el) { el.addEventListener("click", closeRail); });
    var sel = $("langSelect"); if (sel) sel.addEventListener("change", function () { applyLang(this.value, { push: true }); });

    var cs = $("caseSearch");
    var timer = null;
    if (cs) cs.addEventListener("input", function () {
      var v = this.value.trim();
      clearTimeout(timer);
      timer = setTimeout(function () { state.caseFilters.q = v; loadCases(); }, 280);
    });
    document.querySelectorAll("[data-quick]").forEach(function (b) {
      b.addEventListener("click", function () {
        var parts = (this.getAttribute("data-quick") || "").split("|");
        state.caseFilters.country = parts[0] || "";
        state.caseFilters.q = parts[1] || "";
        var csEl = $("caseSearch"); if (csEl) csEl.value = state.caseFilters.q;
        var target = $("cases"); if (target) target.scrollIntoView({ behavior: "smooth" });
        loadCases();
      });
    });

    var rs = $("reviewSearch");
    if (rs) rs.addEventListener("input", function () {
      var v = this.value.trim();
      clearTimeout(timer);
      timer = setTimeout(function () { state.reviewQ = v; loadReviews(); }, 280);
    });
    var rcf = $("reviewCountryFilter"); if (rcf) rcf.addEventListener("change", function () { state.reviewCountryFilter = this.value; loadReviews(); });
    var rsf = $("reviewSitFilter"); if (rsf) rsf.addEventListener("change", function () { state.reviewSitFilter = this.value; loadReviews(); });
    var rso = $("reviewSort"); if (rso) rso.addEventListener("change", function () { state.reviewSort = this.value; loadReviews(); });

    var rf = $("reviewForm"); if (rf) rf.addEventListener("submit", submitReview);

    var hb = $("heroSearchBtn");
    if (hb) hb.addEventListener("click", function () {
      var q = ($("heroCompany").value || "").trim();
      var co = $("heroCountry").value || "";
      var ci = $("compSearch"), cc = $("compCountry");
      if (ci) ci.value = q; if (cc) cc.value = co;
      var target = $("companies"); if (target) target.scrollIntoView({ behavior: "smooth" });
      if (q.length >= 2) searchCompanies(); else if ($("companyList")) $("companyList").innerHTML = '<p class="review-empty">' + esc(t("compNeedQuery")) + '</p>';
    });
    var hc = $("heroCompany"); if (hc) hc.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (hb) hb.click(); } });

    // youth: 1억+ 기업 DB 프리셋
    document.querySelectorAll("#youthPresets .preset").forEach(function (b) {
      b.addEventListener("click", function () {
        var co = this.getAttribute("data-country") || "";
        var q = this.getAttribute("data-q") || "";
        var ci = $("compSearch"), cc = $("compCountry");
        if (ci) ci.value = q; if (cc) cc.value = co;
        var target = $("companies"); if (target) target.scrollIntoView({ behavior: "smooth" });
        searchCompanies();
      });
    });
    // youth: 청년 취업 비자 사례 칩
    document.querySelectorAll("#youthVisaChips .fchip").forEach(function (b) {
      b.addEventListener("click", function () {
        state.caseFilters.country = this.getAttribute("data-country") || "";
        state.caseFilters.situation = "";
        state.caseFilters.q = this.getAttribute("data-q") || "";
        var csEl = $("caseSearch"); if (csEl) csEl.value = state.caseFilters.q;
        var target = $("cases"); if (target) target.scrollIntoView({ behavior: "smooth" });
        loadCases();
      });
    });
    // ☰ drawer: filter shortcuts
    document.querySelectorAll("[data-rail-situation]").forEach(function (a) {
      a.addEventListener("click", function () {
        state.caseFilters.country = ""; state.caseFilters.q = "";
        state.caseFilters.situation = this.getAttribute("data-rail-situation") || "";
        var csEl = $("caseSearch"); if (csEl) csEl.value = "";
        loadCases();
      });
    });
    document.querySelectorAll("[data-rail-case-q]").forEach(function (a) {
      a.addEventListener("click", function () {
        state.caseFilters.country = ""; state.caseFilters.situation = "";
        state.caseFilters.q = this.getAttribute("data-rail-case-q") || "";
        var csEl = $("caseSearch"); if (csEl) csEl.value = state.caseFilters.q;
        loadCases();
      });
    });
    document.querySelectorAll("[data-rail-review]").forEach(function (a) {
      a.addEventListener("click", function () {
        setTimeout(function () {
          if (state.member) { var c = $("rvContent"); if (c) c.focus(); }
          else { var g = $("reviewLogin"); if (g) g.focus(); }
        }, 350);
      });
    });
    // interview
    var ivb = $("ivBtn"); if (ivb) ivb.addEventListener("click", loadInterview);
    var ivc = $("ivCountry"); if (ivc) ivc.addEventListener("change", function () { state.interviewSel.country = this.value; if (state.interview) loadInterview(); });
    var ivt = $("ivTrack"); if (ivt) ivt.addEventListener("change", function () { state.interviewSel.track = this.value; if (state.interview) loadInterview(); });

    var cb = $("compSearchBtn"); if (cb) cb.addEventListener("click", searchCompanies);
    var ci2 = $("compSearch"); if (ci2) ci2.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); searchCompanies(); } });

    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeRail(); });
  }

  function initialLang() {
    var q = params.get("lang"); if (q && LANGS.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem("job_lang"); if (s && LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var nav = (navigator.language || "ko").toLowerCase();
    if (nav.indexOf("vi") === 0) return "vi"; if (nav.indexOf("ja") === 0) return "ja"; if (nav.indexOf("zh") === 0) return "zh"; if (nav.indexOf("en") === 0) return "en";
    return "ko";
  }

  function detectAccountWidget() {
    var host = $("aidodoAccount");
    if (host && host.shadowRoot) document.body.classList.add("has-aw");
    else setTimeout(function () { if (host && host.shadowRoot) document.body.classList.add("has-aw"); }, 1500);
  }

  /* 언어별 사례·로드맵을 미리 받아 두어 전환 직후 한국어가 잠깐 보이는 깜빡임을 줄인다. */
  function prefetchLangs() {
    var i = 0;
    var run = function () {
      if (i >= LANGS.length) return;
      var lg = LANGS[i++];
      var hasCases = Object.keys(state.casesCache).some(function (k) { return k.indexOf(lg + "|") === 0; });
      var jobs = [];
      if (!hasCases) jobs.push(api("/v1/job/cases?lang=" + encodeURIComponent(lg)).then(function (r) { if (r.ok && r.data && r.data.ok) state.casesCache[lg + "|||"] = r.data; }).catch(function () {}));
      if (!state.roadmapCache[lg]) jobs.push(api("/v1/job/roadmap?lang=" + encodeURIComponent(lg)).then(function (r) { if (r.ok && r.data && r.data.ok) state.roadmapCache[lg] = r.data; }).catch(function () {}));
      if (!jobs.length) { run(); return; }
      Promise.all(jobs).then(function () { setTimeout(run, 80); });
    };
    var start = function () { setTimeout(run, 900); };
    try { if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 2500 }); else start(); } catch (e) { start(); }
  }

  function onAccountEvent(ev) {
    var d = (ev && ev.detail) || {};
    if (d.status === "member") {
      var m = memberFromSession(d.session);
      if (m) { state.member = m; renderMember(); return; }
    }
    if (d.status === "guest") { state.member = null; renderMember(); return; }
    loadSession().then(renderMember);
  }
  function resyncOnRestore() {
    applyStaticLang();
    renderPrinciples();
    renderChannels();
    renderCareers();
    renderSettle();
    renderHelp();
    renderDday();
    renderScam();
    renderPool();
    if (state.interview) loadInterview();
    loadUnifiedPool();
    loadCases();
    loadRoadmap();
    if (state.reviewsLoaded) loadReviews();
    loadSession().then(renderMember);
  }

  async function boot() {
    bind();
    detectAccountWidget();
    state.lang = initialLang();
    var savedCity = settleCityStore();
    if (savedCity) state.settleCity = savedCity;
    applyStaticLang();
    renderReviewGate();
    syncFamilyLinks();
    renderPrinciples();
    renderChannels();
    renderCareers();
    renderSettle();
    renderHelp();
    renderDday();
    renderScam();
    renderPool();
    loadPool();
    loadUnifiedPool();
    setInterval(loadUnifiedPool, 60000);
    document.addEventListener("aidodo:account", onAccountEvent);
    window.addEventListener("popstate", function () {
      var lg = new URLSearchParams(location.search).get("lang");
      applyLang(lg && LANGS.indexOf(lg) >= 0 ? lg : "ko", { push: false });
    });
    window.addEventListener("pageshow", function (ev) { if (ev.persisted) resyncOnRestore(); });
    loadSession().then(renderMember);
    await Promise.all([loadCases(), loadRoadmap(), loadReviews()]);
    if (location.hash) openHashTarget(location.hash, true);
    prefetchLangs();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
