// =====================================================
// events.js — Events page
// 1. Show event cards with category filter + search
// 2. Day-wise schedule tabs
// =====================================================

const eventsGrid = document.getElementById("eventsGrid");
const searchBox = document.getElementById("searchBox");
const resultCount = document.getElementById("resultCount");
const filterButtons = document.querySelectorAll(".chip");

let selectedCategory = "all"; // which filter button is active

// ---------- 1. Show events ----------
function showEvents() {
  const searchText = searchBox.value.toLowerCase();
  let html = "";
  let count = 0;

  EVENTS.forEach(function (event) {
    // check category
    const categoryMatches = selectedCategory === "all" || event.category === selectedCategory;

    // check search text (in title or venue)
    const searchMatches =
      event.title.toLowerCase().includes(searchText) ||
      event.venue.toLowerCase().includes(searchText);

    if (categoryMatches && searchMatches) {
      html += createEventCard(event);
      count++;
    }
  });

  if (count === 0) {
    html = '<p class="empty">No events found. Try another search.</p>';
  }

  eventsGrid.innerHTML = html;
  resultCount.textContent = "Showing " + count + " of " + EVENTS.length + " events";
}

// When a filter button is clicked
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // remove "active" from all buttons, then add it to the clicked one
    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    selectedCategory = button.dataset.category; // reads data-category="..."
    showEvents();
  });
});

// When the user types in the search box
searchBox.addEventListener("input", showEvents);

showEvents(); // show all events when the page loads

// ---------- 2. Schedule tabs ----------
const tabButtons = document.querySelectorAll(".tab");
const scheduleList = document.getElementById("scheduleList");

function showDay(day) {
  let html = "";

  SCHEDULE[day].forEach(function (slot) {
    html += `
      <li class="slot">
        <time>${slot.time}</time>
        <div>
          <h3>${slot.title}</h3>
          <p>📍 ${slot.place}</p>
        </div>
      </li>
    `;
  });

  scheduleList.innerHTML = html;

  // highlight the selected tab
  tabButtons.forEach(function (tab) {
    tab.classList.toggle("active", tab.dataset.day === day);
  });
}

tabButtons.forEach(function (tab) {
  tab.addEventListener("click", function () {
    showDay(tab.dataset.day);
  });
});

showDay("1"); // show Day 1 first
