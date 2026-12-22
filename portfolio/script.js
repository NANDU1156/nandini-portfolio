(() => {
  "use strict";

  const EMAIL = "nandinibadenandu@gmail.com";
  const NAV_IDS = ["about", "skills", "work", "certifications", "experience", "contact"];
  const BARS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 3, 1, 2];

  const SKILLS = [
    { name: "Java", symbol: "Ja", family: "Languages", usedIn: ["Relevant area in B.Tech coursework"] },
    { name: "MERN", symbol: "Me", family: "Languages", usedIn: ["ApexStore"] },
    { name: "HTML", symbol: "Ht", family: "Languages", usedIn: ["Personal Portfolio Website"] },
    { name: "CSS", symbol: "Cs", family: "Languages", usedIn: ["Personal Portfolio Website"] },
    { name: "JavaScript", symbol: "Js", family: "Languages", usedIn: ["Personal Portfolio Website"] },
    { name: "AI Tools", symbol: "Ai", family: "Artificial Intelligence", usedIn: ["Certification: AI Tools Prompt Engineer"] },
    { name: "Prompt Engineering", symbol: "Pe", family: "Artificial Intelligence", usedIn: ["Certification: AI Tools Prompt Engineer"] },
    { name: "GitHub", symbol: "Gh", family: "Tools", usedIn: ["Personal Portfolio Website (GitHub Pages)"] },
    { name: "English", symbol: "En", family: "Languages Spoken", usedIn: [] },
    { name: "Telugu", symbol: "Te", family: "Languages Spoken", usedIn: [] },
  ];

  const BRAND = {
    Java: { src: "./assets/logos/java.svg", glow: "rgba(231,111,0,.16)" },
    HTML: { src: "./assets/logos/html.svg", glow: "rgba(228,77,38,.16)" },
    CSS: { src: "./assets/logos/css.svg", glow: "rgba(33,150,243,.16)" },
    JavaScript: { src: "./assets/logos/javascript.svg", glow: "rgba(247,223,30,.22)" },
    MongoDB: { src: "./assets/logos/mongodb.svg", glow: "rgba(71,162,72,.16)" },
    GitHub: { src: "./assets/logos/github.svg", glow: "rgba(13,13,13,.08)" },
    "GitHub Pages": { src: "./assets/logos/github.svg", glow: "rgba(13,13,13,.08)" },
  };

  const MERN_PARTS = ["mongodb", "express", "react", "node"];

  const CONCEPT = {
    "AI Tools":
      '<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="14" width="20" height="20" rx="4"></rect><path d="M20 24h8M24 20v8M19 10v4M29 10v4M19 34v4M29 34v4M10 19h4M10 29h4M34 19h4M34 29h4"></path></g>',
    "Prompt Engineering":
      '<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="10" width="34" height="28" rx="5"></rect><path d="M14 20l6 5-6 5M24 31h10"></path></g>',
    English:
      '<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12h22a3 3 0 013 3v12a3 3 0 01-3 3H20l-7 6v-6H8a3 3 0 01-3-3V15a3 3 0 013-3z" transform="translate(2 -1)"></path><path d="M14 19h14M14 24h9"></path></g>',
    Telugu:
      '<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="16"></circle><path d="M8 24h32M24 8c-6 5-6 27 0 32M24 8c6 5 6 27 0 32"></path></g>',
  };

  const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------------------------------------------------------------
     Smooth Scroll (exponential easing matching Lenis behavior)
     ------------------------------------------------------------------------- */
  let scrollRaf = 0;

  function cancelSmoothScroll() {
    if (scrollRaf) {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = 0;
    }
  }

  function easeOutExpo(t) {
    return Math.min(1, 1.001 - Math.pow(2, -10 * t));
  }

  function scrollToTarget(id) {
    const el = id === "top" ? document.body : document.getElementById(id);
    if (!el) return;

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = id === "top" ? 0 : Math.min(maxScroll, Math.max(0, el.getBoundingClientRect().top + window.scrollY - 8));

    cancelSmoothScroll();

    if (prefersReducedMotion()) {
      window.scrollTo(0, targetY);
    } else {
      const startY = window.scrollY;
      const diff = targetY - startY;
      const duration = 1150;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        window.scrollTo(0, startY + diff * easeOutExpo(progress));
        if (progress < 1) {
          scrollRaf = requestAnimationFrame(step);
        } else {
          scrollRaf = 0;
        }
      };

      scrollRaf = requestAnimationFrame(step);
    }

    if (id !== "top") {
      history.replaceState(null, "", `#${id}`);
    }
  }

  // Cancel scripted smooth scroll if user interacts directly
  ["wheel", "touchstart", "keydown"].forEach((ev) => {
    window.addEventListener(ev, cancelSmoothScroll, { passive: true });
  });

  /* -------------------------------------------------------------------------
     Global Reveal Observer (.rv and .rv-mask)
     ------------------------------------------------------------------------- */
  function initReveals() {
    const items = document.querySelectorAll(".rv, .rv-mask");
    if (!items.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* -------------------------------------------------------------------------
     Navigation, Scroll Progress, Pill Indicator & Mobile Overlay
     ------------------------------------------------------------------------- */
  function initNavigation() {
    const nav = document.getElementById("site-nav");
    const bar = document.getElementById("nav-bar");
    const ind = document.getElementById("nav-ind");
    const overlay = document.getElementById("overlay");
    const openBtn = document.getElementById("menu-open");
    const closeBtn = document.getElementById("menu-close");
    const pillLinks = new Map();

    document.querySelectorAll("[data-nav]").forEach((a) => {
      pillLinks.set(a.getAttribute("data-nav"), a);
    });

    let active = "";
    let menuOpen = false;
    let raf = 0;

    function measureIndicator() {
      const link = pillLinks.get(active);
      if (link) {
        ind.style.width = `${link.offsetWidth}px`;
        ind.style.transform = `translateX(${link.offsetLeft}px)`;
        ind.style.opacity = "1";
      } else {
        ind.style.width = "0px";
        ind.style.opacity = "0";
      }
    }

    function setActive(id) {
      active = id;
      pillLinks.forEach((link, key) => {
        const isCurrent = key === active;
        link.classList.toggle("on", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      measureIndicator();
    }

    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
        const scrolled = window.scrollY > 40;
        if (nav.classList.contains("scrolled") !== scrolled) {
          nav.classList.toggle("scrolled", scrolled);
          measureIndicator();
        }
      });
    }

    function setMenuOpen(next) {
      menuOpen = next;
      overlay.classList.toggle("open", menuOpen);
      overlay.setAttribute("aria-hidden", String(!menuOpen));
      overlay.inert = !menuOpen;
      openBtn.setAttribute("aria-expanded", String(menuOpen));
      document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureIndicator);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "hero" ? "" : entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["hero", ...NAV_IDS].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    openBtn.addEventListener("click", () => setMenuOpen(true));
    closeBtn.addEventListener("click", () => setMenuOpen(false));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    });

    document.querySelectorAll("[data-scroll]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const target = el.getAttribute("data-scroll");
        const wasOpen = menuOpen;
        if (wasOpen) setMenuOpen(false);
        setTimeout(() => scrollToTarget(target), wasOpen ? 50 : 0);
      });
    });
  }

  /* -------------------------------------------------------------------------
     Hero Video (autoplay-with-sound fallback, unlock on gesture, pause offscreen)
     ------------------------------------------------------------------------- */
  function initHero() {
    const root = document.getElementById("hero");
    const vid = document.getElementById("hero-video");
    const btn = document.getElementById("sound-btn");
    const icon = document.getElementById("sound-icon");
    if (!root || !vid || !btn || !icon) return;

    const PLAY_SVG = '<path d="M4 2.2v11.6a.6.6 0 00.9.5l9-5.8a.6.6 0 000-1L4.9 1.7a.6.6 0 00-.9.5z" fill="currentColor"></path>';
    const PAUSE_SVG =
      '<rect x="3" y="2" width="3.4" height="12" rx="1" fill="currentColor"></rect><rect x="9.6" y="2" width="3.4" height="12" rx="1" fill="currentColor"></rect>';

    let visible = true;
    let unlocked = false;

    function updateButton(on, blocked) {
      btn.classList.toggle("ping", blocked);
      btn.setAttribute("aria-label", on ? "Mute introduction" : "Play introduction with sound");
      btn.setAttribute("aria-pressed", String(on));
      icon.innerHTML = on ? PAUSE_SVG : PLAY_SVG;
    }

    async function start() {
      vid.muted = false;
      let timer;
      const res = await Promise.race([
        vid.play().then(
          () => "ok",
          () => "blocked"
        ),
        new Promise((resolve) => {
          timer = setTimeout(() => resolve("pending"), 800);
        }),
      ]);
      clearTimeout(timer);
      if (res === "ok") {
        updateButton(true, false);
        return;
      }
      vid.muted = true;
      updateButton(false, true);
      vid.play().catch(() => {});
    }

    start();

    const unlock = (e) => {
      if (unlocked) return;
      if (e.target && e.target.closest && e.target.closest(".sound")) return;
      if (!vid.muted) return;
      unlocked = true;
      if (visible) {
        vid.muted = false;
        vid
          .play()
          .then(() => updateButton(true, false))
          .catch(() => {});
      }
    };

    ["pointerdown", "keydown", "touchend"].forEach((ev) => {
      window.addEventListener(ev, unlock, { passive: true });
    });

    btn.addEventListener("click", () => {
      unlocked = true;
      if (vid.muted || vid.paused) {
        vid.muted = false;
        vid
          .play()
          .then(() => updateButton(true, false))
          .catch(() => {});
      } else {
        vid.muted = true;
        updateButton(false, false);
      }
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.35;
        if (visible) vid.play().catch(() => {});
        else vid.pause();
      },
      { threshold: [0, 0.35, 1] }
    );
    io.observe(root);
  }

  /* -------------------------------------------------------------------------
     About: Lanyard ID Card (barcode, damped pendulum physics, 3D flip)
     ------------------------------------------------------------------------- */
  function initAbout() {
    const sec = document.getElementById("about");
    const swing = document.getElementById("id-swing");
    const flip = document.getElementById("id-flip");
    const flipBtn = document.getElementById("id-flip-btn");
    const barsEl = document.getElementById("id-bars");

    if (barsEl) {
      barsEl.innerHTML = BARS.map((w) => `<i style="width: ${w * 1.5}px"></i>`).join("");
    }

    if (flip && flipBtn) {
      let flipped = false;
      const toggleFlip = () => {
        flipped = !flipped;
        flip.classList.toggle("flipped", flipped);
        flipBtn.setAttribute("aria-pressed", String(flipped));
        flipBtn.setAttribute("aria-label", flipped ? "Flip ID card to front" : "Flip ID card to back");
      };
      flipBtn.addEventListener("click", toggleFlip);
      flipBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      });
    }

    if (!sec || !swing || prefersReducedMotion()) return;

    let visible = false;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.05 });
    io.observe(sec);

    let ang = 0;
    let vel = 0;
    let last = performance.now();
    let lx = 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        if (!visible) return;
        const dx = e.clientX - lx;
        lx = e.clientX;
        vel += Math.max(-6, Math.min(6, dx)) * 0.045;
      },
      { passive: true }
    );

    const loop = (now) => {
      const f = Math.min(3, (now - last) / 16.7);
      last = now;
      if (visible) {
        const sway = Math.sin(now / 1700) * 1.6;
        vel += (-0.012 * (ang - sway) - 0.028 * vel) * f;
        ang = Math.max(-16, Math.min(16, ang + vel * f));
        swing.style.transform = `rotate(${ang.toFixed(3)}deg)`;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* -------------------------------------------------------------------------
     Skills: Periodic Table, Diagonal Wave Reveal, Filter & Inspector
     ------------------------------------------------------------------------- */
  function buildLogoHTML(name, size) {
    if (name === "MERN") {
      const s = size * 0.46;
      const gap = size * 0.08;
      const imgs = MERN_PARTS.map((p) => `<img src="./assets/logos/${p}.svg" alt="" style="width:${s}px;height:${s}px" loading="lazy" />`).join("");
      return `<span role="img" aria-label="MERN: MongoDB, Express, React, Node.js" class="mern-grid" style="width:${size}px;height:${size}px;gap:${gap}px">${imgs}</span>`;
    }
    const brand = BRAND[name];
    if (brand) {
      return `<img src="${brand.src}" alt="${name} logo" width="${size}" height="${size}" loading="lazy" />`;
    }
    const concept = CONCEPT[name];
    if (concept) {
      return `<svg role="img" aria-label="${name} icon" viewBox="0 0 48 48" width="${size}" height="${size}">${concept}</svg>`;
    }
    return "";
  }

  function initSkills() {
    const grid = document.getElementById("skill-grid");
    const filters = document.getElementById("skill-filters");
    const insp = document.getElementById("skill-inspector");
    const inspLogo = document.getElementById("insp-logo");
    const inspName = document.getElementById("insp-name");
    const inspFam = document.getElementById("insp-fam");
    const inspUsedLabel = document.getElementById("insp-used-label");
    const inspUsedContent = document.getElementById("insp-used-content");
    if (!grid || !filters || !insp) return;

    let activeFam = "All";
    let selected = 0;
    const mq = window.matchMedia("(max-width: 1000px)");
    const getCols = () => (mq.matches ? 4 : 8);

    // Render tiles
    grid.innerHTML = SKILLS.map((s, i) => {
      const cols = getCols();
      const delay = (Math.floor(i / cols) + (i % cols)) * 40;
      return `
        <li>
          <button type="button" class="tile${i === 0 ? " sel" : ""}" data-index="${i}" data-family="${s.family}" style="--d: ${delay}ms">
            <span class="z" aria-hidden="true">${i + 1}</span>
            <span class="s" aria-hidden="true">${s.symbol}</span>
            <span class="n">${s.name}</span>
            <span class="f">${s.family}</span>
          </button>
        </li>`;
    }).join("");

    const tiles = Array.from(grid.querySelectorAll(".tile"));

    function updateDelays() {
      const cols = getCols();
      tiles.forEach((tile, i) => {
        tile.style.setProperty("--d", `${(Math.floor(i / cols) + (i % cols)) * 40}ms`);
      });
    }
    mq.addEventListener("change", updateDelays);

    function selectSkill(index) {
      if (index === selected && inspName.textContent === SKILLS[index].name) return;
      selected = index;
      const skill = SKILLS[index];
      tiles.forEach((tile, i) => tile.classList.toggle("sel", i === index));

      const glow = BRAND[skill.name]?.glow ?? (skill.name === "MERN" ? "rgba(13,13,13,.06)" : "transparent");
      insp.style.setProperty("--glow", glow);

      // Replace inner logo to cleanly re-trigger the pop animation
      inspLogo.innerHTML = buildLogoHTML(skill.name, 150);
      inspName.textContent = skill.name;
      inspFam.textContent = skill.family;
      if (skill.usedIn.length) {
        inspUsedLabel.textContent = "Where it shows up";
        inspUsedContent.innerHTML = `<ul>${skill.usedIn.map((u) => `<li>${u}</li>`).join("")}</ul>`;
      } else {
        inspUsedLabel.textContent = "Listed on résumé";
        inspUsedContent.innerHTML = `<p>Languages Spoken</p>`;
      }
    }

    tiles.forEach((tile, i) => {
      tile.addEventListener("mouseenter", () => selectSkill(i));
      tile.addEventListener("focus", () => selectSkill(i));
      tile.addEventListener("click", () => selectSkill(i));
    });

    filters.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeFam = chip.getAttribute("data-family");
        filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        tiles.forEach((tile) => {
          const dim = activeFam !== "All" && tile.getAttribute("data-family") !== activeFam;
          tile.classList.toggle("dim", dim);
        });
      });
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          grid.classList.add("in");
          setTimeout(() => grid.classList.add("settled"), 1500);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(grid);
  }

  /* -------------------------------------------------------------------------
     Work: Expanding Accordion
     ------------------------------------------------------------------------- */
  function initWork() {
    const acc = document.getElementById("work-accordion");
    if (!acc) return;
    const panels = Array.from(acc.querySelectorAll(".pn"));

    function setOpen(idx) {
      panels.forEach((pn, i) => {
        const isOpen = i === idx;
        pn.classList.toggle("open", isOpen);
        const btn = pn.querySelector(".spine");
        if (btn) btn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    panels.forEach((pn, i) => {
      pn.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") setOpen(i);
      });
      const btn = pn.querySelector(".spine");
      if (btn) {
        btn.addEventListener("focus", () => setOpen(i));
        btn.addEventListener("click", () => setOpen(i));
      }
    });
  }

  /* -------------------------------------------------------------------------
     Experience: Scroll-drawn Timeline
     ------------------------------------------------------------------------- */
  function initExperience() {
    const list = document.getElementById("timeline");
    const spine = document.getElementById("timeline-spine");
    if (!list || !spine) return;
    const stops = Array.from(list.querySelectorAll(".stop"));
    let raf = 0;

    function tick() {
      raf = 0;
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      spine.style.setProperty("--p", String(p));
      const h = r.height;
      stops.forEach((stop) => {
        stop.classList.toggle("lit", p * h >= stop.offsetTop + 8);
      });
    }

    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
  }

  /* -------------------------------------------------------------------------
     Contact: Hopping Letters, Copy Email Chip & Dynamic Year
     ------------------------------------------------------------------------- */
  function initContact() {
    document.querySelectorAll("[data-hop]").forEach((el) => {
      const text = el.getAttribute("data-hop") || "";
      el.innerHTML = "";
      text.split("").forEach((ch) => {
        const span = document.createElement("span");
        span.className = "c";
        span.setAttribute("aria-hidden", "true");
        span.textContent = ch;
        span.addEventListener("pointerenter", () => {
          span.classList.remove("hop");
          void span.offsetWidth;
          span.classList.add("hop");
        });
        el.appendChild(span);
      });
    });

    const copyBtn = document.getElementById("copy-email");
    const copyLabel = document.getElementById("copy-label");
    if (copyBtn && copyLabel) {
      let timer;
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          copyLabel.textContent = "Copied ✓";
          clearTimeout(timer);
          timer = setTimeout(() => {
            copyLabel.textContent = "Copy";
          }, 2000);
        } catch {
          // Clipboard unavailable
        }
      });
    }

    const yearEl = document.getElementById("foot-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // Initialize everything
  initReveals();
  initNavigation();
  initHero();
  initAbout();
  initSkills();
  initWork();
  initExperience();
  initContact();
})();
