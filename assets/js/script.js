// ── SPLASH SCREEN ────────────────────────
var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

window.addEventListener("load", function () {
    var splash = document.getElementById("splash-screen");
    if (splash && prefersReducedMotion) {
        splash.style.display = "none";
        var heyNow = document.querySelector('.hey');
        if (heyNow) heyNow.classList.add('popup');
    } else if (splash) {
        // Pace variation: randomly toggle fast/normal to make rings breathe
        var paceTimer = null;
        function schedulePaceChange() {
            var delay = 600 + Math.random() * 900; // 0.6s-1.5s
            paceTimer = setTimeout(function () {
                if (Math.random() > 0.45) {
                    splash.classList.add("pace-fast");
                    splash.classList.remove("pace-normal");
                } else {
                    splash.classList.remove("pace-fast");
                    splash.classList.add("pace-normal");
                }
                schedulePaceChange();
            }, delay);
        }
        schedulePaceChange();

        setTimeout(function () {
            clearTimeout(paceTimer);
            splash.classList.add("splash-fade-out");
            setTimeout(function () {
                splash.style.display = "none";
                var hey = document.querySelector('.hey');
                if (hey) hey.classList.add('popup');
            }, 600);
        }, 2600);
    }
});
// ── SPLASH SCREEN END ─────────────────────

// switch for setting
function settingtoggle() {
  document.getElementById("setting-container").classList.toggle('settingactivate');
  document.getElementById("visualmodetogglebuttoncontainer").classList.toggle('visualmodeshow');
}

function visualmode() {
  document.body.classList.toggle("light-mode");
  var elements = document.querySelectorAll(".needtobeinvert");
  elements.forEach(function (element) {
    element.classList.toggle("invertapplied");
  });
  
  // Update icon based on current theme
  const icon = document.getElementById("theme-toggle-icon");
  if (icon) {
    icon.textContent = document.body.classList.contains("light-mode") ? "🌙" : "☀️";
  }
  
  // Save preference to localStorage (can throw in private mode)
  try {
    localStorage.setItem("theme", document.body.classList.contains("light-mode") ? "light" : "dark");
  } catch (e) {}
}

function scrollToActiveMenuItem() {
  const activeMenuItem = document.querySelector('.mobile-navbar-tabs-li.activeThismobiletab');
  if (activeMenuItem) {
      setTimeout(() => {
          activeMenuItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300); // Delay to allow menu opening animation to complete
  }
}

let emptyArea = document.getElementById("emptyarea");
let mobileTogglemenu = document.getElementById("mobiletogglemenu");
// toggle menu by clicking on hamburger
function hamburgerMenu() {
  document.body.classList.toggle("stopscrolling");
  document.getElementById("mobiletogglemenu").classList.toggle("show-toggle-menu");
  document.getElementById("burger-bar1").classList.toggle("hamburger-animation1");
  document.getElementById("burger-bar2").classList.toggle("hamburger-animation2");
  document.getElementById("burger-bar3").classList.toggle("hamburger-animation3");
  var isOpen = mobileTogglemenu.classList.contains('show-toggle-menu');
  setHamburgerState(isOpen);
  if (isOpen) {
    scrollToActiveMenuItem();
  }
}

function setHamburgerState(isOpen) {
  var btn = document.getElementById("hamburger-button");
  if (!btn) return;
  btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  btn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}
// close mobile toggle menu by clicking on LI
function hidemenubyli() {
  document.body.classList.toggle("stopscrolling");
  document.getElementById("mobiletogglemenu").classList.remove("show-toggle-menu");
  document.getElementById("burger-bar1").classList.remove("hamburger-animation1");
  document.getElementById("burger-bar2").classList.remove("hamburger-animation2");
  document.getElementById("burger-bar3").classList.remove("hamburger-animation3");
  setHamburgerState(false);
}

const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('.navbar .navbar-tabs .navbar-tabs-ul li');
const mobilenavLi = document.querySelectorAll('.mobiletogglemenu .mobile-navbar-tabs-ul li');

window.addEventListener('scroll', () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  })

  mobilenavLi.forEach(li => {
    li.classList.remove('activeThismobiletab');
    if (li.classList.contains(current)) {
      li.classList.add('activeThismobiletab')
    }
  })
  navLi.forEach(li => {
    li.classList.remove('activeThistab');
    if (li.classList.contains(current)) {
      li.classList.add('activeThistab')
    }
  })
})
console.log('%c Designed and Developed by Ahmad Bilal ', 'background-image: linear-gradient(90deg,#8000ff,#6bc5f8); color: white;font-weight:900;font-size:1rem; padding:20px;');



let mybutton = document.getElementById("backtotopbutton");
window.onscroll = function () {
  scrollFunction()
};

function scrollFunction() {
  if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
    mybutton.style.display = "block";
  }
  else {
    mybutton.style.display = "none";

  }
}

function scrolltoTopfunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}
// document.addEventListener("contextmenu", function (e){
//   e.preventDefault();
// }, false);

document.addEventListener("contextmenu", function (e) {
  // Only block right-click on the profile picture, not project images
  if (e.target.nodeName === "IMG") {
    const isProfilePic = e.target.closest('.dp') !== null;
    const isNavAvatar  = e.target.id === "nav-avatar";
    const isFooterAv   = e.target.closest('.footer-avatar-container') !== null;
    if (isProfilePic || isNavAvatar || isFooterAv) {
      e.preventDefault();
    }
    // Project card images, skill logos, cert logos → context menu allowed
  }
}, false);




let Pupils = document.getElementsByClassName('footer-pupil');
let pupilsArr = Array.from(Pupils);

let pupilStartPoint = -5;
let pupilRangeX = 10;
let pupilRangeY = 7.5;

// mouse X 
let mouseXStartPoint = 0;
let mouseXEndPoint = window.innerWidth;
let currentXPosition = 0;
let fracXValue = 0;


// mouse Y position 
let mouseYEndPoint = window.innerHeight;
let currentYPosition = 0;
let fracYValue = 0;

let mouseXRange = mouseXEndPoint - mouseXStartPoint;

const mouseMove = (event) => {
  currentXPosition = event.clientX - mouseXStartPoint;
  fracXValue = currentXPosition / mouseXRange;

  currentYPosition = event.clientY;
  fracYValue = currentYPosition / mouseYEndPoint;

  // footer
  let pupilXCurrrentPosition = pupilStartPoint + (fracXValue * pupilRangeX);
  let pupilYCurrrentPosition = pupilStartPoint + (fracYValue * pupilRangeY);

  // footer
  pupilsArr.forEach((curPupil) => {
    curPupil.style.transform = `translate(${pupilXCurrrentPosition}px, ${pupilYCurrrentPosition}px)`;
  })

}

const windowResize = (event) => {
  mouseXEndPoint = window.innerWidth;
  mouseYEndPoint = window.innerHeight;
  mouseXRange = mouseXEndPoint - mouseXStartPoint;
}


window.addEventListener('mousemove', mouseMove);
window.addEventListener('resize', windowResize);

(function() {
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
  const icon = document.getElementById("theme-toggle-icon");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    document.querySelectorAll(".needtobeinvert").forEach(function (el) { el.classList.add("invertapplied"); });
    if (icon) icon.textContent = "🌙";
  } else {
    if (icon) icon.textContent = "☀️";
  }
})();

// ── CUSTOM CURSOR ─────────────────────────
// Listeners are attached once (the old version re-attached hover listeners on every mouse move).
(function () {
  var cursorInner = document.getElementById("cursor-inner");
  var cursorOuter = document.getElementById("cursor-outer");
  if (!cursorInner || !cursorOuter) return;
  if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;

  document.addEventListener("mousemove", function (e) {
    cursorInner.style.left = e.clientX + "px";
    cursorInner.style.top = e.clientY + "px";
    cursorOuter.animate(
      { left: e.clientX + "px", top: e.clientY + "px" },
      { duration: 500, fill: "forwards" }
    );
  }, { passive: true });

  var HOVER_TARGETS = "a, label, button, [data-modal]";
  document.addEventListener("mouseover", function (e) {
    if (e.target.closest && e.target.closest(HOVER_TARGETS)) {
      cursorInner.classList.add("hover");
      cursorOuter.classList.add("hover");
    }
  });
  document.addEventListener("mouseout", function (e) {
    if (e.target.closest && e.target.closest(HOVER_TARGETS)) {
      cursorInner.classList.remove("hover");
      cursorOuter.classList.remove("hover");
    }
  });
})();

// ── SCROLL ANIMATIONS (AOS) ───────────────
if (window.AOS) {
  AOS.init({ disable: prefersReducedMotion });
}


/* ============================================================
   ADD THIS CODE to the bottom of assets/js/script.js
   
   Uses IntersectionObserver to watch the Experience section.
   When the section's HEADING enters the viewport, it adds
   the class "timeline-visible" which fades the vertical line in.
   This way the line is never visible before the heading is seen.
   ============================================================ */

(function () {
    var experienceSection = document.getElementById('experience');
    if (!experienceSection) return;

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    experienceSection.classList.add('timeline-visible');
                    observer.disconnect();
                }
            });
        },
        {
            /* Fire when the Experience HEADING itself enters the screen.
               rootMargin '0px 0px 0px 0px' means: trigger as soon as
               ANY part of #experience enters the viewport from below.
               The heading is at the top of #experience so this fires
               exactly when the heading scrolls into view. */
            rootMargin: '0px 0px 0px 0px',
            threshold: 0
        }
    );

    observer.observe(experienceSection);
})();

/* ============================================================
   Experience timeline line draws itself as you scroll down the section
   (desktop centre line and the phone side line). Sets --tl-progress
   (0 to 1) on .experience-timeline-div; styles.css scales the line by it.
   With reduced motion the variable is never set, so the full line shows.
   ============================================================ */
(function () {
    var tl = document.querySelector('.experience-timeline-div');
    if (!tl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var queued = false;
    function drawLine() {
        queued = false;
        var r = tl.getBoundingClientRect();
        if (!r.height) return;
        var p = (window.innerHeight * 0.7 - r.top) / r.height;
        tl.style.setProperty('--tl-progress', Math.max(0, Math.min(1, p)).toFixed(3));
    }
    function queue() {
        if (!queued) { queued = true; requestAnimationFrame(drawLine); }
    }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    drawLine();
})();

/* ============================================================
   PASTE at bottom of assets/js/script.js
   (Remove any previous avatar sticky code first)

   Creates a fixed avatar beside the theme toggle button.
   Eyes track the cursor. Hides when footer is in view
   so the original footer avatar takes over seamlessly.
   ============================================================ */

(function () {
    var footerAvatarContainer = document.querySelector('.footer-avatar-container');
    var footerEl = document.getElementById('footer');
    if (!footerAvatarContainer || !footerEl) return;

    /* Build sticky avatar */
    var stickyAvatar = document.createElement('div');
    stickyAvatar.classList.add('footer-avatar-sticky');
    stickyAvatar.innerHTML = [
        '<img src="assets/images/footer-avatar-ahmad.webp" width="440" height="400"',
        '     alt="" class="footer-avatar-img" />',
        '<div class="footer-avatar-face">',
        '  <div class="footer-avatar-eye footer-left-eye">',
        '    <div class="footer-pupil" id="sticky-pupil-left"></div>',
        '  </div>',
        '  <div class="footer-avatar-eye footer-right-eye">',
        '    <div class="footer-pupil" id="sticky-pupil-right"></div>',
        '  </div>',
        '</div>'
    ].join('');
    document.body.appendChild(stickyAvatar);

    var stickyPupils = stickyAvatar.querySelectorAll('.footer-pupil');

    /* 
       Eye tracking: calculate direction FROM the avatar's eye center
       TOWARD the cursor, then move pupil in that direction.
       
       Max pupil travel range (in px) - same as original
    */
    var maxX = 5;
    var maxY = 4;

    window.addEventListener('mousemove', function (e) {
        /* Get avatar face center position on screen */
        var avatarFace = stickyAvatar.querySelector('.footer-avatar-face');
        if (!avatarFace) return;

        var faceRect = avatarFace.getBoundingClientRect();
        var faceCenterX = faceRect.left + faceRect.width / 2;
        var faceCenterY = faceRect.top + faceRect.height / 2;

        /* Vector from face center to cursor */
        var dx = e.clientX - faceCenterX;
        var dy = e.clientY - faceCenterY;

        /* Normalize to get direction, then scale to max travel range */
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance === 0) return;

        /* Cap the travel - pupils shouldn't move more than maxX/maxY px */
        var px = (dx / distance) * Math.min(distance / 30, maxX);
        var py = (dy / distance) * Math.min(distance / 30, maxY);

        stickyPupils.forEach(function (p) {
            p.style.transform = 'translate(' + px + 'px, ' + py + 'px)';
        });
    });

    /* Dock/undock */
    function checkDock() {
        var footerTop = footerEl.getBoundingClientRect().top;
        if (footerTop <= window.innerHeight) {
            stickyAvatar.classList.add('hidden');
            footerAvatarContainer.style.opacity = '1';
        } else {
            stickyAvatar.classList.remove('hidden');
            footerAvatarContainer.style.opacity = '0';
        }
    }

    window.addEventListener('scroll', checkDock, { passive: true });
    checkDock();
})();
// ── NAV LINKS: land every section title just below the floating nav bar ──
// Plain #anchor jumps put most titles under the bar (and Skills too low), so we scroll ourselves.
(function () {
  var GAP = 30; // space between the bottom of the nav bar and the section title

  function navBottom() {
    var bars = document.querySelectorAll(".navbar, .hamburger-container, header");
    var bottom = 0;
    bars.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.height > 0 && r.top < 60 && r.bottom < window.innerHeight / 3) bottom = Math.max(bottom, r.bottom);
    });
    return bottom || 115;
  }

  // Position on the page, ignoring the scroll-in animation offset (AOS moves titles down before they appear)
  function pageTop(el) {
    var top = el.getBoundingClientRect().top + window.scrollY;
    for (var node = el; node && node !== document.body; node = node.parentElement) {
      var t = getComputedStyle(node).transform;
      var m = t && t !== "none" && t.match(/matrix\(([^)]+)\)/);
      if (m) top -= parseFloat(m[1].split(",")[5]) || 0;
    }
    return top;
  }

  function scrollToSection(id, smooth) {
    var behavior = smooth && !prefersReducedMotion ? "smooth" : "auto";
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: behavior });
      return true;
    }
    var section = document.getElementById(id);
    if (!section) return false;
    var title = section.querySelector(".section-heading") || section;
    window.scrollTo({ top: Math.max(0, pageTop(title) - navBottom() - GAP), behavior: behavior });
    return true;
  }

  // Keep the address bar clean: no "#skills" etc. after jumping to a section
  function clearHash() {
    if (location.hash && history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  // Every in-page link (nav bar, phone menu, "See featured projects") scrolls
  // without changing the URL. The skip link keeps its normal focus behaviour.
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href^="#"]');
    if (!link || link.classList.contains("skip-link")) return;
    var id = link.getAttribute("href").slice(1);
    if (id && scrollToSection(id, true)) {
      e.preventDefault();
      clearHash();
    }
  });

  // Arriving with a #section in the URL (for example "Back to Portfolio" on a
  // category page): jump there, then drop the #section from the address bar
  window.addEventListener("load", function () {
    var id = location.hash.slice(1);
    if (!id) return;
    setTimeout(function () {
      if (scrollToSection(id, false)) clearHash();
    }, 50);
  });
})();

/* ============================================================
   HERO CODE CARD (desktop 1024px+): types the code in once,
   after the page has loaded and the splash screen is gone.
   Reduced motion or narrow screens: the full code shows at once.
   ============================================================ */
(function () {
  var card = document.getElementById("hero-code");
  if (!card) return;
  var body = card.querySelector(".hero-code-body");
  var lines = Array.prototype.slice.call(body.querySelectorAll(".ln"));
  var cursor = document.createElement("span");
  cursor.className = "hero-code-cursor";

  var wide = window.matchMedia("(min-width: 1024px)").matches;
  if (prefersReducedMotion || !wide || !lines.length) {
    lines[lines.length - 1].appendChild(cursor);
    card.classList.add("is-done");
    return;
  }

  // Empty every line now (the splash covers the hero), remembering the text
  var plan = lines.map(function (line) {
    var nodes = [];
    var walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      nodes.push({ node: walker.currentNode, text: walker.currentNode.nodeValue });
    }
    nodes.forEach(function (n) { n.node.nodeValue = ""; });
    return { line: line, nodes: nodes };
  });
  card.classList.add("is-waiting");

  var li = 0, ni = 0, ci = 0;
  function step() {
    var cur = plan[li];
    cur.line.appendChild(cursor);
    var n = cur.nodes[ni];
    if (n && ci < n.text.length) {
      ci++;
      n.node.nodeValue = n.text.slice(0, ci);
      var ch = n.text.charAt(ci - 1);
      return setTimeout(step, ch === " " ? 10 : 16 + Math.random() * 20);
    }
    if (n) { ni++; ci = 0; return step(); }
    // end of this line
    li++; ni = 0; ci = 0;
    if (li < plan.length) return setTimeout(step, 120);
    card.classList.remove("is-typing");
    card.classList.add("is-done"); // cursor stays, blinking at the end
  }

  var started = false;
  function start() {
    if (started) return;
    started = true;
    card.classList.remove("is-waiting");
    card.classList.add("is-typing");
    setTimeout(step, 450);
  }

  function afterLoad() {
    var splash = document.getElementById("splash-screen");
    var gone = function () { return !splash || splash.style.display === "none" || getComputedStyle(splash).display === "none"; };
    if (gone()) return setTimeout(start, 300);
    var mo = new MutationObserver(function () {
      if (gone()) { mo.disconnect(); setTimeout(start, 300); }
    });
    mo.observe(splash, { attributes: true, attributeFilter: ["style", "class"] });
    setTimeout(function () { mo.disconnect(); start(); }, 6000); // safety net
  }
  if (document.readyState === "complete") afterLoad();
  else window.addEventListener("load", afterLoad);
})();
