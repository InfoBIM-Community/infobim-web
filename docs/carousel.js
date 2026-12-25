/* Hero media carousel. Reads INFOBIM_MEDIA. No third-party code. */
(function () {
  var root = document.getElementById("carousel");
  var track = document.getElementById("carousel-track");
  var caption = document.getElementById("carousel-caption");
  if (!root || !track || !caption || !window.INFOBIM_MEDIA || !INFOBIM_MEDIA.length) return;

  var slides = INFOBIM_MEDIA;
  var index = 0;
  var timer = 0;
  var paused = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dots = root.querySelector(".carousel-dots");

  function lang() {
    var value = document.documentElement.lang;
    if (value === "en") return "en";
    if (value === "es") return "es";
    return "pt";
  }

  function phrase(key) {
    var table = window.I18N;
    var pack = table && table[lang()];
    if (pack && pack[key]) return pack[key];
    return "";
  }

  function slidePhrase(n, total) {
    var template = phrase("carousel.slide") || "Slide {n} de {total}";
    return template.replace("{n}", String(n)).replace("{total}", String(total));
  }

  function captionText(item) {
    var text = item.caption || {};
    return text[lang()] || text.pt || text.en || text.es || "";
  }

  function kind(item) {
    if (item.type) return item.type;
    var src = String(item.src || "");
    if (/\.(mp4|webm)(\?|#|$)/i.test(src)) return "video";
    if (/youtu\.?be|youtube\.com/i.test(src)) return "youtube";
    if (/vimeo\.com/i.test(src)) return "vimeo";
    return "image";
  }

  function youtubeId(src) {
    var match = String(src).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
    return match ? match[1] : "";
  }

  function vimeoId(src) {
    var match = String(src).match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return match ? match[1] : "";
  }

  function mount(item, i) {
    var slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.id = "carousel-slide-" + i;
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", slidePhrase(i + 1, slides.length) + ". " + captionText(item));
    var type = kind(item);
    if (type === "image") {
      var img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      img.draggable = false;
      slide.appendChild(img);
    } else if (type === "video") {
      var video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.controls = true;
      video.preload = "none";
      if (item.poster) video.poster = item.poster;
      video.dataset.src = item.src;
      slide.appendChild(video);
    } else {
      var frame = document.createElement("div");
      frame.className = "carousel-embed";
      frame.dataset.kind = type;
      frame.dataset.src = item.src;
      slide.appendChild(frame);
    }
    return slide;
  }

  slides.forEach(function (item, i) {
    track.appendChild(mount(item, i));
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-controls", "carousel-slide-" + i);
    dot.addEventListener("click", function () { go(i); });
    dots.appendChild(dot);
  });

  function nodes() { return track.children; }

  function loadMedia(slide, item) {
    var type = kind(item);
    if (type === "video") {
      var video = slide.querySelector("video");
      if (video && !video.src) video.src = video.dataset.src;
      return;
    }
    if (type !== "youtube" && type !== "vimeo") return;
    var holder = slide.querySelector(".carousel-embed");
    if (!holder || holder.querySelector("iframe")) return;
    var iframe = document.createElement("iframe");
    iframe.title = captionText(item);
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;
    iframe.setAttribute("allow", "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen");
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    if (type === "youtube") {
      var id = youtubeId(item.src);
      if (!id) return;
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id;
    } else {
      var vid = vimeoId(item.src);
      if (!vid) return;
      iframe.src = "https://player.vimeo.com/video/" + vid;
    }
    holder.appendChild(iframe);
  }

  function stopMedia(slide) {
    var video = slide.querySelector("video");
    if (video && !video.paused) video.pause();
  }

  function isVideoSlide(i) {
    var type = kind(slides[i]);
    return type === "video" || type === "youtube" || type === "vimeo";
  }

  function go(next) {
    var count = slides.length;
    index = (next + count) % count;
    track.style.transform = "translateX(" + (-index * 100) + "%)";
    Array.prototype.forEach.call(nodes(), function (slide, i) {
      var on = i === index;
      slide.setAttribute("aria-hidden", on ? "false" : "true");
      if (on) loadMedia(slide, slides[i]);
      else stopMedia(slide);
    });
    Array.prototype.forEach.call(dots.children, function (dot, i) {
      var on = i === index;
      dot.setAttribute("aria-selected", on ? "true" : "false");
      dot.tabIndex = on ? 0 : -1;
      dot.setAttribute("aria-label", slidePhrase(i + 1, count));
    });
    caption.textContent = captionText(slides[index]);
    var current = nodes()[index];
    var video = current.querySelector("video");
    if (video && !reduce && kind(slides[index]) === "video") {
      var play = video.play();
      if (play && play.catch) play.catch(function () {});
    }
    restartTimer();
  }

  function step(dir) { go(index + dir); }

  function stopTimer() {
    if (timer) window.clearInterval(timer);
    timer = 0;
  }

  function restartTimer() {
    stopTimer();
    if (reduce || paused || isVideoSlide(index) || slides.length < 2) return;
    if (kind(slides[index]) !== "image") return;
    timer = window.setInterval(function () { go(index + 1); }, 5000);
  }

  root.querySelectorAll(".carousel-arrow").forEach(function (button) {
    button.addEventListener("click", function () {
      step(Number(button.getAttribute("data-dir")));
    });
  });

  root.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
  });

  root.addEventListener("mouseenter", function () { paused = true; stopTimer(); });
  root.addEventListener("mouseleave", function () { paused = false; restartTimer(); });
  root.addEventListener("focusin", function () { paused = true; stopTimer(); });
  root.addEventListener("focusout", function (event) {
    if (!root.contains(event.relatedTarget)) { paused = false; restartTimer(); }
  });

  var startX = 0;
  var tracking = false;
  root.addEventListener("pointerdown", function (event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button, a, video, iframe")) return;
    tracking = true;
    startX = event.clientX;
  });
  root.addEventListener("pointerup", function (event) {
    if (!tracking) return;
    tracking = false;
    var delta = event.clientX - startX;
    if (Math.abs(delta) < 40) return;
    step(delta < 0 ? 1 : -1);
  });
  root.addEventListener("pointercancel", function () { tracking = false; });

  document.addEventListener("infobim:lang", function () {
    caption.textContent = captionText(slides[index]);
    Array.prototype.forEach.call(nodes(), function (slide, i) {
      slide.setAttribute("aria-label", slidePhrase(i + 1, slides.length) + ". " + captionText(slides[i]));
    });
    Array.prototype.forEach.call(dots.children, function (dot, i) {
      dot.setAttribute("aria-label", slidePhrase(i + 1, slides.length));
    });
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopTimer();
    else restartTimer();
  });

  go(0);
})();
