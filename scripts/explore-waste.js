// Explore Waste: search, filters, details panel

var wasteInfo = {
  "Plastic Bottle": {
    subtitle: "PET Type 1 Plastic",
    status: "Widely Recycled",
    statusColor: "bg-[#9df1ae] text-[#267344]",
    icon: "recycling",
    steps: [
      {
        icon: "water_drop",
        title: "Empty contents",
        text: "Pour out all liquid. A quick rinse helps.",
      },
      {
        icon: "compress",
        title: "Crush bottle",
        text: "Squeeze it to save space in the bin.",
      },
      {
        icon: "check_box",
        title: "Keep cap on",
        text: "Leave the plastic cap on the bottle.",
      },
    ],
  },
  "Mixed Paper": {
    subtitle: "Paper / Cardboard",
    status: "Widely Recycled",
    statusColor: "bg-[#9df1ae] text-[#267344]",
    icon: "description",
    steps: [
      {
        icon: "water_drop",
        title: "Keep dry",
        text: "Wet paper cannot be recycled well.",
      },
      {
        icon: "content_cut",
        title: "Remove plastic windows",
        text: "Take off any plastic parts first.",
      },
      {
        icon: "inventory_2",
        title: "Flatten boxes",
        text: "Break cardboard boxes flat.",
      },
    ],
  },
  "Glass Bottle": {
    subtitle: "Glass – all colours",
    status: "Widely Recycled",
    statusColor: "bg-[#9df1ae] text-[#267344]",
    icon: "liquor",
    steps: [
      {
        icon: "water_drop",
        title: "Rinse lightly",
        text: "A quick rinse is enough.",
      },
      {
        icon: "remove_circle",
        title: "Remove lids",
        text: "Take off metal or plastic lids.",
      },
      {
        icon: "warning",
        title: "No broken glass",
        text: "Broken glass needs special handling.",
      },
    ],
  },
  "Food Scraps": {
    subtitle: "Organic / Compostable",
    status: "Compostable",
    statusColor: "bg-[#ccebd7] text-gray-700",
    icon: "compost",
    steps: [
      {
        icon: "shopping_bag",
        title: "Use compostable bags",
        text: "Only use bags that can compost.",
      },
      {
        icon: "block",
        title: "No meat or dairy",
        text: "Home compost usually skips meat and dairy.",
      },
      {
        icon: "yard",
        title: "Add leaves or grass",
        text: "This helps the compost work better.",
      },
    ],
  },
  "Old Smartphone": {
    subtitle: "Electronic Waste",
    status: "Special Drop-off Required",
    statusColor: "bg-[#f8caca] text-[#963939]",
    icon: "smartphone",
    steps: [
      {
        icon: "phonelink_erase",
        title: "Wipe your data",
        text: "Factory reset and remove SIM card.",
      },
      {
        icon: "location_on",
        title: "Take to e-waste centre",
        text: "Do not put phones in normal bins.",
      },
      {
        icon: "battery_full",
        title: "Remove battery if possible",
        text: "Some places want batteries separate.",
      },
    ],
  },
  "Aluminum Can": {
    subtitle: "Metal – Aluminum",
    status: "Widely Recycled",
    statusColor: "bg-[#9df1ae] text-[#267344]",
    icon: "delete",
    steps: [
      {
        icon: "water_drop",
        title: "Rinse the can",
        text: "Empty and rinse it first.",
      },
      {
        icon: "compress",
        title: "Crush if you can",
        text: "Crushing saves space.",
      },
      {
        icon: "recycling",
        title: "Can be recycled many times",
        text: "Aluminum stays useful almost forever.",
      },
    ],
  },
};

var searchInput = document.getElementById("searchInput");
var filterButtons = document.querySelectorAll("[data-category-filter]");
var cards = document.querySelectorAll(".cards-area > div[data-category]");
var detailsBox = document.querySelector("aside");

var comingSearch = localStorage.getItem("wasteSearch");
var comingCategory = localStorage.getItem("selectedCategory");
localStorage.removeItem("wasteSearch");
localStorage.removeItem("selectedCategory");

var categoryMap = {
  Plastic: "recyclable",
  Paper: "recyclable",
  Glass: "recyclable",
  Metal: "recyclable",
  "Organic Waste": "compostable",
  "E-Waste": "e-waste",
};

function setActiveFilter(category) {
  filterButtons.forEach(function (btn) {
    if (btn.dataset.categoryFilter === category) {
      btn.classList.add("text-white", "bg-[#087f35]");
      btn.classList.remove("border", "border-[#c5ccbd]", "bg-transparent");
    } else {
      btn.classList.remove("text-white", "bg-[#087f35]");
      btn.classList.add("border", "border-[#c5ccbd]", "bg-transparent");
    }
  });
}

function filterCards(searchText, category) {
  var text = (searchText || "").toLowerCase();
  cards.forEach(function (card) {
    var cardType = card.dataset.category;
    var h3 = card.querySelector("h3");
    var title = h3 ? h3.textContent.toLowerCase() : "";
    var matchesSearch = !text || title.indexOf(text) !== -1;
    var matchesCategory = category === "all" || cardType === category;
    card.style.display = matchesSearch && matchesCategory ? "" : "none";
  });
}

function highlightCard(selected) {
  cards.forEach(function (card) {
    card.classList.remove("border-2", "border-[#124a2a]");
    card.classList.add("border", "border-gray-300");
  });
  if (selected) {
    selected.classList.remove("border", "border-gray-300");
    selected.classList.add("border-2", "border-[#124a2a]");
  }
}

function showDetails(itemName) {
  var info = wasteInfo[itemName];
  if (!info || !detailsBox) return;
  var title = detailsBox.querySelector("h2");
  var subtitle = detailsBox.querySelector("h2 + p");
  if (title) title.textContent = itemName;
  if (subtitle) subtitle.textContent = info.subtitle;
  var icon = detailsBox.querySelector(".w-12.h-12 .material-symbols-outlined");
  if (icon) icon.textContent = info.icon;
  var badge = detailsBox.querySelector(".inline-flex.items-center.mt-6");
  if (badge) {
    badge.className =
      "inline-flex items-center mt-6 px-4 py-2 rounded-full text-sm " +
      info.statusColor;
    badge.innerHTML =
      '<span class="material-symbols-outlined mr-1 text-sm">check_circle</span> ' +
      info.status;
  }
  var stepRows = Array.from(detailsBox.querySelectorAll(".flex.gap-4")).filter(
    function (row) {
      return row.querySelector("h4");
    },
  );
  info.steps.forEach(function (step, i) {
    if (!stepRows[i]) return;
    var stepIcon = stepRows[i].querySelector(".material-symbols-outlined");
    var stepTitle = stepRows[i].querySelector("h4");
    var stepText = stepRows[i].querySelector("p");
    if (stepIcon) stepIcon.textContent = step.icon;
    if (stepTitle) stepTitle.textContent = step.title;
    if (stepText) stepText.textContent = step.text;
  });
}

if (comingSearch && searchInput) {
  searchInput.value = comingSearch;
  setActiveFilter("all");
  filterCards(comingSearch, "all");
  var first = Array.from(cards).find(function (c) {
    return c.style.display !== "none";
  });
  if (first) {
    highlightCard(first);
    showDetails(first.querySelector("h3").textContent.trim());
  }
} else if (comingCategory) {
  var filterValue = categoryMap[comingCategory] || "all";
  setActiveFilter(filterValue);
  filterCards("", filterValue);
  var first2 = Array.from(cards).find(function (c) {
    return c.style.display !== "none";
  });
  if (first2) {
    highlightCard(first2);
    showDetails(first2.querySelector("h3").textContent.trim());
  }
} else {
  setActiveFilter("all");
}

if (searchInput) {
  searchInput.addEventListener("input", function () {
    var active = document.querySelector(
      "[data-category-filter].bg-\\[\\#087f35\\]",
    );
    var category = active ? active.dataset.categoryFilter : "all";
    filterCards(this.value.trim(), category);
  });
}

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    setActiveFilter(this.dataset.categoryFilter);
    filterCards(
      searchInput ? searchInput.value.trim() : "",
      this.dataset.categoryFilter,
    );
  });
});

cards.forEach(function (card) {
  card.style.cursor = "pointer";
  card.addEventListener("click", function () {
    var name = card.querySelector("h3");
    if (!name) return;
    highlightCard(card);
    showDetails(name.textContent.trim());
  });
});

var dropBtn = detailsBox ? detailsBox.querySelector("button.w-full") : null;

if (dropBtn) {
  dropBtn.addEventListener("click", function () {
    var location = "Bamenda City Council Recycling Point";

    var mapsUrl =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(location);

    window.open(mapsUrl, "_blank");
  });
}
