// My EcoTrack: reminders + points in localStorage

var KEY_REMINDERS = "ecoReminders";
var KEY_POINTS = "ecoPoints";
var KEY_ITEMS = "ecoItemsRecycled";

function startWithDefaults() {
  if (!localStorage.getItem(KEY_REMINDERS)) {
    localStorage.setItem(
      KEY_REMINDERS,
      JSON.stringify([
        {
          id: 1,
          title: "Recycling Pickup",
          time: "Tomorrow, 8:00 AM",
          timestamp: Date.now() + 24 * 60 * 60 * 1000,
          icon: "delete",
        },
        {
          id: 2,
          title: "Compost Turn",
          time: "Friday, 5:00 PM",
          timestamp: Date.now() + 3 * 24 * 60 * 60 * 1000,
          icon: "compost",
        },
      ]),
    );
  }
  if (!localStorage.getItem(KEY_POINTS))
    localStorage.setItem(KEY_POINTS, "8450");
  if (!localStorage.getItem(KEY_ITEMS)) localStorage.setItem(KEY_ITEMS, "1240");
}
startWithDefaults();

var cards = document.querySelectorAll(
  ".grid.grid-cols-1.lg\\:grid-cols-3 > div",
);
var itemsCard = cards[0];
var pointsCard = cards[1];
var remindersCard = cards[2];

function getReminders() {
  return JSON.parse(localStorage.getItem(KEY_REMINDERS) || "[]");
}
function saveReminders(list) {
  localStorage.setItem(KEY_REMINDERS, JSON.stringify(list));
}

function showStats() {
  if (itemsCard) {
    var num = itemsCard.querySelector("p.text-3xl, p.text-3xl.md\\:text-4xl");
    if (num)
      num.textContent = Number(
        localStorage.getItem(KEY_ITEMS) || 0,
      ).toLocaleString();
  }
  if (pointsCard) {
    var num = pointsCard.querySelector("p.text-3xl, p.text-3xl.md\\:text-4xl");
    if (num)
      num.textContent = Number(
        localStorage.getItem(KEY_POINTS) || 0,
      ).toLocaleString();
  }
}

function showReminders() {
  if (!remindersCard) return;
  remindersCard
    .querySelectorAll(".bg-white.rounded-lg")
    .forEach(function (row) {
      row.remove();
    });
  var addBtn = remindersCard.querySelector("button");
  getReminders().forEach(function (item) {
    var row = document.createElement("div");
    row.className = "bg-white rounded-lg p-4 flex items-center gap-4 mb-4";
    row.innerHTML =
      '<div class="w-10 h-10 shrink-0 rounded-full bg-green-100 flex items-center justify-center">' +
      '<span class="material-symbols-outlined text-green-700 text-lg">' +
      (item.icon || "notifications") +
      "</span></div>" +
      '<div class="flex-1"><h3 class="font-medium text-gray-900">' +
      item.title +
      "</h3>" +
      '<p class="text-sm text-gray-600 mt-1">' +
      item.time +
      "</p></div>" +
      '<button type="button" data-id="' +
      item.id +
      '" class="text-red-400 hover:text-red-600 text-sm">✕</button>';
    if (addBtn) remindersCard.insertBefore(row, addBtn);
    else remindersCard.appendChild(row);
    row.querySelector("button[data-id]").addEventListener("click", function () {
      var id = Number(this.getAttribute("data-id"));
      saveReminders(
        getReminders().filter(function (r) {
          return r.id !== id;
        }),
      );
      showReminders();
    });
  });
}

var addBtn = remindersCard ? remindersCard.querySelector("button") : null;

if (addBtn) {
  addBtn.addEventListener("click", function () {
    // STEP 1: Ask for reminder/item
    var title = prompt(
      "What do you want to be reminded about?\n\nExample: Dispose plastic bottles",
    );

    if (!title || !title.trim()) {
      return;
    }

    // STEP 2: Ask for date
    var date = prompt("Enter the date (YYYY-MM-DD)\n\nExample: 2026-08-30");

    if (!date || !date.trim()) {
      return;
    }

    date = date.trim();

    // STEP 3: Ask for time
    var time = prompt("Enter the time\n\nExamples:\n10:30 AM\n12:45 PM\n14:30");

    if (!time || !time.trim()) {
      return;
    }

    time = time.trim().toUpperCase();

    var hours;
    var minutes;
    var parts;

    // 12-hour format: 10:30 AM / 12:45 PM
    var amPmPattern = /^(0?[1-9]|1[0-2]):([0-5][0-9])\s?(AM|PM)$/;

    // 24-hour format: 10:30 / 14:30
    var twentyFourHourPattern = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;

    if (amPmPattern.test(time)) {
      parts = time.match(amPmPattern);

      hours = Number(parts[1]);
      minutes = Number(parts[2]);

      var period = parts[3];

      if (period === "PM" && hours !== 12) {
        hours += 12;
      }

      if (period === "AM" && hours === 12) {
        hours = 0;
      }
    } else if (twentyFourHourPattern.test(time)) {
      parts = time.match(twentyFourHourPattern);

      hours = Number(parts[1]);
      minutes = Number(parts[2]);
    } else {
      alert(
        "Please enter a valid time.\n\n" +
          "Examples:\n" +
          "10:30 AM\n" +
          "12:45 PM\n" +
          "14:30",
      );

      return;
    }

    // Create the actual date/time
    var formattedTime =
      String(hours).padStart(2, "0") + ":" + String(minutes).padStart(2, "0");

    var reminderDate = new Date(date + "T" + formattedTime);

    if (isNaN(reminderDate.getTime())) {
      alert("Please enter a valid date and time.");
      return;
    }

    // Don't allow reminders in the past
    if (reminderDate <= new Date()) {
      alert("Please choose a future date and time.");
      return;
    }

    // Get existing reminders
    var list = getReminders();

    // Create a new ID
    var newId = list.length
      ? Math.max.apply(
          null,
          list.map(function (r) {
            return r.id;
          }),
        ) + 1
      : 1;

    // Add the new reminder
    list.push({
      id: newId,
      title: title.trim(),
      date: date,
      time: time,
      timestamp: reminderDate.getTime(),
      icon: "notifications",
    });

    // Save it
    saveReminders(list);

    // Show it immediately
    showReminders();

    // Update notification number
    updateNotificationCount();

    // Give 10 Eco Points
    localStorage.setItem(
      KEY_POINTS,
      String(Number(localStorage.getItem(KEY_POINTS) || 0) + 10),
    );

    // Update Eco Points card
    showStats();
  });
}

document.querySelectorAll("footer a").forEach(function (a) {
  var t = (a.textContent || "").toLowerCase().trim();
  if (t === "home") a.href = "../index.html";
  if (t === "explore waste") a.href = "explore-waste.html";
  if (t === "privacy policy" || t === "terms of service") {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      alert(a.textContent + "\n\nPrototype — data stays in your browser.");
    });
  }
});

function updateNotificationCount() {
  var countBadge = document.getElementById("notificationCount");

  if (!countBadge) return;

  var now = Date.now();

  var upcoming = getReminders().filter(function (item) {
    return item.timestamp && item.timestamp > now;
  });

  if (upcoming.length > 0) {
    countBadge.textContent = upcoming.length;
    countBadge.classList.remove("hidden");
  } else {
    countBadge.classList.add("hidden");
  }
}

showStats();
showReminders();
updateNotificationCount();

// ================================
// ITEMS RECYCLED + ECO POINTS
// ================================

var itemsRecycledCard = document.getElementById("itemsRecycledCard");
var ecoPointsCard = document.getElementById("ecoPointsCard");

function updateEcoCards() {
  var items = Number(localStorage.getItem(KEY_ITEMS) || 0);
  var points = Number(localStorage.getItem(KEY_POINTS) || 0);

  var itemsNumber = document.getElementById("itemsRecycledNumber");
  var pointsNumber = document.getElementById("ecoPointsNumber");

  if (itemsNumber) {
    itemsNumber.textContent = items.toLocaleString();
  }

  if (pointsNumber) {
    pointsNumber.textContent = points.toLocaleString();
  }

  // Update progress bars
  var itemsProgress = document.getElementById("itemsProgress");
  var pointsProgress = document.getElementById("pointsProgress");

  if (itemsProgress) {
    var itemPercentage = Math.min((items / 2000) * 100, 100);

    itemsProgress.style.width = itemPercentage + "%";
  }

  if (pointsProgress) {
    var pointsPercentage = Math.min((points / 10000) * 100, 100);

    pointsProgress.style.width = pointsPercentage + "%";
  }
}

// Record a recycled item
if (itemsRecycledCard) {
  itemsRecycledCard.addEventListener("click", function () {
    var itemName = prompt(
      "What item did you recycle?\nExample: Plastic bottle",
    );

    if (!itemName || !itemName.trim()) {
      return;
    }

    var items = Number(localStorage.getItem(KEY_ITEMS) || 0);
    var points = Number(localStorage.getItem(KEY_POINTS) || 0);

    // Add one recycled item
    items = items + 1;

    // Give 10 Eco Points
    points = points + 10;

    localStorage.setItem(KEY_ITEMS, String(items));
    localStorage.setItem(KEY_POINTS, String(points));

    updateEcoCards();

    alert(
      "Great job! 🌱\n\n" +
        itemName.trim() +
        " has been recorded.\n\n" +
        "+1 recycled item\n" +
        "+10 Eco Points",
    );
  });
}

// Make the Eco Points card interactive
if (ecoPointsCard) {
  ecoPointsCard.addEventListener("click", function () {
    var points = Number(localStorage.getItem(KEY_POINTS) || 0);

    alert(
      "Your Eco Points\n\n" +
        points.toLocaleString() +
        " points\n\n" +
        "You earn 10 points every time you record a recycled item.",
    );
  });
}

// Show the current values when the page loads
updateEcoCards();
