const SLIDE_CAPTIONS = {
  "18pm": [
    "1 / 6 — iPhone 18 Pro & Pro Max front and back design",
    "2 / 6 — All 4 finishes: Black, Silver, Glacier, Burgundy",
    "3 / 6 — Apple A20 Pro chip",
    "4 / 6 — Clear Case with MagSafe",
    "5 / 6 — Crossbody Strap design",
    "6 / 6 — Shot on iPhone 18 Pro 48MP Fusion Main camera"
  ],
  "17pm": [
    "1 / 6 — iPhone 17 Pro Max in Cosmic Orange",
    "2 / 6 — Color lineup: Silver, Cosmic Orange, Deep Blue",
    "3 / 6 — Triple 48MP Pro camera system close-up",
    "4 / 6 — iOS 26 Liquid Glass Lock Screen",
    "5 / 6 — TechWoven Case",
    "6 / 6 — Shot with 8x optical-quality Telephoto zoom"
  ]
};

function initSlider(sliderBox) {
  const key = sliderBox.dataset.slider;
  const captions = SLIDE_CAPTIONS[key] || [];
  const windowEl = sliderBox.querySelector(".slider-window");
  const track = sliderBox.querySelector(".slider-track");
  const slides = sliderBox.querySelectorAll(".slide");
  const prevBtn = sliderBox.querySelector(".arrow.prev");
  const nextBtn = sliderBox.querySelector(".arrow.next");
  const captionEl = sliderBox.querySelector(".slide-caption");
  const dotsWrap = sliderBox.querySelector(".dots");

  let index = 0;
  let startX = null;

  const dots = Array.from(slides, (_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Photo ${i + 1}`);
    dot.addEventListener("click", () => showSlide(i));
    dotsWrap.appendChild(dot);
    return dot;
  });

  function showSlide(nextIndex) {
    const total = slides.length;
    index = ((nextIndex % total) + total) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
    captionEl.textContent = captions[index] || `${index + 1} / ${total}`;
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }

  prevBtn.addEventListener("click", () => showSlide(index - 1));
  nextBtn.addEventListener("click", () => showSlide(index + 1));

  windowEl.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("button")) startX = e.clientX;
  });

  windowEl.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    startX = null;
    if (Math.abs(diff) > 40) {
      showSlide(diff < 0 ? index + 1 : index - 1);
    }
  });

  showSlide(0);
}

document.querySelectorAll(".slider-box").forEach(initSlider);
