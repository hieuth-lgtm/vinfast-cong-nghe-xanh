// JavaScript xử lý giao diện VinFast Công Nghệ Xanh (Chuẩn 99% VinFast Auto)

document.addEventListener("DOMContentLoaded", () => {
  initMegaMenuTabs();
  initBestSaleThumbs();
  initDiscoverFilters();
  initCalculators();
  initLeadForm();
  initFloatingWidgets();
  initVinFastStage();
});

// Format tiền VND chuẩn
function formatVND(amount) {
  return new Intl.NumberFormat("vi-VN").format(amount) + " đ";
}

// 1. MEGA MENU TABS (Cao cấp | Trung cấp | Phổ thông)
function initMegaMenuTabs() {
  const tabs = document.querySelectorAll(".mega-tab-btn");
  const contents = document.querySelectorAll(".mega-tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("mouseenter", () => {
      const targetId = tab.getAttribute("data-tab");
      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.classList.add("active");
    });
  });
}

// 2. BESTSALE THUMBNAILS CAROUSEL / GÓC CHỤP CHI TIẾT
function initBestSaleThumbs() {
  const thumbBtns = document.querySelectorAll(".bestSale-thumb-btn");

  thumbBtns.forEach(btn => {
    btn.addEventListener("click", function() {
      const parentItem = this.closest(".bestSale-item");
      if (!parentItem) return;

      const mainImg = parentItem.querySelector(".bestSale-preview-img");
      const descBox = parentItem.querySelector(".bestSale-desc-text");
      const newSrc = this.getAttribute("data-img");
      const newDesc = this.getAttribute("data-desc");

      parentItem.querySelectorAll(".bestSale-thumb-btn").forEach(b => b.classList.remove("active"));
      this.classList.add("active");

      if (mainImg && newSrc) {
        mainImg.style.opacity = "0.4";
        setTimeout(() => {
          mainImg.src = newSrc;
          mainImg.style.opacity = "1";
        }, 150);
      }
      if (descBox && newDesc) {
        descBox.textContent = newDesc;
      }
    });
  });
}

// 3. DISCOVER FILTER TABS (Tất cả, Học sinh, Phổ thông, Trung cấp, Cao cấp)
function initDiscoverFilters() {
  const pills = document.querySelectorAll(".discover-pill");
  const items = document.querySelectorAll(".discover-item");

  pills.forEach(pill => {
    pill.addEventListener("click", function() {
      pills.forEach(p => p.classList.remove("active"));
      this.classList.add("active");

      const cat = this.getAttribute("data-filter");
      items.forEach(item => {
        if (cat === "all" || item.getAttribute("data-category") === cat) {
          item.style.display = "flex";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
}

// 4. TIỆN ÍCH DỰ TOÁN TIẾT KIỆM & TRẢ GÓP (CHUẨN TONE VINFAST)
function initCalculators() {
  // So sánh chi phí xăng vs điện
  const kmSlider = document.getElementById("kmSlider");
  const kmBadge = document.getElementById("kmBadge");
  const gasYearDisplay = document.getElementById("gasYearDisplay");
  const evYearDisplay = document.getElementById("evYearDisplay");
  const savingDisplay = document.getElementById("savingDisplay");

  if (kmSlider) {
    function calcSaving() {
      const km = parseInt(kmSlider.value, 10);
      if (kmBadge) kmBadge.textContent = `${km} km/ngày`;

      const kmYear = km * 365;
      const gasTotal = kmYear * 600 + 1800000;
      const evTotal = kmYear * 120 + 300000;
      const saving = gasTotal - evTotal;

      if (gasYearDisplay) gasYearDisplay.textContent = formatVND(Math.round(gasTotal)) + "/năm";
      if (evYearDisplay) evYearDisplay.textContent = formatVND(Math.round(evTotal)) + "/năm";
      if (savingDisplay) savingDisplay.textContent = formatVND(Math.round(saving)) + "/năm";
    }
    kmSlider.addEventListener("input", calcSaving);
    calcSaving();
  }

  // Trả góp
  const bikeSelect = document.getElementById("calcBikeSelect");
  const prepaySelect = document.getElementById("calcPrepaySelect");
  const termSelect = document.getElementById("calcTermSelect");
  const prepayVal = document.getElementById("prepayVal");
  const monthlyVal = document.getElementById("monthlyVal");

  if (bikeSelect && prepaySelect && termSelect) {
    function calcLoan() {
      const price = parseInt(bikeSelect.options[bikeSelect.selectedIndex].getAttribute("data-price") || 25900000, 10);
      const prepayPercent = parseFloat(prepaySelect.value);
      const term = parseInt(termSelect.value, 10);

      const prepay = price * prepayPercent;
      const loan = price - prepay;
      const monthlyTotal = loan / term;

      if (prepayVal) prepayVal.textContent = formatVND(Math.round(prepay));
      if (monthlyVal) monthlyVal.textContent = formatVND(Math.round(monthlyTotal)) + "/tháng";
    }
    bikeSelect.addEventListener("change", calcLoan);
    prepaySelect.addEventListener("change", calcLoan);
    termSelect.addEventListener("change", calcLoan);
    calcLoan();
  }
}

// 5. MODAL MUA NGAY / ĐẶT CỌC XE
function openOrderModal(modelName, price) {
  const modal = document.getElementById("orderModal");
  if (!modal) return;

  const titleEl = document.getElementById("modalBikeName");
  const priceEl = document.getElementById("modalBikePrice");
  const selectEl = document.getElementById("modalBikeSelect");

  if (titleEl && modelName) titleEl.textContent = modelName;
  if (priceEl && price) priceEl.textContent = formatVND(price);

  if (selectEl && modelName) {
    for (let i = 0; i < selectEl.options.length; i++) {
      if (selectEl.options[i].text.toLowerCase().includes(modelName.toLowerCase())) {
        selectEl.selectedIndex = i;
        break;
      }
    }
  }

  modal.classList.add("active");
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  if (modal) modal.classList.remove("active");
}

// 6. FORM ĐĂNG KÝ TƯ VẤN & LÁI THỬ (CHÍNH HÃNG)
function initLeadForm() {
  const leadForm = document.getElementById("vinfastLeadForm");
  if (!leadForm) return;

  leadForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = this.querySelector('input[name="lastName"]').value;
    const phone = this.querySelector('input[name="phone"]').value;
    const model = this.querySelector('select[name="model"]').value || "Xe máy điện VinFast";

    alert(`Cảm ơn Quý khách ${name}!\nĐại lý VinFast Công Nghệ Xanh đã tiếp nhận thông tin đăng ký tư vấn dòng xe [${model}].\nChuyên viên của chúng tôi sẽ liên hệ tới số ${phone} trong ít phút!`);
    this.reset();
    closeOrderModal();
  });
}

const VF_SEGMENTS = [
  { id: "cao-cap", label: "Cao cấp", ids: ["viper", "kinet", "verox"] },
  { id: "trung-cap", label: "Trung cấp", ids: ["kyo", "feliz-2025", "feliz-ii"] },
  { id: "pho-thong", label: "Phổ thông", ids: ["evo-grand-ii", "evo-grand-limited", "evo-grand-premia", "evo-grand", "evo", "evo-lite", "evo-neo", "flazz", "flazz-max", "zgoo", "amio", "amio-s", "amio-s2"] }
];

function vfProduct(id) {
  if (typeof VINFAST_PRODUCTS === "undefined") return null;
  return VINFAST_PRODUCTS.find((item) => item.id === id) || null;
}

function vfShortName(name) {
  return String(name || "").replace(/^VinFast\s+/i, "");
}

function vfPriceLabel(price) {
  return "Giá chỉ từ " + new Intl.NumberFormat("vi-VN").format(price) + " VNĐ";
}

function initVinFastStage() {
  if (typeof VINFAST_PRODUCTS === "undefined") return;
  const groupsEl = document.getElementById("stageGroups");
  const modelsEl = document.getElementById("stageModels");
  const specsEl = document.getElementById("stageSpecs");
  if (!groupsEl || !modelsEl || !specsEl) return;

  let segmentId = "cao-cap";
  let index = 0;

  function currentList() {
    const segment = VF_SEGMENTS.find((item) => item.id === segmentId);
    return segment.ids.map(vfProduct).filter(Boolean);
  }

  function render() {
    const list = currentList();
    if (!list.length) return;
    if (index >= list.length) index = 0;
    const bike = list[index];
    const short = vfShortName(bike.name);
    const href = "chi-tiet-xe.html?xe=" + encodeURIComponent(bike.id);

    groupsEl.innerHTML = VF_SEGMENTS.map((segment) =>
      `<button type="button" class="vf-group${segment.id === segmentId ? " is-active" : ""}" data-segment="${segment.id}" role="tab" aria-selected="${segment.id === segmentId}">${segment.label}</button>`
    ).join("");

    const img = document.getElementById("stageImg");
    const link = document.getElementById("stageLink");
    if (img) {
      img.src = bike.image;
      img.alt = bike.name;
    }
    if (link) link.href = href;

    specsEl.innerHTML = [
      [bike.range, "Tầm hoạt động"],
      [bike.maxSpeed, "Tốc độ tối đa"],
      [bike.battery, "Pin"]
    ].map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("");

    const nameEl = document.getElementById("stageName");
    const priceEl = document.getElementById("stagePrice");
    const detail = document.getElementById("stageDetail");
    if (nameEl) nameEl.textContent = short;
    if (priceEl) priceEl.textContent = vfPriceLabel(bike.price);
    if (detail) detail.href = href;

    const deposit = document.getElementById("stageDeposit");
    if (deposit) {
      deposit.onclick = () => openOrderModal(bike.name, bike.price);
    }

    modelsEl.innerHTML = list.map((item, itemIndex) =>
      `<button type="button" class="vf-model${itemIndex === index ? " is-active" : ""}" data-index="${itemIndex}">${vfShortName(item.name)}</button>`
    ).join("");
  }

  groupsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-segment]");
    if (!button) return;
    segmentId = button.getAttribute("data-segment");
    index = 0;
    render();
    renderCatalog();
  });

  modelsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (!button) return;
    index = Number(button.getAttribute("data-index"));
    render();
  });

  const prev = document.getElementById("stagePrev");
  const next = document.getElementById("stageNext");
  if (prev) {
    prev.addEventListener("click", () => {
      const list = currentList();
      index = (index - 1 + list.length) % list.length;
      render();
    });
  }
  if (next) {
    next.addEventListener("click", () => {
      const list = currentList();
      index = (index + 1) % list.length;
      render();
    });
  }

  const segmentsEl = document.getElementById("catalogSegments");
  const gridEl = document.getElementById("catalogGrid");
  const emptyEl = document.getElementById("catalogEmpty");
  const searchEl = document.getElementById("catalogSearch");
  let catalogSegment = "all";

  function catalogBikes() {
    const query = (searchEl && searchEl.value || "").trim().toLowerCase();
    return VINFAST_PRODUCTS.filter((bike) => {
      const inSegment = catalogSegment === "all"
        || (catalogSegment === "pho-thong" && (bike.category === "pho-thong" || bike.category === "hoc-sinh"))
        || bike.category === catalogSegment;
      const matches = !query || bike.name.toLowerCase().includes(query) || vfShortName(bike.name).toLowerCase().includes(query);
      return inSegment && matches;
    });
  }

  function renderCatalog() {
    if (!segmentsEl || !gridEl) return;
    const thumbs = {
      all: vfProduct("evo-grand-ii"),
      "cao-cap": vfProduct("viper"),
      "trung-cap": vfProduct("feliz-2025"),
      "pho-thong": vfProduct("amio-s2")
    };
    const labels = [
      ["all", "Tất cả xe"],
      ["cao-cap", "Xe cao cấp"],
      ["trung-cap", "Xe trung cấp"],
      ["pho-thong", "Xe phổ thông"]
    ];
    segmentsEl.innerHTML = labels.map(([id, label]) => {
      const thumb = thumbs[id];
      const image = thumb
        ? `<img src="${thumb.image}" alt="">`
        : `<span class="vf-seg-mark">Xe</span>`;
      return `<button type="button" class="vf-seg${catalogSegment === id ? " is-active" : ""}" data-catalog="${id}">${image}<span>${label}</span></button>`;
    }).join("");

    const bikes = catalogBikes();
    gridEl.innerHTML = bikes.map((bike) => {
      const href = "chi-tiet-xe.html?xe=" + encodeURIComponent(bike.id);
      return `<a class="vf-card" href="${href}"><img src="${bike.image}" alt="${bike.name}"><h3>${vfShortName(bike.name)}</h3><p>${vfPriceLabel(bike.price)}</p></a>`;
    }).join("");
    if (emptyEl) emptyEl.hidden = bikes.length > 0;
  }

  segmentsEl && segmentsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-catalog]");
    if (!button) return;
    catalogSegment = button.getAttribute("data-catalog");
    if (catalogSegment !== "all") {
      segmentId = catalogSegment === "pho-thong" ? "pho-thong" : catalogSegment;
      index = 0;
      render();
    }
    renderCatalog();
  });
  searchEl && searchEl.addEventListener("input", renderCatalog);

  render();
  renderCatalog();
}

function initFloatingWidgets() {
  // Mobile drawer toggle
  const mobileBtn = document.getElementById("mobileToggleBtn");
  const megaMenu = document.getElementById("megaMainMenu");

  if (mobileBtn && megaMenu) {
    mobileBtn.addEventListener("click", () => {
      megaMenu.style.display = megaMenu.style.display === "flex" ? "none" : "flex";
      megaMenu.style.flexDirection = "column";
      megaMenu.style.position = "absolute";
      megaMenu.style.top = "72px";
      megaMenu.style.left = "0";
      megaMenu.style.width = "100%";
      megaMenu.style.background = "#fff";
      megaMenu.style.padding = "20px";
      megaMenu.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
      megaMenu.style.height = "auto";
    });
  }
}
