/* ==========================================================================
   VECTRA ROBOTICS — Ethena-Style Interactions
   Morphing Floating Nav, Split Carousel, Solution Finder & Pilot Modals
   ========================================================================== */

(() => {
  /* 1. Morphing Floating Capsule Navbar on Scroll */
  const navShell = document.getElementById("navShell");
  const menuToggle = document.getElementById("menuToggle");
  const navDrawer = document.getElementById("navDrawer");

  const updateNavOnScroll = () => {
    if (!navShell) return;
    navShell.classList.toggle("is-scrolled", window.scrollY > 90);
  };
  window.addEventListener("scroll", updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  if (menuToggle && navDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = !navDrawer.hidden;
      navDrawer.hidden = open;
      menuToggle.setAttribute("aria-expanded", String(!open));
    });
    navDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        navDrawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* 3. Interactive Split-Panel Fleet Showcase Carousel */
  const SLIDES = [
    {
      badge: "HUMANOID · FLAGSHIP",
      name: "Vectra H1",
      desc: "Full-scale bipedal humanoid with 44 degrees of freedom, tactile dexterous hands, and onboard VLA autonomy engineered for human-centric assembly and tote handling.",
      specs: [
        ["Payload", "25 kg"],
        ["Runtime", "6.5 hrs"],
        ["RaaS", "€2,950/mo"],
      ],
      img: "assets/ethena-h1.jpg",
      cta: "Reserve Vectra H1",
      selectVal: "Vectra H1 (Humanoid)",
    },
    {
      badge: "QUADRUPED · ALL-TERRAIN",
      name: "Vectra Q2",
      desc: "IP67 weather-sealed inspection quadruped built for autonomous industrial substations, stairs, thermal anomaly scanning, and 24/7 outdoor perimeter patrol.",
      specs: [
        ["Payload", "18 kg"],
        ["Protection", "IP67"],
        ["RaaS", "€1,650/mo"],
      ],
      img: "assets/ethena-q2.jpg",
      cta: "Reserve Vectra Q2",
      selectVal: "Vectra Q2 (Quadruped)",
    },
    {
      badge: "AMR · HEAVY LOGISTICS",
      name: "Vectra M4",
      desc: "Low-profile autonomous mobile robot with precision hydraulic lift, VDA 5050 fleet orchestration, and zero-infrastructure 3D SLAM for high-density warehouses.",
      specs: [
        ["Payload", "1,200 kg"],
        ["Runtime", "12 hrs"],
        ["RaaS", "€1,190/mo"],
      ],
      img: "assets/ethena-m4.jpg",
      cta: "Reserve Vectra M4",
      selectVal: "Vectra M4 (Logistics AMR)",
    },
  ];

  let slideIdx = 0;
  const catTabs = document.querySelectorAll(".cat-tab");
  const slideBadge = document.getElementById("slideBadge");
  const slideName = document.getElementById("slideName");
  const slideDesc = document.getElementById("slideDesc");
  const slideSpecs = document.getElementById("slideSpecs");
  const slideImg = document.getElementById("slideImg");
  const slideCta = document.getElementById("slideCta");
  const slideCounter = document.getElementById("slideCounter");
  const prevSlide = document.getElementById("prevSlide");
  const nextSlide = document.getElementById("nextSlide");
  const pilotSystemSelect = document.getElementById("pilotSystemSelect");

  function renderSlide(idx) {
    slideIdx = (idx + SLIDES.length) % SLIDES.length;
    const s = SLIDES[slideIdx];
    catTabs.forEach((t, i) => {
      t.classList.toggle("active", i === slideIdx);
      t.setAttribute("aria-selected", String(i === slideIdx));
    });
    slideBadge.textContent = s.badge;
    slideName.textContent = s.name;
    slideDesc.textContent = s.desc;
    slideSpecs.innerHTML = s.specs.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("");
    slideImg.src = s.img;
    slideImg.alt = `${s.name} dark studio render`;
    slideCta.textContent = s.cta;
    slideCounter.textContent = `0${slideIdx + 1} / 0${SLIDES.length}`;
  }

  catTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderSlide(Number(tab.dataset.slide)));
  });
  prevSlide?.addEventListener("click", () => renderSlide(slideIdx - 1));
  nextSlide?.addEventListener("click", () => renderSlide(slideIdx + 1));
  slideCta?.addEventListener("click", () => {
    if (pilotSystemSelect) pilotSystemSelect.value = SLIDES[slideIdx].selectVal;
    openModal(pilotModal);
  });

  /* 4. Modals (Solution Finder & Founding Pilot) */
  const finderModal = document.getElementById("finderModal");
  const pilotModal = document.getElementById("pilotModal");

  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    [finderModal, pilotModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-finder]").forEach((btn) =>
    btn.addEventListener("click", () => openModal(finderModal))
  );
  document.querySelectorAll("[data-open-pilot]").forEach((btn) =>
    btn.addEventListener("click", () => openModal(pilotModal))
  );
  document.querySelectorAll("[data-close-modal]").forEach((btn) =>
    btn.addEventListener("click", closeAllModals)
  );
  [finderModal, pilotModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) closeAllModals();
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  /* 5. Interactive 4-Step Solution Finder */
  const answers = {};
  let fStep = 1;
  const fSteps = document.querySelectorAll(".f-step");
  const finderFill = document.getElementById("finderFill");
  const finderResult = document.getElementById("finderResult");
  const resTitle = document.getElementById("resTitle");
  const resBody = document.getElementById("resBody");
  const resEst = document.getElementById("resEst");
  const resPayback = document.getElementById("resPayback");
  const resReserveBtn = document.getElementById("resReserveBtn");
  const resRestartBtn = document.getElementById("resRestartBtn");

  let recommendedSystem = "Vectra H1 (Humanoid)";

  function showFinderStep(step) {
    fStep = step;
    fSteps.forEach((s) => s.classList.toggle("active", Number(s.dataset.fstep) === step));
    if (finderFill) finderFill.style.width = `${(step / 4) * 100}%`;
  }

  function showFinderResult() {
    let pick = SLIDES[0];
    let payback = "10–14 mos";
    if (answers.task === "inspection" || answers.env === "outdoor") {
      pick = SLIDES[1];
      payback = "7–10 mos";
    } else if (answers.task === "transport" || (answers.env === "warehouse" && answers.task !== "dexterity")) {
      pick = SLIDES[2];
      payback = "6–9 mos";
    }
    recommendedSystem = answers.task === "hybrid" ? "Multi-Robot Fleet + Vectra OS" : pick.selectVal;
    resTitle.textContent = `${pick.name} + Vectra OS (${answers.scale})`;
    resBody.textContent = `Configured for ${answers.env} operations focused on ${answers.task} under a ${answers.model} deployment model with 14-day onboarding.`;
    resEst.textContent = answers.model === "Purchase" ? "CapEx Quote" : pick.specs[2][1];
    resPayback.textContent = payback;

    fSteps.forEach((s) => s.classList.remove("active"));
    finderFill.style.width = "100%";
    finderResult.hidden = false;
  }

  document.querySelectorAll(".f-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      answers[btn.dataset.key] = btn.dataset.val;
      if (fStep < 4) showFinderStep(fStep + 1);
      else showFinderResult();
    });
  });

  resRestartBtn?.addEventListener("click", () => {
    finderResult.hidden = true;
    showFinderStep(1);
  });

  resReserveBtn?.addEventListener("click", () => {
    if (pilotSystemSelect) pilotSystemSelect.value = recommendedSystem;
    finderModal.hidden = true;
    openModal(pilotModal);
  });

  /* 6. Founding Pilot Form */
  const pilotForm = document.getElementById("pilotForm");
  const pilotDone = document.getElementById("pilotDone");
  const pilotDoneMsg = document.getElementById("pilotDoneMsg");

  pilotForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(pilotForm);
    pilotDoneMsg.textContent = `Thank you, ${fd.get("name")}. We reserved a 2027 founding pilot review for ${fd.get("company")} (${fd.get("system")}).`;
    pilotForm.hidden = true;
    pilotDone.hidden = false;
  });
})();
