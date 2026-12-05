document.addEventListener("DOMContentLoaded", () => {
  // 1. Hamburger Navigation Toggle
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  function setMenuState(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
  }

  menuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = navLinks.classList.contains("open");
    setMenuState(!isCurrentlyOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
      setMenuState(false);
    }
  });

  // 2. Interactive Google Maps Location Switcher
  const wpsMap = document.getElementById("wps-map");
  const coordBadge = document.getElementById("coord-badge");
  const externalMapLink = document.getElementById("external-map-link");
  const mapLocButtons = document.querySelectorAll(".map-loc-btn");
  const viewMapButtons = document.querySelectorAll(".view-map-btn");
  const aboutSection = document.getElementById("about");

  function updateGoogleMap(lat, lng, zoom, coordsLabel) {
    // Update embedded Google Map (t=h shows hybrid satellite + labels)
    wpsMap.src = `https://maps.google.com/maps?q=${lat},${lng}&t=h&z=${zoom}&output=embed`;
    coordBadge.textContent = coordsLabel;
    externalMapLink.href = `https://www.google.com/maps/@${lat},${lng},${zoom}z`;

    // Sync active state on top map switcher buttons
    mapLocButtons.forEach((btn) => {
      const isMatch =
        btn.getAttribute("data-lat") === lat &&
        btn.getAttribute("data-lng") === lng;
      btn.classList.toggle("active", isMatch);
    });
  }

  mapLocButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const lat = button.getAttribute("data-lat");
      const lng = button.getAttribute("data-lng");
      const zoom = button.getAttribute("data-zoom");
      const coords = button.getAttribute("data-coords");
      updateGoogleMap(lat, lng, zoom, coords);
    });
  });

  viewMapButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const lat = button.getAttribute("data-lat");
      const lng = button.getAttribute("data-lng");
      const zoom = button.getAttribute("data-zoom");
      const coords = button.getAttribute("data-coords");

      updateGoogleMap(lat, lng, zoom, coords);
      aboutSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 3. Filter Key Geographic Features by Region
  const filterButtons = document.querySelectorAll(".filter-btn");
  const featureCards = document.querySelectorAll(".feature-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedFilter = button.getAttribute("data-filter");

      featureCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedFilter === "all" || cardCategory === selectedFilter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 4. Filter Stewardship Actions in "How to Protect Our West Philippine Sea"
  const protectFilterButtons = document.querySelectorAll(".protect-filter-btn");
  const protectCards = document.querySelectorAll(".protect-card");

  protectFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      protectFilterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-protect-filter");

      protectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-protect-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 5. Highlight Active Section Link on Scroll
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });
});