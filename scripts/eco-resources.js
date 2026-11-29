// Eco Resources: topic tabs + info panel + search + PDF + subscribe

function normalize(text) {
  return (text || "").toLowerCase().trim().replace(/\s+/g, " ");
}

var topicButtons = document.querySelectorAll(
  "div.flex.items-center.gap-6 button",
);
var searchInput = document.querySelector(
  'input[placeholder="Search resources..."]',
);
var subscribeBtn = document.querySelector("section.bg-\\[\\#0b532a\\] button");
var emailInput = document.querySelector(
  'section.bg-\\[\\#0b532a\\] input[type="email"]',
);
var topicPanel = document.getElementById("topicInfoPanel");
var topicTitle = document.getElementById("topicInfoTitle");
var topicText = document.getElementById("topicInfoText");
var topicIcon = document.getElementById("topicInfoIcon");
var featuredSection = document.querySelector("section[data-topic]");

var topicDetails = {
  "all topics": {
    icon: "eco",
    title: "All Topics",
    text: "Browse every EcoTrack guide.",
  },
  "waste separation": {
    icon: "recycling",
    title: "Waste Separation",
    text: "Sort plastics, paper, glass, organics and e-waste correctly. Clean separation keeps recyclables useful and cuts landfill waste.",
  },
  "climate action": {
    icon: "public",
    title: "Climate Action",
    text: "Everyday choices matter: less single-use plastic, smarter travel, and understanding carbon offsets.",
  },
  "pollution mitigation": {
    icon: "water_drop",
    title: "Pollution Mitigation",
    text: "Reducing harm from plastics, chemicals, and dirty air or water. Includes microplastics in water systems.",
  },
  "sustainable living": {
    icon: "nest_eco_leaf",
    title: "Sustainable Living",
    text: "Daily routines that use fewer resources: zero-waste kitchens, reusables, and buying only what you need.",
  },
};

function showTopicInfo(topicKey) {
  var key = normalize(topicKey);
  var info = topicDetails[key] || topicDetails["all topics"];
  if (!topicPanel) return;
  if (key === "all topics") {
    topicPanel.classList.add("hidden");
    return;
  }
  topicPanel.classList.remove("hidden");
  if (topicIcon) topicIcon.textContent = info.icon;
  if (topicTitle) topicTitle.textContent = info.title;
  if (topicText) topicText.textContent = info.text;
}

function filterResources(topic, searchTerm) {
  var topicKey = normalize(topic);
  var term = normalize(searchTerm);
  showTopicInfo(topicKey);

  if (featuredSection) {
    var featTopic = normalize(featuredSection.getAttribute("data-topic") || "");
    var featText = normalize(featuredSection.textContent);
    featuredSection.style.display =
      (topicKey === "all topics" || featTopic === topicKey) &&
      (!term || featText.indexOf(term) !== -1)
        ? ""
        : "none";
  }

  document.querySelectorAll("article").forEach(function (article) {
    var dataTopic = normalize(article.getAttribute("data-topic") || "");
    var allText = normalize(article.textContent);
    var matchesTopic =
      topicKey === "all topics" ||
      dataTopic === topicKey ||
      allText.indexOf(topicKey) !== -1;
    var matchesSearch = !term || allText.indexOf(term) !== -1;
    article.style.display = matchesTopic && matchesSearch ? "" : "none";
  });
}

topicButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    topicButtons.forEach(function (b) {
      b.classList.remove(
        "text-[#166534]",
        "border-b-2",
        "border-[#166534]",
        "pb-3",
        "-mb-3",
        "font-bold",
      );
      b.classList.add("hover:text-black");
    });
    btn.classList.add(
      "text-[#166534]",
      "border-b-2",
      "border-[#166534]",
      "pb-3",
      "-mb-3",
      "font-bold",
    );
    btn.classList.remove("hover:text-black");
    filterResources(
      btn.textContent.replace(/\s+/g, " ").trim(),
      searchInput ? searchInput.value : "",
    );
  });
});

if (searchInput) {
  searchInput.addEventListener("input", function () {
    var active = document.querySelector(
      "div.flex.items-center.gap-6 button.text-\\[\\#166534\\]",
    );
    filterResources(
      active ? active.textContent.replace(/\s+/g, " ").trim() : "ALL TOPICS",
      this.value,
    );
  });
}

if (subscribeBtn && emailInput) {
  subscribeBtn.addEventListener("click", function () {
    var email = emailInput.value.trim();
    var message = document.getElementById("subscribeMessage");

    if (!email) {
      message.textContent = "Please enter your email address.";
      message.className = "text-xs mt-2 text-red-200";
      emailInput.focus();
      return;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      message.textContent = "Please enter a valid email address.";
      message.className = "text-xs mt-2 text-red-200";
      emailInput.focus();
      return;
    }

    var list = JSON.parse(localStorage.getItem("ecoNewsletter") || "[]");

    if (list.indexOf(email) === -1) {
      list.push(email);
      localStorage.setItem("ecoNewsletter", JSON.stringify(list));
    }

    message.textContent = "Subscribed successfully! ✓";
    message.className = "text-xs mt-2 text-green-200";

    subscribeBtn.textContent = "SUBSCRIBED ✓";

    setTimeout(function () {
      subscribeBtn.textContent = "SUBSCRIBE";
      emailInput.value = "";
      message.textContent = "";
    }, 3000);
  });
}

function showGuideAlert(title, body) {
  alert(title + "\n\n" + body);
}

document.querySelectorAll("a").forEach(function (link) {
  var t = normalize(link.textContent);
  if (t.indexOf("read guide") !== -1) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      showGuideAlert(
        "Mastering Home Recycling",
        "Set up three bins: recyclables, compost, residual. Rinse containers, keep paper dry, never mix e-waste with normal trash.",
      );
    });
  }
  if (t.indexOf("download pdf") !== -1) {
    link.href = "../Assets/Documents/2026-urban-emissions-analysis.pdf";
    link.setAttribute("download", "2026-urban-emissions-analysis.pdf");
  }
});

document.querySelectorAll("span").forEach(function (span) {
  if (normalize(span.textContent) === "read article") {
    span.style.cursor = "pointer";
    span.addEventListener("click", function () {
      showGuideAlert(
        "Microplastics in the Water Table",
        "Tiny plastics enter rivers and groundwater. Cut single-use plastic and support better filtration.",
      );
    });
  }
});

document.querySelectorAll(".material-symbols-outlined").forEach(function (el) {
  if (
    el.textContent.trim() === "arrow_forward" ||
    el.textContent.trim() === "play_arrow"
  ) {
    el.style.cursor = "pointer";
    el.addEventListener("click", function () {
      var article = el.closest("article");
      var title =
        article && article.querySelector("h3")
          ? article.querySelector("h3").textContent
          : "Resource";
      var body =
        article && article.querySelector("p")
          ? article.querySelector("p").textContent
          : "";
      showGuideAlert(title.trim(), body.trim());
    });
  }
});

document.querySelectorAll("article").forEach(function (article) {
  article.style.cursor = "pointer";
  article.addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    var title = article.querySelector("h3, h2");
    var body = article.querySelector("p");
    showGuideAlert(
      title ? title.textContent.trim() : "Resource",
      body ? body.textContent.trim() : "",
    );
  });
});

document.querySelectorAll("footer a").forEach(function (a) {
  var t = normalize(a.textContent);
  if (t === "home") a.href = "../index.html";
  else if (t === "explore waste") a.href = "explore-waste.html";
  else if (t === "my ecotrack") a.href = "my-eco-track.html";
  else if (t === "eco resources") a.href = "eco-resources.html";
  else if (
    t === "privacy policy" ||
    t === "terms of service" ||
    t === "cookie policy"
  ) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      alert(a.textContent + "\n\nPrototype only. Data stays in your browser.");
    });
  }
});

filterResources("ALL TOPICS", "");
