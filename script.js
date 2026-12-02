// =====================================================
// script.js — ВСЕ АНИМАЦИИ И ИНТЕРАКТИВ TimeFrame
// Подключается в каждой странице: <script src="script.js" defer></script>
// =====================================================

// 1. Ставим тегу <html> класс "js". В style.css блоки .reveal прячутся
//    только при этом классе — если скрипт не загрузится, контент всё равно виден.
document.documentElement.classList.add("js");

// 2. ФОТО-ЗАГЛУШКИ: если файла с фото нет — прячем «сломанную» картинку,
//    если есть — помечаем контейнер классом .loaded (убирается заглушка).
const photoSelector = ".pin img, .photo-frame img, .card-img img, .image-card img, .about-image img, .gallery-thumb img";
document.querySelectorAll(photoSelector).forEach((img) => {
  const holder = img.closest(".pin, .photo-frame, .card-img, .image-card, .about-image, .gallery-thumb");
  const ok = () => holder.classList.add("loaded");
  const fail = () => { img.style.display = "none"; };
  if (img.complete) { img.naturalWidth ? ok() : fail(); }   // картинка уже проверена браузером
  else { img.addEventListener("load", ok); img.addEventListener("error", fail); }
});

// 3. ПОЯВЛЕНИЕ БЛОКОВ И МЯГКИЙ СВЕТ ТЕКСТА ПРИ ПРОКРУТКЕ
const revealItems = document.querySelectorAll(".reveal");
const glowItems = document.querySelectorAll(".glow-scroll");

if (!("IntersectionObserver" in window)) {
  // Очень старый браузер — просто показываем всё
  revealItems.forEach((el) => el.classList.add("visible"));
  glowItems.forEach((el) => el.classList.add("lit"));
} else {
  // IntersectionObserver следит, виден ли элемент на экране
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);   // один раз — и хватит
      }
    });
  }, { threshold: 0.12 });

  const glowObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("lit", entry.isIntersecting));
  }, { threshold: 0.6, rootMargin: "0px 0px -15% 0px" });  // светится, когда в центре экрана

  revealItems.forEach((el) => revealObserver.observe(el));
  glowItems.forEach((el) => glowObserver.observe(el));
}

// 4. STREET PHOTO: ФИЛЬТР ПО КАТЕГОРИЯМ
const chips = document.querySelectorAll(".chip");
const pins = document.querySelectorAll(".pin");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter;   // значение из data-filter="..." в HTML
    pins.forEach((pin) => {
      pin.style.display = (filter === "all" || pin.dataset.cat === filter) ? "" : "none";
    });
  });
});

// 5. STREET PHOTO: ПРОСМОТР НА ВЕСЬ ЭКРАН (клик по фото)
if (pins.length) {
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<button class="lightbox-close" type="button" aria-label="Закрыть">✕</button><img alt="">';
  document.body.appendChild(box);
  const bigImg = box.querySelector("img");

  const close = () => box.classList.remove("open");
  pins.forEach((pin) => {
    pin.addEventListener("click", () => {
      const img = pin.querySelector("img");
      if (!img || !pin.classList.contains("loaded")) return;  // нет фото — нечего открывать
      bigImg.src = img.currentSrc || img.src;
      bigImg.alt = img.alt;
      box.classList.add("open");
    });
  });
  box.addEventListener("click", close);                       // клик в любом месте закрывает
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });  // клавиша Esc
}
