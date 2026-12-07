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

  /* Career slider */
  var track = document.querySelector(".track");
  var prev = document.querySelector("[data-prev]");
  var next = document.querySelector("[data-next]");
  if (track && prev && next) {
    var step = function () {
      var card = track.querySelector(".job");
      return card ? card.getBoundingClientRect().width + 16 : 320;
    };
    var update = function () {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* Reels: play on hover (desktop) or with the play button */
  document.querySelectorAll(".reel").forEach(function (reel) {
    var video = reel.querySelector("video");
    var btn = reel.querySelector(".reel__play");
    if (!video || !btn) return;
    var setState = function () {
      var playing = !video.paused;
      btn.textContent = playing ? "❚❚" : "▶";
      btn.setAttribute("aria-label", (playing ? "Pause " : "Play ") + btn.dataset.label);
    };
    btn.addEventListener("click", function () {
      if (video.paused) { video.muted = true; video.play(); } else { video.pause(); }
    });
    if (window.matchMedia("(hover: hover)").matches) {
      reel.addEventListener("mouseenter", function () { video.muted = true; video.play().catch(function () {}); });
      reel.addEventListener("mouseleave", function () { video.pause(); });
    }
    video.addEventListener("play", setState);
    video.addEventListener("pause", setState);
    setState();
  });

  var y = document.querySelectorAll("[data-year]");
  y.forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
