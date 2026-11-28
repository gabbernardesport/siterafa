/* ==========================================================================
   KAH–CHOL · INTERACTIVE PORTFOLIO ENGINE (RAFA SD)
   - Exact 7-Circle Converging Kah-Chol Logo Opening
   - 04 RECOGNITION Minimalist Services & Projects Sheet
   - Velocity-Reactive Kinetic Ribbon Marquee
   - Scroll-Driven Passing Liquid Glass Cards over Monumental Typography
   - Smart Niche + Services -> Pre-Saved WhatsApp & Email Message
   ========================================================================== */

(() => {
  "use strict";

  const CONTACT_CONFIG = {
    whatsappPhone: "5534984432956",
    email: "kahcholdesign@gmail.com",
  };

  const SERVICES = {
    branding: { name: "Identidade Visual & Branding" },
    social: { name: "Design para Redes Sociais" },
    video: { name: "Edição & Produção de Vídeo" },
    motion: { name: "Motion Design" },
    eventos: { name: "Design para Eventos" },
    criativos: { name: "Criativos Publicitários" },
  };

  const PROJECTS = [
    {
      id: "branding",
      code: "KC-01",
      service: "branding",
      label: "Identidade Visual & Branding",
      serviceShort: "IDENTIDADE VISUAL & BRANDING",
      accent: "#193BFF",
      image: "assets/proj-branding.webp",
      title: "Aura Atelier · Sistema de Marca",
      eta: "05 DIAS",
      shortBenefit: "POSICIONAMENTO DE GRIFE · ELEVA VALOR PERCEBIDO E TICKET MÉDIO",
      benefit:
        "Tirou a marca da guerra de preço com direção visual de alto padrão, aumentando a confiança imediata no primeiro contato.",
      deliverables: ["Logotipo & Símbolo", "Tipografia & Cores", "Manual de Marca", "Arquivos Abertos"],
    },
    {
      id: "social",
      code: "KC-02",
      service: "social",
      label: "Design para Redes Sociais",
      serviceShort: "DESIGN PARA REDES SOCIAIS",
      accent: "#193BFF",
      image: "assets/proj-social.webp",
      title: "Velvet · Direção de Feed & Carrosséis",
      eta: "36 HORAS",
      shortBenefit: "+310% SALVAMENTOS · TRANSFORMA O PERFIL EM VITRINE DE DESEJO",
      benefit:
        "Narrativa visual coesa para educar o cliente, construir autoridade diária e gerar pedidos de orçamento direto na DM.",
      deliverables: ["Carrosséis Editoriais", "Sequência Stories", "Direção de Feed", "Templates Editáveis"],
    },
    {
      id: "video",
      code: "KC-03",
      service: "video",
      label: "Edição & Produção de Vídeo",
      serviceShort: "EDIÇÃO & PRODUÇÃO DE VÍDEO",
      accent: "#193BFF",
      image: "assets/proj-video.webp",
      title: "Campanha Comercial · Edição & Color Grading",
      eta: "48 HORAS",
      shortBenefit: "RITMO CINEMATOGRÁFICO · SEGURA ATENÇÃO DO PRIMEIRO AO ÚLTIMO SEGUNDO",
      benefit:
        "Corte dinâmico, color grading de estúdio e sound design desenhados para elevar a percepção da sua marca em Reels, YouTube e anúncios.",
      deliverables: ["Edição Dinâmica", "Color Grading", "Sound Design", "Formatos 9:16 & 16:9"],
    },
    {
      id: "motion",
      code: "KC-04",
      service: "motion",
      label: "Motion Design",
      serviceShort: "MOTION DESIGN",
      accent: "#193BFF",
      image: "assets/proj-motion.webp",
      title: "Lançamento Produto · Showreel Cinético",
      eta: "48 HORAS",
      shortBenefit: "RETENÇÃO NOS 3 PRIMEIROS SEGUNDOS · 2.1X MAIS ATENÇÃO ATÉ O CTA",
      benefit:
        "Tipografia cinética, animações de marca e ritmo visual sincronizado que travam o scroll no feed e conduzem direto para a oferta.",
      deliverables: ["Animação de Logo", "Motion para Reels", "Tipografia Cinética", "Sound Design"],
    },
    {
      id: "eventos",
      code: "KC-05",
      service: "eventos",
      label: "Design para Eventos",
      serviceShort: "DESIGN PARA EVENTOS",
      accent: "#193BFF",
      image: "assets/proj-eventos.webp",
      title: "Summit & Experiências · Identidade de Palco",
      eta: "04 DIAS",
      shortBenefit: "PRESENÇA MEMORÁVEL · DO TELÃO DE LED AO CRACHÁ VIP E DIVULGAÇÃO",
      benefit:
        "Comunicação visual completa para eventos presenciais e online — telões, credenciais, cenografia gráfica e peças de venda de ingressos.",
      deliverables: ["Key Visual do Evento", "Telões & LED", "Credenciais & Kits", "Peças de Divulgação"],
    },
    {
      id: "criativos",
      code: "KC-06",
      service: "criativos",
      label: "Criativos Publicitários",
      serviceShort: "CRIATIVOS PUBLICITÁRIOS · < 1H",
      accent: "#193BFF",
      image: "assets/proj-criativos.webp",
      title: "Oferta Relâmpago · Pack Tráfego Pago",
      eta: "MENOS DE 1H",
      shortBenefit: "VELOCIDADE REAL · CAMPANHA NO AR NO MESMO TURNO COM ALTO CTR",
      benefit:
        "Criativos com leitura em 1.5s entregues em menos de 1 hora para não perder o timing da oferta no Meta Ads e escalar cliques.",
      deliverables: ["Feed 4:5", "Stories 9:16", "Variações de Hook", "Hierarquia de Conversão"],
    },
  ];

  const TESTIMONIALS = [
    {
      headline: "Entregue antes<br />do Prazo",
      body: "Não acreditei quando vi que já estava pronto, antes do prazo e melhor que imaginei!",
      avatar: "R",
      name: "Rogério",
      role: "Criativo entregue em menos de 1h",
    },
    {
      headline: "Subiu o nível<br />da minha Marca",
      body: "Minha marca parecia amadora perto do que eu entregava. Depois da nova identidade visual, os clientes pararam de questionar meu preço.",
      avatar: "M",
      name: "Matheus",
      role: "Identidade Visual & Branding completo",
    },
    {
      headline: "Atendimento em<br />Qualquer Hora",
      body: "Precisei salvar uma campanha de última hora à noite e o Rafa resolveu tudo rápido, com uma estética impecável que já deu retorno no mesmo dia.",
      avatar: "M",
      name: "Michele",
      role: "Pack de Campanha & Social Media urgente",
    },
  ];

  const state = {
    niche: "",
    selectedServices: new Set(["branding"]),
    focusedProjectId: "branding",
    selectedProjectTitle: "",
    activeTestimonial: 0,
  };

  try {
    const savedNiche = localStorage.getItem("kahchol_niche");
    if (savedNiche) state.niche = savedNiche;
  } catch (_) {}

  // DOM Elements
  const preloader = document.getElementById("preloader");
  const preloaderFill = document.getElementById("preloaderFill");
  const preloaderPct = document.getElementById("preloaderPct");
  const topbar = document.getElementById("topbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const cursorGlow = document.getElementById("cursorGlow");
  const heroEmblem = document.getElementById("heroEmblem");

  const nicheInput = document.getElementById("nicheInput");
  const nicheClear = document.getElementById("nicheClear");
  const nicheStatus = document.getElementById("nicheStatus");
  const nicheChips = document.querySelectorAll(".niche-chip");
  const topNicheBadge = document.getElementById("topNicheBadge");

  const solutionsSubtitle = document.getElementById("solutionsSubtitle");
  const projectsLedger = document.getElementById("projectsLedger");

  // Liquid Glass Spinning Project Popup Modal Elements
  const projectModal = document.getElementById("projectModal");
  const projectModalBackdrop = document.getElementById("projectModalBackdrop");
  const projectModalDialog = document.getElementById("projectModalDialog");
  const projectModalClose = document.getElementById("projectModalClose");
  const modalImage = document.getElementById("modalImage");
  const modalCode = document.getElementById("modalCode");
  const modalEta = document.getElementById("modalEta");
  const modalService = document.getElementById("modalService");
  const modalTitle = document.getElementById("modalTitle");
  const modalShort = document.getElementById("modalShort");
  const modalBenefit = document.getElementById("modalBenefit");
  const modalDeliverables = document.getElementById("modalDeliverables");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

  // Scroll-Driven Bidirectional Stats Elements
  const statsCapsule = document.getElementById("statsCapsule");
  const statYears = document.getElementById("statYears");
  const statSpeed = document.getElementById("statSpeed");
  const statServices = document.getElementById("statServices");
  const statAnytime = document.getElementById("statAnytime");

  // Kinetic Ribbon & Passing Glass Cards Elements
  const kineticTrack = document.getElementById("kineticTrack");
  const kineticGroupA = document.getElementById("kineticGroupA");
  const ribbonNicheNodes = document.querySelectorAll("[data-ribbon-niche]");

  const glassParade = document.querySelector(".glass-parade");
  const paradeBackdrop = document.getElementById("paradeBackdrop");
  const paradeGiant3d = document.getElementById("paradeGiant3d");
  const paradeNicheKicker = document.getElementById("paradeNicheKicker");
  const paradeProgressBar = document.getElementById("paradeProgressBar");
  const paradeCounter = document.getElementById("paradeCounter");
  const paradeCards = Array.from(document.querySelectorAll("[data-parade-card]"));

  // Feedbacks & CTA
  const feedbacksMain = document.querySelector(".feedbacks__main");
  const feedbackHeadlineText = document.getElementById("feedbackHeadlineText");
  const feedbackBody = document.getElementById("feedbackBody");
  const feedbackAvatar = document.getElementById("feedbackAvatar");
  const feedbackName = document.getElementById("feedbackName");
  const feedbackRole = document.getElementById("feedbackRole");
  const feedbackTabs = document.querySelectorAll(".feedback-tab");

  const ctaDynamicTitle = document.getElementById("ctaDynamicTitle");
  const topWhatsappBtn = document.getElementById("topWhatsappBtn");
  const mainWhatsappBtn = document.getElementById("mainWhatsappBtn");
  const mainEmailBtn = document.getElementById("mainEmailBtn");
  const liveMessagePreview = document.getElementById("liveMessagePreview");
  const liveMessageChips = document.getElementById("liveMessageChips");
  const copyMsgBtn = document.getElementById("copyMsgBtn");
  const liveClock = document.getElementById("liveClock");

  /* ========================================================================
     1. OPENING PRELOADER (MOWA-INSPIRED RISING LETTERS + LIVE COUNTER)
     ======================================================================== */
  function finishIntro() {
    preloader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get("skipIntro") === "1") {
    finishIntro();
  } else {
    setTimeout(() => preloader.classList.add("stage-ignite"), 80);
    setTimeout(() => preloader.classList.add("stage-bloom"), 560);

    const loadStart = performance.now();
    const loadDuration = 1850;
    function tickLoader(now) {
      const p = Math.min(1, (now - loadStart) / loadDuration);
      const eased = 1 - Math.pow(1 - p, 2.6);
      const pct = Math.round(eased * 100);
      if (preloaderFill) preloaderFill.style.width = `${pct}%`;
      if (preloaderPct) preloaderPct.textContent = `${String(pct).padStart(2, "0")}%`;
      if (p < 1) {
        requestAnimationFrame(tickLoader);
      } else {
        setTimeout(() => preloader.classList.add("stage-exit"), 180);
        setTimeout(finishIntro, 760);
      }
    }
    requestAnimationFrame(tickLoader);
  }

  function pulseHeroEmblem() {
    heroEmblem.classList.add("is-pulsing");
    setTimeout(() => heroEmblem.classList.remove("is-pulsing"), 720);
  }
  heroEmblem.addEventListener("click", pulseHeroEmblem);
  heroEmblem.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pulseHeroEmblem();
    }
  });

  /* ========================================================================
     2. NICHE + SERVICES -> SMART SAVED MESSAGE
     ======================================================================== */
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[ch];
    });
  }

  function buildContactMessage() {
    const cleanNiche = state.niche.trim();
    const serviceNames = Array.from(state.selectedServices)
      .map((k) => SERVICES[k]?.name)
      .filter(Boolean);

    let msg = "Olá Rafa! Vim pelo portfólio da Kah–Chol.";
    if (cleanNiche) {
      msg += ` Meu nicho é *${cleanNiche}*.`;
    }
    if (serviceNames.length > 0) {
      msg += ` Tenho interesse em: ${serviceNames.join(" + ")}.`;
    }
    if (state.selectedProjectTitle) {
      msg += ` Gostei da referência "${state.selectedProjectTitle}".`;
    }
    msg += " Podemos conversar sobre uma ideia?";
    return msg;
  }

  function syncContactUI() {
    const cleanNiche = state.niche.trim();
    const msg = buildContactMessage();
    const plainMsg = msg.replace(/\*/g, "");

    const waUrl = `https://wa.me/${CONTACT_CONFIG.whatsappPhone}?text=${encodeURIComponent(msg)}`;
    const subject = cleanNiche
      ? `Projeto Kah–Chol · Nicho: ${cleanNiche}`
      : "Novo Projeto · Portfólio Kah–Chol";
    const mailUrl = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainMsg)}`;

    topWhatsappBtn.href = waUrl;
    mainWhatsappBtn.href = waUrl;
    mainEmailBtn.href = mailUrl;

    nicheClear.hidden = cleanNiche.length === 0;
    nicheChips.forEach((chip) => {
      chip.classList.toggle(
        "is-selected",
        chip.dataset.niche.toLowerCase() === cleanNiche.toLowerCase()
      );
    });

    if (cleanNiche) {
      nicheStatus.innerHTML = `<span class="niche-feedback__saved">Nicho "${escapeHtml(cleanNiche)}" salvo na sua mensagem</span>`;
      topNicheBadge.hidden = false;
      topNicheBadge.textContent = cleanNiche;

      solutionsSubtitle.innerHTML = `Soluções sob medida para <strong>${escapeHtml(cleanNiche)}</strong> — clique em um serviço para abrir o preview do projeto.`;
      ctaDynamicTitle.innerHTML = `Tem uma ideia para <span style="white-space:nowrap"><span class="cta-niche-highlight">${escapeHtml(cleanNiche)}</span>?</span><br />Vamos transformá&#8209;la<br />em algo extraordinário.`;
      ribbonNicheNodes.forEach((node) => {
        node.textContent = `FEITO PARA ${cleanNiche.toUpperCase()}`;
      });
      if (paradeNicheKicker) {
        paradeNicheKicker.textContent = `DIREÇÃO CRIATIVA PARA ${cleanNiche.toUpperCase()} · VELOCIDADE REAL`;
      }
    } else {
      nicheStatus.innerHTML = `<span class="niche-feedback__hint">Salvo automaticamente para sua mensagem.</span>`;
      topNicheBadge.hidden = true;
      solutionsSubtitle.textContent =
        "Clique em um serviço para ver um projeto exemplo, benefício e prazo de entrega.";
      ctaDynamicTitle.innerHTML =
        "Tem uma ideia?<br />Vamos transformá&#8209;la<br />em algo extraordinário.";
      ribbonNicheNodes.forEach((node) => {
        node.textContent = "DIREÇÃO AUTORAL";
      });
      if (paradeNicheKicker) {
        paradeNicheKicker.textContent = "ESTÉTICA DE ESTÚDIO · VELOCIDADE REAL";
      }
    }

    liveMessagePreview.textContent = plainMsg;

    const chips = [];
    if (cleanNiche) chips.push(`Nicho: ${cleanNiche}`);
    Array.from(state.selectedServices).forEach((key) => {
      if (SERVICES[key]) chips.push(SERVICES[key].name);
    });
    if (state.selectedProjectTitle) {
      chips.push(`Ref: ${state.selectedProjectTitle}`);
    }
    liveMessageChips.innerHTML = chips.map((c) => `<span>${escapeHtml(c)}</span>`).join("");
  }

  function setNiche(value) {
    state.niche = value;
    if (nicheInput.value !== value) nicheInput.value = value;
    try {
      if (value.trim()) localStorage.setItem("kahchol_niche", value.trim());
      else localStorage.removeItem("kahchol_niche");
    } catch (_) {}
    syncContactUI();
  }

  if (state.niche) nicheInput.value = state.niche;
  nicheInput.addEventListener("input", (e) => setNiche(e.target.value));
  nicheClear.addEventListener("click", () => {
    setNiche("");
    nicheInput.focus();
  });
  nicheChips.forEach((chip) => {
    chip.addEventListener("click", () => setNiche(chip.dataset.niche || ""));
  });

  copyMsgBtn.addEventListener("click", async () => {
    const text = buildContactMessage().replace(/\*/g, "");
    try {
      await navigator.clipboard.writeText(text);
      copyMsgBtn.textContent = "✓ Copiado!";
      setTimeout(() => {
        copyMsgBtn.textContent = "Copiar texto";
      }, 1800);
    } catch (_) {}
  });

  /* ========================================================================
     3. BORDERLESS COLOR-HOVER PROJECT LIST + SPINNING LIQUID GLASS POPUP
     ======================================================================== */
  let modalCloseTimer = null;

  function openProjectModal(project) {
    if (!project || !projectModal) return;
    clearTimeout(modalCloseTimer);

    state.focusedProjectId = project.id;
    state.selectedServices.add(project.service);
    state.selectedProjectTitle = project.title;
    renderSolutionsLedger();

    projectModalDialog.style.setProperty("--modal-accent", project.accent || "#193BFF");
    modalImage.src = project.image;
    modalImage.alt = `Exemplo visual · ${project.title}`;
    modalCode.textContent = `REF · ${project.code}`;
    modalEta.textContent = `ENTREGA · ${project.eta}`;
    modalService.textContent = project.serviceShort;
    modalTitle.textContent = project.title;
    modalShort.textContent = project.shortBenefit;
    modalBenefit.textContent = project.benefit;
    modalDeliverables.innerHTML = project.deliverables
      .map((d) => `<span>${escapeHtml(d)}</span>`)
      .join("");

    const msg = buildContactMessage();
    modalWhatsappBtn.href = `https://wa.me/${CONTACT_CONFIG.whatsappPhone}?text=${encodeURIComponent(msg)}`;

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    // Double rAF guarantees the spin+grow transition plays smoothly from initial transform
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        projectModal.classList.add("is-open");
      });
    });
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.classList.remove("is-open");
    document.body.style.overflow = "";
    modalCloseTimer = setTimeout(() => {
      projectModal.hidden = true;
    }, 380);
  }

  if (projectModalClose) projectModalClose.addEventListener("click", closeProjectModal);
  if (projectModalBackdrop) projectModalBackdrop.addEventListener("click", closeProjectModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  function renderSolutionsLedger() {
    if (!projectsLedger) return;

    projectsLedger.innerHTML = PROJECTS.map((proj) => {
      return `
        <li class="service-type-item">
          <button
            type="button"
            class="service-type-btn"
            data-project-id="${proj.id}"
          >
            ${escapeHtml(proj.label)}
          </button>
        </li>
      `;
    }).join("");

    projectsLedger.querySelectorAll(".service-type-btn").forEach((btn) => {
      const proj = PROJECTS.find((p) => p.id === btn.dataset.projectId);
      btn.addEventListener("click", () => {
        btn.blur();
        openProjectModal(proj);
      });
    });

    syncContactUI();
  }

  /* ========================================================================
     3B. BIDIRECTIONAL SCROLL-DRIVEN GROWING & SHRINKING STATS NUMBERS
     Numbers grow UP as you scroll into view and shrink DOWN as they leave
     ======================================================================== */
  function updateScrollStats() {
    if (!statsCapsule) return;
    const rect = statsCapsule.getBoundingClientRect();
    const vh = window.innerHeight;
    const center = rect.top + rect.height / 2;

    // 0 at viewport edges -> ramps to 1 in the comfortable center reading band -> shrinks back to 0 when leaving
    let factor = 0;
    if (center >= vh * 0.32 && center <= vh * 0.68) {
      factor = 1;
    } else if (center > vh * 0.68) {
      // Entering from bottom: vh * 1.05 -> vh * 0.68
      factor = clamp01((vh * 1.05 - center) / (vh * 0.37));
    } else {
      // Leaving toward top: vh * 0.32 -> -vh * 0.05
      factor = clamp01((center + vh * 0.05) / (vh * 0.37));
    }

    const eased = 1 - Math.pow(1 - factor, 2.2);
    const scale = (0.86 + eased * 0.14).toFixed(3);
    const opacity = (0.38 + eased * 0.62).toFixed(3);

    if (statYears) {
      const years = Math.round(eased * 4);
      statYears.textContent = years === 1 ? "1 Ano" : `${years} Anos`;
      statYears.style.transform = `scale(${scale})`;
      statYears.style.opacity = opacity;
    }

    if (statSpeed) {
      if (eased >= 0.92) {
        statSpeed.textContent = "Menos de 1h";
      } else {
        const mins = Math.round(eased * 59);
        statSpeed.textContent = `${String(mins).padStart(2, "0")} min`;
      }
      statSpeed.style.transform = `scale(${scale})`;
      statSpeed.style.opacity = opacity;
    }

    if (statServices) {
      const services = Math.round(eased * 6);
      statServices.textContent = services === 1 ? "1 Serviço" : `${services} Serviços`;
      statServices.style.transform = `scale(${scale})`;
      statServices.style.opacity = opacity;
    }

    if (statAnytime) {
      if (eased >= 0.92) {
        statAnytime.textContent = "Qualquer hora";
      } else {
        const hrs = Math.round(eased * 24);
        statAnytime.textContent = `${String(hrs).padStart(2, "0")}h / 24h`;
      }
      statAnytime.style.transform = `scale(${scale})`;
      statAnytime.style.opacity = opacity;
    }
  }

  /* ========================================================================
     4. VELOCITY-REACTIVE KINETIC RIBBON & PASSING LIQUID GLASS CARDS
     ======================================================================== */
  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function clamp01(v) {
    return clamp(v, 0, 1);
  }

  // 4A. Continuous Scroll-Velocity Marquee Ribbon
  let ribbonOffset = 0;
  let ribbonVelocityBoost = 0;
  let ribbonDirection = 1;
  let lastScrollY = window.scrollY;
  let lastRibbonTs = performance.now();

  function animateRibbon(now) {
    const dt = Math.min(0.05, (now - lastRibbonTs) / 1000);
    lastRibbonTs = now;

    if (kineticTrack && kineticGroupA) {
      const groupWidth = kineticGroupA.offsetWidth;
      if (groupWidth > 0) {
        const baseSpeed = 58; // px/sec smooth studio glide
        const speed = (baseSpeed + Math.abs(ribbonVelocityBoost)) * ribbonDirection;
        ribbonOffset = (ribbonOffset + speed * dt) % groupWidth;
        if (ribbonOffset < 0) ribbonOffset += groupWidth;
        kineticTrack.style.transform = `translate3d(${(-ribbonOffset).toFixed(2)}px, 0, 0)`;
      }
    }

    ribbonVelocityBoost *= 0.91;
    if (Math.abs(ribbonVelocityBoost) < 0.2) ribbonVelocityBoost = 0;

    requestAnimationFrame(animateRibbon);
  }
  requestAnimationFrame(animateRibbon);

  // 4B. Sticky Passing Liquid Glass Cards over Giant Typography
  const PARADE_Y_OFFSETS = [-24, 34, -30, 32, -18];

  function updateGlassParade() {
    if (!glassParade || paradeCards.length === 0) return;

    // On mobile (< 680px), CSS switches to clean horizontal snap carousel
    if (window.innerWidth <= 680) return;

    const rect = glassParade.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const p = clamp01(-rect.top / scrollable);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Dynamic 3D Distortion Effect ("Efeito 3D") on monumental background typography
    if (paradeBackdrop) {
      const bgScale = 0.95 + p * 0.1;
      const bgDriftX = (0.5 - p) * 48;
      paradeBackdrop.style.transform = `translate3d(${bgDriftX.toFixed(1)}px, 0, 0) scale(${bgScale.toFixed(4)})`;
    }
    if (paradeGiant3d) {
      const rotX = 20 - p * 22; // tilts dynamically in 3D as you scroll
      const rotY = -14 + p * 28;
      const skewX = -8 + p * 16;
      paradeGiant3d.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) skewX(${skewX.toFixed(2)}deg)`;
    }

    // Horizontal train sweeping from right edge across center to left edge
    const spacing = Math.max(360, vw * 0.41);
    const startX = vw * 0.26;
    const endLeadX = -((paradeCards.length - 1) * spacing) - vw * 0.26;
    const leadX = startX + p * (endLeadX - startX);

    let closestIdx = 0;
    let closestDist = Infinity;

    paradeCards.forEach((card, idx) => {
      const x = leadX + idx * spacing;
      const norm = x / vw; // 0 = exact screen center
      const absDist = Math.abs(norm);

      if (absDist < closestDist) {
        closestDist = absDist;
        closestIdx = idx;
      }

      const baseY = (PARADE_Y_OFFSETS[idx % PARADE_Y_OFFSETS.length] || 0) * Math.min(1, vh / 820);
      const arcY = Math.sin(norm * Math.PI * 0.85) * 18;
      const y = baseY + arcY;
      const rot = clamp(norm * 8.5, -7.5, 7.5);
      const scale = clamp(1.03 - absDist * 0.14, 0.9, 1.03);
      const opacity = clamp(1.18 - absDist * 0.65, 0.15, 1);

      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(Math.round(30 - absDist * 10));
    });

    if (paradeProgressBar) {
      paradeProgressBar.style.width = `${(p * 100).toFixed(1)}%`;
    }
    if (paradeCounter) {
      paradeCounter.textContent = `${String(closestIdx + 1).padStart(2, "0")} / ${String(paradeCards.length).padStart(2, "0")}`;
    }
  }

  paradeCards.forEach((card) => {
    card.addEventListener("click", () => {
      const svc = card.dataset.paradeService;
      if (svc && SERVICES[svc]) {
        state.selectedServices.add(svc);
        renderSolutionsLedger();
      }
      const contactEl = document.getElementById("contato");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ========================================================================
     6. FEEDBACKS AUTO-ADVANCING TABS
     ======================================================================== */
  let testimonialTimer = null;

  function setTestimonial(index) {
    state.activeTestimonial = index;
    const item = TESTIMONIALS[index] || TESTIMONIALS[0];

    feedbackTabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.remove("is-active");
      void tab.offsetWidth;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    feedbacksMain.classList.add("is-switching");
    setTimeout(() => {
      feedbackHeadlineText.innerHTML = item.headline;
      feedbackBody.textContent = item.body;
      feedbackAvatar.textContent = item.avatar;
      feedbackName.textContent = item.name;
      feedbackRole.textContent = item.role;
      feedbacksMain.classList.remove("is-switching");
    }, 180);

    scheduleNextTestimonial();
  }

  function scheduleNextTestimonial() {
    clearTimeout(testimonialTimer);
    testimonialTimer = setTimeout(() => {
      setTestimonial((state.activeTestimonial + 1) % TESTIMONIALS.length);
    }, 6000);
  }

  feedbackTabs.forEach((tab) => {
    tab.addEventListener("click", () => setTestimonial(Number(tab.dataset.testimonial || 0)));
  });

  const feedbacksSection = document.getElementById("feedbacks");
  feedbacksSection.addEventListener("mouseenter", () => clearTimeout(testimonialTimer));
  feedbacksSection.addEventListener("mouseleave", scheduleNextTestimonial);

  /* ========================================================================
     7. POINTER TRACKING, SCROLL LOOP & REVEALS
     ======================================================================== */
  let pointerFrame = null;
  let lastPointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  window.addEventListener(
    "pointermove",
    (e) => {
      lastPointer.x = e.clientX;
      lastPointer.y = e.clientY;
      if (pointerFrame) return;

      pointerFrame = requestAnimationFrame(() => {
        pointerFrame = null;
        const { x, y } = lastPointer;

        cursorGlow.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        const nx = (x / window.innerWidth - 0.5) * 2;
        const ny = (y / window.innerHeight - 0.5) * 2;

        heroEmblem.querySelectorAll(".glass-disc").forEach((disc, idx) => {
          const depth = (idx + 1) * 1.1;
          disc.style.setProperty("--px", `${(nx * depth).toFixed(1)}px`);
          disc.style.setProperty("--py", `${(ny * depth).toFixed(1)}px`);
          disc.style.setProperty("--rim-shift", `${(nx * 14 + ny * 10).toFixed(1)}deg`);
        });

        document.querySelectorAll(".liquid-glass").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -80 || rect.top > window.innerHeight + 80) return;
          el.style.setProperty("--mx", `${(x - rect.left).toFixed(0)}px`);
          el.style.setProperty("--my", `${(y - rect.top).toFixed(0)}px`);
        });
      });
    },
    { passive: true }
  );

  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });

  let scrollFrame = null;
  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      if (Math.abs(deltaY) > 0.5) {
        ribbonDirection = deltaY >= 0 ? 1 : -1;
        ribbonVelocityBoost = clamp(Math.abs(deltaY) * 14, 0, 520);
      }

      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = null;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
        topbar.classList.toggle("is-scrolled", scrollTop > 40);
        if (feedbacksSection) {
          const fbRect = feedbacksSection.getBoundingClientRect();
          topbar.classList.toggle("is-on-light", fbRect.top <= 68 && fbRect.bottom > 68);
        }
        updateScrollStats();
        updateGlassParade();
      });
    },
    { passive: true }
  );

  window.addEventListener(
    "resize",
    () => {
      updateScrollStats();
      updateGlassParade();
    },
    { passive: true }
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

  function updateClock() {
    try {
      const formatted = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
      liveClock.textContent = `· ${formatted}`;
    } catch (_) {
      liveClock.textContent = "";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Initialize
  renderSolutionsLedger();
  updateScrollStats();
  updateGlassParade();
  scheduleNextTestimonial();
})();
