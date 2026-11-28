const archiveItems = [
  {
    id: "wgt-highlight-reel",
    title: "WGT Night — Main Stage & Crowd Energy",
    type: "video",
    event: "WGT",
    date: "Oct 2026",
    size: "42 MB • MP4",
    poster: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    // Replace with your local video path, e.g. "assets/archive/wgt-highlight.mp4"
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    downloadUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  },
  {
    id: "sports-day-relay",
    title: "Inter-House Sports Day — Track & Spirit",
    type: "photo",
    event: "Sports Day",
    date: "Sep 2026",
    size: "3.4 MB • JPG",
    poster: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=85",
    downloadUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=85"
  },
  {
    id: "valedictory-moments",
    title: "Valedictory Assembly — Matric Blazers & Crowns",
    type: "photo",
    event: "Valedictory",
    date: "Nov 2026",
    size: "4.1 MB • JPG",
    poster: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85",
    downloadUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85"
  },
  {
    id: "class-of-2026-aftermovie",
    title: "Class of 2026 — One Last Chapter Recap",
    type: "video",
    event: "Class Life",
    date: "Nov 2026",
    size: "58 MB • MP4",
    poster: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80",
    // Replace with your local video path, e.g. "assets/archive/class-2026-recap.mp4"
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    downloadUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
  },
  {
    id: "campus-steps-session",
    title: "Grade 12 Steps Session — 82 Learners",
    type: "photo",
    event: "Class Life",
    date: "Aug 2026",
    size: "5.2 MB • JPG",
    poster: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
    url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=85",
    downloadUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=85"
  }
];

const archiveGrid = document.getElementById("archiveGrid");
const archiveSearch = document.getElementById("archiveSearch");
const archiveFilters = document.getElementById("archiveFilters");
const eventFilters = document.getElementById("eventFilters");
const mediaModal = document.getElementById("mediaModal");
const closeMediaModal = document.getElementById("closeMediaModal");
const mediaStage = document.getElementById("mediaStage");

let selectedType = "all";
let selectedEvent = "all";

function renderArchive() {
  const q = archiveSearch.value.trim().toLowerCase();

  const matches = archiveItems.filter((item) => {
    const typeOk = selectedType === "all" || item.type === selectedType;
    const eventOk = selectedEvent === "all" || item.event === selectedEvent;
    const searchOk =
      item.title.toLowerCase().includes(q) ||
      item.event.toLowerCase().includes(q) ||
      item.date.toLowerCase().includes(q);
    return typeOk && eventOk && searchOk;
  });

  if (!matches.length) {
    archiveGrid.innerHTML = `<p class="empty-state">No photos or videos match that filter yet.</p>`;
    return;
  }

  archiveGrid.innerHTML = matches
    .map((item) => {
      const globalIndex = archiveItems.indexOf(item);
      const isVideo = item.type === "video";
      return `
        <article class="archive-card">
          <div class="archive-thumb-wrap" data-index="${globalIndex}">
            <img src="${item.poster}" alt="${item.title}" loading="lazy" />
            <span class="media-type-pill">${isVideo ? "▶ VIDEO" : "📷 PHOTO"}</span>
          </div>
          <div class="archive-card-body">
            <div class="archive-tags">
              <span class="badge-gold">${item.event}</span>
              <small>${item.date} • ${item.size}</small>
            </div>
            <h4>${item.title}</h4>
            <div class="archive-actions">
              <button class="btn-navy-sm preview-btn" data-index="${globalIndex}">
                ${isVideo ? "Play Video" : "View Full"}
              </button>
              <a
                href="${item.downloadUrl}"
                download
                class="btn-gold-sm"
                target="_blank"
                rel="noopener"
              >
                Download ↓
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openMediaModal(index) {
  const item = archiveItems[index];
  if (!item) return;

  mediaStage.innerHTML =
    item.type === "video"
      ? `<video src="${item.url}" poster="${item.poster}" controls autoplay playsinline class="modal-media-el"></video>`
      : `<img src="${item.url}" alt="${item.title}" class="modal-media-el" />`;

  document.getElementById("mediaBadge").textContent = `${item.type.toUpperCase()} • ${item.event}`;
  document.getElementById("mediaTitle").textContent = item.title;
  document.getElementById("mediaMeta").textContent = `${item.date} • ${item.size}`;

  const dlBtn = document.getElementById("modalDownloadBtn");
  dlBtn.href = item.downloadUrl;
  dlBtn.setAttribute("download", "");

  mediaModal.classList.add("open");
}

function closeModal() {
  mediaModal.classList.remove("open");
  mediaStage.innerHTML = ""; // Stops video playback when closed
}

archiveFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  archiveFilters.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedType = btn.dataset.type;
  renderArchive();
});

eventFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".tag-btn");
  if (!btn) return;
  eventFilters.querySelectorAll(".tag-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedEvent = btn.dataset.event;
  renderArchive();
});

archiveSearch.addEventListener("input", renderArchive);

archiveGrid.addEventListener("click", (e) => {
  const trigger = e.target.closest(".archive-thumb-wrap, .preview-btn");
  if (!trigger) return;
  openMediaModal(Number(trigger.dataset.index));
});

closeMediaModal.addEventListener("click", closeModal);
mediaModal.addEventListener("click", (e) => {
  if (e.target === mediaModal) closeModal();
});

renderArchive();

const clearSearchBtn = document.getElementById("clearSearchBtn");

if (searchInput && clearSearchBtn) {
  searchInput.addEventListener("input", () => {
    clearSearchBtn.classList.toggle("visible", searchInput.value.length > 0);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearSearchBtn.classList.remove("visible");
    searchInput.dispatchEvent(new Event("input"));
    searchInput.focus();
  });
}