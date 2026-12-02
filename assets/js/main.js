/* ==========================================================================
   Suyeon Im — portfolio
   data.js 의 내용을 읽어서 헤더 / 하단 바 / 히어로 / 그리드 / 마퀴 / 푸터를 그립니다.
   페이지 HTML 은 빈 껍데기이고, 실제 내용은 전부 여기서 만들어집니다.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- 언어 (EN / KO) --------------------------------------------
     data.js 에서 { en: "...", ko: "..." } 로 적은 글은 고른 언어로 나오고,
     그냥 문자열로 적은 글은 두 언어에서 똑같이 나옵니다.
     고른 언어는 이 브라우저에 기억해 두고, 주소에 ?lang=ko 가 있으면 그게 먼저입니다.
  --------------------------------------------------------------------- */

  var LANG_KEY = "suyeonim-lang";
  var LANGS = ["en", "ko"];

  var LANG = (function () {
    var m = /[?&]lang=(en|ko)\b/.exec(location.search);
    if (m) return m[1];
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    return "en";
  })();
  document.documentElement.lang = LANG;

  function t(v) {
    if (v == null) return "";
    if (typeof v !== "object") return String(v);
    if (v[LANG] != null) return v[LANG];
    return v.en != null ? v.en : "";
  }

  /* 언어를 바꿔도 항상 영어로 두는 자리 — 첫 화면 맨 아래 흐르는 띠 */
  function en(v) {
    if (v == null) return "";
    if (typeof v !== "object") return String(v);
    return v.en != null ? v.en : t(v);
  }

  /* ---------- 다시 그릴 때 정리할 것들 ------------------------------------
     언어를 바꾸면 (공유용 한 장짜리에서는 페이지를 옮길 때도) 화면을 통째로 다시 그립니다.
     그때 멈춰야 하는 타이머 · 애니메이션 · 스크롤 감지를 여기에 모아 둡니다.
  --------------------------------------------------------------------- */

  var CLEANUP = [];
  function onCleanup(fn) { CLEANUP.push(fn); }

  /* ---------- 작은 도구들 ---------------------------------------------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function $(sel, root) { return (root || document).querySelector(sel); }

  /* 현재 페이지가 work/ 안에 있으면 경로 앞에 ../ 를 붙여야 합니다 */
  var DEPTH = document.body.getAttribute("data-depth") === "sub" ? "../" : "";
  function path(p) {
    if (/^(https?:|mailto:|tel:|#)/.test(p)) return p;
    return DEPTH + p;
  }

  /* ---------- 영상 ------------------------------------------------------
     자동재생은 브라우저 정책상 "소리 없음"이 속성으로 걸려 있어야 허용되고,
     그래도 거절될 수 있어서 play() 를 직접 부르고 실패는 조용히 넘깁니다.
  --------------------------------------------------------------------- */

  var VIDEO_RE = /\.(mp4|webm|mov)$/i;

  function makeVideo() {
    var v = document.createElement("video");
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.autoplay = true;
    v.preload = "metadata";
    /* 속성으로도 걸어 둬야 자동재생이 막히지 않습니다 */
    v.setAttribute("muted", "");
    v.setAttribute("loop", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("autoplay", "");
    return v;
  }

  function tryPlay(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* 화면에 보일 때만 재생합니다 — 영상이 여러 개일 때 데이터와 배터리를 아낍니다 */
  function playInView(v) {
    if (!("IntersectionObserver" in window)) { tryPlay(v); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) tryPlay(v);
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    onCleanup(function () { io.disconnect(); });
  }

  /* ---------- 미디어 ---------------------------------------------------
     이미지 파일이 없으면 tone 색 카드로 남고, 파일명을 작게 표시합니다.
     .mp4 / .webm / .mov 면 자동으로 <video> 로 붙습니다.
  --------------------------------------------------------------------- */

  function mediaEl(opts) {
    var box = el("div", "media" + (opts.cls ? " " + opts.cls : ""));
    if (opts.tone) box.style.setProperty("--tone", opts.tone);
    if (opts.ratio) box.style.aspectRatio = String(opts.ratio);

    var src = opts.src || "";
    var isVideo = VIDEO_RE.test(src);
    var node;

    if (isVideo) {
      node = makeVideo();
      node.addEventListener("loadeddata", onOk);
      /* 첫 장면 사진이 있으면 바로 보여 줍니다 — 영상이 늦거나 자동재생이 막혀도 빈칸이 안 됩니다 */
      if (opts.poster) {
        node.poster = path(opts.poster);
        node.classList.add("is-loaded");
        box.classList.add("is-filled");
      }
    } else {
      node = document.createElement("img");
      node.alt = opts.alt || "";
      node.loading = opts.eager ? "eager" : "lazy";
      node.decoding = "async";
      node.addEventListener("load", onOk);
    }
    node.addEventListener("error", onFail);
    node.src = path(src);

    function onOk() {
      node.classList.add("is-loaded");
      box.classList.add("is-filled");
      if (isVideo) playInView(node);
    }
    function onFail() {
      /* 영상이 안 열리면 (오래된 휴대폰 · 느린 서버 등) 첫 장면 사진으로 바꿔 둡니다 */
      if (isVideo && opts.poster) {
        var still = document.createElement("img");
        still.alt = opts.alt || "";
        still.decoding = "async";
        still.className = "is-loaded";
        still.onerror = function () { still.remove(); };
        still.src = path(opts.poster);
        node.replaceWith(still);
        return;
      }
      node.remove();
    }

    box.appendChild(node);

    /* 아직 채워지지 않은 자리 — 어떤 파일을 넣으면 되는지 안내 */
    var slot = el("span", "media__slot", src.split("/").pop());
    box.appendChild(slot);

    return box;
  }

  /* ---------- 헤더 ------------------------------------------------------ */

  /* 이동은 전부 아래쪽 바가 맡으므로, 위에는 이름만 남깁니다 */
  function renderHeader() {
    var head = el("header", "head");
    head.id = "head";

    var nav = el("nav", "head__nav");
    var mid = el("div", "head__mid");
    var logo = el("a", "head__logo", SITE.name);
    logo.href = path("index.html");
    mid.appendChild(logo);
    nav.appendChild(mid);
    head.appendChild(nav);

    document.body.insertBefore(head, document.body.firstChild);
    return head;
  }

  /* ---------- 하단 바 ---------------------------------------------------
     모든 페이지 아래쪽에 계속 붙어 다니는 내비게이션입니다.
  --------------------------------------------------------------------- */

  function renderBar(current) {
    var items = [
      { label: UI.nav.home, href: "index.html", page: "home" },
      { label: UI.nav.projects, href: "projects.html", page: "projects" },
      { label: UI.nav.about, href: "about.html", page: "about" },
    ];

    var bar = el("nav", "bar");
    bar.setAttribute("aria-label", "Main");

    items.forEach(function (it) {
      var a = el("a", "bar__item", t(it.label));
      a.href = path(it.href);
      /* 프로젝트 상세도 Projects 로 표시합니다 */
      var on = it.page === current || (it.page === "projects" && current === "work");
      if (on) a.setAttribute("aria-current", "page");
      bar.appendChild(a);
    });

    /* Contact 는 링크가 아니라 패널을 엽니다.
       mailto: 는 메일 앱이 없거나 iframe 안이면 아무 일도 일어나지 않기 때문입니다. */
    var cx = el("button", "bar__item", t(UI.nav.contact));
    cx.type = "button";
    cx.addEventListener("click", openContact);
    bar.appendChild(cx);

    /* 언어 — EN / KO. 고른 쪽은 밝게, 다른 쪽은 흐리게 */
    var sep = el("span", "bar__sep");
    sep.setAttribute("aria-hidden", "true");
    bar.appendChild(sep);

    var langs = el("div", "bar__lang");
    langs.setAttribute("role", "group");
    langs.setAttribute("aria-label", "Language");
    [["en", "EN", "English"], ["ko", "KO", "한국어"]].forEach(function (L) {
      var b = el("button", "bar__lang-btn", L[1]);
      b.type = "button";
      b.setAttribute("aria-label", L[2]);
      b.setAttribute("aria-pressed", String(LANG === L[0]));
      b.addEventListener("click", function () { setLang(L[0]); });
      langs.appendChild(b);
    });
    bar.appendChild(langs);

    document.body.appendChild(bar);
    return bar;
  }

  /* ---------- 연락처 패널 ------------------------------------------------ */

  var contactRoot = null;

  function renderContact() {
    var root = el("div", "cx");

    var scrim = el("div", "cx__scrim");
    scrim.addEventListener("click", closeContact);

    var card = el("div", "cx__card");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("aria-label", "Contact");

    var top = el("div", "cx__top");
    top.appendChild(el("span", "ui", t(UI.nav.contact)));
    var close = el("button", "cx__close", t(UI.close));
    close.type = "button";
    close.addEventListener("click", closeContact);
    top.appendChild(close);
    card.appendChild(top);

    SITE.contact.forEach(function (c) {
      var row = el("div", "cx__row");
      row.appendChild(el("span", "cx__label", t(c.label)));
      var v = el("a", "cx__value", t(c.value));
      v.href = c.href;
      if (/^https?:/.test(c.href)) { v.target = "_blank"; v.rel = "noopener"; }
      row.appendChild(v);
      card.appendChild(row);
    });

    card.appendChild(el("p", "cx__note", t(SITE.city)));

    root.appendChild(scrim);
    root.appendChild(card);
    document.body.appendChild(root);
    contactRoot = root;
  }

  function openContact() {
    if (contactRoot) contactRoot.classList.add("is-open");
  }
  function closeContact() {
    if (contactRoot) contactRoot.classList.remove("is-open");
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeContact();
  });

  /* ---------- 푸터 ------------------------------------------------------ */

  function renderFooter() {
    var foot = el("footer", "foot");

    var rows = el("div", "foot__rows");
    SITE.contact.forEach(function (c) {
      var row = el("div", "foot__row");
      row.appendChild(el("span", "foot__label", t(c.label)));
      var v = el("a", "foot__value", t(c.value));
      v.href = c.href;
      if (/^https?:/.test(c.href)) { v.target = "_blank"; v.rel = "noopener"; }
      row.appendChild(v);
      rows.appendChild(row);
    });

    var end = el("div", "foot__end");
    end.appendChild(el("span", null, t(SITE.footNote)));
    end.appendChild(el("span", null, t(SITE.footCredit)));

    foot.appendChild(rows);
    foot.appendChild(end);
    document.body.appendChild(foot);
  }

  /* ---------- 히어로 슬라이드쇼 ------------------------------------------ */

  function renderHero(mount) {
    var slides = [];

    PROJECTS.filter(function (p) { return p.hero; }).forEach(function (p) {
      slides.push({ kind: "media", p: p });
    });
    /* 문장 슬라이드 — 지금은 사진만 넘깁니다. data.js 의 SITE.heroStatement 를 true 로 하면
       두 번째 사진 뒤에 문장(SITE.statement) 한 장을 다시 끼워 넣습니다 */
    if (SITE.heroStatement || !slides.length) {
      slides.splice(Math.min(2, slides.length), 0, { kind: "text" });
    }

    var hero = el("section", "hero");
    var nodes = [];

    slides.forEach(function (s, i) {
      /* 배경이 밝은 사진(heroDark: true)은 로고와 점을 검게 — 흰 글자가 묻히지 않게.
         heroDark: "auto" 는 밝은 곳과 어두운 곳이 섞인 사진용 — 화면 크기마다 로고 바로 뒤
         사진 밝기를 재서 검정/흰색 중 더 또렷한 쪽을 고릅니다 (사진을 읽기 전까지는 검정) */
      var auto = s.kind === "media" && s.p.heroDark === "auto";
      var light = s.kind === "media" && (s.p.heroDark === true || auto);
      var slide = el("div", "hero__slide hero__slide--" + s.kind + (light ? " hero__slide--light" : ""));
      var item = { node: slide, dark: s.kind === "text" || light, img: null };

      if (s.kind === "media") {
        var bg = el("div", "hero__bg");
        bg.style.setProperty("--tone", s.p.tone);
        /* 첫 화면에만 다른 사진을 쓰고 싶으면 data.js 에 heroSrc 를 적습니다 */
        var src = s.p.heroSrc || s.p.src || "";
        var isVid = VIDEO_RE.test(src);
        var node = isVid ? makeVideo() : document.createElement("img");
        var onReady = function () {
          node.classList.add("is-loaded");
          bg.classList.add("has-media");
          if (item.img) measure(item);
        };
        if (isVid) {
          node.addEventListener("loadeddata", onReady);
        } else {
          if (auto) item.img = node;
          node.alt = ""; node.decoding = "async";
          node.loading = i === 0 ? "eager" : "lazy";
          node.addEventListener("load", onReady);
        }
        node.addEventListener("error", function () { node.remove(); });
        node.src = path(src);
        bg.appendChild(node);

        /* 사진 위에는 글자를 두지 않습니다 — 슬라이드 전체가 프로젝트로 가는 링크이고,
           프로젝트 이름은 화면 읽기 프로그램용으로만 붙어 있습니다 */
        var link = el("a", "hero__link");
        link.href = path("work/" + s.p.slug + ".html");
        link.setAttribute("aria-label", t(s.p.title));

        slide.appendChild(bg);
        slide.appendChild(link);
      } else {
        slide.appendChild(el("p", "hero__mark display", t(SITE.statement)));
      }

      hero.appendChild(slide);
      nodes.push(item);
    });

    /* 점 네비게이션 */
    var dots = el("div", "hero__dots");
    var dotEls = nodes.map(function (_, i) {
      var d = el("button", "hero__dot");
      d.setAttribute("aria-label", "Slide " + (i + 1));
      d.addEventListener("click", function () { go(i); });
      dots.appendChild(d);
      return d;
    });
    hero.appendChild(dots);

    mount.appendChild(hero);

    var cur = -1;
    var timer = null;
    var head = $("#head");

    function go(i) {
      if (i === cur) return;
      cur = i;
      nodes.forEach(function (n, k) {
        n.node.classList.toggle("is-on", k === i);
        /* 보이는 슬라이드의 영상만 재생합니다 */
        var v = n.node.querySelector("video");
        if (v) { if (k === i) tryPlay(v); else v.pause(); }
      });
      dotEls.forEach(function (d, k) { d.classList.toggle("is-on", k === i); });
      paint();
      restart();
    }

    /* 지금 슬라이드에 맞춰 로고 · 점 색을 바꿉니다 */
    function paint() {
      var dark = nodes[cur] ? nodes[cur].dark : false;
      dots.classList.toggle("is-dark", dark);
      if (head && !heroPassed()) head.classList.toggle("is-dark", dark);
    }

    /* heroDark: "auto" — 로고 글자 바로 뒤에 깔리는 사진 부분의 평균 밝기를 재서,
       흰 로고(위쪽 어두운 그라데이션 포함)와 검은 로고 중 더 또렷한 쪽을 고릅니다.
       세로 사진은 화면 비율마다 잘리는 곳이 달라서, 창 크기가 바뀌면 다시 잽니다.
       사진을 읽을 수 없는 환경(파일을 직접 연 경우 등)에선 처음 값(검정)을 그대로 둡니다 */
    var alive = true;
    var measureT = null;
    function measure(item) {
      var img = item.img, logo = head && $(".head__logo", head);
      if (!alive || !logo || !img.naturalWidth) return;
      try {
        var range = document.createRange();
        range.selectNodeContents(logo);
        var r = range.getBoundingClientRect();   // 로고 글자가 차지하는 상자
        var b = img.getBoundingClientRect();     // 사진 칸 — object-fit: cover, 가운데 기준
        if (!r.width || !b.width) return;
        var nw = img.naturalWidth, nh = img.naturalHeight;
        var k = Math.max(b.width / nw, b.height / nh);
        var sx = (r.left - b.left + (nw * k - b.width) / 2) / k;
        var sy = (r.top - b.top + (nh * k - b.height) / 2) / k;
        var c = document.createElement("canvas");
        c.width = 32; c.height = 8;
        var g = c.getContext("2d");
        g.drawImage(img, sx, sy, r.width / k, r.height / k, 0, 0, 32, 8);
        var d = g.getImageData(0, 0, 32, 8).data, sum = 0;
        for (var j = 0; j < d.length; j += 4) {
          sum += 0.2126 * lin(d[j]) + 0.7152 * lin(d[j + 1]) + 0.0722 * lin(d[j + 2]);
        }
        /* 평균 밝기(0~1)가 0.23 을 넘으면 검은 로고가 흰 로고보다 또렷합니다 */
        item.dark = sum / (d.length / 4) > 0.23;
        item.node.classList.toggle("hero__slide--light", item.dark);
        if (nodes[cur] === item) paint();
      } catch (e) { /* 읽을 수 없으면 처음 값 유지 */ }
    }
    function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    function remeasure() {
      clearTimeout(measureT);
      measureT = setTimeout(function () {
        nodes.forEach(function (n) { if (n.img) measure(n); });
      }, 150);
    }
    var anyAuto = nodes.some(function (n) { return n.img; });
    if (anyAuto) {
      window.addEventListener("resize", remeasure);
      /* 로고 서체가 늦게 도착하면 글자 상자 크기가 달라지므로 한 번 더 잽니다 */
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    }

    function next() { go((cur + 1) % nodes.length); }

    function restart() {
      clearTimeout(timer);
      timer = setTimeout(next, 5200);
    }

    function heroPassed() {
      return window.scrollY > hero.offsetHeight - 90;
    }

    /* 히어로를 지나면 헤더를 검게 */
    function syncHead() {
      if (!head) return;
      if (heroPassed()) head.classList.add("is-dark");
      else head.classList.toggle("is-dark", nodes[cur] ? nodes[cur].dark : false);
    }
    window.addEventListener("scroll", syncHead, { passive: true });

    onCleanup(function () {
      alive = false;
      clearTimeout(timer);
      clearTimeout(measureT);
      window.removeEventListener("scroll", syncHead);
      window.removeEventListener("resize", remeasure);
    });

    go(0);
    return hero;
  }

  /* ---------- 프로젝트 그리드 ------------------------------------------- */

  /* opts.cls   — 그리드에 붙일 클래스 (예: "grid--pair" 두 개 가로로)
     opts.ratio — 카드 비율을 하나로 맞출 때 (없으면 프로젝트마다 제 비율) */
  function renderGrid(mount, list, opts) {
    opts = opts || {};
    var grid = el("div", "grid" + (opts.cls ? " " + opts.cls : ""));

    (list || PROJECTS).forEach(function (p) {
      var item = el("div", "grid__item reveal");
      var card = el("a", "grid__card");
      card.href = path("work/" + p.slug + ".html");

      card.appendChild(
        mediaEl({ src: p.src, tone: p.tone, ratio: opts.ratio || p.ratio, alt: t(p.title) })
      );
      /* 프로젝트 이름 — 분야. 한국어로 바꿔도 영어 그대로 */
      var cap = el("p", "grid__cap", en(p.tagline));
      cap.setAttribute("lang", "en");
      card.appendChild(cap);
      /* 연도가 아직 없으면 클라이언트만 */
      card.appendChild(el("span", "grid__client", [t(p.client), p.year].filter(Boolean).join(" — ")));

      item.appendChild(card);
      grid.appendChild(item);
    });

    mount.appendChild(grid);
    return grid;
  }

  /* ---------- 마퀴 밴드 -------------------------------------------------
     행마다 방향이 반대이고, 페이지를 스크롤하면 그만큼 더 빨리 흐릅니다.
  --------------------------------------------------------------------- */

  function renderBand(mount, list) {
    var band = el("div", "band");
    var rows = [];

    (list || PROJECTS.slice(0, 5)).forEach(function (p, i) {
      var row = el("div", "band__row");
      var track = el("div", "marquee");

      /* 한 세트를 만들고, 화면을 채울 만큼 복제합니다 */
      function makeSet() {
        var set = el("div", "marquee__set");
        for (var k = 0; k < 3; k++) {
          var cell = el("a", "marquee__cell");
          cell.href = path("work/" + p.slug + ".html");
          /* 흐르는 글자는 한국어로 바꿔도 영어 그대로 */
          var txt = el("span", "marquee__text display", en(p.tagline));
          txt.setAttribute("lang", "en");
          cell.appendChild(txt);
          cell.appendChild(
            mediaEl({ src: p.src, tone: p.tone, cls: "marquee__thumb", alt: "" })
          );
          set.appendChild(cell);
        }
        return set;
      }

      track.appendChild(makeSet());
      row.appendChild(track);
      band.appendChild(row);
      rows.push({ track: track, dir: i % 2 === 0 ? -1 : 1, x: 0, w: 0, make: makeSet });
    });

    mount.appendChild(band);

    /* 한 세트의 폭을 재고, 화면을 채울 만큼 세트를 더 만듭니다.
       - 처음 그릴 때 띠가 숨어 있었으면(폭 1000px 이하 창) 폭이 0 이라 못 재므로,
         띠가 보이게 될 때 · 창 크기가 바뀔 때 · 서체가 다 도착했을 때 다시 잽니다.
       - 세트는 복제(cloneNode)하지 않고 새로 만듭니다 — 복제본은 사진이 도착해도
         '다 떴음' 처리가 붙지 않아 썸네일 자리에 파일 이름만 남기 때문입니다 */
    function measure() {
      if (dead) return;
      rows.forEach(function (r) {
        var w = r.track.firstElementChild.offsetWidth;
        if (!w) return;                       // 아직 숨어 있음 — 보이게 되면 다시 잽니다
        var need = Math.ceil((window.innerWidth * 2) / w) + 1;
        while (r.track.children.length < need) r.track.appendChild(r.make());
        while (r.track.children.length > need) r.track.removeChild(r.track.lastElementChild);
        /* 흐르던 자리는 폭이 바뀐 비율대로 이어 갑니다 */
        r.x = r.w ? (r.x / r.w) * w : (r.dir > 0 ? -w : 0);
        r.w = w;
      });
    }

    /* 레이아웃이 잡힌 뒤 처음 재기 */
    requestAnimationFrame(function () { measure(); start(); });

    var resizeT = null;
    function onResize() {
      clearTimeout(resizeT);
      resizeT = setTimeout(measure, 150);
    }
    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

    /* 스크롤 속도를 관성으로 더해줍니다 */
    var lastY = window.scrollY;
    var boost = 0;
    function onScroll() {
      var y = window.scrollY;
      boost += (y - lastY) * 0.6;
      lastY = y;
      if (boost > 90) boost = 90;
      if (boost < -90) boost = -90;
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    /* 화면 밖에 있으면 애니메이션을 멈춥니다 */
    var live = true;
    var running = false;
    var dead = false;   /* 다시 그리면서 이 밴드가 지워졌으면 true */

    function start() {
      if (dead || running || !live) return;
      running = true;
      requestAnimationFrame(loop);
    }

    function loop() {
      if (dead || !live) { running = false; return; }
      boost *= 0.93;
      rows.forEach(function (r) {
        if (!r.w) return;
        r.x += r.dir * (0.55 + Math.abs(boost) * 0.05);
        if (r.x <= -r.w) r.x += r.w;
        if (r.x >= 0) r.x -= r.w;
        r.track.style.transform = "translate3d(" + r.x + "px,0,0)";
      });
      requestAnimationFrame(loop);
    }

    var io = null;
    if ("IntersectionObserver" in window) {
      live = false;
      io = new IntersectionObserver(function (entries) {
        live = entries[0].isIntersecting;
        if (live) measure();                  // 숨어 있다가 보이게 된 경우 — 여기서 폭을 잽니다
        start();
      });
      io.observe(band);
    }

    onCleanup(function () {
      dead = true;
      clearTimeout(resizeT);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (io) io.disconnect();
    });

    return band;
  }

  /* ---------- work 상세 페이지 ------------------------------------------ */

  /* 한 줄에 나란히 놓을 수 있는 개수 */
  var PER_ROW = { half: 2, reel: 2 };
  var REEL_RATIO = 9 / 16;

  /* 상세 페이지 형식 — 모든 프로젝트가 같은 순서로 나옵니다
       분야(작은 라벨) → 제목 → 장소 · 시기 → 대표 이미지
       → Project Overview → 01 Why → 02 What → 03 How → 04 Result
     칸 이름은 data.js 의 UI.brief (언어를 바꿔도 영어) */
  var BRIEF_ORDER = ["overview", "why", "what", "how", "result"];

  /* 칸 하나의 내용 — data.js 에 쓴 모양대로 그립니다
       문장                  → 큰 글씨 한 단락
       { lead, body }        → 큰 글씨 질문 + 작은 글씨 설명 (Why)
       [ {en,ko}, … ]        → "–" 불렛 목록 (What)
       [ {lead, body}, … ]   → Decision 01, 02 … 결정 한 줄 + 이유 (How) */
  function hasBrief(v) {
    if (Array.isArray(v)) return v.length > 0;
    if (v && v.lead) return true;
    return !!t(v);
  }

  function pad2(n) { return n < 10 ? "0" + n : String(n); }

  function briefBody(v) {
    if (Array.isArray(v)) {
      if (v[0] && v[0].lead) {
        var points = el("div", "brief__points");
        v.forEach(function (d, i) {
          var pt = el("div", "brief__point");
          pt.appendChild(el("p", "brief__num ui", t(UI.decision) + " " + pad2(i + 1)));
          pt.appendChild(el("p", "brief__lead", t(d.lead)));
          if (d.body) pt.appendChild(el("p", "brief__why", t(d.body)));
          points.appendChild(pt);
        });
        return points;
      }
      var ul = el("ul", "brief__list");
      v.forEach(function (item) { ul.appendChild(el("li", null, t(item))); });
      return ul;
    }

    if (v && v.lead) {
      var q = el("div", "brief__q");
      q.appendChild(el("p", "brief__text", t(v.lead)));
      if (v.body) q.appendChild(el("p", "brief__why", t(v.body)));
      return q;
    }

    return el("p", "brief__text", t(v));
  }

  /* 칸 이름 — "01 — Why" 밑에 작게 "The Challenge" */
  function labelEl(lab) {
    var parts = Array.isArray(lab) ? lab : [lab];
    var p = el("p", "brief__label ui");
    p.appendChild(el("span", "brief__label-main", t(parts[0])));
    if (parts[1]) p.appendChild(el("span", "brief__label-sub", t(parts[1])));
    return p;
  }

  function briefLabel(key) { return labelEl(UI.brief[key]); }

  /* 무드보드 — 01 Why 부터 오른쪽 좁은 칸에 작게 세로로 (i-D 첫 화면 오른쪽 칸처럼).
     휴대폰에서는 Why 바로 밑에 같은 높이로 한 줄 */
  function renderMoodboard(p) {
    var mb = p.moodboard;
    var aside = el("aside", "brief__aside reveal");
    aside.appendChild(labelEl(UI.moodboard));
    var refs = el("div", "brief__refs");
    (mb.images || []).forEach(function (m) {
      var box = mediaEl({ src: m.src, tone: "#e6e4e1", ratio: m.ratio, alt: "" });
      box.style.setProperty("--r", m.ratio);
      refs.appendChild(box);
    });
    aside.appendChild(refs);
    if (mb.caption) aside.appendChild(el("p", "brief__refs-cap", t(mb.caption)));
    return aside;
  }

  function renderBrief(p) {
    var sec = el("section", "brief");
    if (!p.brief) return sec;
    if (p.moodboard) sec.classList.add("brief--with-aside");

    BRIEF_ORDER.forEach(function (key) {
      var v = p.brief[key];
      if (key === "overview" && !hasBrief(v)) v = p.brief.who;   // 예전 형식(who)도 Overview 로 받습니다
      if (!hasBrief(v)) return;

      var row = el("div", "brief__row reveal");
      row.appendChild(briefLabel(key));

      var body = el("div", "brief__body");

      /* RESULT 에만 큰 숫자가 붙습니다 — 훑어보는 사람이 먼저 보도록 글보다 위에
         { value: "100%", label: "Guest attendance", note: "10 of 10 invited" } */
      if (key === "result" && p.figures && p.figures.length) {
        var figs = el("div", "brief__figs");
        p.figures.forEach(function (f) {
          var fig = el("div", "fig");
          fig.appendChild(el("p", "fig__value display", t(f.value)));
          fig.appendChild(el("p", "fig__label", t(f.label)));
          if (f.note) fig.appendChild(el("p", "fig__note", t(f.note)));
          figs.appendChild(fig);
        });
        body.appendChild(figs);
      }

      body.appendChild(briefBody(v));

      row.appendChild(body);
      sec.appendChild(row);

      /* 무드보드는 Why 바로 뒤에 — 컴퓨터에서는 오른쪽 칸으로 올라가고, 휴대폰에서는 이 자리에 그대로 */
      if (key === "why" && p.moodboard) sec.appendChild(renderMoodboard(p));
    });

    return sec;
  }

  function renderWork(slug) {
    var i = PROJECTS.findIndex(function (p) { return p.slug === slug; });
    if (i < 0) return;
    var p = PROJECTS[i];
    var main = $("#main");

    var title = t(p.title);
    document.title = title + " — " + t(SITE.name);

    var head = el("header", "work__head");

    /* 분야 — 제목 위 작은 라벨 (New Letter Gothic · 언어를 바꿔도 영어) */
    var cats = p.category || p.services || [];
    if (cats.length) {
      var kick = el("ul", "work__kicker");
      kick.setAttribute("lang", "en");
      cats.forEach(function (c) { kick.appendChild(el("li", null, en(c))); });
      head.appendChild(kick);
    }

    head.appendChild(el("h1", "work__title display", title));

    /* 장소 · 시기 */
    var meta = [t(p.place), t(p.when || p.year)].filter(Boolean).join(" · ");
    if (meta) head.appendChild(el("p", "work__meta", meta));
    main.appendChild(head);

    /* 대표 이미지 — 기획 글보다 먼저 한 장 보여줍니다.
       data.js 에 lead: { src, ratio } 를 적으면 이 자리만 다른 사진 · 비율로 바꿀 수 있습니다 */
    var lead = el("div", "work__lead reveal");
    lead.appendChild(
      mediaEl({
        src: (p.lead && p.lead.src) || p.src,
        tone: p.tone,
        ratio: (p.lead && p.lead.ratio) || 1.78,
        alt: title,
        eager: true,
      })
    );
    main.appendChild(lead);

    main.appendChild(renderBrief(p));

    var stack = el("div", "stack");
    var buf = [];

    function flush() {
      if (!buf.length) return;
      var size = buf[0].size;
      var row = el("div", "stack__row stack__row--" + size + " reveal");
      buf.forEach(function (m) {
        row.appendChild(
          mediaEl({
            src: m.src,
            poster: m.poster,
            tone: m.tone || p.tone,   // 사진 한 장만 바탕색을 바꿀 수 있습니다 (예: 흰 바탕 로고는 "#ffffff")
            ratio: m.ratio || (size === "reel" ? REEL_RATIO : 1.78),
            alt: title,
          })
        );
      });
      stack.appendChild(row);
      var cap = buf.filter(function (m) { return m.caption; }).pop();
      if (cap) stack.appendChild(el("p", "stack__cap", t(cap.caption)));
      buf = [];
    }

    (p.media || []).forEach(function (m) {
      var per = PER_ROW[m.size] || 1;
      /* 종류가 바뀌거나 줄이 다 차면 먼저 내보냅니다 */
      if (buf.length && (buf[0].size !== m.size || buf.length >= per)) flush();
      buf.push(m);
      if (buf.length >= per) flush();
    });
    flush();
    main.appendChild(stack);

    /* 다음 프로젝트 + 더 보기 그리드 */
    var more = el("div", "work__more");
    more.appendChild(el("p", "ui", t(UI.seeMore)));
    main.appendChild(more);

    var gridBlock = el("div", "grid-block");
    var others = PROJECTS.filter(function (x) { return x.slug !== slug; });
    /* 다른 프로젝트 두 개 — 가로로 나란히, 같은 4:5 비율로 */
    renderGrid(gridBlock, others, { cls: "grid--pair", ratio: 0.8 });
    main.appendChild(gridBlock);

    var nx = PROJECTS[(i + 1) % PROJECTS.length];
    var nav = el("nav", "work__next");
    var a1 = el("a", "ui link-hover", t(UI.index));
    a1.href = path("projects.html");
    var a2 = el("a", "ui link-hover", t(UI.next) + " — " + t(nx.title) + " →");
    a2.href = path("work/" + nx.slug + ".html");
    nav.appendChild(a1);
    nav.appendChild(a2);
    main.appendChild(nav);
  }

  /* ---------- about 페이지 ---------------------------------------------- */

  /* "A · B · C" 처럼 짧은 항목을 나열한 칸(Focus)은 항목 중간에서 줄이 갈리지 않게 묶습니다.
     줄은 "·" 뒤에서만 바뀌고 (Brand / Strategy 처럼 갈라지지 않음), 두 줄이면 길이를 맞춥니다.
     문장처럼 긴 글은 그대로 둡니다 */
  function blockBody(text) {
    var items = text.split(" · ");
    var isList = items.length > 1 && items.every(function (s) { return s.length <= 40; });
    if (!isList) return el("p", "about-block__body", text);
    var p = el("p", "about-block__body about-block__body--list");
    items.forEach(function (s, i) {
      var last = i === items.length - 1;
      p.appendChild(el("span", "about-block__item", last ? s : s + " ·"));
      if (!last) p.appendChild(document.createTextNode(" "));
    });
    return p;
  }

  function renderAbout() {
    var main = $("#main");

    var lead = el("section", "about-lead");
    lead.appendChild(el("p", "display", t(ABOUT.lead)));
    /* 본문 — 한 문단이면 { en, ko }, 여러 문단이면 [ { en, ko }, … ] */
    [].concat(ABOUT.intro || []).forEach(function (para) {
      lead.appendChild(el("p", "display about-lead__body", t(para)));
    });
    main.appendChild(lead);

    var por = el("section", "about-portrait reveal");
    por.appendChild(
      mediaEl({ src: ABOUT.portrait, tone: ABOUT.portraitTone, alt: t(SITE.name) })
    );
    main.appendChild(por);

    ABOUT.blocks.forEach(function (b) {
      var sec = el("section", "about-block reveal");
      sec.appendChild(el("p", "about-block__label ui", t(b.label)));
      sec.appendChild(blockBody(t(b.body)));
      main.appendChild(sec);
    });

    renderList(main, UI.experience, ABOUT.experience);
    renderList(main, UI.education, ABOUT.education);
    renderList(main, UI.languages, (ABOUT.languages || []).map(function (l) {
      return { when: l.name, what: l.level, notes: l.notes };
    }));
    renderList(main, UI.skills, ABOUT.skills);
  }

  /* 이력 목록 한 묶음 — 왼쪽 기간(라벨), 오른쪽 내용, 그 밑에 한 일(notes) */
  function renderList(main, label, rows) {
    if (!rows || !rows.length) return;
    var sec = el("section", "about-block reveal");
    sec.appendChild(el("p", "about-block__label ui", t(label)));
    rows.forEach(function (r) {
      var row = el("div", "cv__row");
      row.appendChild(el("span", "cv__when", t(r.when)));
      var body = el("div", "cv__body");
      body.appendChild(el("p", "cv__what", t(r.what)));
      if (r.notes && r.notes.length) {
        var ul = el("ul", "cv__notes");
        r.notes.forEach(function (n) { ul.appendChild(el("li", null, t(n))); });
        body.appendChild(ul);
      }
      row.appendChild(body);
      sec.appendChild(row);
    });
    main.appendChild(sec);
  }

  /* ---------- 스크롤 등장 ------------------------------------------------ */

  function reveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (i) {
      /* 언어를 바꿔 다시 그릴 때 이미 지나온 위쪽 블록이 숨은 채로 남지 않도록 */
      if (i.getBoundingClientRect().bottom < 0) i.classList.add("is-in");
      else io.observe(i);
    });
    onCleanup(function () { io.disconnect(); });
  }

  /* ---------- 부팅 ------------------------------------------------------ */

  function boot() {
    var page = document.body.getAttribute("data-page");
    var main = $("#main");
    var name = t(SITE.name);

    renderHeader();
    renderBar(page);
    renderContact();

    if (page === "home") {
      document.title = name;
      renderHero(main);
      var block = el("div", "grid-block");
      renderGrid(block, PROJECTS);
      main.appendChild(block);
      renderBand(main, PROJECTS.slice(0, 5));
      document.body.classList.add("has-hero");
    }

    if (page === "projects") {
      document.title = t(UI.nav.projects) + " — " + name;
      main.classList.add("page");
      var head = el("div", "page__head");
      head.appendChild(el("p", "page__kicker ui", t(UI.projectsKicker) + " — " + PROJECTS.length));
      /* 페이지 제목은 한국어로 바꿔도 영어 그대로 */
      var heading = el("h1", "page__title display", en(UI.projectsHeading));
      heading.setAttribute("lang", "en");
      head.appendChild(heading);
      main.appendChild(head);
      var b2 = el("div", "grid-block");
      renderGrid(b2, PROJECTS);
      main.appendChild(b2);
      $("#head").classList.add("is-dark");
    }

    if (page === "about") {
      document.title = t(UI.nav.about) + " — " + name;
      main.classList.add("page");
      renderAbout();
      $("#head").classList.add("is-dark");
    }

    if (page === "work") {
      main.classList.add("page");
      renderWork(document.body.getAttribute("data-slug"));
      $("#head").classList.add("is-dark");
    }

    renderFooter();
    reveal();

    /* 공유용 한 장짜리(build-preview.sh)가 다 그린 걸 알아채고 링크를 고칠 수 있게 */
    try {
      document.dispatchEvent(new CustomEvent("portfolio:render", { detail: { lang: LANG } }));
    } catch (e) {}
  }

  /* ---------- 다시 그리기 / 언어 바꾸기 ----------------------------------- */

  /* 이 스크립트가 만든 것만 지웁니다. 페이지에 다른 게 끼어 있어도 건드리지 않습니다. */
  function teardown() {
    CLEANUP.splice(0).forEach(function (fn) {
      try { fn(); } catch (e) {}
    });
    var nodes = document.querySelectorAll(".head, .bar, .cx, .foot");
    for (var i = 0; i < nodes.length; i++) nodes[i].remove();
    var main = $("#main");
    if (main) { main.innerHTML = ""; main.className = ""; }
    document.body.classList.remove("has-hero");
    contactRoot = null;
  }

  function rerender() {
    teardown();
    boot();
  }

  /* 새로고침 없이 그 자리에서 다시 그립니다 — iframe 안(공유 링크)에서도 그대로 동작하고,
     저장이 막힌 브라우저여도 바꾸는 것 자체는 됩니다 (다음 방문 때 기억만 못 할 뿐). */
  function setLang(l) {
    if (LANGS.indexOf(l) < 0 || l === LANG) return;
    var keepFocus = document.activeElement &&
      document.activeElement.classList.contains("bar__lang-btn");
    var y = window.scrollY;

    LANG = l;
    document.documentElement.lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}

    rerender();
    window.scrollTo(0, y);

    /* 키보드로 눌렀다면 새로 그려진 같은 버튼으로 포커스를 돌려줍니다 */
    if (keepFocus) {
      var b = document.querySelector('.bar__lang-btn[aria-pressed="true"]');
      if (b) b.focus({ preventScroll: true });
    }
  }

  /* 공유용 한 장짜리 빌드에서도 씁니다 (build-preview.sh) */
  window.Portfolio = {
    boot: boot,
    rerender: rerender,
    setLang: setLang,
    lang: function () { return LANG; },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
