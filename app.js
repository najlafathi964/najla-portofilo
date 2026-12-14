/**
 * Najla' Fathi Metwally — Portfolio Showcase
 * Uses original app mockups where available, and official app logos for apps without mockups.
 */

(function () {
  "use strict";

  const APPS = [
    {
      id: "istasheer",
      num: "01",
      name: "Istasheer App",
      shortTag: "LegalTech · Client",
      categoryKey: "services",
      categoryLabel: "LEGALTECH · CLIENT APPLICATION",
      archTag: "GETX · FIREBASE · VOICE CHAT",
      accent: "#A28659",
      glow: "rgba(162, 134, 89, 0.30)",
      logo: "./assets/apps/istasheer_logo.png",
      logoBg: "#041932",
      mockup: "./assets/mockups/istasheer.jpg",
      colors: ["#041932", "#A28659", "#F6F0E2", "#17CB3B"],
      desc: "A smart legal services app built with Flutter, designed to simplify access to lawyers and legal consultations. Features browsing lawyers, booking appointments, submitting inquiries, contract drafting, case lawsuits, and tracking case status — powered by GetX and Firebase.",
      stack: ["Flutter", "GetX", "Firebase Auth", "Real-Time Notifications", "Voice & Chat", "Case Tracking"],
    },
    {
      id: "istasheer_attorney",
      num: "02",
      name: "Istasheer Attorney",
      shortTag: "LegalTech · Lawyer",
      categoryKey: "services",
      categoryLabel: "LEGALTECH · ATTORNEY EDITION",
      archTag: "GETX · FCM · HEARINGS · TASKS",
      accent: "#5B8DEF",
      glow: "rgba(36, 100, 207, 0.30)",
      logo: "./assets/apps/istasheer_logo.png",
      logoBg: "#041932",
      mockup: "./assets/mockups/istesheer_attorney.png",
      colors: ["#041932", "#2464CF", "#A28659", "#219653"],
      desc: "Dedicated companion Flutter app for attorneys and law firms: manages reminders, assigned orders, court hearings, due assignments, task actions, pending approvals, advanced search, and client voice/text chat.",
      stack: ["Flutter", "GetX", "Hearings & Reminders", "Pending Approvals", "Advanced Search", "Firebase"],
    },
    {
      id: "nara",
      num: "03",
      name: "NARA Wear",
      shortTag: "Flutter + Laravel",
      categoryKey: "commerce",
      categoryLabel: "FASHION E-COMMERCE · FLUTTER + LARAVEL + FILAMENT",
      archTag: "GETX · LARAVEL · FILAMENT ADMIN",
      accent: "#5B8DEF",
      glow: "rgba(69, 90, 133, 0.34)",
      logo: "./assets/apps/nara_logo.png",
      logoBg: "#FFFFFF",
      mockup: "./assets/mockups/nara.jpg",
      colors: ["#455A85", "#00002e", "#D2B48C", "#A28659"],
      desc: "A modern fashion & lifestyle e-commerce mobile app built with Flutter and Laravel with a Filament admin dashboard. Offers product search and filtering, cart, wishlist, order tracking, promotions, coupons, secure checkout, and delivery management.",
      stack: ["Flutter", "Laravel API", "Filament Admin", "GetX", "Cart & Wishlist", "Order Tracking"],
    },
    {
      id: "azeema",
      num: "04",
      name: "Azeema (عزيمة)",
      shortTag: "Hospitality & Delivery",
      categoryKey: "commerce",
      categoryLabel: "MULTI-VENDOR · CATERING, KITCHENS & PARCEL",
      archTag: "GETX · GOOGLE MAPS · APPLE PAY & URWAY",
      accent: "#FFA300",
      glow: "rgba(255, 163, 0, 0.28)",
      logo: "./assets/apps/azeema_logo.png",
      logoBg: "#FFFFFF",
      mockup: "./assets/mockups/azeema.png",
      colors: ["#FFA300", "#1ED7AA", "#211F20", "#F6F5F3"],
      desc: "Multi-vendor food, hospitality, kitchens, buffets, grocery, pharmacy & parcel super-app built with Flutter and GetX. Integrates Google Maps zone selection, Apple Pay & URWAY payments, coupons, wallet, real-time order tracking, and live chat.",
      stack: ["Flutter", "GetX", "Google Maps", "Apple Pay & URWAY", "Firebase FCM", "Multi-Module Store"],
    },
    {
      id: "qabs",
      num: "05",
      name: "Qabs App (قبس)",
      shortTag: "Quotes · Light & Dark",
      categoryKey: "media",
      categoryLabel: "QUOTES & COMMUNITY · FLUTTER + GETX",
      archTag: "GETX · DIO · LIGHT & DARK",
      accent: "#99A6F9",
      glow: "rgba(153, 166, 249, 0.30)",
      logo: "./assets/apps/qabs_logo.png",
      logoBg: "#2a1b2f",
      mockup: "./assets/mockups/qabs.jpg",
      colors: ["#2a1b2f", "#99A6F9", "#A28659", "#333739"],
      desc: "A daily quotes app built with Flutter, featuring motivational and thoughtful quotes categorized by topic. Users can save favorites, share quotes on social media, and receive daily notifications — with Light/Dark UI and GetX.",
      stack: ["Flutter", "GetX", "Dio", "Offline-Friendly", "Light & Dark Theme", "Daily Notifications"],
    },
    {
      id: "shop",
      num: "06",
      name: "Shop App",
      shortTag: "E-Commerce · GetX",
      categoryKey: "commerce",
      categoryLabel: "E-COMMERCE · FLUTTER + GETX",
      archTag: "GETX · PAYMENTS · PUSH ALERTS",
      accent: "#6CD4B0",
      glow: "rgba(108, 212, 176, 0.28)",
      logo: "./assets/mockups/shop.jpg",
      logoBg: "#FFFFFF",
      mockup: "./assets/mockups/shop.jpg",
      colors: ["#1B365D", "#D4AF37", "#FFFFFF", "#0F172A"],
      desc: "A fully-featured e-commerce app built with Flutter allowing users to browse products, run advanced searches, manage favorites and carts, and complete purchases securely with payment gateway integration, auth, and order tracking.",
      stack: ["Flutter", "GetX", "Payment Gateway", "User Auth", "Push Notifications", "Favorites"],
    },
    {
      id: "food",
      num: "07",
      name: "Food Delivery App",
      shortTag: "Delivery · Lato UI",
      categoryKey: "commerce",
      categoryLabel: "FOOD ORDERING & DELIVERY · LATO UI",
      archTag: "GETX · LOCATION MAP · PAYMENT",
      accent: "#89dad0",
      glow: "rgba(137, 218, 208, 0.30)",
      logo: "./assets/apps/food_logo1.png",
      logoBg: "#FFFFFF",
      mockup: "./assets/mockups/food.jpg",
      colors: ["#89dad0", "#ffd28d", "#fcab88", "#332d2b"],
      desc: "A food delivery app built with Flutter offering smooth meal ordering from local restaurants. Features menu browsing, cart management, real-time order tracking, location-based services, integrated payment gateways, GetX, and dark mode.",
      stack: ["Flutter", "GetX", "Location Services", "Payment Gateways", "Dark Mode", "Lato Typography"],
    },
    {
      id: "beeaty",
      num: "08",
      name: "Beeaty / PAEEP (بيئتي)",
      shortTag: "Charity · BLoC + Stripe",
      categoryKey: "services",
      categoryLabel: "CHARITY & ENVIRONMENT · PALESTINE (PAEEP)",
      archTag: "BLOC / CUBIT · AR/EN L10N · STRIPE",
      accent: "#60A5FA",
      glow: "rgba(37, 99, 235, 0.28)",
      logo: "./assets/apps/beeaty_logo.png",
      logoBg: "#1E3A8A",
      mockup: "./assets/mockups/beeaty.jpg",
      colors: ["#2196F3", "#8EC63F", "#F5B800", "#FFFFFF"],
      desc: "Official app for Palestine Association for Educational & Environmental Protection (جمعية فلسطين التربوية لحماية البيئة). Built with BLoC/Cubit and AR/EN localization: features news carousels, environmental programs, online donations (Stripe/Visa/Mastercard), volunteering, and partners.",
      stack: ["Flutter", "BLoC / Cubit", "AR & EN l10n", "Stripe / Visa", "Programs & News", "Volunteer & Jobs"],
    },
    {
      id: "news",
      num: "09",
      name: "News App",
      shortTag: "Media · BLoC / Dio",
      categoryKey: "media",
      categoryLabel: "MEDIA & NEWS API · LIGHT & DARK",
      archTag: "CUBIT · DIO · WEBVIEW",
      accent: "#E07A5F",
      glow: "rgba(200, 100, 70, 0.28)",
      logo: "./assets/apps/news_icon.png",
      logoBg: "#FFFFFF",
      mockup: "./assets/mockups/news.jpg",
      colors: ["#FFFFFF", "#1E1E1E", "#C86446", "#333739"],
      desc: "A full-featured news app built with Flutter offering local and global coverage across politics, business, technology, and sports. Includes categorized feeds, real-time notifications, offline reading support, bookmarks, WebView reader, and dark mode.",
      stack: ["Flutter", "BLoC / Cubit", "Dio REST API", "Offline Reading", "Bookmarks", "Dark Mode"],
    },
    {
      id: "coinz",
      num: "10",
      name: "Coinz App",
      shortTag: "Crypto · SliverTable",
      categoryKey: "media",
      categoryLabel: "FINTECH & CRYPTO · BLOC / CUBIT",
      archTag: "CUBIT · SLIVER TABLE · TRIGGERS",
      accent: "#9B81EC",
      glow: "rgba(155, 129, 236, 0.30)",
      logo: "./assets/apps/coinz_splash.svg",
      logoBg: "#1E1B4B",
      mockup: "./assets/mockups/coinz.jpg",
      colors: ["#9B81EC", "#FB79B4", "#FFA500", "#02DFB6"],
      desc: "A cryptocurrency tracker app built with Flutter providing real-time price updates and news for over 100 digital currencies. Features live market data, SliverTable pricing, interactive charts, favorite coins, price alerts, and light/dark themes.",
      stack: ["Flutter", "BLoC / Cubit", "100+ Cryptocurrencies", "SliverTable", "Price Alerts", "Light & Dark Theme"],
    },
  ];

  let activeAppId = APPS[0].id;
  let activeFilter = "all";

  const appDock = document.getElementById("appDock");
  const mockupGalleryGrid = document.getElementById("mockupGalleryGrid");
  const showcaseMediaStage = document.getElementById("showcaseMediaStage");
  const showcaseMediaLabel = document.getElementById("showcaseMediaLabel");
  const openLightboxBtn = document.getElementById("openLightboxBtn");

  function getActiveApp() {
    return APPS.find((a) => a.id === activeAppId) || APPS[0];
  }

  function renderStudio() {
    const app = getActiveApp();

    document.documentElement.style.setProperty("--app-accent", app.accent);
    document.documentElement.style.setProperty("--app-glow", app.glow);

    document.getElementById("stageIndexPill").textContent = `${app.num} / 10`;
    document.getElementById("stageCategory").textContent = app.categoryLabel;
    document.getElementById("stageTitle").textContent = app.name;
    document.getElementById("stageDesc").textContent = app.desc;
    document.getElementById("stageStack").innerHTML = app.stack.map((t) => `<li>${t}</li>`).join("");
    document.getElementById("stageArchTag").textContent = app.archTag;

    const logoTile = document.getElementById("brandLogoTile");
    const logoImg = document.getElementById("brandLogoImg");
    if (logoTile && logoImg) {
      logoTile.style.background = app.logoBg;
      logoImg.src = app.mockup && app.id === "shop" ? app.mockup : app.logo;
      logoImg.alt = `${app.name} official logo`;
    }

    const swatchGrid = document.getElementById("swatchGrid");
    if (swatchGrid) {
      swatchGrid.innerHTML = app.colors
        .map(
          (hex) => `
        <span class="swatch-chip">
          <span class="swatch-dot" style="background:${hex};"></span>
          <span>${hex}</span>
        </span>
      `
        )
        .join("");
    }

    // Right Visual Stage: Real Mockup OR Official Logo Card
    if (showcaseMediaStage && showcaseMediaLabel && openLightboxBtn) {
      if (app.mockup) {
        showcaseMediaLabel.textContent = "ORIGINAL APP MOCKUP";
        openLightboxBtn.hidden = false;
        showcaseMediaStage.className = "showcase-media-stage is-mockup";
        showcaseMediaStage.style.background = "#090d16";
        showcaseMediaStage.innerHTML = `<img src="${app.mockup}" alt="${app.name} mockup" />`;
        showcaseMediaStage.onclick = () => openLightbox(app.mockup, `${app.num} · ${app.name} — App Mockup`);
      } else {
        showcaseMediaLabel.textContent = "OFFICIAL APPLICATION LOGO";
        openLightboxBtn.hidden = false;
        showcaseMediaStage.className = "showcase-media-stage is-logo-only";
        showcaseMediaStage.style.background = app.logoBg;
        showcaseMediaStage.innerHTML = `
          <div class="showcase-logo-wrap">
            <img src="${app.logo}" alt="${app.name} official logo" />
            <span class="showcase-logo-caption">${app.name} · Official Brand Identity</span>
          </div>
        `;
        showcaseMediaStage.onclick = () => openLightbox(app.logo, `${app.num} · ${app.name} — Official Logo`);
      }
    }

    const filtered = APPS.filter((a) => activeFilter === "all" || a.categoryKey === activeFilter);

    if (appDock) {
      appDock.innerHTML = filtered
        .map(
          (a) => `
        <button type="button" class="app-dock-btn" role="tab" aria-selected="${a.id === activeAppId}" data-appid="${a.id}">
          <div class="dock-top">
            <span>${a.num}</span>
            <span class="dock-dot" style="background:${a.accent}; box-shadow:0 0 10px ${a.accent};"></span>
          </div>
          <span class="dock-name">${a.name}</span>
          <span class="dock-tag">${a.shortTag}</span>
        </button>
      `
        )
        .join("");

      appDock.querySelectorAll(".app-dock-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeAppId = btn.dataset.appid;
          renderStudio();
        });
      });
    }

    if (mockupGalleryGrid) {
      mockupGalleryGrid.innerHTML = filtered
        .map((a) => {
          const hasMockup = Boolean(a.mockup);
          const imgSrc = hasMockup ? a.mockup : a.logo;
          return `
        <button type="button" class="gallery-card ${a.id === activeAppId ? "is-selected" : ""}" data-appid="${a.id}">
          <div class="gallery-thumb-stage ${hasMockup ? "is-mockup" : "is-logo-only"}" style="background:${hasMockup ? "#0c101b" : a.logoBg};">
            <img src="${imgSrc}" alt="${a.name}" loading="lazy" />
          </div>
          <div class="gallery-card-title">${a.num}. ${a.name}</div>
          <div class="gallery-card-sub">${a.shortTag}</div>
        </button>
      `;
        })
        .join("");

      mockupGalleryGrid.querySelectorAll(".gallery-card").forEach((card) => {
        card.addEventListener("click", () => {
          activeAppId = card.dataset.appid;
          renderStudio();
          document.getElementById("studioStage")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });
    }
  }

  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const filtered = APPS.filter((a) => activeFilter === "all" || a.categoryKey === activeFilter);
      if (filtered.length && !filtered.some((a) => a.id === activeAppId)) {
        activeAppId = filtered[0].id;
      }
      renderStudio();
    });
  });

  // --------------------------------------------------------------------------
  // 2. Lightbox Modal
  // --------------------------------------------------------------------------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg || !lightboxTitle) return;
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightbox.hidden = false;
  }

  openLightboxBtn?.addEventListener("click", () => {
    const app = getActiveApp();
    openLightbox(app.mockup || app.logo, `${app.num} · ${app.name}`);
  });

  lightboxClose?.addEventListener("click", () => {
    if (lightbox) lightbox.hidden = true;
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      lightbox.hidden = true;
    }
  });

  // --------------------------------------------------------------------------
  // 3. AI Assistant Pipeline (Featuring AFAQ Spec-Driven Architecture)
  // --------------------------------------------------------------------------
  const PIPELINE = [
    {
      kickerAi: "STAGE 01 · AI ASSISTANT SPEC ARCHITECTURE (AFAQ)",
      kickerTrad: "STAGE 01 · MANUAL BASELINE",
      title: "From Product Idea to Structured Implementation Specs",
      descAi: "As demonstrated in AFAQ (أفق — 'There’s more to discover'), I author detailed incremental specifications with an AI Assistant defining user loops, Laravel Sanctum APIs, and replaceable AIServiceInterface boundaries before writing code.",
      descTrad: "Manual discovery notes, hand-drafted folder trees, and sequential screen-by-screen planning before prototyping begins.",
      file: "AFAQ_CLAUDE_IMPLEMENTATION_SPEC.md",
      codeAi: `// AFAQ — Bilingual Discovery Platform Architected with AI Assistant\nFlutter Mobile ──▶ Laravel Sanctum REST API ──▶ AIServiceInterface\n• Core loop: Discover → Interact → Personalize → Build Journey\n• Incremental phased delivery with static analysis per phase`,
      codeTrad: `// Sequential manual folder setup without structured spec\nlib/screens/home_screen.dart`,
    },
    {
      kickerAi: "STAGE 02 · AI-ASSISTED FLUTTER UI & STATE",
      kickerTrad: "STAGE 02 · MANUAL UI IMPLEMENTATION",
      title: "Responsive Android & iOS Screens with Light/Dark Themes",
      descAi: "Using an AI Assistant for rapid widget scaffolding paired with strict AppColor tokens lets me build bilingual Arabic/English interfaces, light/dark modes (Qabs, Coinz, News), and GetX / BLoC controllers fast.",
      descTrad: "Writing repetitive boilerplate widgets, state models, and theme overrides manually per screen.",
      file: "app_theme.dart",
      codeAi: `class OrderController extends GetxController {\n  final status = Rx<OrderState>(OrderState.loading);\n  Future<void> trackOrder(String id) => _repo.stream(id);\n}\n// ✓ Instant Light/Dark tokens · Smooth 60fps UI`,
      codeTrad: `// Manual state wiring across widgets\nsetState(() { isLoading = true; });`,
    },
    {
      kickerAi: "STAGE 03 · FULL-STACK & PAYMENT WIRING",
      kickerTrad: "STAGE 03 · SEQUENTIAL INTEGRATION",
      title: "Connecting Laravel, Filament, Firebase & Payments",
      descAi: "Generating typed Dart models with an AI Assistant directly from Laravel & Filament API schemas eliminates integration friction across URWAY, Apple Pay, Stripe, Google Maps, and FCM notifications.",
      descTrad: "Hand-mapping JSON responses, manual debugging of mismatched field types, and slower backend/mobile sync.",
      file: "nara_api_sync.dart",
      codeAi: `Flutter (GetX) ◀── Typed REST Models ──▶ Laravel API\n      │                                       │\n Firebase FCM                      Filament Admin Panel\n// ✓ NARA Wear, Azeema & Istasheer synced end-to-end`,
      codeTrad: `// Hand-written JSON parsing per endpoint\nfinal total = json['total'] ?? 0;`,
    },
    {
      kickerAi: "STAGE 04 · OPTIMIZATION & RELEASE",
      kickerTrad: "STAGE 04 · MANUAL QA PASS",
      title: "Memory Profiling, Offline Caching & Store Polish",
      descAi: "AI-assisted code review spots controller leaks and rebuild bottlenecks early, leaving more time for real-device tuning, offline caching, and smooth user polish.",
      descTrad: "Late-stage bug hunting across controllers and memory leaks right before release.",
      file: "release_checklist.txt",
      codeAi: `[PASS] GetX / Cubit disposal & memory tuned\n[PASS] Offline fallback & localization (AR / EN)\n[PASS] Android & iOS responsive + dark mode QA\n// ✓ Production-ready delivery at high velocity`,
      codeTrad: `[PENDING] Manual regression checks across screens`,
    },
  ];

  let activePStage = 0;
  let activeVel = "ai";

  function renderPipeline() {
    const item = PIPELINE[activePStage];
    if (!item) return;
    const isAi = activeVel === "ai";
    document.getElementById("pKicker").textContent = isAi ? item.kickerAi : item.kickerTrad;
    document.getElementById("pTitle").textContent = item.title;
    document.getElementById("pDesc").textContent = isAi ? item.descAi : item.descTrad;
    document.getElementById("pFileLabel").textContent = item.file;
    document.getElementById("pCode").textContent = isAi ? item.codeAi : item.codeTrad;
  }

  document.querySelectorAll(".pipeline-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activePStage = Number(tab.dataset.pstage);
      document.querySelectorAll(".pipeline-tab").forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      renderPipeline();
    });
  });

  document.querySelectorAll(".vel-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeVel = btn.dataset.vel;
      document.querySelectorAll(".vel-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderPipeline();
    });
  });

  // --------------------------------------------------------------------------
  // 4. Portrait 3D Tilt, Spotlight Cards, Scroll Reveal, Mobile Nav & Copy
  // --------------------------------------------------------------------------
  const portraitCard = document.getElementById("portraitCard");
  if (portraitCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    portraitCard.addEventListener("mousemove", (e) => {
      const rect = portraitCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      portraitCard.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    portraitCard.addEventListener("mouseleave", () => {
      portraitCard.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNav = document.getElementById("primaryNav");
  if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileMenuBtn.textContent = isOpen ? "CLOSE" : "MENU";
    });
    primaryNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.textContent = "MENU";
      });
    });
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const orig = btn.textContent;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.getAttribute("data-copy"));
        btn.textContent = "Copied ✓";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      } catch {
        btn.textContent = btn.getAttribute("data-copy");
      }
    });
  });

  renderStudio();
  renderPipeline();
})();
