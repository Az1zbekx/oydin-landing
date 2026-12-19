const DOC_SAMPLES = {
  service: {
    meta: "14 sahifa, o‘zbek va rus tillarida",
    heading: "IT xizmatlar ko‘rsatish shartnomasi #418",
    parties: "Buyurtmachi va ijrochi o‘rtasidagi kelishuv",
    scoreText: "3 ta muhim eslatma aniqlandi",
    recommendedAction: "5.2-banddagi jarima foizini qayta kelishing",
    time: "1.8 sek",
    clauses: [
      {
        num: "3.1-band: To‘lov tartibi",
        text: "Buyurtmachi bajarilgan ishlar dalolatnomasi imzolangandan so‘ng 5 bank kuni ichida to‘lovni amalga oshiradi.",
        level: "ok"
      },
      {
        num: "5.2-band: Kechikish jarimasi",
        text: "Muddat o‘tgan har bir kun uchun shartnoma umumiy summasining 0.5% miqdorida penya undiriladi (yuqori chegara belgilanmagan).",
        level: "high"
      },
      {
        num: "7.4-band: Intellektual mulk",
        text: "Yaratilgan barcha kod va dizayn huquqlari to‘lov to‘liq amalga oshirilgandan keyin buyurtmachiga o‘tadi.",
        level: "medium"
      }
    ],
    insights: [
      {
        level: "high",
        title: "Cheklanmagan penya xavfi (5.2-band)",
        desc: "Jarima yuqori chegarasi ko‘rsatilmagan. Odatda maksimal miqdorni shartnoma summasining 10% bilan cheklash tavsiya etiladi."
      },
      {
        level: "medium",
        title: "Dalolatnoma tasdiqlash muddati yo‘q (3.1-band)",
        desc: "Buyurtmachi dalolatnomani necha kunda ko‘rib chiqishi yozilmagan. 5 kunlik sukut bilan qabul qilish bandini qo‘shing."
      },
      {
        level: "ok",
        title: "Mualliflik huquqi himoyalangan (7.4-band)",
        desc: "Huquqlar faqat to‘liq to‘lovdan keyin o‘tishi sizning moliyaviy xavfsizligingizni ta’minlaydi."
      }
    ]
  },
  nda: {
    meta: "6 sahifa, ingliz va o‘zbek tillarida",
    heading: "Maxfiylik to‘g‘risidagi kelishuv (NDA)",
    parties: "Hamkorlik muzokaralari uchun o‘zaro NDA",
    scoreText: "2 ta muhim eslatma aniqlandi",
    recommendedAction: "4.1-banddagi qat’iy jarima summasini aniqlashtiring",
    time: "1.2 sek",
    clauses: [
      {
        num: "2.1-band: Maxfiy ma’lumot ta’rifi",
        text: "Tomonlar o‘rtasida yozma yoki elektron shaklda almashilgan barcha texnik va tijorat ma’lumotlari maxfiy hisoblanadi.",
        level: "ok"
      },
      {
        num: "4.1-band: Javobgarlik chorasi",
        text: "Ma’lumot sizib chiqqan taqdirda aybdor tomon isbotlangan zarar bilan birga $50,000 miqdorida qo‘shimcha jarima to‘laydi.",
        level: "high"
      },
      {
        num: "6.2-band: Amal qilish muddati",
        text: "Maxfiylik majburiyati kelishuv bekor qilingandan so‘ng 5 yil davomida o‘z kuchini saqlab qoladi.",
        level: "medium"
      }
    ],
    insights: [
      {
        level: "high",
        title: "Katta miqdordagi qat’iy jarima (4.1-band)",
        desc: "$50,000 jarima real zarardan qat’i nazar undirilishi mumkin. Uni faqat hujjatlashtirilgan to‘g‘ridan-to‘g‘ri zarar bilan almashtiring."
      },
      {
        level: "medium",
        title: "Uzoq maxfiylik muddati (6.2-band)",
        desc: "Tez o‘zgaruvchi IT mahsulotlar uchun 5 yil o‘rniga 2 yoki 3 yillik muddat belgilash maqsadga muvofiq."
      },
      {
        level: "ok",
        title: "O‘zaro teng majburiyat (2.1-band)",
        desc: "Himoya shartlari har ikki tomon uchun bir xil kuchga ega."
      }
    ]
  },
  lease: {
    meta: "9 sahifa, o‘zbek tilida",
    heading: "Tijorat ofisi ijara shartnomasi",
    parties: "Biznes markaz va ijarachi o‘rtasida",
    scoreText: "2 ta muhim eslatma aniqlandi",
    recommendedAction: "8.3-bandga oldindan ogohlantirish muddatini kiriting",
    time: "1.5 sek",
    clauses: [
      {
        num: "4.2-band: Kommunal to‘lovlar",
        text: "Elektr energiyasi va suv sarfi hisoblagich ko‘rsatkichlari bo‘yicha alohida hisob-faktura asosida to‘lanadi.",
        level: "ok"
      },
      {
        num: "8.3-band: Bir tomonlama bekor qilish",
        text: "Ijaraga beruvchi zarurat tug‘ilganda shartnomani bir tomonlama bekor qilish huquqiga ega.",
        level: "high"
      },
      {
        num: "9.1-band: Depozit qaytarish",
        text: "Garov summasi xona topshirilganidan keyin 30 kalendar kuni ichida qaytariladi.",
        level: "medium"
      }
    ],
    insights: [
      {
        level: "high",
        title: "Ogohlantirishsiz chiqarib yuborish xavfi (8.3-band)",
        desc: "Ijaraga beruvchi kamida 60 kun oldin yozma ogohlantirishi shart ekanligini alohida band qilib kiriting."
      },
      {
        level: "medium",
        title: "Depozitni ushlab turish muddati (9.1-band)",
        desc: "30 kunlik muddatni 10 bank kuniga qisqartirish va topshirish dalolatnomasi bilan bog‘lash tavsiya etiladi."
      },
      {
        level: "ok",
        title: "Shaffof kommunal hisob-kitob (4.2-band)",
        desc: "To‘lovlar umumiy tarifga emas, aniq hisoblagich ko‘rsatkichlariga asoslangan."
      }
    ]
  }
};

function renderWorkbench(sampleKey) {
  const sample = DOC_SAMPLES[sampleKey];
  if (!sample) return;

  document.getElementById("workbench-meta").textContent = sample.meta;
  document.getElementById("doc-heading").textContent = sample.heading;
  document.getElementById("doc-parties").textContent = sample.parties;
  document.getElementById("risk-score-text").textContent = sample.scoreText;
  document.getElementById("recommended-action").textContent = sample.recommendedAction;
  document.getElementById("analysis-time").textContent = sample.time;

  const clauseList = document.getElementById("clause-list");
  clauseList.replaceChildren();
  sample.clauses.forEach((clause) => {
    const row = document.createElement("div");
    row.className = "clause-row";
    row.dataset.level = clause.level;

    const num = document.createElement("div");
    num.className = "clause-num";
    num.textContent = clause.num;

    const text = document.createElement("div");
    text.className = "clause-text";
    text.textContent = clause.text;

    row.append(num, text);
    clauseList.appendChild(row);
  });

  const insightList = document.getElementById("insight-list");
  insightList.replaceChildren();
  sample.insights.forEach((insight) => {
    const item = document.createElement("div");
    item.className = "insight-item";
    item.dataset.level = insight.level;

    const title = document.createElement("div");
    title.className = "insight-title";
    title.textContent = insight.title;

    const desc = document.createElement("div");
    desc.className = "insight-desc";
    desc.textContent = insight.desc;

    item.append(title, desc);
    insightList.appendChild(item);
  });
}

function initHeader() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const updateScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    mobileNav.hidden = !isOpen;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initPricingToggle() {
  const billingInputs = document.querySelectorAll('input[name="billing-cycle"]');
  const prices = document.querySelectorAll(".tier-price");
  const teamPeriod = document.getElementById("team-period");

  billingInputs.forEach((input) => {
    input.addEventListener("change", (event) => {
      const mode = event.target.value;
      prices.forEach((priceEl) => {
        priceEl.textContent = priceEl.dataset[mode];
      });
      teamPeriod.textContent =
        mode === "yearly"
          ? "oyiga (yillik to‘lovda), 5 nafar foydalanuvchi"
          : "oyiga, 5 nafar foydalanuvchi";
    });
  });

  document.querySelectorAll("[data-select-plan]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const planSelect = document.getElementById("user-plan");
      planSelect.value = trigger.dataset.selectPlan;
    });
  });
}

function initForm() {
  const form = document.getElementById("access-form");
  const emailInput = document.getElementById("user-email");
  const planSelect = document.getElementById("user-plan");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    feedback.className = "form-feedback";
    if (!emailValid) {
      feedback.classList.add("is-error");
      feedback.textContent = "Iltimos, to‘g‘ri elektron pochta manzilini kiriting.";
      emailInput.focus();
      return;
    }

    feedback.classList.add("is-success");
    feedback.textContent = `So‘rov qabul qilindi (${planSelect.value} rejasi). Demo muhitda email jo‘natish ulanganidan so‘ng ${email} manziliga xat boradi.`;
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  renderWorkbench("service");
  document.querySelectorAll('input[name="doc-sample"]').forEach((input) => {
    input.addEventListener("change", (event) => renderWorkbench(event.target.value));
  });
  initPricingToggle();
  initForm();
});
