// =====================================================================
// EASY CODE CONFIG: Put your files inside a "media/" folder next to
// index.html and set their paths & captions below. Leave "" to hide a slot.
// =====================================================================
const MEDIA_CONFIG = {
  heroPhoto: "", // e.g. "media/hero.jpg"
  groupPhoto: "media/WIN_20261211_10_45_01_Pro.jpg", // e.g. "media/group.jpg"
  groupPins: {
    m1: { x: 22, y: 42 },
    m2: { x: 50, y: 42 },
    m3: { x: 78, y: 42 }
  },

  pythonLogo: "", // e.g. "media/python-logo.png"

  talkPhotos: [
    "media/D1_100kRobot.JPG", // Physical AI Talk photo 1, e.g. "media/talk-1.jpg"
    "media/D1_StudentProjectPresentations.JPG", // Physical AI Talk photo 2, e.g. "media/talk-2.jpg"
    ""  // Physical AI Talk photo 3, e.g. "media/talk-3.jpg"
  ],

  rpiBoard: "", // e.g. "media/rpi-board.jpg"
  rpiLogo: "",  // e.g. "media/rpi-logo.png"

  thymioMap: "media/Screenshot 2026-12-11 102344.png", // e.g. "media/thymio-map.png"

  galleries: {
    // Challenge 1: Robotics & AI (Can You Grab It)
    c1: [
      { type: "image", src: "media/Labelling watch pictures wide.jpg", caption: "Labelling watch pictures" },
      { type: "image", src: "media/Simulation testing of the ai model.jpg", caption: "Simulation test — 99.5% accuracy" },
      { type: "video", src: "media/Jetarm identifying watch from unseen angle.mp4", caption: "Sorting unseen face-up watch" },
      { type: "video", src: "media/Jetarm sorting watch landscape.mp4", caption: "sorting watch video" }
    ],

    // Challenge 2: Thymio Robot Challenge
    c2: [
        { type: "image", src: "media/Thymio SUTD final.jpg", caption: "SUTD writing" },
        { type: "image", src: "media/Studying the maze.jpg", caption: "Writing SUTD with straight lines & 90° turns" },
        { type: "video", src: "media/Thymio solving maze portrait.mp4", caption: "Left-wall maze + Twinkle Twinkle" }
    ],

    // Challenge 3: Build with AI (Canteen Rush)
    c3: [
      { type: "image", src: "media/Screenshot 2026-12-10 150258.png", caption: "success rate" }
    ]
  }
};

// --- Apply single image slots ---
function setImageSlot(imgId, placeholderId, src, caption) {
  const img = document.getElementById(imgId);
  const placeholder = document.getElementById(placeholderId);
  if (!img || !placeholder || !src) return;
  img.src = src;
  img.dataset.caption = caption || img.alt || "";
  img.classList.remove("hidden");
  placeholder.classList.add("hidden");
}

setImageSlot("heroPhotoImg", "heroPhotoPlaceholder", MEDIA_CONFIG.heroPhoto, "SUTD ISDT JC1 Programme 2026 — Team 7");
setImageSlot("groupPhotoImg", "groupPhotoPlaceholder", MEDIA_CONFIG.groupPhoto, "Team 7 Group Photo");
setImageSlot("pythonLogoImg", "pythonLogoPlaceholder", MEDIA_CONFIG.pythonLogo, "Python Workshop — Python Logo");
setImageSlot("talkPhoto1Img", "talkPhoto1Placeholder", MEDIA_CONFIG.talkPhotos[0], "Physical AI Talk by Prof Jihong — Photo 1");
setImageSlot("talkPhoto2Img", "talkPhoto2Placeholder", MEDIA_CONFIG.talkPhotos[1], "Physical AI Talk by Prof Jihong — Photo 2");
setImageSlot("talkPhoto3Img", "talkPhoto3Placeholder", MEDIA_CONFIG.talkPhotos[2], "Physical AI Talk by Prof Jihong — Photo 3");
setImageSlot("rpiBoardImg", "rpiBoardPlaceholder", MEDIA_CONFIG.rpiBoard, "Raspberry Pi Workshop — Board");
setImageSlot("rpiLogoImg", "rpiLogoPlaceholder", MEDIA_CONFIG.rpiLogo, "Raspberry Pi Workshop — Logo");
setImageSlot("thymioMapImg", "thymioMapPlaceholder", MEDIA_CONFIG.thymioMap, "Thymio Station 3 — 2D Line Following Map");

// --- Team 7 Group Photo Name Pins ---
(function initGroupPhotoPins() {
  const stage = document.getElementById("groupStage");
  const toggleBtn = document.getElementById("togglePinEditBtn");
  const resetBtn = document.getElementById("resetPinsBtn");
  const readout = document.getElementById("pinCoordsReadout");
  const pins = Array.from(document.querySelectorAll(".name-pin"));

  let canDrag = true;
  let activePin = null;

  function positionPin(pin, xPct, yPct) {
    const clampedX = Math.max(4, Math.min(96, xPct));
    const clampedY = Math.max(6, Math.min(94, yPct));
    pin.dataset.x = clampedX.toFixed(1);
    pin.dataset.y = clampedY.toFixed(1);
    pin.style.left = `${pin.dataset.x}%`;
    pin.style.top = `${pin.dataset.y}%`;
    updateReadout();
  }

  function updateReadout() {
    if (!readout) return;
    const summary = pins
      .map((p) => {
        const label = p.querySelector(".pin-text")?.textContent.trim() || p.dataset.pinId;
        return `${label}: (${p.dataset.x}%, ${p.dataset.y}%)`;
      })
      .join("  |  ");
    readout.textContent = `Label positions (%): ${summary}`;
  }

  pins.forEach((pin) => {
    const cfg = MEDIA_CONFIG.groupPins?.[pin.dataset.pinId];
    const startX = cfg ? cfg.x : parseFloat(pin.dataset.x || "50");
    const startY = cfg ? cfg.y : parseFloat(pin.dataset.y || "50");
    positionPin(pin, startX, startY);

    pin.addEventListener("pointerdown", (e) => {
      if (!canDrag || !stage) return;
      activePin = pin;
      pin.classList.add("dragging");
      pin.setPointerCapture(e.pointerId);
    });

    pin.addEventListener("pointermove", (e) => {
      if (!activePin || activePin !== pin || !stage) return;
      const rect = stage.getBoundingClientRect();
      const xPct = ((e.clientX - rect.left) / rect.width) * 100;
      const yPct = ((e.clientY - rect.top) / rect.height) * 100;
      positionPin(pin, xPct, yPct);
    });

    pin.addEventListener("pointerup", () => {
      if (!activePin) return;
      activePin.classList.remove("dragging");
      activePin = null;
    });
  });

  toggleBtn?.addEventListener("click", () => {
    canDrag = !canDrag;
    toggleBtn.textContent = `Move Name Labels: ${canDrag ? "ON" : "LOCKED"}`;
    pins.forEach((p) => p.classList.toggle("locked", !canDrag));
  });

  resetBtn?.addEventListener("click", () => {
    pins.forEach((pin) => {
      const cfg = MEDIA_CONFIG.groupPins?.[pin.dataset.pinId] || { x: 50, y: 50 };
      positionPin(pin, cfg.x, cfg.y);
    });
  });

  updateReadout();
})();

// --- Render Code-Configured Galleries ---
Object.entries(MEDIA_CONFIG.galleries || {}).forEach(([key, items]) => {
  const grid = document.getElementById(`gallery-${key}`);
  if (!grid) return;

  if (!items || !items.length) {
    grid.innerHTML = `<p class="gallery-empty">Add items to <code>MEDIA_CONFIG.galleries.${key}</code> in <code>script.js</code>.</p>`;
    return;
  }

  items.forEach((item) => {
    const isVideo =
      item.type === "video" || /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(item.src || "");
    const captionText = item.caption || item.src || "";

    const card = document.createElement("div");
    card.className = "media-item";

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "media-thumb-wrap";

    const badge = document.createElement("span");
    badge.className = "media-badge";
    badge.textContent = isVideo ? "Video" : "Photo";

    const mediaEl = document.createElement(isVideo ? "video" : "img");
    mediaEl.src = item.src;
    if (isVideo) {
      mediaEl.muted = true;
      mediaEl.preload = "metadata";
    } else {
      mediaEl.alt = captionText;
    }

    const captionEl = document.createElement("div");
    captionEl.className = "media-caption";
    captionEl.textContent = captionText;

    thumbWrap.appendChild(mediaEl);
    thumbWrap.appendChild(badge);
    card.appendChild(thumbWrap);
    card.appendChild(captionEl);

    thumbWrap.addEventListener("click", () => {
      openLightbox({
        type: isVideo ? "video" : "image",
        src: item.src,
        caption: captionText
      });
    });

    grid.appendChild(card);
  });
});

// --- Full-Screen Lightbox Viewer ---
const lightbox = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxVideo = document.getElementById("lightboxVideo");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox({ type, src, caption }) {
  if (!lightbox || !src) return;
  lightboxImg.classList.add("hidden");
  lightboxVideo.classList.add("hidden");
  lightboxVideo.pause();

  if (type === "video") {
    lightboxVideo.src = src;
    lightboxVideo.classList.remove("hidden");
  } else {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Enlarged view";
    lightboxImg.classList.remove("hidden");
  }

  lightboxCaption.textContent = caption || "";
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.add("hidden");
  lightboxVideo.pause();
}

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

document.querySelectorAll("[data-expand-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-expand-target");
    const targetImg = document.getElementById(targetId);
    if (targetImg && targetImg.src && !targetImg.classList.contains("hidden")) {
      openLightbox({
        type: "image",
        src: targetImg.src,
        caption: targetImg.dataset.caption || targetImg.alt || ""
      });
    }
  });
});