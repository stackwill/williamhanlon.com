import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/newsreader/opsz.css";
import "./styles.css";
import { siteData } from "./content/site";
import { startLavaLamp } from "./lava";
import { getPageMetadata, renderCarouselOutcome, renderPageHtml } from "./render";

document.documentElement.classList.add("js");

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root not found");
}

const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
const currentRoute = currentPath === "/card" ? "card" : currentPath === "/blog" ? "blog" : currentPath.startsWith("/blog/") ? "blog-post" : "home";

document.documentElement.dataset.route = currentRoute;
document.body.dataset.route = currentRoute;
app.innerHTML = renderPageHtml(currentPath);

if (currentRoute === "home") {
  // 3D wax lamp loads after first paint; the 2D shader is the fallback
  const loadLava = () => {
    import("./lava3d")
      .then(({ startLavaLamp3D }) => startLavaLamp3D())
      .catch(() => startLavaLamp());
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(loadLava, { timeout: 1200 });
  } else {
    setTimeout(loadLava, 200);
  }
}

const metadata = getPageMetadata(currentPath);
const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
document.title = metadata.title;
descriptionMeta?.setAttribute("content", metadata.description);

const slides = Array.from(document.querySelectorAll<HTMLElement>(".carousel-slide"));
const dots = Array.from(document.querySelectorAll<HTMLButtonElement>(".carousel-dot"));
const carouselShell = document.querySelector<HTMLElement>(".carousel-shell");
const carouselStatus = document.querySelector<HTMLElement>(".carousel-status-value");
const carouselOutcomeHost = document.querySelector<HTMLElement>(".carousel-outcome-host");

let activeSlide = 0;
let carouselTimer: number | undefined;

const setActiveSlide = (index: number) => {
  if (slides.length === 0) {
    return;
  }

  activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.dataset.active = String(slideIndex === activeSlide);
  });

  dots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeSlide;
    dot.dataset.active = String(isActive);
    dot.setAttribute("aria-current", String(isActive));
  });

  if (carouselStatus) {
    carouselStatus.textContent = `${activeSlide + 1}/${slides.length}`;
  }

  if (carouselOutcomeHost) {
    carouselOutcomeHost.innerHTML = renderCarouselOutcome(siteData.carouselSlides[activeSlide]);
  }
};

const stopCarousel = () => {
  if (carouselTimer) {
    window.clearInterval(carouselTimer);
    carouselTimer = undefined;
  }
};

const startCarousel = () => {
  if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  stopCarousel();
  carouselTimer = window.setInterval(() => {
    setActiveSlide(activeSlide + 1);
  }, 5600);
};

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const index = Number(dot.dataset.index);
    setActiveSlide(index);
    startCarousel();
  });
});

if (carouselShell) {
  carouselShell.addEventListener("mouseenter", stopCarousel);
  carouselShell.addEventListener("mouseleave", startCarousel);
  carouselShell.addEventListener("focusin", stopCarousel);
  carouselShell.addEventListener("focusout", startCarousel);
}

setActiveSlide(0);
startCarousel();

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const proseImages = Array.from(document.querySelectorAll<HTMLImageElement>(".blog-prose img, .article-cover img"));

proseImages.forEach((image) => {
  image.dataset.lightboxSrc = image.currentSrc || image.src;
  image.dataset.lightboxAlt = image.alt;
  image.dataset.lightboxCaption = image.closest("figure")?.querySelector("figcaption")?.textContent ?? image.alt;
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", `Open image: ${image.alt || "article image"}`);
});

const lightboxTriggers = Array.from(document.querySelectorAll<HTMLElement>("[data-lightbox-src]"));
const lightbox = document.createElement("div");
let lightboxLastFocused: HTMLElement | null = null;

lightbox.className = "image-lightbox";
lightbox.hidden = true;
lightbox.innerHTML = `
  <button class="image-lightbox-backdrop" type="button" aria-label="Close full screen image"></button>
  <figure class="image-lightbox-frame" role="dialog" aria-modal="true" aria-labelledby="image-lightbox-caption">
    <button class="image-lightbox-close" type="button" aria-label="Close full screen image">Close</button>
    <img class="image-lightbox-image" alt="" />
    <figcaption class="image-lightbox-caption" id="image-lightbox-caption"></figcaption>
  </figure>
`;

document.body.append(lightbox);

const lightboxImage = lightbox.querySelector<HTMLImageElement>(".image-lightbox-image");
const lightboxCaption = lightbox.querySelector<HTMLElement>(".image-lightbox-caption");
const lightboxCloseControls = Array.from(
  lightbox.querySelectorAll<HTMLButtonElement>(".image-lightbox-close, .image-lightbox-backdrop")
);

const closeLightbox = () => {
  if (lightbox.hidden) {
    return;
  }

  lightbox.dataset.open = "false";
  document.body.dataset.lightboxOpen = "false";

  window.setTimeout(
    () => {
      lightbox.hidden = true;
      lightboxLastFocused?.focus();
      lightboxLastFocused = null;
    },
    reducedMotionQuery.matches ? 0 : 220
  );
};

const openLightbox = (trigger: HTMLElement) => {
  if (!lightboxImage || !lightboxCaption) {
    return;
  }

  lightboxLastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  lightboxImage.src = trigger.dataset.lightboxSrc ?? "";
  lightboxImage.alt = trigger.dataset.lightboxAlt ?? "";
  lightboxCaption.textContent = trigger.dataset.lightboxCaption ?? "";
  lightbox.hidden = false;
  document.body.dataset.lightboxOpen = "true";

  window.requestAnimationFrame(() => {
    lightbox.dataset.open = "true";
    lightboxCloseControls[0]?.focus();
  });
};

lightboxTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger));
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(trigger);
    }
  });
});

lightboxCloseControls.forEach((control) => {
  control.addEventListener("click", closeLightbox);
});

lightboxImage?.addEventListener("click", closeLightbox);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

const scrollRevealTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));

// One short fade-and-rise per block, the first time it scrolls into view.
if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
  scrollRevealTargets.forEach((target) => {
    target.dataset.inview = "true";
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.dataset.inview = "true";
          revealObserver.unobserve(target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px" }
  );

  scrollRevealTargets.forEach((target) => revealObserver.observe(target));
}

reducedMotionQuery.addEventListener("change", () => {
  if (reducedMotionQuery.matches) {
    stopCarousel();
    scrollRevealTargets.forEach((target) => {
      target.dataset.inview = "true";
    });
  } else {
    startCarousel();
  }
});

const alignToCurrentHash = () => {
  const targetId = window.location.hash.slice(1);
  const target = targetId ? document.getElementById(targetId) : null;
  target?.scrollIntoView({ block: "start", behavior: "auto" });
};

alignToCurrentHash();
window.addEventListener("hashchange", alignToCurrentHash);
