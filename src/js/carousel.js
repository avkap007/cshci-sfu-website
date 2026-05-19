import EmblaCarousel from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import { publicationCard } from "./components.js";

const DEFAULT_OPTIONS = {
  slidesPerView: "3",
  loop: false,
  autoplay: false,
  autoplayDelay: 4000,
  align: "start",
  dragFree: false,
  showArrows: true,
  showDots: true,
};

export function initPublicationsCarousel(root, publications, { demoMode = false } = {}) {
  const viewport = root.querySelector("[data-carousel-viewport]");
  const container = root.querySelector("[data-carousel-container]");
  const prevBtn = root.querySelector("[data-carousel-prev]");
  const nextBtn = root.querySelector("[data-carousel-next]");
  const dotsRoot = root.querySelector("[data-carousel-dots]");
  const arrowsWrap = root.querySelector("[data-carousel-arrows]");

  if (!viewport || !container) return null;

  container.innerHTML = publications
    .map(
      (pub) => `
      <div class="carousel-slide" data-carousel-slide>
        ${publicationCard(pub)}
      </div>
    `,
    )
    .join("");

  let options = { ...DEFAULT_OPTIONS };
  let embla = createEmbla(viewport, options);
  let dotNodes = [];

  function applySlideWidths() {
    container.querySelectorAll("[data-carousel-slide]").forEach((slide) => {
      slide.dataset.slides = options.slidesPerView;
    });
  }

  function updateControlsVisibility() {
    if (arrowsWrap) {
      arrowsWrap.classList.toggle("hidden", !options.showArrows);
    }
    if (dotsRoot) {
      dotsRoot.classList.toggle("hidden", !options.showDots);
    }
  }

  function setupDots() {
    if (!dotsRoot || !options.showDots) return;
    const snapCount = embla.scrollSnapList().length;
    dotsRoot.innerHTML = Array.from({ length: snapCount })
      .map((_, i) => `<button type="button" class="size-2.5 rounded-full bg-neutral-300 transition-colors" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`)
      .join("");

    dotNodes = [...dotsRoot.querySelectorAll("[data-dot]")];
    dotNodes.forEach((dot, index) => {
      dot.addEventListener("click", () => embla.scrollTo(index));
    });
    updateDots();
  }

  function updateDots() {
    if (!dotNodes.length) return;
    const selected = embla.selectedScrollSnap();
    dotNodes.forEach((dot, index) => {
      dot.classList.toggle("bg-black", index === selected);
      dot.classList.toggle("bg-neutral-300", index !== selected);
    });
  }

  const onPrev = () => embla.scrollPrev();
  const onNext = () => embla.scrollNext();

  function bindNav() {
    prevBtn?.removeEventListener("click", onPrev);
    nextBtn?.removeEventListener("click", onNext);
    prevBtn?.addEventListener("click", onPrev);
    nextBtn?.addEventListener("click", onNext);
    embla.on("select", updateDots);
    embla.on("reInit", () => {
      setupDots();
      updateDots();
    });
  }

  function createEmbla(node, opts) {
    const plugins = [];
    if (opts.autoplay) {
      plugins.push(
        Autoplay({
          delay: opts.autoplayDelay,
          stopOnInteraction: false,
        }),
      );
    }

    return EmblaCarousel(
      node,
      {
        loop: opts.loop,
        align: opts.align,
        dragFree: opts.dragFree,
        slidesToScroll: 1,
      },
      plugins,
    );
  }

  function reinitEmbla() {
    embla.destroy();
    applySlideWidths();
    embla = createEmbla(viewport, options);
    bindNav();
    setupDots();
    updateControlsVisibility();
  }

  applySlideWidths();
  bindNav();
  setupDots();
  updateControlsVisibility();

  if (demoMode) {
    mountDemoPanel(root, options, (next) => {
      options = { ...options, ...next };
      reinitEmbla();
    });
  }

  return { embla, getOptions: () => options, reinit: reinitEmbla };
}

function mountDemoPanel(root, initialOptions, onChange) {
  const panel = document.createElement("aside");
  panel.className = "demo-panel";
  panel.setAttribute("aria-label", "Carousel demo controls");
  panel.innerHTML = `
    <div class="mb-3 flex items-center justify-between gap-2">
      <h2 class="text-sm font-bold">Carousel demo</h2>
      <button type="button" data-demo-collapse class="text-xs text-neutral-500 hover:text-black">Hide</button>
    </div>
    <p class="mb-4 text-xs leading-relaxed text-neutral-500">Tune options live for today's review. Remove this panel before launch.</p>
    <div class="row">
      <label for="demo-slides">Slides visible</label>
      <select id="demo-slides" data-demo-slides>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3" selected>3</option>
      </select>
    </div>
    <div class="row">
      <label for="demo-align">Align</label>
      <select id="demo-align" data-demo-align>
        <option value="start" selected>Start</option>
        <option value="center">Center</option>
      </select>
    </div>
    <div class="row flex items-center gap-2">
      <input type="checkbox" id="demo-loop" data-demo-loop />
      <label for="demo-loop" class="!mb-0 normal-case">Loop</label>
    </div>
    <div class="row flex items-center gap-2">
      <input type="checkbox" id="demo-drag" data-demo-drag />
      <label for="demo-drag" class="!mb-0 normal-case">Drag free</label>
    </div>
    <div class="row flex items-center gap-2">
      <input type="checkbox" id="demo-autoplay" data-demo-autoplay />
      <label for="demo-autoplay" class="!mb-0 normal-case">Autoplay</label>
    </div>
    <div class="row">
      <label for="demo-delay">Autoplay delay (ms)</label>
      <input type="range" id="demo-delay" min="2000" max="8000" step="500" value="4000" data-demo-delay />
    </div>
    <div class="row flex items-center gap-2">
      <input type="checkbox" id="demo-arrows" data-demo-arrows checked />
      <label for="demo-arrows" class="!mb-0 normal-case">Show arrows</label>
    </div>
    <div class="row flex items-center gap-2">
      <input type="checkbox" id="demo-dots" data-demo-dots checked />
      <label for="demo-dots" class="!mb-0 normal-case">Show dots</label>
    </div>
  `;

  document.body.appendChild(panel);

  const collapseBtn = panel.querySelector("[data-demo-collapse]");
  let collapsed = false;

  collapseBtn?.addEventListener("click", () => {
    collapsed = !collapsed;
    panel.querySelectorAll(".row, p").forEach((el) => {
      el.classList.toggle("hidden", collapsed);
    });
    collapseBtn.textContent = collapsed ? "Show" : "Hide";
  });

  const slides = panel.querySelector("[data-demo-slides]");
  const align = panel.querySelector("[data-demo-align]");
  const loop = panel.querySelector("[data-demo-loop]");
  const drag = panel.querySelector("[data-demo-drag]");
  const autoplay = panel.querySelector("[data-demo-autoplay]");
  const delay = panel.querySelector("[data-demo-delay]");
  const arrows = panel.querySelector("[data-demo-arrows]");
  const dots = panel.querySelector("[data-demo-dots]");

  slides.value = initialOptions.slidesPerView;
  align.value = initialOptions.align;
  loop.checked = initialOptions.loop;
  drag.checked = initialOptions.dragFree;
  autoplay.checked = initialOptions.autoplay;
  delay.value = initialOptions.autoplayDelay;
  arrows.checked = initialOptions.showArrows;
  dots.checked = initialOptions.showDots;

  const emit = () => {
    onChange({
      slidesPerView: slides.value,
      align: align.value,
      loop: loop.checked,
      dragFree: drag.checked,
      autoplay: autoplay.checked,
      autoplayDelay: Number(delay.value),
      showArrows: arrows.checked,
      showDots: dots.checked,
    });
  };

  [slides, align, loop, drag, autoplay, delay, arrows, dots].forEach((el) => {
    el?.addEventListener("change", emit);
    el?.addEventListener("input", emit);
  });
}
