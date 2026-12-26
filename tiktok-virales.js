(() => {
  "use strict";

  const videos = [
    {
      id: "7653294790020205831",
      title: "soy ese 😔",
      src: "https://www.tiktok.com/player/v1/7653294790020205831?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1"
    },
    {
      id: "7648087829850934546",
      title: "bro??",
      src: "https://www.tiktok.com/player/v1/7648087829850934546?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1"
    },
    {
      id: "7656632770646592775",
      title: "JAJAJJAJ",
      src: "https://www.tiktok.com/player/v1/7656632770646592775?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1"
    }
  ];

  const carousel = document.querySelector("#tiktok-carousel");
  if (!carousel) return;

  const frame = carousel.querySelector("#tiktok-frame");
  const counter = carousel.querySelector("#tiktok-counter");
  const dots = Array.from(carousel.querySelectorAll("[data-tiktok-dot]"));
  const title = carousel.querySelector("#tiktok-current-title");
  const previous = carousel.querySelector("[data-tiktok-previous]");
  const next = carousel.querySelector("[data-tiktok-next]");
  const stage = carousel.querySelector(".tiktok-stage");

  let currentIndex = 0;
  let touchStart = null;

  function renderVideo() {
    const video = videos[currentIndex];
    const iframe = document.createElement("iframe");

    iframe.src = video.src;
    iframe.width = "325";
    iframe.height = "578";
    iframe.title = video.title;
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share");
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("loading", "eager");

    // Replacing the iframe unloads the previous TikTok player.
    frame.replaceChildren(iframe);
    title.textContent = video.title;
    counter.textContent = (currentIndex + 1) + " de " + videos.length;
    dots.forEach((dot, index) => {
      const isActive = index === currentIndex;
      dot.classList.toggle("is-active", isActive);
      if (isActive) {
        dot.setAttribute("aria-current", "step");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
    carousel.setAttribute("aria-label", "Carrusel de TikToks. Vídeo " + (currentIndex + 1) + " de " + videos.length + ": " + video.title);
  }

  function goTo(direction) {
    currentIndex = (currentIndex + direction + videos.length) % videos.length;
    renderVideo();
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentIndex = Number(dot.dataset.tiktokDot);
      renderVideo();
    });
  });

  previous.addEventListener("click", () => goTo(-1));
  next.addEventListener("click", () => goTo(1));

  carousel.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(1);
    }
  });

  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    if (event.pointerType === "mouse") return;
    touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });

  stage.addEventListener("pointerup", (event) => {
    if (!touchStart || touchStart.id !== event.pointerId) return;
    const deltaX = event.clientX - touchStart.x;
    const deltaY = event.clientY - touchStart.y;
    touchStart = null;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      goTo(deltaX < 0 ? 1 : -1);
    }
  });

  stage.addEventListener("pointercancel", () => {
    touchStart = null;
  });

  renderVideo();
})();
