// =====================================================
// script.js — code shared by ALL pages
// 1. Mobile menu (hamburger button)
// 2. A function that builds one event card (used on Home and Events)
// =====================================================

// ---------- 1. Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  // add the "open" class if it is missing, remove it if it is there
  navLinks.classList.toggle("open");

  // tell screen readers whether the menu is open
  const isOpen = navLinks.classList.contains("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// ---------- 2. Event card ----------
// Shows "Free" when the fee is 0, otherwise "₹200"
function getFeeText(fee) {
  if (fee === 0) {
    return "Free";
  }
  return "₹" + fee;
}

// Shows "Solo" or "Team 2–4"
function getTeamText(team) {
  const min = team[0];
  const max = team[1];
  if (max === 1) {
    return "Solo";
  }
  return "Team " + min + "–" + max;
}

// Takes one event object from data.js and returns its HTML as a string
function createEventCard(event) {
  return `
    <article class="event-card">
      <div class="event-banner cat-${event.category}">
        <span class="cat">${event.category}</span>
        ${event.icon}
      </div>
      <div class="event-body">
        <h3>${event.title}</h3>
        <p>${event.desc}</p>
        <div class="event-meta">
          <span>📅 Day ${event.day} · ${event.time}</span>
          <span>📍 ${event.venue}</span>
          <span>👥 ${getTeamText(event.team)}</span>
          <span>🎟️ ${getFeeText(event.fee)}</span>
        </div>
        <div class="event-foot">
          <span class="prize">🏆 ${event.prize}</span>
          <a href="register.html?event=${event.id}" class="btn btn--primary btn--sm">Register</a>
        </div>
      </div>
    </article>
  `;
}
