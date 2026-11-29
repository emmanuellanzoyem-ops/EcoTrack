// Home: search, tags, categories → Explore Waste

var searchBox = document.querySelector('input[placeholder*="Coffee cup"]');
var searchBtn = document.querySelector("button.bg-green-500");

function goToExplore(searchText, categoryName) {
  if (searchText) {
    localStorage.setItem("wasteSearch", searchText);
    localStorage.removeItem("selectedCategory");
  }
  if (categoryName) {
    localStorage.setItem("selectedCategory", categoryName);
    localStorage.removeItem("wasteSearch");
  }
  window.location.href = "Pages/explore-waste.html";
}

if (searchBox && searchBtn) {
  searchBtn.classList.remove("animate-ping");
  searchBtn.addEventListener("click", function () {
    var text = searchBox.value.trim();
    if (!text) {
      alert("Please type a waste item first.");
      return;
    }
    goToExplore(text, null);
  });
  searchBox.addEventListener("keypress", function (e) {
    if (e.key === "Enter") searchBtn.click();
  });
}

document
  .querySelectorAll("section .mt-5 span.bg-gray-100")
  .forEach(function (tag) {
    tag.style.cursor = "pointer";
    tag.addEventListener("click", function () {
      var word = tag.textContent.trim();
      if (searchBox) searchBox.value = word;
      goToExplore(word, null);
    });
  });

document
  .querySelectorAll(".grid.sm\\:grid-cols-2.lg\\:grid-cols-3 > div")
  .forEach(function (card) {
    card.style.cursor = "pointer";
    card.addEventListener("click", function () {
      var title = card.querySelector("h3");
      if (!title) return;
      goToExplore(null, title.textContent.trim());
    });
  });

document.querySelectorAll("footer a").forEach(function (a) {
  var t = (a.textContent || "").toLowerCase().trim();

  if (t === "home") {
    a.href = "index.html";
  }

  if (t === "explore waste") {
    a.href = "Pages/explore-waste.html";
  }

  if (t === "my ecotrack") {
    a.href = "Pages/my-eco-track.html";
  }

  if (t === "eco resources" || t === "recycling guide") {
    a.href = "Pages/eco-resources.html";
  }

  if (t === "community stats") {
    a.href = "Pages/my-eco-track.html";
  }

  if (t === "contact us") {
    a.href = "Pages/contact.html";
  }

  if (t === "privacy policy" || t === "terms of service") {
    a.addEventListener("click", function (e) {
      e.preventDefault();

      alert(
        a.textContent +
          "\n\nEcoTrack prototype — data stays in your browser only.",
      );
    });
  }
});
