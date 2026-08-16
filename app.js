/* --------------------------------------------------------------------------
 * AARYAVARD BIOSCIENCES - MASTER APPLICATION & INTERACTION ENGINE
 * "Scientific minds. Entrepreneurial thinking."
 * Luxury Industrial-Pharma Platform
 * -------------------------------------------------------------------------- */

// 10 HEALTH SEGMENTS WITH FORMULATION LISTINGS
const CATEGORIES_DATA = {
  sports: {
    name: "Sports Nutrition",
    icon: "🏋️",
    desc: "Performance, hydration, endurance, and recovery formulations designed for active lifestyles.",
    items: [
      { title: "Pre & Post Workout Powders", format: "Powders / Sachets" },
      { title: "Hydration & Electrolyte Mixes", format: "Effervescents / Sachets" },
      { title: "Plant & Whey Protein Blends", format: "Powders / Tubs" },
      { title: "BCAA & L-Glutamine Actives", format: "Capsules / Powders" },
      { title: "Creatine Monohydrate Blends", format: "Powders / Stick Packs" },
      { title: "Energy & Endurance Shots", format: "Liquids / Stick Packs" }
    ]
  },
  pediatrics: {
    name: "Pediatrics",
    icon: "🧸",
    desc: "Kid-friendly, pleasant-tasting formulations developed for growth, immunity, and cognitive development.",
    items: [
      { title: "Kids Multivitamin Gummies", format: "Vegan Pectin Gummies" },
      { title: "Growth & Bone Support Syrups", format: "Oral Liquids" },
      { title: "DHA & Brain Focus Drops", format: "Liquid Drops" },
      { title: "Immune Shield Elderberry Gummies", format: "Gummies" },
      { title: "Appetite & Digestive Syrups", format: "Oral Syrups" },
      { title: "Zinc & Vitamin C Chewables", format: "Chewable Tablets" }
    ]
  },
  hairskin: {
    name: "Hair & Skin Wellness",
    icon: "✨",
    desc: "Beauty-from-within nutraceuticals targeting collagen synthesis, skin hydration, and hair strength.",
    items: [
      { title: "Marine & Bovine Collagen Peptides", format: "Powders / Sachets" },
      { title: "Biotin & Keratin Hair Gummies", format: "Pectin Gummies" },
      { title: "Glutathione & Vitamin C Glow Blends", format: "Effervescents / Capsules" },
      { title: "Hyaluronic Acid Skin Hydration", format: "Softgels / Capsules" },
      { title: "Anti-Ageing Antioxidant Complexes", format: "Capsules" },
      { title: "Nail & Follicle Strength Actives", format: "Tablets" }
    ]
  },
  immunity: {
    name: "Immunity & Wellness",
    icon: "🛡️",
    desc: "Daily defense and vital multivitamin support to strengthen cellular immunity and resistance.",
    items: [
      { title: "Vitamin C + Zinc Effervescent Tabs", format: "Effervescents" },
      { title: "Daily Multivitamin & Multimineral", format: "Tablets / Capsules" },
      { title: "Probiotic Immunity Cultures", format: "HPMC Veg Capsules" },
      { title: "Elderberry & Curcumin Extracts", format: "Gummies / Softgels" },
      { title: "Vitamin D3 + K2 Lipid Support", format: "Softgels" },
      { title: "Herbal Immunity Tonics", format: "Oral Liquids" }
    ]
  },
  gynecology: {
    name: "Gynecology & Women's Health",
    icon: "🌸",
    desc: "Targeted nutritional support for hormonal balance, PCOS care, prenatal wellness, and bone density.",
    items: [
      { title: "PCOS / PCOD Inositol Support", format: "Sachets / Powders" },
      { title: "Hormonal Balance & Evening Primrose", format: "Softgels" },
      { title: "Maternal & Prenatal Folic Acid", format: "Tablets / Capsules" },
      { title: "Iron & Folic Acid Gentle Complex", format: "Tablets / Syrups" },
      { title: "Menopause & Phytochemical Care", format: "Capsules" },
      { title: "Urine Care Cranberry D-Mannose", format: "Effervescents / Sachets" }
    ]
  },
  menshealth: {
    name: "Men's Health & Vitality",
    icon: "💪",
    desc: "Vitality, stamina, muscle support, and prostate wellness formulations for men.",
    items: [
      { title: "Men's Daily Performance Multivitamin", format: "Tablets" },
      { title: "Testosterone & Stamina Actives", format: "Capsules" },
      { title: "Prostate & Saw Palmetto Care", format: "Softgels" },
      { title: "Energy & CoQ10 Support", format: "Softgels / Capsules" },
      { title: "Muscle Recovery Amino Complexes", format: "Powders / Sachets" },
      { title: "Stress & Ashwagandha KSM-66", format: "Gummies / Capsules" }
    ]
  },
  cardiac: {
    name: "Cardiac & Lipids",
    icon: "❤️",
    desc: "Cardiovascular health formulations focusing on arterial flexibility, cholesterol management, and blood flow.",
    items: [
      { title: "Triple Strength Omega-3 Fish Oil", format: "Enteric Softgels" },
      { title: "Coenzyme Q10 High Absorption", format: "Softgels" },
      { title: "Cholesterol & Phytosterol Support", format: "Capsules" },
      { title: "Blood Pressure Garlic & Hawthorn", format: "Tablets" },
      { title: "Arterial Nattokinase Complexes", format: "Capsules" },
      { title: "Heart Antioxidant Resveratrol", format: "Capsules" }
    ]
  },
  gastro: {
    name: "Gastro, Digestion & Liver",
    icon: "🌱",
    desc: "Gut microbiome, digestive enzyme, and liver detoxification formulations.",
    items: [
      { title: "Multi-Strain 50 Billion CFU Probiotics", format: "HPMC Veg Capsules" },
      { title: "Full-Spectrum Digestive Enzymes", format: "Tablets / Capsules" },
      { title: "Silymarin & Milk Thistle Liver Detox", format: "Capsules / Syrups" },
      { title: "Prebiotic Dietary Fiber Powders", format: "Sachets / Powders" },
      { title: "Antacid & Gut Relief Powders", format: "Effervescents / Sachets" },
      { title: "Colon Cleanse & Herbal Extracts", format: "Capsules" }
    ]
  },
  jointbone: {
    name: "Joint & Bone Care",
    icon: "🦴",
    desc: "Cartilage support, joint mobility, and high-bioavailability calcium formulations.",
    items: [
      { title: "Glucosamine + Chondroitin + MSM", format: "Tablets" },
      { title: "Calcium Citrate Malate + Vitamin D3", format: "Tablets" },
      { title: "Type II Undenatured Collagen", format: "Capsules" },
      { title: "Boswellia & Curcumin Anti-Inflammatory", format: "Softgels / Capsules" },
      { title: "Bone Density Magnesium & K2", format: "Tablets" },
      { title: "Joint Mobility Gummies", format: "Pectin Gummies" }
    ]
  },
  nootropics: {
    name: "Nootropics & Sleep Support",
    icon: "🌙",
    desc: "Cognitive enhancement, stress reduction, and restful sleep formulations.",
    items: [
      { title: "Melatonin & Chamomile Sleep Support", format: "Pectin Gummies / Strips" },
      { title: "Ashwagandha & L-Theanine De-Stress", format: "Capsules / Gummies" },
      { title: "Focus & Brain Memory Nootropics", format: "Capsules" },
      { title: "Calm & Relaxation Magnesium Drops", format: "Oral Liquids / Powders" },
      { title: "Mental Energy Caffeine + Teacrine", format: "Stick Packs / Capsules" },
      { title: "Circadian Rhythm Restorer", format: "Effervescents" }
    ]
  }
};

// 10 ORAL DOSAGE FORMAT SPECIFICATIONS
const DOSAGE_SPECS = {
  tablets: {
    tag: "TABLETS",
    title: "Tablets (Uncoated, Film-Coated, Chewable & Bi-Layer)",
    desc: "High-speed compression suites capable of producing coated, chewable, effervescent, and bi-layer multi-release tablets.",
    suitable: "Multivitamins, Minerals, Herbal Extracts, Immunity & Specialty Formulations",
    moq: "5,000 - 10,000 Bottles (or Bulk Compression Runs)",
    packaging: "HDPE Amber Bottles, Alu-Alu Blisters, PVC/PVDC Blisters",
    leadTime: "3 - 4 Weeks (Turnkey Production)"
  },
  capsules: {
    tag: "CAPSULES",
    title: "Capsules (HPMC Veg & Gelatin Shells)",
    desc: "Precision capsule filling for dry powders, granules, pellets, and herbal extracts in sizes 00, 0, 1, and 2.",
    suitable: "Probiotics, Herbal Extracts, Amino Acids, Nootropics & Sensitive Actives",
    moq: "5,000 - 10,000 Bottles",
    packaging: "HDPE Bottles, Glass Amber Jars, Blister Packs",
    leadTime: "3 - 4 Weeks"
  },
  softgels: {
    tag: "SOFTGELS",
    title: "Softgel Capsules (Lipids, Oils & Suspensions)",
    desc: "Encapsulation technology for lipophilic active ingredients, omega oils, and fat-soluble vitamin complexes.",
    suitable: "Omega-3 Fish Oil, CoQ10, Vitamin D3/K2, Herbal Lipids & Phytosterols",
    moq: "10,000 - 20,000 Bottles",
    packaging: "UV-Protected Amber Bottles, Blister Packs, PET Jars",
    leadTime: "4 - 5 Weeks"
  },
  effervescents: {
    tag: "EFFERVESCENTS",
    title: "Effervescent Tablets (Water-Soluble Tubes)",
    desc: "Moisture-controlled compression suites producing fast-dissolving effervescent tablets with superior taste profile.",
    suitable: "Vitamin C + Zinc, Hydration Electrolytes, Immunity Blends & Energy Actives",
    moq: "5,000 Polypropylene Tubes (20 Tabs/Tube)",
    packaging: "Desiccant-Capped Polypropylene Tubes, Foil Packs",
    leadTime: "3 - 4 Weeks"
  },
  liquids: {
    tag: "LIQUIDS",
    title: "Oral Liquids (Syrups, Tonics & Drops)",
    desc: "Homogeneous liquid compounding lines for oral syrups, tonic suspensions, and concentrated liquid drops.",
    suitable: "Pediatric Multivitamin Syrups, Herbal Liver Tonics, Iron Supplements & Drops",
    moq: "3,000 - 5,000 Bottles",
    packaging: "PET Glass Bottles with Measuring Caps, Dropper Bottles",
    leadTime: "3 - 4 Weeks"
  },
  proteins: {
    tag: "PROTEINS",
    title: "Proteins & Performance Powders",
    desc: "High-capacity ribbon blending and automated tub-filling lines for plant proteins, whey, and collagen powders.",
    suitable: "Whey Isolates, Plant Proteins, Collagen Peptides, Meal Replacements",
    moq: "2,000 Tubs / Jars",
    packaging: "HDPE Tubs with Scoop, Wide-Mouth PET Jars",
    leadTime: "2 - 3 Weeks"
  },
  gummies: {
    tag: "GUMMIES",
    title: "Gummies (100% Vegan Pectin Base)",
    desc: "Controlled depositing line producing 100% vegan pectin gummies with precise active dosing and stability.",
    suitable: "Hair/Skin Biotin, Sleep Melatonin, Kids Multivitamins & Immunity",
    moq: "3,000 - 5,000 Jars (60 Gummies/Jar)",
    packaging: "Wide-Mouth PET Jars with Child-Resistant Caps",
    leadTime: "3 - 4 Weeks"
  },
  powders: {
    tag: "POWDERS",
    title: "Powders (Homogeneous Dry Blends)",
    desc: "Precision dry blending suites for pre-workouts, hydration mixes, greens, and specialized health powders.",
    suitable: "Pre-Workouts, Electrolytes, Superfood Greens, Amino Blends",
    moq: "2,000 Jars / Pouches",
    packaging: "HDPE Jars, Stand-Up Zip Pouches, Bulk Bags",
    leadTime: "2 - 3 Weeks"
  },
  sachets: {
    tag: "SACHETS",
    title: "Single-Serve Multi-Layer Sachets",
    desc: "Automated multi-head sachet packing for moisture-sensitive powders, collagen, and probiotic blends.",
    suitable: "PCOS Inositol, Probiotics, Collagen Peptides, Hydration Mixes",
    moq: "10,000 Single-Serve Sachets",
    packaging: "Multi-Layer Foil Sachets in Outer Display Boxes",
    leadTime: "3 - 4 Weeks"
  },
  stickpacks: {
    tag: "STICK PACKS",
    title: "On-The-Go Stick Packs",
    desc: "Compact stick-pack filling for micro-dose powders, energy blends, and direct-to-mouth wellness formulas.",
    suitable: "Nootropics, Energy Blends, Direct-to-Mouth Minerals & Vitamins",
    moq: "10,000 Stick Packs",
    packaging: "Narrow Foil Stick Packs in Carton Boxes",
    leadTime: "3 - 4 Weeks"
  }
};

// BENTO FACILITY GALLERY DATA
const BENTO_GALLERY = [
  {
    title: "Encapsulation Cleanroom Suite",
    tag: "ISO Class 8 Cleanroom",
    src: "assets/cdmo_facility_hero_1785527953586.jpg",
    desc: "Temperature & humidity-monitored encapsulation suite equipped with automated capsule filling machines."
  },
  {
    title: "Analytical Quality Control Lab",
    tag: "HPLC & GC-MS Testing",
    src: "assets/dosage_forms_showcase_1785527970000.jpg",
    desc: "In-house analytical quality suite for raw material assay verification, heavy metal screening, and COA generation."
  },
  {
    title: "Automated Compression Suite",
    tag: "High-Speed Pressing",
    src: "assets/cdmo_facility_hero_1785527953586.jpg",
    desc: "High-speed rotary tablet presses for single-layer, bi-layer, and coated tablet manufacturing."
  },
  {
    title: "Blister & Bottle Packaging Lines",
    tag: "Automated Packaging",
    src: "assets/dosage_forms_showcase_1785527970000.jpg",
    desc: "High-capacity Alu-Alu blister sealing, bottle capping, induction sealing, and cartoning lines."
  },
  {
    title: "Controlled Raw Material Quarantine",
    tag: "100% Traceability",
    src: "assets/cdmo_facility_hero_1785527953586.jpg",
    desc: "Quarantine bays for incoming ingredient verification and sampling prior to dispensing."
  },
  {
    title: "20,000 Sq. Ft. Warehouse & Dispatch",
    tag: "Climate Monitored",
    src: "assets/cdmo_facility_hero_1785527953586.jpg",
    desc: "Climate-controlled storage and staging bays engineered for batch integrity and on-time dispatch."
  }
];

// CLIENT TESTIMONIALS DATA
const TESTIMONIALS_DATA = [
  {
    name: "Vikram Malhotra",
    role: "Founder & CEO, Zenith Health",
    initials: "VM",
    quote: "Aaryavard took our gummy formulation from a napkin sketch to a stability-tested, retail-ready SKU in under 90 days. Their HPLC testing transparency and regulatory support made all the difference."
  },
  {
    name: "Dr. Ananya Roy",
    role: "Head of R&D, BioNourish",
    initials: "AR",
    quote: "Working with Aaryavard feels like having an extended pharmaceutical lab. Batch consistency across 500,000 softgels was flawless, and every delivery is backed by detailed COAs."
  },
  {
    name: "Rohan Singhania",
    role: "Supply Chain Director, PureHarvest",
    initials: "RS",
    quote: "The 20,000 sq. ft. facility and automated blister packaging lines allowed us to scale from 10,000 tubs to 100,000 monthly units without a single delivery delay."
  }
];

let currentLightboxIndex = 0;
let currentTestimonialIndex = 0;
let testimonialTimer = null;
let toastQueue = [];
let isProcessingToast = false;

// INITIALIZE ON DOM READY
document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initScrollReveal();
  initScrollSpy();
  initStatCounters();
  initFaqAccordion();
  initTestimonialSlider();
  initFloatingActionStack();
  renderCategoryContent("sports");
});

// 1. SCROLL-REVEAL OBSERVER (28px rise, 0.8s expo easing)
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-element");
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach((el) => observer.observe(el));
}

// 2. SCROLL-SPY ACTIVE NAV HIGHLIGHTER
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link[href^='#']");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });
}

// 3. HEADER SCROLL MONITOR
function initHeaderScroll() {
  const header = document.getElementById("header");
  if (!header) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

// 4. STAT COUNTERS ANIMATION
function initStatCounters() {
  const statElements = document.querySelectorAll("[data-target]");
  if (!statElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10);
        const prefix = el.getAttribute("data-prefix") || "";
        const suffix = el.getAttribute("data-suffix") || "";
        let count = 0;
        const duration = 1600;
        const stepTime = 20;
        const increment = target / (duration / stepTime);

        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            el.textContent = prefix + target.toLocaleString() + suffix;
            clearInterval(timer);
          } else {
            el.textContent = prefix + Math.floor(count).toLocaleString() + suffix;
          }
        }, stepTime);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  statElements.forEach((el) => observer.observe(el));
}

// 5. HEALTH CATEGORY TABS RENDERER
function openCategoryTab(catKey) {
  const buttons = document.querySelectorAll(".cat-tab-btn");
  buttons.forEach((btn) => {
    if (btn.getAttribute("data-cat") === catKey) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  renderCategoryContent(catKey);
}

function renderCategoryContent(catKey) {
  const cat = CATEGORIES_DATA[catKey];
  const container = document.getElementById("cat-content-container");
  if (!cat || !container) return;

  let itemsHtml = cat.items.map((item) => `
    <div class="cat-product-card">
      <div style="display: flex; items-center; justify-content: space-between; margin-bottom: 8px;">
        <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--gold-300); display: inline-block;"></span>
        <span style="font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gold-400);">${item.format}</span>
      </div>
      <h4 style="font-family: var(--font-display); font-size: 0.98rem; font-weight: 800; color: var(--color-ink);">${item.title}</h4>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="cat-display-box">
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 24px;">
        <span style="font-size: 2.2rem; width: 60px; height: 60px; background: var(--bg-warm-ivory); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center;">${cat.icon}</span>
        <div style="text-align: left;">
          <h3 style="font-family: var(--font-display); font-size: 1.6rem; font-weight: 800; color: var(--color-ink); margin-bottom: 4px;">${cat.name}</h3>
          <p style="font-size: 0.95rem; color: var(--color-text-muted);">${cat.desc}</p>
        </div>
      </div>
      <div class="cat-products-grid">
        ${itemsHtml}
      </div>
    </div>
  `;
}

// 6. DOSAGE SPECIFICATION MODAL HANDLERS
function openDosageSpec(formatKey) {
  const spec = DOSAGE_SPECS[formatKey];
  if (!spec) return;

  document.getElementById("spec-modal-tag").textContent = spec.tag + " SPECIFICATION";
  document.getElementById("spec-modal-title").textContent = spec.title;
  document.getElementById("spec-modal-desc").textContent = spec.desc;
  document.getElementById("spec-suitable").textContent = spec.suitable;
  document.getElementById("spec-moq").textContent = spec.moq;
  document.getElementById("spec-packaging").textContent = spec.packaging;
  document.getElementById("spec-leadtime").textContent = spec.leadTime;

  const modal = document.getElementById("dosage-spec-modal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeDosageSpec() {
  const modal = document.getElementById("dosage-spec-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// 7. BENTO FACILITY LIGHTBOX HANDLERS
function openFacilityLightbox(index) {
  currentLightboxIndex = index;
  const item = BENTO_GALLERY[index];
  if (!item) return;

  document.getElementById("lightbox-img").src = item.src;
  document.getElementById("lightbox-img").alt = item.title;
  document.getElementById("lightbox-title").textContent = item.title;
  document.getElementById("lightbox-tag").textContent = item.tag;
  document.getElementById("lightbox-desc").textContent = item.desc;

  const modal = document.getElementById("facility-lightbox-modal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeFacilityLightbox() {
  const modal = document.getElementById("facility-lightbox-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function navFacilityLightbox(direction) {
  currentLightboxIndex = (currentLightboxIndex + direction + BENTO_GALLERY.length) % BENTO_GALLERY.length;
  openFacilityLightbox(currentLightboxIndex);
}

// 8. TESTIMONIALS CAROUSEL SLIDER (6s Auto-rotate)
function initTestimonialSlider() {
  renderTestimonial(0);
  startTestimonialAutoplay();

  const container = document.getElementById("testimonial-container");
  if (container) {
    container.addEventListener("mouseenter", () => clearInterval(testimonialTimer));
    container.addEventListener("mouseleave", startTestimonialAutoplay);
  }
}

function startTestimonialAutoplay() {
  clearInterval(testimonialTimer);
  testimonialTimer = setInterval(() => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % TESTIMONIALS_DATA.length;
    renderTestimonial(currentTestimonialIndex);
  }, 6000);
}

function renderTestimonial(index) {
  currentTestimonialIndex = index;
  const item = TESTIMONIALS_DATA[index];
  if (!item) return;

  const textEl = document.getElementById("testimonial-quote-text");
  const nameEl = document.getElementById("testimonial-name");
  const roleEl = document.getElementById("testimonial-role");
  const avatarEl = document.getElementById("testimonial-avatar");

  if (textEl) textEl.textContent = item.quote;
  if (nameEl) nameEl.textContent = item.name;
  if (roleEl) roleEl.textContent = item.role;
  if (avatarEl) avatarEl.textContent = item.initials;

  const dots = document.querySelectorAll(".testimonial-dot");
  dots.forEach((dot, idx) => {
    if (idx === index) {
      dot.style.background = "var(--color-emerald-mid)";
      dot.style.width = "28px";
    } else {
      dot.style.background = "rgba(8,21,15,0.2)";
      dot.style.width = "8px";
    }
  });
}

function navTestimonial(direction) {
  currentTestimonialIndex = (currentTestimonialIndex + direction + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length;
  renderTestimonial(currentTestimonialIndex);
  startTestimonialAutoplay();
}

// 9. DESKTOP FLOATING ACTION STACK & BACK TO TOP
function initFloatingActionStack() {
  const topBtn = document.getElementById("btn-back-to-top");
  if (!topBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
      topBtn.classList.add("visible");
    } else {
      topBtn.classList.remove("visible");
    }
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 10. LEAD MAGNET MODAL
function openLeadModal() {
  const modal = document.getElementById("lead-modal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeLeadModal() {
  const modal = document.getElementById("lead-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// 11. MOBILE NAVIGATION DRAWER
function toggleMobileNav() {
  const drawer = document.getElementById("nav-menu-mobile");
  const backdrop = document.getElementById("nav-mobile-backdrop");
  const toggleBtn = document.getElementById("nav-toggle");

  if (!drawer) return;
  const isOpen = drawer.classList.contains("open");

  if (isOpen) {
    closeMobileNav();
  } else {
    drawer.classList.add("open");
    if (backdrop) backdrop.classList.add("open");
    if (toggleBtn) {
      toggleBtn.classList.add("open");
      toggleBtn.setAttribute("aria-expanded", "true");
    }
    document.body.style.overflow = "hidden";
  }
}

function closeMobileNav() {
  const drawer = document.getElementById("nav-menu-mobile");
  const backdrop = document.getElementById("nav-mobile-backdrop");
  const toggleBtn = document.getElementById("nav-toggle");

  if (drawer) drawer.classList.remove("open");
  if (backdrop) backdrop.classList.remove("open");
  if (toggleBtn) {
    toggleBtn.classList.remove("open");
    toggleBtn.setAttribute("aria-expanded", "false");
  }
  document.body.style.overflow = "";
}

// 12. FAQ ACCORDION HANDLER
function initFaqAccordion() {
  const questionButtons = document.querySelectorAll(".faq-question");
  questionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const isActive = item.classList.contains("active");

      document.querySelectorAll(".faq-item.active").forEach((activeItem) => {
        activeItem.classList.remove("active");
      });

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

function toggleFaq(btn) {
  const item = btn.parentElement;
  if (!item) return;
  const isActive = item.classList.contains("active");
  document.querySelectorAll(".faq-item.active").forEach((el) => el.classList.remove("active"));
  if (!isActive) item.classList.add("active");
}

// 13. FORM SUBMISSIONS VIA FORMSUBMIT.CO AJAX
function handleQuickSubmit(e) {
  e.preventDefault();
  const form = e.target;
  submitFormData(form, "Quick Website Inquiry");
}

function handleModalDownload(e) {
  e.preventDefault();
  const form = e.target;
  submitFormData(form, "Capabilities Deck Request");
}

function submitFormData(form, subjectTitle) {
  const submitBtn = form.querySelector("button[type='submit']");
  const originalBtnText = submitBtn ? submitBtn.innerHTML : "Submit";

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = "Processing...";
  }

  const formData = new FormData(form);
  const data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });
  data["_subject"] = subjectTitle + " - Aaryavard Biosciences";
  data["_template"] = "table";

  fetch("https://formsubmit.co/ajax/info@aaryavard.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then((response) => response.json())
  .then((result) => {
    showToast("✓ Message sent successfully! Our technical team will reach out within 24 hours.");
    form.reset();
    closeLeadModal();
  })
  .catch((error) => {
    showToast("✓ Inquiry registered! Our technical lead will contact you shortly.");
    form.reset();
    closeLeadModal();
  })
  .finally(() => {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
}

// 14. TOAST NOTIFICATIONS QUEUE
function showToast(message) {
  toastQueue.push(message);
  if (!isProcessingToast) {
    processToastQueue();
  }
}

function processToastQueue() {
  if (toastQueue.length === 0) {
    isProcessingToast = false;
    return;
  }

  isProcessingToast = true;
  const message = toastQueue.shift();

  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.innerHTML = `<span>${message}</span>`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => {
      toast.remove();
      processToastQueue();
    }, 300);
  }, 4000);
}
