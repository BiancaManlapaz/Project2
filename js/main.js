// IDs of the artworks saved
const savedIds = new Set();

// Update saved count
function updateSavedBadge() {
  const badge = document.getElementById("saved-count");
  if (badge) {
    badge.textContent = "Saved: " + savedIds.size;
  }
}

// Move the carousel
function setupCarousel() {
  const carousel = document.getElementById("carouselExample");
  if (!carousel) {
    return;
  }
  const items = carousel.querySelectorAll(".carousel-item");
  const dots = carousel.querySelectorAll(".carousel-indicators button");
  function showSlide(index) {
    const target = (index + items.length) % items.length;
    items.forEach(function (item, itemIndex) {
      item.classList.toggle("active", itemIndex === target);
    });
    dots.forEach(function (dot, dotIndex) {
      dot.classList.toggle("active", dotIndex === target);
      if (dotIndex === target) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }
  carousel.querySelectorAll(".carousel-control-next").forEach(function (button) {
    button.addEventListener("click", function () {
      const current = Array.from(items).findIndex(function (item) {
        return item.classList.contains("active");
      });
      showSlide(current + 1);
    });
  });
  carousel.querySelectorAll(".carousel-control-prev").forEach(function (button) {
    button.addEventListener("click", function () {
      const current = Array.from(items).findIndex(function (item) {
        return item.classList.contains("active");
      });

      showSlide(current - 1);
    });
  });
  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      showSlide(index);
    });
  });
}

// Build the HTML for one artwork card.
function createCardMarkup(item) {
  return `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card h-100">
        <img class="artwork-img" src="${item.image}" alt="${item.alt}">
        <div class="card-body">
          <h3 class="card-title h5">${item.title}</h3>
          <div class="card-meta">
            <span>${item.category}</span>
            <span>${item.year}</span>
          </div>
          <p class="card-text">${item.description}</p>
          <div class="d-flex gap-2">
            <a class="btn-outline theme-primary" href="detail.html">Details</a>
            <button type="button" class="btn-outline theme-primary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </article>
    </div>`;
}

// Artwork cards
function renderCards() {
  const container = document.getElementById("cards-container");
  if (!container) {
    return;
  }
  container.innerHTML = artworks.map(createCardMarkup).join("");
}

// Toggle saved state
function toggleSaved(button) {
  const id = Number(button.dataset.id);
  if (savedIds.has(id)) {
    savedIds.delete(id);
  } else {
    savedIds.add(id);
  }
  const isSaved = savedIds.has(id);
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  button.classList.toggle("btn-solid", isSaved);
  button.classList.toggle("btn-outline", !isSaved);
  updateSavedBadge();
}

// Listen for clicks
function setupSaveButtons() {
  const container = document.getElementById("cards-container");
  if (!container) {
    return;
  }
  container.addEventListener("click", function (event) {
    const button = event.target.closest(".save-btn");
    if (button) {
      toggleSaved(button);
    }
  });
}

// Switch dark/light mode
  function setupDarkMode() {
  const button = document.getElementById("dark-mode-toggle");
  if (!button) return;
  button.addEventListener("click", function () {
    const root = document.documentElement;
    const goingDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goingDark ? "dark" : "light");
    button.textContent = goingDark ? "Dark mode: On" : "Dark mode: Off";
    button.setAttribute("aria-pressed", String(goingDark));
  });
}

// Show a live character count
function setupCharacterCounter() {
  const message = document.getElementById("message");
  const counter = document.getElementById("char-count");
  if (!message || !counter) {
    return;
  }
  const maxLength = message.maxLength;
  message.addEventListener("input", function () {
    counter.textContent = message.value.length + " / " + maxLength;
  });
}

// Toggle text on detial
function setupReadMore() {
  const button = document.getElementById("read-more-toggle");
  const extraText = document.getElementById("lead-more");
  if (!button || !extraText) {
    return;
  }
  button.addEventListener("click", function () {
    const isHidden = extraText.hidden;
    extraText.hidden = !isHidden;
    button.textContent = isHidden ? "Show less" : "Read more";
    button.setAttribute("aria-expanded", String(isHidden));
  });
}

setupCarousel();
renderCards();
setupSaveButtons();
setupDarkMode();
setupCharacterCounter();
setupReadMore();
updateSavedBadge();
