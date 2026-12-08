(function () {
  "use strict";

  /* Photo / video slots: show the styled placeholder until a real file exists */
  function markEmpty(el) {
    var fig = el.closest(".photo");
    if (fig) fig.classList.add("is-empty");
    el.remove();
  }
  document.querySelectorAll(".photo img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) markEmpty(img);
    else img.addEventListener("error", function () { markEmpty(img); });
  });
  document.querySelectorAll(".photo video").forEach(function (video) {
    var src = video.querySelector("source");
    if (src) src.addEventListener("error", function () { markEmpty(video); });
  });

  /* Navigation turns solid once the cover has scrolled away */
  var nav = document.querySelector(".nav");
  var cover = document.querySelector(".cover");
  if (nav && cover && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle("is-solid", !entries[0].isIntersecting);
    }, { rootMargin: "-64px 0px 0px 0px" }).observe(cover);
  } else if (nav) {
    nav.classList.add("is-solid");
  }

  /* Sliders: any scroller marked data-track, with prev/next buttons in the same section */
  document.querySelectorAll("[data-track]").forEach(function (track) {
    var scope = track.closest("section") || document;
    var prev = scope.querySelector("[data-prev]");
    var next = scope.querySelector("[data-next]");
    if (!prev || !next) return;
    var step = function () {
      var item = track.firstElementChild;
      return item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16) : 320;
    };
    var update = function () {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
    });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  /* Reels: play on hover (desktop) or with the play button */
  document.querySelectorAll(".reel").forEach(function (reel) {
    var video = reel.querySelector("video");
    var btn = reel.querySelector(".reel__play");
    if (!video || !btn) return;
    var setState = function () {
      var playing = !video.paused && !video.muted;
      btn.textContent = playing ? "❚❚" : "▶";
      btn.setAttribute("aria-label", (playing ? "Pause " : "Play with sound: ") + btn.dataset.label);
    };
    // the button plays with sound; hovering gives a silent preview
    btn.addEventListener("click", function () {
      if (video.paused || video.muted) {
        document.querySelectorAll(".reel video").forEach(function (v) { if (v !== video) v.pause(); });
        video.muted = false;
        video.play().catch(function () {});
      } else {
        video.pause();
      }
    });
    if (window.matchMedia("(hover: hover)").matches) {
      reel.addEventListener("mouseenter", function () {
        if (video.paused) { video.muted = true; video.play().catch(function () {}); }
      });
      reel.addEventListener("mouseleave", function () { if (video.muted) video.pause(); });
    }
    video.addEventListener("play", setState);
    video.addEventListener("pause", setState);
    video.addEventListener("volumechange", setState);
    setState();
  });

  var y = document.querySelectorAll("[data-year]");
  y.forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
