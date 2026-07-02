const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const searchModal = document.querySelector(".search-modal");
const searchInput = document.querySelector(".search-modal input");
const openSearchButtons = document.querySelectorAll("[data-open-search]");
const closeSearchButton = document.querySelector("[data-close-search]");
const favoriteButton = document.querySelector("[data-favorite]");
const filterButtons = document.querySelectorAll("[data-filter]");
const mediaCards = document.querySelectorAll(".media-card");
const filterPills = document.querySelectorAll(".filter-pill");

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

function openSearch() {
  searchModal.hidden = false;
  requestAnimationFrame(() => searchInput?.focus());
}

function closeSearch() {
  searchModal.hidden = true;
}

openSearchButtons.forEach((button) => button.addEventListener("click", openSearch));
closeSearchButton?.addEventListener("click", closeSearch);

searchModal?.addEventListener("click", (event) => {
  if (event.target === searchModal) {
    closeSearch();
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if ((event.metaKey || event.ctrlKey) && key === "k") {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape" && !searchModal.hidden) {
    closeSearch();
  }
});

favoriteButton?.addEventListener("click", () => {
  const active = favoriteButton.classList.toggle("is-active");
  favoriteButton.setAttribute("aria-label", active ? "Remove favorite" : "Favorite");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.filter || "all";

    filterPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.filter === kind);
    });

    mediaCards.forEach((card) => {
      const matched = kind === "all" || card.dataset.kind === kind;
      card.classList.toggle("is-dimmed", !matched);
      card.style.boxShadow = matched && kind !== "all" ? "0 26px 52px rgba(255, 138, 42, 0.28)" : "";
    });
    document.querySelector("#ai-images")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 55, 360)}ms`;
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
