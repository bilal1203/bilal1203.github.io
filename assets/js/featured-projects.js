// ========================================
// FEATURED PROJECTS (home page and category pages)
// Card clicks open the details modal; the ZoneZero video plays in place.
// ========================================

// =====================================================================
// ZONEZERO VIDEO: paste the YouTube link between the quotes below.
// Any form works: https://youtu.be/ID, https://www.youtube.com/watch?v=ID,
// https://www.youtube.com/shorts/ID, or just the 11-character ID.
// While it is empty, the poster shows without a play button (on every page).
// =====================================================================
var VIDEO_LINKS = {
  zonezero: "https://youtube.com/shorts/7kbRVKdW7T4"
};

// ── FEATURED PROJECTS: open details modal from card or button ──
document.addEventListener("click", function (e) {
  var trigger = e.target.closest && e.target.closest("[data-modal]");
  if (!trigger || typeof openModal !== "function") return;
  // Clicks on the video or on links inside a card should not open the modal
  if (e.target.closest(".video-facade.has-video, a")) return;
  var card = trigger.closest(".fp-card");
  var focusBack = card ? card.querySelector(".fp-more") : trigger;
  openModal(trigger.getAttribute("data-modal"), focusBack);
});

// ── YOUTUBE FACADE ────────────────────────
// Shows a poster until the visitor presses play; only then is the YouTube player loaded.
function parseYouTubeId(value) {
  value = (value || "").trim();
  if (!value) return "";
  if (/^[\w-]{11}$/.test(value)) return value;
  try {
    var url = new URL(value);
    if (url.hostname.indexOf("youtu.be") !== -1) return url.pathname.slice(1, 12);
    if (url.searchParams.get("v")) return url.searchParams.get("v").slice(0, 11);
    var m = url.pathname.match(/\/(shorts|embed|live)\/([\w-]{11})/);
    if (m) return m[2];
  } catch (e) {}
  return "";
}

document.querySelectorAll(".video-facade").forEach(function (facade) {
  var id = parseYouTubeId(VIDEO_LINKS[facade.getAttribute("data-video")] || facade.getAttribute("data-youtube"));
  if (!id) return; // no URL yet: poster only
  var playBtn = facade.querySelector(".video-play");
  if (playBtn) playBtn.hidden = false;
  facade.classList.add("has-video");

  function play() {
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1";
    iframe.title = facade.getAttribute("data-title") || "Video";
    iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    facade.innerHTML = "";
    facade.appendChild(iframe);
    // phones: the wide card strip grows to the video's portrait shape while it plays (mobile.css)
    var box = facade.closest(".fp-visual");
    if (box) box.classList.add("is-playing");
    iframe.focus();
  }

  facade.addEventListener("click", function (e) {
    e.stopPropagation();
    play();
  });
});
