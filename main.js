// Order of the page's sections: 
// 1. Hero, 2. Projects (the zigzag items), 3. Remaining Body (statement section), 4. Footer (with paper form)

/**
 * ==========================================================================
 * Kinetic Portfolio & Zigzag Showcase - Main Script
 * ==========================================================================
 */

/**
 * Global Site Content from content.js (window.SITE)
 */
const SITE_CONTENT = window.SITE || {};

/**
 * Background-removal helper for character image
 */
function prepareCharacterImage(imgEl) {
  return new Promise((resolve) => {
    if (!imgEl) return resolve();

    function process() {
      try {
        const w = imgEl.naturalWidth || imgEl.width;
        const h = imgEl.naturalHeight || imgEl.height;
        if (!w || !h) return resolve();

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return resolve();

        ctx.drawImage(imgEl, 0, 0);
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        const cIndices = [
          0,
          (w - 1) * 4,
          (h - 1) * w * 4,
          ((h - 1) * w + (w - 1)) * 4
        ];
        const alreadyTransparent = cIndices.every((idx) => data[idx + 3] < 10);
        if (alreadyTransparent) {
          return resolve();
        }

        const tolerance = 18;
        function isWhiteBg(idx) {
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          if (a < 10) return false;
          return (255 - r <= tolerance) && (255 - g <= tolerance) && (255 - b <= tolerance);
        }

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        function pushPixel(px, py) {
          if (px < 0 || px >= w || py < 0 || py >= h) return;
          const i = py * w + px;
          if (visited[i]) return;
          visited[i] = 1;
          if (isWhiteBg(i * 4)) {
            queue[tail++] = i;
          }
        }

        for (let x = 0; x < w; x++) {
          pushPixel(x, 0);
          pushPixel(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          pushPixel(0, y);
          pushPixel(w - 1, y);
        }

        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % w;
          const cy = Math.floor(curr / w);
          const neighbors = [
            [cx + 1, cy],
            [cx - 1, cy],
            [cx, cy + 1],
            [cx, cy - 1]
          ];
          for (let i = 0; i < 4; i++) {
            const nx = neighbors[i][0];
            const ny = neighbors[i][1];
            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
              const nIdx = ny * w + nx;
              if (!visited[nIdx]) {
                visited[nIdx] = 1;
                if (isWhiteBg(nIdx * 4)) {
                  queue[tail++] = nIdx;
                }
              }
            }
          }
        }

        for (let i = 0; i < tail; i++) {
          const pIdx = queue[i] * 4;
          data[pIdx + 3] = 0;
        }

        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const i = y * w + x;
            const idx = i * 4;
            if (data[idx + 3] > 0) {
              const hasClearedNeighbor =
                data[(idx - 4) + 3] === 0 ||
                data[(idx + 4) + 3] === 0 ||
                data[(idx - w * 4) + 3] === 0 ||
                data[(idx + w * 4) + 3] === 0;

              if (hasClearedNeighbor) {
                data[idx + 3] = Math.round(data[idx + 3] * 0.65);
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        const heroPic = imgEl.closest("picture");
        if (heroPic) heroPic.querySelectorAll("source").forEach((s) => s.remove());
        imgEl.src = canvas.toDataURL("image/png");
        try {
          imgEl.decode().then(resolve).catch(resolve);
        } catch {
          resolve();
        }
      } catch (e) {
        console.warn("Background removal error:", e);
        resolve();
      }
    }

    if (imgEl.complete && imgEl.naturalWidth !== 0) {
      process();
    } else {
      imgEl.addEventListener("load", process, { once: true });
      imgEl.addEventListener("error", resolve, { once: true });
    }
  });
}

// PART 1 - NO FLASH ON LOAD GATING
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function triggerAppInit() {
  const characterImg = document.querySelector(".hero__character-img");
  const characterReady = prepareCharacterImage(characterImg);
  const readyTimeout = new Promise((resolve) => setTimeout(resolve, 2500));

  Promise.race([
    characterReady,
    readyTimeout
  ]).then(() => {
    document.documentElement.classList.add("is-ready");
    hideSplash();
    requestAnimationFrame(() => {
      initLandingApp(prefersReducedMotion);
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", triggerAppInit);
} else {
  triggerAppInit();
}

const splashTimeout = setTimeout(hideSplash, 5000);
window.addEventListener("load", () => {
  clearTimeout(splashTimeout);
  hideSplash();
});

function hideSplash() {
  const splash = document.querySelector(".splash");
  if (!splash || splash.classList.contains("splash--hidden")) return;
  splash.classList.add("splash--hidden");
  splash.addEventListener("transitionend", () => splash.remove(), { once: true });
}

/**
 * Initialize all landing page components after readiness gate
 */
function initLandingApp(prefersReducedMotion) {
  populateSiteContent();
  setupWorkIndex(prefersReducedMotion);
  setupScrollProgress();
  setupClock();
  setupHero3D(prefersReducedMotion);
  setupHeroInteractions(prefersReducedMotion);
  setupProjectEntrance(prefersReducedMotion);
  setupStatementEntrance(prefersReducedMotion);
  setupFooterDots(prefersReducedMotion);
  initContactForm(prefersReducedMotion);
  setupSmoothScroll();
  setupProjectTransitions(prefersReducedMotion);
}

/**
 * Work index: a pinned preview stage that follows the active project row.
 * The row crossing the middle of the viewport becomes active, hover previews
 * immediately, and the stage image crossfades with a gentle 3D tilt.
 */
function setupWorkIndex(prefersReducedMotion) {
  const stage = document.getElementById("work-stage");
  const rows = Array.from(document.querySelectorAll(".project-row"));
  if (!stage || !rows.length) return;

  const images = rows.map((row) => {
    const source = row.querySelector(".project-card__img");
    const img = document.createElement("img");
    img.className = "work-stage__img";
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    if (source && source.getAttribute("src")) {
      img.src = source.getAttribute("src");
    } else {
      const accent = (row.style.getPropertyValue("--card-accent") || "#0071e3").trim();
      img.style.background = "linear-gradient(150deg," + accent + ",#0b0e14)";
    }
    stage.appendChild(img);
    return img;
  });

  let active = -1;
  function setActive(i) {
    if (i === active || i < 0) return;
    active = i;
    images.forEach((img, k) => img.classList.toggle("is-active", k === i));
  }
  setActive(0);

  const isMobile = window.matchMedia("(max-width: 899px)").matches;
  if (!isMobile && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(rows.indexOf(entry.target));
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    rows.forEach((row) => io.observe(row));
  }

  rows.forEach((row, i) => {
    row.addEventListener("mouseenter", () => setActive(i));
    row.addEventListener("focusin", () => setActive(i));
  });

  if (isMobile || prefersReducedMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  stage.addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    stage.style.setProperty("--rx", `${(-ny * 6).toFixed(2)}deg`);
    stage.style.setProperty("--ry", `${(nx * 8).toFixed(2)}deg`);
  }, { passive: true });

  stage.addEventListener("mouseleave", () => {
    stage.style.setProperty("--rx", "0deg");
    stage.style.setProperty("--ry", "0deg");
  });
}

/**
 * Live local-time readout in the hero HUD
 */
function setupClock() {
  const clocks = document.querySelectorAll("[data-clock]");
  if (!clocks.length) return;

  function tick() {
    const now = new Date();
    const parts = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    clocks.forEach((el) => { el.textContent = parts; });
  }

  tick();
  setInterval(tick, 1000);
}

/**
 * 3D hero: pointer-driven tilt on the title stage + parallax on the disc
 */
function setupHero3D(prefersReducedMotion) {
  const hero = document.querySelector(".hero");
  const stage = document.querySelector(".hero__title-stage");
  const stack = document.querySelector(".hero__stack");
  if (!hero || !stage || prefersReducedMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let targetX = 6;
  let targetY = -10;
  let currentX = targetX;
  let currentY = targetY;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetY = nx * 20;
    targetX = 6 - ny * 16;
  }, { passive: true });

  (function animateStage() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    stage.style.setProperty("--tilt-x", `${currentX.toFixed(2)}deg`);
    stage.style.setProperty("--tilt-y", `${currentY.toFixed(2)}deg`);
    if (stack) {
      stack.style.setProperty("--tilt-x", `${(currentX * 0.55).toFixed(2)}deg`);
      stack.style.setProperty("--tilt-y", `${(-currentY * 0.9).toFixed(2)}deg`);
    }
    requestAnimationFrame(animateStage);
  })();
}

/**
 * Chat story: types, sends and reveals the client conversation on a loop,
 * scrolling a small viewport so only the current action is on screen.
 */
function setupChatStory(prefersReducedMotion) {
  const app = document.querySelector(".chat-app");
  const body = app && app.querySelector(".chat-app__body");
  const composer = app && app.querySelector("[data-composer]");
  const sendBtn = app && app.querySelector("[data-send]");
  const typing = app && app.querySelector(".chat-typing");
  if (!app || !body) return;

  if (prefersReducedMotion || typeof gsap === "undefined") {
    // Static fallback: show the whole thread, no viewport clipping.
    return;
  }

  const items = Array.from(body.children).filter(
    (el) => el.classList.contains("chat-msg") || el.classList.contains("chat-day")
  );
  if (!items.length) return;

  body.classList.add("is-playing");

  function scrollToEl(el, dur = 0.4) {
    const top = el.offsetTop + el.offsetHeight + 24 - body.clientHeight;
    gsap.to(body, { scrollTop: Math.max(0, top), duration: dur, ease: "power2.out" });
  }

  function resetChat() {
    gsap.set(items, { opacity: 0, y: 14 });
    body.scrollTop = 0;
    if (composer) composer.textContent = "Message";
    if (typing) {
      typing.style.display = "none";
      gsap.set(typing, { opacity: 0 });
    }
  }

  resetChat();

  const master = gsap.timeline({
    repeat: -1,
    repeatDelay: 3.5,
    paused: true,
    onRepeat: resetChat
  });

  items.forEach((item) => {
    if (item.classList.contains("chat-day")) {
      master.to(item, { opacity: 1, y: 0, duration: 0.35 });
      master.call(() => scrollToEl(item));
      master.to({}, { duration: 0.45 });
      return;
    }

    const isOut = item.classList.contains("chat-msg--out");

    if (isOut && composer) {
      const text = (item.querySelector("p") && item.querySelector("p").textContent) || "";
      master.call(() => {
        composer.textContent = "";
        composer.classList.add("is-typing");
      });
      Array.from(text).forEach((ch) => {
        master.call(() => { composer.textContent += ch; });
        master.to({}, { duration: 0.016 });
      });
      master.call(() => composer.classList.remove("is-typing"));
      master.to({}, { duration: 0.4 });
      master.call(() => {
        composer.textContent = "Message";
        if (sendBtn) {
          gsap.fromTo(sendBtn, { scale: 1 }, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1 });
        }
      });
      master.to(item, { opacity: 1, y: 0, duration: 0.35 });
      master.call(() => scrollToEl(item));
    } else {
      master.call(() => {
        if (!typing) return;
        item.parentNode.insertBefore(typing, item);
        typing.style.display = "flex";
        gsap.fromTo(typing, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        scrollToEl(typing, 0.3);
      });
      master.to({}, { duration: 1.25 });
      master.call(() => {
        if (typing) gsap.to(typing, { opacity: 0, duration: 0.15 });
      });
      master.to(item, { opacity: 1, y: 0, duration: 0.4 });
      master.call(() => scrollToEl(item));
    }

    master.to({}, { duration: 0.55 });
  });

  master.to({}, { duration: 1.6 });

  let inView = false;

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          if (entry.isIntersecting) master.play();
          else if (entry.intersectionRatio === 0) master.pause();
        });
      },
      { threshold: [0, 0.25] }
    );
    io.observe(app);
  } else {
    inView = true;
    master.play();
  }

  // Hovering pauses the story so the whole thread can be read and scrolled.
  app.addEventListener("mouseenter", () => master.pause());
  app.addEventListener("mouseleave", () => {
    if (inView) master.play();
  });
}

/**
 * Populate dynamic placeholder data from content.js
 */
function populateSiteContent() {
  const brand = SITE_CONTENT.brand || {};
  const hero = SITE_CONTENT.hero || {};
  const remaining = SITE_CONTENT.remainingBody || {};
  const projects = SITE_CONTENT.projects || [];
  const footer = SITE_CONTENT.footer || {};

  const logo = document.querySelector(".nav__logo-text");
  if (logo && brand.name) {
    logo.textContent = brand.name;
  }

  const footerLogo = document.querySelector(".footer-logo-text");
  if (footerLogo && brand.name) {
    footerLogo.textContent = brand.name;
  }

  const footerSentence = document.querySelector(".footer-sentence");
  if (footerSentence && footer.description) {
    footerSentence.textContent = footer.description;
  }

  const copyrightText = document.getElementById("copyright-text");
  if (copyrightText && brand.name) {
    const year = new Date().getFullYear();
    copyrightText.innerHTML = `&copy; <span id="copyright-year">${year}</span> ${footer.copyrightName || `${brand.name}. All rights reserved.`}`;
  }

  const hTitleLeft = document.getElementById("hero-title-left");
  const hTitleRight = document.getElementById("hero-title-right");
  const hSubLeft = document.getElementById("hero-subtext-left");
  const hSubRight = document.getElementById("hero-subtext-right");

  if (hTitleLeft && hero.headlineLeft) hTitleLeft.textContent = hero.headlineLeft;
  if (hTitleRight && hero.headlineRight) hTitleRight.textContent = hero.headlineRight;
  if (hSubLeft && hero.subtextLeft) hSubLeft.textContent = hero.subtextLeft;
  if (hSubRight && hero.subtextRight) hSubRight.textContent = hero.subtextRight;

  const stTitle = document.getElementById("statement-title");
  const stText = document.getElementById("statement-text");
  if (stTitle && remaining.statement) stTitle.textContent = remaining.statement;
  if (stText && remaining.paragraph) stText.textContent = remaining.paragraph;

  const rows = document.querySelectorAll(".project-row");
  rows.forEach((row, idx) => {
    const pData = projects[idx];
    if (!pData) return;

    row.setAttribute("data-slug", pData.slug);
    row.style.setProperty("--card-accent", pData.accent || "#9BAA97");
    const titleEl = row.querySelector(".project-info__title");
    const descEl = row.querySelector(".project-info__desc");
    const linkEl = row.querySelector(".project-info__link");
    const imgEl = row.querySelector(".project-card__img");
    const metaIndex = row.querySelector(".project-info__index");
    const metaStack = row.querySelector(".project-info__stack");

    if (titleEl) titleEl.textContent = pData.title;
    if (descEl) descEl.textContent = pData.cardSummary || pData.summary;

    const infoEl = row.querySelector(".project-info");
    let outcomeEl = row.querySelector(".project-info__outcome");
    if (!outcomeEl && infoEl && linkEl) {
      outcomeEl = document.createElement("p");
      outcomeEl.className = "project-info__outcome";
      infoEl.insertBefore(outcomeEl, linkEl);
    }
    if (outcomeEl) {
      outcomeEl.textContent = pData.outcomeLine || "";
      outcomeEl.hidden = !pData.outcomeLine;
    }

    let liveEl = row.querySelector(".project-info__live");
    if (!liveEl && pData.liveUrl && infoEl && linkEl) {
      liveEl = document.createElement("a");
      liveEl.className = "project-info__live";
      liveEl.target = "_blank";
      liveEl.rel = "noopener noreferrer";
      liveEl.textContent = "Live site \u2197";
      infoEl.insertBefore(liveEl, linkEl);
    }
    if (liveEl) {
      liveEl.hidden = !pData.liveUrl;
      if (pData.liveUrl) liveEl.href = pData.liveUrl;
    }
    if (metaIndex) metaIndex.textContent = String(idx + 1).padStart(2, "0");
    if (metaStack) metaStack.textContent = [pData.year, pData.tools].filter(Boolean).join(" \u00B7 ");
    if (linkEl) {
      linkEl.href = `project.html?p=${pData.slug}`;
      linkEl.innerHTML = `<span class="glow-btn__inner">View project <span class="project-info__arrow" aria-hidden="true">&rarr;</span></span>`;
      linkEl.addEventListener("click", (e) => {
        e.preventDefault();
        playProjectEnter(pData.accent, e.clientX, e.clientY, () => {
          window.location.href = `project.html?p=${pData.slug}`;
        });
      });
    }
    if (imgEl && pData.image) {
      imgEl.src = pData.image;
      imgEl.alt = pData.alt || `${pData.title} overview`;
    }
  });
}

/**
 * Circle-wipe enter transition from a project card click point
 */
function playProjectEnter(accent, x, y, done) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof gsap === "undefined") {
    done();
    return;
  }
  const circle = document.createElement("div");
  circle.className = "enter-circle";
  circle.style.backgroundColor = accent || "#9BAA97";
  circle.style.transformOrigin = `${x}px ${y}px`;
  document.body.appendChild(circle);
  gsap.to(circle, {
    scale: 1,
    duration: 0.7,
    ease: "power2.inOut",
    onComplete: () => {
      circle.remove();
      done();
    }
  });
}

/**
 * Reading progress line synchronized with window scroll
 */
function setupScrollProgress() {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  let ticking = false;
  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    progressBar.setAttribute("aria-valuenow", Math.round(progress));
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
}

/**
 * Hero section animations, float loops, and responsive mouse parallax
 */
function setupHeroInteractions(prefersReducedMotion) {
  const heroWrapper = document.querySelector(".hero__character-wrapper");
  const heroFigure = document.querySelector(".hero__figure");
  const characterImg = document.querySelector(".hero__character-img");
  const catImg = document.querySelector(".hero__cat-img");
  const heroShadow = document.querySelector(".hero__shadow");
  const titleLeft = document.getElementById("hero-title-left");
  const titleRight = document.getElementById("hero-title-right");
  const subLeft = document.getElementById("hero-subtext-left");
  const subRight = document.getElementById("hero-subtext-right");
  const heroSection = document.querySelector(".hero");

  if (!heroWrapper || !heroFigure || !heroShadow) {
    // Character retired in favour of the 3D glyph stack: keep the typographic intro alive.
  }
  const hasCharacter = Boolean(heroWrapper && heroFigure && heroShadow);

  if (prefersReducedMotion || typeof gsap === "undefined") {
    gsap.set([heroWrapper, heroShadow, titleLeft, titleRight, subLeft, subRight].filter(Boolean), {
      opacity: 1
    });
    return;
  }

  // Hero entrance reveal
  const introTl = gsap.timeline({ defaults: { ease: "power2.out" } });

  if (hasCharacter) {
    introTl.fromTo(
      heroShadow,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.2 }
    );
  }

  introTl.fromTo(
    [titleLeft, titleRight].filter(Boolean),
    { opacity: 0, y: 32 },
    { opacity: 1, y: 0, duration: 0.9, stagger: 0.15 },
    hasCharacter ? "-=0.9" : 0
  );

  if (hasCharacter) {
    introTl.fromTo(
      heroFigure,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" },
      "-=0.8"
    );
  }

  introTl.fromTo(
    [subLeft, subRight],
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
    "-=0.5"
  );

  // Tactile floating loops for character and cat
  if (hasCharacter && characterImg) {
    gsap.to(characterImg, {
      y: -8,
      duration: 3.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });
  }

  if (catImg) {
    gsap.to(catImg, {
      y: -6,
      rotation: 0.5,
      duration: 2.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 0.4
    });
  }

  if (hasCharacter) {
    gsap.to(heroShadow, {
      scaleX: 0.94,
      opacity: 0.22,
      duration: 3.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });
  }

  // Desktop subtle mouse parallax
  if (heroSection && window.innerWidth >= 900) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const xPercent = (e.clientX - rect.left) / rect.width - 0.5;
      const yPercent = (e.clientY - rect.top) / rect.height - 0.5;

      if (heroWrapper) {
        gsap.to(heroWrapper, {
          x: xPercent * 14,
          y: yPercent * 10,
          duration: 0.8,
          ease: "power1.out"
        });
      }

      gsap.to([titleLeft, titleRight].filter(Boolean), {
        x: xPercent * -6,
        duration: 0.8,
        ease: "power1.out"
      });
    });

    heroSection.addEventListener("mouseleave", () => {
      gsap.to([heroWrapper, titleLeft, titleRight].filter(Boolean), {
        x: 0,
        y: 0,
        duration: 1,
        ease: "power2.out"
      });
    });
  }
}

/**
 * Zigzag Project Rows Reveal Animation
 */
function setupProjectEntrance(prefersReducedMotion) {
  if (prefersReducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    document.querySelectorAll(".project-row").forEach((el) => {
      const card = el.querySelector(".project-card");
      const info = el.querySelector(".project-info");
      if (card) card.style.opacity = "1";
      if (info) info.style.opacity = "1";
    });
    return;
  }

  const rows = document.querySelectorAll(".project-row");
  rows.forEach((row) => {
    const card = row.querySelector(".project-card");
    const info = row.querySelector(".project-info");
    const isMobile = window.matchMedia("(max-width: 899px)").matches;
    const yDist = isMobile ? 24 : 40;

    gsap.fromTo(
      [card, info],
      { opacity: 0, y: yDist },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: row,
          start: "top 80%",
          toggleActions: "play none none reset"
        }
      }
    );
  });
}

/**
 * ==========================================================================
 * PART 2 & PART 3: REBUILT CHAIN ENGINE & LIFECYCLE
 * ==========================================================================
 */

// Global registry of chains data for window.__chainCheck
window.__chainData = [];

// Helper to compute element offsets relative to projects-wrapper
function getOffsetRelativeTo(el, ancestor) {
  const rEl = el.getBoundingClientRect();
  const rAnc = ancestor.getBoundingClientRect();
  return {
    left: rEl.left - rAnc.left,
    top: rEl.top - rAnc.top,
    right: rEl.right - rAnc.left,
    bottom: rEl.bottom - rAnc.top,
    width: rEl.width,
    height: rEl.height
  };
}

let activeChainScrollTriggers = [];

function buildChains() {
  try {
    const wrapper = document.getElementById("projects-wrapper");
    if (!wrapper) return;

    // Clean up old chains and collars before rebuilding
    activeChainScrollTriggers.forEach((st) => st.kill());
    activeChainScrollTriggers = [];
    wrapper.querySelectorAll(".rope, .rope-knot").forEach((el) => el.remove());
    window.__chainData = [];

    const rows = Array.from(wrapper.querySelectorAll(".project-row"));
    if (rows.length < 2) return;

    const cards = rows.map((r) => r.querySelector(".project-card"));
    if (cards.some((c) => !c)) return;

    const isMobile = window.matchMedia("(max-width: 899px)").matches;
    const isNarrow = window.innerWidth < 600;
    const TILT = isNarrow ? 3 : 2;

    // Clear rotation temporarily to measure exact unrotated card layout bounds
    cards.forEach((card) => {
      gsap.set(card, { rotation: 0, clearProps: "transformOrigin" });
    });
    const baseCards = cards.map((c) => getOffsetRelativeTo(c, wrapper));

    // Set card tilts on mobile or clear on desktop
    if (isMobile) {
      cards.forEach((card, idx) => {
        if (idx === 0) {
          // Card 1: not tilted
          gsap.set(card, { rotation: 0, clearProps: "transformOrigin" });
        } else if (idx % 2 === 1) {
          // Odd cards tilt right from their left edge
          gsap.set(card, { rotation: TILT, transformOrigin: "28px 0px" });
        } else {
          // Even cards tilt left from their right edge
          gsap.set(card, { rotation: -TILT, transformOrigin: `${baseCards[idx].width - 28}px 0px` });
        }
      });
    }

    // Helper to calculate exact rotated world coordinates of any local point on a mobile card
    function getMobileCardPoint(cardIdx, localX, localY) {
      const base = baseCards[cardIdx];
      let angleDeg = 0;
      let pivotX = 0;
      let pivotY = 0;

      if (cardIdx > 0) {
        if (cardIdx % 2 === 1) {
          angleDeg = TILT;
          pivotX = 28;
        } else {
          angleDeg = -TILT;
          pivotX = base.width - 28;
        }
      }

      const rad = (angleDeg * Math.PI) / 180;
      const dx = localX - pivotX;
      const dy = localY - pivotY;
      const worldPivotX = base.left + pivotX;
      const worldPivotY = base.top + pivotY;

      return {
        x: worldPivotX + dx * Math.cos(rad) - dy * Math.sin(rad),
        y: worldPivotY + dx * Math.sin(rad) + dy * Math.cos(rad)
      };
    }

    const svgNS = "http://www.w3.org/2000/svg";
    const svgEl = (tag, attrs) => {
      const el = document.createElementNS(svgNS, tag);
      if (attrs) {
        Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
      }
      return el;
    };

    // Build one rope per pair of neighbouring projects
    for (let i = 1; i <= rows.length - 1; i++) {
      const upperIdx = i - 1;
      const lowerIdx = i;

      let S = { x: 0, y: 0 };
      let E = { x: 0, y: 0 };
      let upperCollarAngle = 0;
      let lowerCollarAngle = 0;

      if (isMobile) {
        // MOBILE HANGING GEOMETRY (generic for any number of cards)
        const upperBase = baseCards[upperIdx];
        const lowerBase = baseCards[lowerIdx];
        const onLeft = i % 2 === 1;
        const tiltOf = (cardIdx) => (cardIdx === 0 ? 0 : (cardIdx % 2 === 1 ? TILT : -TILT));

        S = getMobileCardPoint(upperIdx, onLeft ? 28 : upperBase.width - 28, upperBase.height);
        E = getMobileCardPoint(lowerIdx, onLeft ? 28 : lowerBase.width - 28, 0);
        upperCollarAngle = tiltOf(upperIdx);
        lowerCollarAngle = tiltOf(lowerIdx);
      } else {
        // DESKTOP GEOMETRY
        const upper = baseCards[upperIdx];
        const lower = baseCards[lowerIdx];
        S.y = upper.bottom;
        E.y = lower.top;
        if (i % 2 === 1) {
          // Upper on left, Lower on right
          S.x = upper.right - 32;
          E.x = lower.left + 56;
        } else {
          // Upper on right, Lower on left
          S.x = upper.left + 32;
          E.x = lower.right - 56;
        }
        upperCollarAngle = 0;
        lowerCollarAngle = 0;
      }

      const dx = E.x - S.x;
      const dy = E.y - S.y;
      const L = Math.hypot(dx, dy);
      const d = { x: dx / L, y: dy / L };
      const angle = -Math.atan2(dx, dy) * (180 / Math.PI);
      const P0 = { x: S.x + 14 * d.x, y: S.y + 14 * d.y };
      const Lp = L - 28;

      const n = 2 * Math.max(1, Math.round(Lp / 40)) + 1; // always odd
      const pitch = Lp / (n - 1);

      // Record geometry for window.__chainCheck
      window.__chainData.push({
        chainIndex: i,
        S,
        E,
        P0,
        L,
        Lp,
        d,
        angle,
        n,
        pitch
      });

      // Chain Div
      const chainDiv = document.createElement("div");
      chainDiv.className = "rope";
      chainDiv.style.position = "absolute";
      chainDiv.style.left = `${P0.x - 20}px`;
      chainDiv.style.top = `${P0.y}px`;
      chainDiv.style.width = "40px";
      chainDiv.style.height = `${Lp}px`;
      chainDiv.style.transformOrigin = "20px 0";
      chainDiv.style.transform = `rotate(${angle}deg)`;
      chainDiv.style.overflow = "visible";
      chainDiv.style.pointerEvents = "none";
      chainDiv.style.zIndex = "3";

      const swayWrapper = document.createElement("div");
      swayWrapper.className = "rope__sway";
      swayWrapper.style.transformOrigin = "20px 0";
      swayWrapper.style.overflow = "visible";

      const chainSvg = document.createElementNS(svgNS, "svg");
      chainSvg.setAttribute("width", "40");
      chainSvg.setAttribute("height", `${Lp}`);
      chainSvg.setAttribute("viewBox", `0 0 40 ${Lp}`);
      chainSvg.style.overflow = "visible";
      chainSvg.style.display = "block";

      // Rope: braided helix grooves under cylindrical shading, revealed top-to-bottom
      const clipId = `rope-clip-${i}`;
      const patternId = `rope-pattern-${i}`;
      const shadeId = `rope-shade-${i}`;
      const defs = svgEl("defs");

      const clipPath = svgEl("clipPath", { id: clipId });
      const clipRect = svgEl("rect", {
        x: "0",
        y: "0",
        width: "40",
        height: prefersReducedMotion ? Lp : 0
      });
      clipPath.appendChild(clipRect);
      defs.appendChild(clipPath);

      // Grooves repeat with period = pattern width, so every diagonal wraps
      // seamlessly across tiles (a helix on the rope's circumference).
      const pattern = svgEl("pattern", {
        id: patternId,
        width: "12",
        height: "10",
        patternUnits: "userSpaceOnUse"
      });
      pattern.appendChild(svgEl("rect", { width: "12", height: "10", fill: "#26231f" }));
      pattern.appendChild(svgEl("path", {
        d: "M-6 10 L6 0 M0 10 L12 0 M6 10 L18 0",
        fill: "none",
        stroke: "#0e0d0c",
        "stroke-width": "3.6"
      }));
      pattern.appendChild(svgEl("path", {
        d: "M-3 10 L9 0 M3 10 L15 0 M9 10 L21 0",
        fill: "none",
        stroke: "#6a6357",
        "stroke-width": "2"
      }));
      defs.appendChild(pattern);

      // Cylindrical shading: dark edges, a highlight just left of centre.
      const shade = svgEl("linearGradient", {
        id: shadeId,
        gradientUnits: "userSpaceOnUse",
        x1: "12",
        y1: "0",
        x2: "28",
        y2: "0"
      });
      [
        ["0", "#000", "0.92"],
        ["0.22", "#000", "0.35"],
        ["0.38", "#fff", "0.26"],
        ["0.52", "#fff", "0"],
        ["0.78", "#000", "0.45"],
        ["1", "#000", "0.92"]
      ].forEach(([offset, color, opacity]) => {
        shade.appendChild(svgEl("stop", { offset, "stop-color": color, "stop-opacity": opacity }));
      });
      defs.appendChild(shade);

      chainSvg.appendChild(defs);

      const ropeGroup = svgEl("g", { "clip-path": `url(#${clipId})` });
      const ropePath = `M 20 0 C 23.5 ${Lp * 0.35}, 23.5 ${Lp * 0.65}, 20 ${Lp}`;
      ropeGroup.appendChild(svgEl("path", {
        d: ropePath,
        fill: "none",
        stroke: `url(#${patternId})`,
        "stroke-width": "14",
        "stroke-linecap": "round"
      }));
      ropeGroup.appendChild(svgEl("path", {
        d: ropePath,
        fill: "none",
        stroke: `url(#${shadeId})`,
        "stroke-width": "14",
        "stroke-linecap": "round"
      }));

      chainSvg.appendChild(ropeGroup);

      swayWrapper.appendChild(chainSvg);
      chainDiv.appendChild(swayWrapper);
      wrapper.appendChild(chainDiv);

      // Two rope knots per rope
      const knotSvg = '<svg width="18" height="14" viewBox="0 0 18 14"><ellipse cx="9" cy="7" rx="6.5" ry="5" fill="none" stroke="#111110" stroke-width="3"/><path d="M3.5 8.5 Q9 2 14.5 8.5" fill="none" stroke="#FF4D1C" stroke-width="2" stroke-linecap="round"/></svg>';

      const collarS = document.createElement("div");
      collarS.className = "rope-knot";
      collarS.style.left = `${S.x - 9}px`;
      collarS.style.top = `${S.y - 7}px`;
      collarS.innerHTML = knotSvg;

      const collarE = document.createElement("div");
      collarE.className = "rope-knot";
      collarE.style.left = `${E.x - 9}px`;
      collarE.style.top = `${E.y - 7}px`;
      collarE.innerHTML = knotSvg;

      gsap.set(collarS, { rotation: upperCollarAngle, transformOrigin: "50% 50%" });
      gsap.set(collarE, { rotation: lowerCollarAngle, transformOrigin: "50% 50%" });

      wrapper.appendChild(collarS);
      wrapper.appendChild(collarE);

      // Animations
      if (prefersReducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        gsap.set([collarS, collarE], { opacity: 1 });
        gsap.set(clipRect, { attr: { height: Lp } });
      } else {
        // (1) Build timeline
        gsap.set([collarS, collarE], { opacity: 0 });
        gsap.set(clipRect, { attr: { height: 0 } });

        let hasTugged = false;
        function executeTug() {
          if (hasTugged) return;
          hasTugged = true;
          // rope__sway drops 2px and bounces back in 0.4s
          gsap.timeline()
            .to(swayWrapper, { y: 2, duration: 0.15, ease: "power1.in" })
            .to(swayWrapper, { y: 0, duration: 0.25, ease: "bounce.out" });

          // Desktop only: two connected cards move 2px and settle
          if (!isMobile) {
            gsap.timeline()
              .to([upperCard, lowerCard], { y: 2, duration: 0.15, ease: "power1.in" })
              .to([upperCard, lowerCard], { y: 0, duration: 0.25, ease: "power1.out" });
          }
        }

        const buildTl = gsap.timeline({
          scrollTrigger: {
            trigger: chainDiv,
            start: "top 85%",
            end: "bottom 60%",
            scrub: 0.6,
            onLeave: executeTug,
            onUpdate: (self) => {
              if (self.progress >= 0.99) executeTug();
            }
          }
        });

        activeChainScrollTriggers.push(buildTl.scrollTrigger);

        // Knots fade in over 0.2s at the start
        buildTl.to([collarS, collarE], { opacity: 1, duration: 0.2 }, 0);

        // Rope draws in from top to bottom
        buildTl.to(clipRect, { attr: { height: Lp }, duration: 1, ease: "none" }, 0.1);

        // (3) Sway loop: rope__sway rotates between -0.8 and 0.8 degrees forever
        gsap.fromTo(
          swayWrapper,
          { rotation: -0.8 },
          { rotation: 0.8, duration: 2, ease: "sine.inOut", yoyo: true, repeat: -1 }
        );
      }
    }
  } catch (err) {
    console.error("Chain build error:", err);
  }
}

/**
 * Setup chains lifecycle with ResizeObserver, image loads, and matchMedia
 */
function setupChainsLifecycle(prefersReducedMotion) {
  buildChains();

  const wrapper = document.getElementById("projects-wrapper");
  if (wrapper && typeof ResizeObserver !== "undefined") {
    let roTimeout;
    const ro = new ResizeObserver(() => {
      clearTimeout(roTimeout);
      roTimeout = setTimeout(() => {
        buildChains();
        if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
      }, 50);
    });
    ro.observe(wrapper);
  }

  // Media query listener for mobile hanging layout toggle
  const mediaQuery = window.matchMedia("(max-width: 899px)");
  mediaQuery.addEventListener("change", () => {
    buildChains();
    if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
  });

  window.addEventListener("resize", () => {
    buildChains();
    if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
  });

  // Re-measure after images load
  document.querySelectorAll(".project-card__img").forEach((img) => {
    if (!img.complete) {
      img.addEventListener("load", () => {
        buildChains();
        if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
      }, { once: true });
    }
  });
}

/**
 * Statement Section Reveal Animation
 */
function setupStatementEntrance(prefersReducedMotion) {
  if (prefersReducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    return;
  }

  const section = document.querySelector(".statement-section");
  const title = document.querySelector(".statement-title");
  const text = document.querySelector(".statement-text");

  if (!section || !title || !text) return;

  gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none none"
    }
  })
    .fromTo(title, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
    .fromTo(text, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "+=0.1");
}

/**
 * Global form submission handler
 * @param {Object} data - Cleaned form field values
 * @returns {Promise<void>} resolves on success, rejects with an Error on failure
 */
async function submitForm(data) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let message = "Something went wrong. Please try again.";
    try {
      const body = await res.json();
      if (body && body.error) message = body.error;
    } catch (_) {
      /* keep default message */
    }
    throw new Error(message);
  }
}

/**
 * Footer particle field: glowing dots that gather into developer symbols and
 * morph between them. Targets are sampled from offscreen glyph renders; the
 * dots follow them with a damped spring and are drawn additively.
 */
function setupFooterDots(prefersReducedMotion) {
  const canvas = document.getElementById("footer-dots");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const SHAPES = ["Arem", "</>", "{ }", "$_", "git"];
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const MAX = 4200;
  const MORPH_MS = 3600;
  let W = 0;
  let H = 0;
  let shapeIndex = 0;
  let nextAt = 0;
  let inView = false;
  let pointerX = 0;
  let pointerY = 0;
  let rotX = 0;
  let rotY = 0;
  const particles = [];
  let motes = [];

  function buildMotes() {
    motes = [];
    const n = Math.round(Math.min(420, (W * H) / 2600));
    for (let i = 0; i < n; i++) {
      motes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z: 0.15 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function size() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildMotes();
  }

  function sample(text) {
    const off = document.createElement("canvas");
    off.width = Math.max(1, Math.floor(W));
    off.height = Math.max(1, Math.floor(H));
    const o = off.getContext("2d");
    const isWord = text.length > 3;
    const fontSize = isWord ? Math.min(H * 0.26, W * 0.17) : Math.min(H * 0.24, W * 0.16);
    o.font = isWord
      ? 'italic 600 ' + fontSize + 'px Georgia, "Times New Roman", serif'
      : '600 ' + fontSize + 'px -apple-system, "Inter", "Helvetica Neue", Arial, sans-serif';
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.fillStyle = "#fff";
    o.fillText(text, W / 2, H * 0.45);
    const data = o.getImageData(0, 0, off.width, off.height).data;
    const pts = [];
    const stride = SHAPES[shapeIndex].length > 3 ? 2 : 3;
    for (let y = 0; y < off.height; y += stride) {
      for (let x = 0; x < off.width; x += stride) {
        if (data[(y * off.width + x) * 4 + 3] > 128) pts.push([x, y]);
      }
    }
    return pts;
  }

  function assign(initial) {
    const pts = sample(SHAPES[shapeIndex]);
    for (let i = pts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pts[i];
      pts[i] = pts[j];
      pts[j] = tmp;
    }
    const n = Math.min(pts.length, MAX);
    while (particles.length < n) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        tx: 0,
        ty: 0,
        tz: 0,
        s: 0.55 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2
      });
    }
    particles.length = n;
    for (let i = 0; i < n; i++) {
      const p = particles[i];
      p.tx = pts[i][0];
      p.ty = pts[i][1];
      // Volumetric depth: spread targets around a mid plane
      p.tz = (Math.random() - 0.5) * 260;
      if (initial) {
        p.x = p.tx;
        p.y = p.ty;
        p.z = p.tz;
      }
    }
  }

  const sprite = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 16;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(8, 8, 0, 8, 8, 8);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.42, "rgba(248, 242, 255, 0.98)");
    grd.addColorStop(0.62, "rgba(226, 210, 248, 0.5)");
    grd.addColorStop(1, "rgba(160, 130, 200, 0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 16, 16);
    return c;
  })();

  function drawStill() {
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "#bfb3e6";
    motes.forEach((m) => {
      const size = 1 + m.z * 2;
      ctx.globalAlpha = 0.05 + m.z * 0.32;
      ctx.fillRect(m.x, m.y, size, size);
    });
    ctx.fillStyle = "#e2d8ff";
    ctx.globalAlpha = 0.8;
    particles.forEach((p) => {
      const depth = 1 - Math.min(1, Math.abs(p.z) / 160) * 0.5;
      const s = (1.1 + p.s * 1.5) * depth;
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  function frame(now) {
    if (!inView) return;
    if (!nextAt) nextAt = now + MORPH_MS;
    if (now > nextAt) {
      shapeIndex = (shapeIndex + 1) % SHAPES.length;
      assign(false);
      nextAt = now + MORPH_MS;
    }

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    const t = now * 0.0006;

    // Deep field: dust at different depths drifts with parallax.
    // Near motes are large and soft (bokeh), far ones small and crisp.
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      const px = pointerX * 70 * m.z;
      const py = pointerY * 46 * m.z;
      const dx = Math.sin(t * 0.35 + m.phase) * 7 * m.z;
      const dy = Math.cos(t * 0.28 + m.phase * 1.7) * 5 * m.z;
      const mx = (((m.x + px + dx) % W) + W) % W;
      const my = (((m.y + py + dy) % H) + H) % H;
      const size = 1 + m.z * 2;
      ctx.globalAlpha = (0.05 + m.z * 0.32) * (0.75 + 0.25 * Math.sin(t + m.phase));
      ctx.fillStyle = "#bfb3e6";
      ctx.fillRect(mx, my, size, size);
    }

    // The sign stays legible: the dots settle onto the glyph, no rotation.
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.vx += (p.tx - p.x) * 0.012;
      p.vy += (p.ty - p.y) * 0.012;
      p.vx *= 0.9;
      p.vy *= 0.9;
      p.x += p.vx + Math.sin(t + p.phase) * 0.15;
      p.y += p.vy + Math.cos(t * 1.3 + p.phase) * 0.15;
      // Halftone weight: small dots at the rim, fuller dots inside the form
      const depth = 1 - Math.min(1, Math.abs(p.z) / 160) * 0.5;
      const s = (1.1 + p.s * 1.5) * depth;
      ctx.globalAlpha = 0.72 + 0.22 * Math.sin(t * 2 + p.phase);
      ctx.fillStyle = "#e2d8ff";
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(frame);
  }

  size();
  assign(true);

  const host = canvas.closest(".site-footer") || canvas;
  host.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    pointerX = (e.clientX - r.left) / r.width - 0.5;
    pointerY = (e.clientY - r.top) / r.height - 0.5;
  }, { passive: true });
  host.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
  });

  if (prefersReducedMotion) {
    drawStill();
    return;
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          if (inView) {
            nextAt = 0;
            requestAnimationFrame(frame);
          }
        });
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);
  } else {
    inView = true;
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", () => {
    size();
    assign(true);
    if (prefersReducedMotion) drawStill();
  }, { passive: true });
}

/**
 * Section 5 & 6: Contact Form Validation, Floating Labels, Drop-in Animation
 */
function initContactForm(prefersReducedMotion) {
  const form = document.getElementById("contact-form");
  const successState = document.getElementById("contact-success");
  if (!form) return;

  const nameInput = document.getElementById("field-name");
  const emailInput = document.getElementById("field-email");
  const needSelect = document.getElementById("field-need");
  const messageInput = document.getElementById("field-message");
  const botTrap = document.getElementById("field-trap");
  const submitBtn = document.getElementById("form-submit-btn");

  const inputs = [nameInput, emailInput, needSelect, messageInput];
  inputs.forEach((input) => {
    if (!input) return;

    function checkActive() {
      const parent = input.closest(".floating-group");
      if (!parent) return;
      if (input.value && input.value.trim().length > 0) {
        parent.classList.add("is-active");
      } else {
        parent.classList.remove("is-active");
      }
    }

    input.addEventListener("input", checkActive);
    input.addEventListener("change", checkActive);
    input.addEventListener("focus", () => {
      const parent = input.closest(".floating-group");
      if (parent) parent.classList.add("is-active");
    });
    input.addEventListener("blur", checkActive);
    checkActive();
  });

  function validateField(input, errorId, validatorFn, errorMessage) {
    const errorEl = document.getElementById(errorId);
    const isValid = validatorFn(input.value.trim());

    if (!isValid) {
      if (errorEl) {
        errorEl.textContent = errorMessage;
        errorEl.classList.add("is-visible");
      }
      return false;
    } else {
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.classList.remove("is-visible");
      }
      return true;
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (botTrap && botTrap.value.trim().length > 0) {
      console.warn("Spam submission prevented.");
      return;
    }

    const isNameValid = validateField(
      nameInput,
      "error-name",
      (val) => val.length > 0,
      "Please enter your full name."
    );

    const isEmailValid = validateField(
      emailInput,
      "error-email",
      (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Please enter a valid email address."
    );

    const isMessageValid = validateField(
      messageInput,
      "error-message",
      (val) => val.length >= 10,
      "Please provide at least 10 characters."
    );

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... <span aria-hidden="true">&rarr;</span>';

    const formData = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      need: needSelect.value,
      message: messageInput.value.trim()
    };

    const formError = document.getElementById("error-form");

    submitForm(formData)
      .then(() => {
        if (formError) {
          formError.textContent = "";
          formError.classList.remove("is-visible");
        }
        form.style.display = "none";
        if (successState) {
          successState.classList.add("is-visible");
        }
      })
      .catch((err) => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send inquiry <span aria-hidden="true">&rarr;</span>';
        if (formError) {
          formError.textContent =
            err && err.message ? err.message : "Something went wrong. Please try again.";
          formError.classList.add("is-visible");
        }
      });
  });

  // Paper stack drop-in entrance animation
  const paperStack = document.getElementById("paper-stack");
  const contactSection = document.querySelector(".contact-section");

  if (paperStack && contactSection) {
    if (prefersReducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
      paperStack.style.opacity = "1";
      paperStack.style.transform = "none";
    } else {
      gsap.fromTo(
        paperStack,
        {
          opacity: 0,
          y: 64,
          rotation: 4
        },
        {
          opacity: 1,
          y: 0,
          rotation: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contactSection,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }
}

/**
 * Smooth scrolling for navigation and back-to-top links
 */
function setupSmoothScroll() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
}

/**
 * Expand Transition from Landing Page to Project Page
 */
function setupProjectTransitions(prefersReducedMotion) {
  const rows = document.querySelectorAll(".project-row");
  rows.forEach((row, index) => {
    const proj = (window.SITE && window.SITE.projects && window.SITE.projects[index]) || null;
    if (!proj) return;

    const card = row.querySelector(".project-card");
    const link = row.querySelector(".project-info__link");
    const targetUrl = `project.html?p=${proj.slug}`;

    function handleCardClick(e) {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
        return;
      }
      e.preventDefault();

      if (prefersReducedMotion || typeof gsap === "undefined") {
        window.location.href = targetUrl;
        return;
      }

      const rect = card ? card.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      const clickX = e.clientX || rect.left + rect.width / 2;
      const clickY = e.clientY || rect.top + rect.height / 2;

      const worldColor = proj.world === "sage" ? "var(--sage)" : "var(--cream)";

      const overlay = document.createElement("div");
      overlay.style.position = "fixed";
      overlay.style.inset = "0";
      overlay.style.width = "100vw";
      overlay.style.height = "100vh";
      overlay.style.backgroundColor = worldColor;
      overlay.style.zIndex = "99999";
      overlay.style.pointerEvents = "none";
      overlay.style.clipPath = `circle(0px at ${clickX}px ${clickY}px)`;
      overlay.style.webkitClipPath = `circle(0px at ${clickX}px ${clickY}px)`;
      document.body.appendChild(overlay);

      const dx = Math.max(clickX, window.innerWidth - clickX);
      const dy = Math.max(clickY, window.innerHeight - clickY);
      const Rmax = Math.hypot(dx, dy) + 50;

      const animObj = { r: 0 };
      gsap.to(animObj, {
        r: Rmax,
        duration: 0.7,
        ease: "power2.inOut",
        onUpdate: () => {
          overlay.style.clipPath = `circle(${animObj.r}px at ${clickX}px ${clickY}px)`;
          overlay.style.webkitClipPath = `circle(${animObj.r}px at ${clickX}px ${clickY}px)`;
        },
        onComplete: () => {
          window.location.href = targetUrl;
        }
      });
    }

    if (card) {
      card.style.cursor = "pointer";
      card.addEventListener("click", handleCardClick);
    }
    if (link) {
      link.addEventListener("click", handleCardClick);
    }
  });
}

/**
 * PART 4: Verification helper for chains
 */
window.__chainCheck = () => {
  if (!window.__chainData || window.__chainData.length === 0) {
    console.log("No chains recorded.");
    return;
  }

  window.__chainData.forEach((cd, index) => {
    const chainNum = index + 1;
    const { S, E, P0, Lp, d, n } = cd;

    // Top end of link 0 geometry inside chain div reaches 14.5px backwards from P0
    const topEnd = { x: P0.x - 14.5 * d.x, y: P0.y - 14.5 * d.y };
    // Bottom end of link n-1 geometry reaches 14.5px forward from P0 + Lp * d
    const bottomEnd = { x: P0.x + (Lp + 14.5) * d.x, y: P0.y + (Lp + 14.5) * d.y };

    const distTop = Math.hypot(topEnd.x - S.x, topEnd.y - S.y);
    const distBottom = Math.hypot(bottomEnd.x - E.x, bottomEnd.y - E.y);

    const ok = distTop <= 4 && distBottom <= 4;
    if (ok) {
      console.log(`chain ${chainNum}: OK (${n} links)`);
    } else {
      const reason = `top dist: ${distTop.toFixed(2)}px, bottom dist: ${distBottom.toFixed(2)}px`;
      console.log(`chain ${chainNum}: FAIL (${reason}) (${n} links)`);
    }
  });
};
