// app.js — стартовый экран + аккордеон + слайдеры фото

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* -------------------- START SCREEN -------------------- */
const startScreen = $("#start");
const app = $("#app");
const startBtn = $("#startBtn");

startBtn?.addEventListener("click", () => {
  startScreen.style.display = "none";
  app.hidden = false;

  initAccordion();
  initSliders();

  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* -------------------- ACCORDION -------------------- */
function setExpanded(btn, expanded) {
  btn.setAttribute("aria-expanded", String(expanded));
}

function openAcc(item) {
  const btn = $("[data-acc-trigger]", item);
  const panel = $("[data-acc-panel]", item);
  item.dataset.open = "true";
  panel.hidden = false;
  setExpanded(btn, true);
}

function closeAcc(item) {
  const btn = $("[data-acc-trigger]", item);
  const panel = $("[data-acc-panel]", item);
  item.dataset.open = "false";
  panel.hidden = true;
  setExpanded(btn, false);
}

function toggleAcc(item) {
  const isOpen = item.dataset.open === "true";
  if (isOpen) closeAcc(item);
  else openAcc(item);
}

function initAccordion() {
  const items = $$("[data-acc]");
  items.forEach(closeAcc);

  items.forEach(item => {
    const btn = $("[data-acc-trigger]", item);
    btn.addEventListener("click", () => toggleAcc(item));
  });

  $("#collapseAll")?.addEventListener("click", () => items.forEach(closeAcc));
  $("#expandAll")?.addEventListener("click", () => items.forEach(openAcc));
}

/* -------------------- SLIDERS -------------------- */
function initSliders() {
  const sliders = $$("[data-slider]");

  // Фото из интернета (Unsplash). Можешь заменять ссылки на свои.
  const IMAGES = {
  moscow: [
    "https://images.unsplash.com/photo-1766776971344-0a1408fc6208?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    "https://images.unsplash.com/photo-1616986017320-64375cbb315b?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    "https://images.unsplash.com/photo-1749971496152-f82b5372c730?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    "https://images.unsplash.com/photo-1751700836219-c66c85d714fc?auto=format&fit=crop&fm=jpg&q=80&w=1600"
  ],
  seoul: [
    "https://images.unsplash.com/photo-1556513584-e1cf4603b0ad?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    "https://images.unsplash.com/photo-1758509444769-95567facc5b0?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    "https://images.unsplash.com/photo-1747683203882-25ba3f153a15?auto=format&fit=crop&fm=jpg&q=80&w=1600",
    "https://images.unsplash.com/photo-1757265518684-6518896382ee?auto=format&fit=crop&fm=jpg&q=80&w=1600"
  ]
};

  sliders.forEach((sliderEl) => {
    const key = sliderEl.getAttribute("data-slider"); // "moscow" | "seoul"
    const images = IMAGES[key] || [];
    if (!images.length) return;

    const imgEl = $("[data-img]", sliderEl);
    const prevBtn = $("[data-prev]", sliderEl);
    const nextBtn = $("[data-next]", sliderEl);
    const dotsEl = $("[data-dots]", sliderEl);

    let index = 0;

    // Создаём точки
    dotsEl.innerHTML = "";
    const dots = images.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slider__dot";
      dot.setAttribute("aria-label", `Слайд ${i + 1}`);
      dot.addEventListener("click", () => {
        index = i;
        render();
      });
      dotsEl.appendChild(dot);
      return dot;
    });

    function render() {
      imgEl.src = images[index];
      dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
    }

    function prev() {
      index = (index - 1 + images.length) % images.length;
      render();
    }

    function next() {
      index = (index + 1) % images.length;
      render();
    }

    prevBtn.addEventListener("click", prev);
    nextBtn.addEventListener("click", next);

    // стрелки клавиатуры (когда фокус на слайдере)
    sliderEl.setAttribute("tabindex", "0");
    sliderEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    });

    render();
  });
}