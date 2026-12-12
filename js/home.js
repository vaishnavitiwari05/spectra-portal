// =====================================================
// home.js — Homepage
// 1. Countdown timer
// 2. Announcements (ticker + list)
// 3. Featured events
// =====================================================

// ---------- 1. Countdown timer ----------
const festStart = new Date(FEST.startDate).getTime(); // fest start time in milliseconds

function updateCountdown() {
  const now = new Date().getTime();
  let timeLeft = festStart - now;

  if (timeLeft < 0) {
    timeLeft = 0; // fest has started
  }

  // convert milliseconds into days, hours, minutes, seconds
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();                   // show it immediately
setInterval(updateCountdown, 1000);  // then update every 1 second

// ---------- 2. Announcements ----------
let tickerHTML = "";
let listHTML = "";

ANNOUNCEMENTS.forEach(function (item) {
  tickerHTML += "<span>📢 " + item.title + "</span>";

  let newBadge = "";
  if (item.isNew) {
    newBadge = '<span class="tag-new">NEW</span>';
  }

  listHTML += `
    <li class="announce">
      <time>${item.date}</time>
      <div>
        <h3>${item.title} ${newBadge}</h3>
        <p>${item.text}</p>
      </div>
    </li>
  `;
});

// the ticker text is added twice so the scrolling loop looks continuous
document.getElementById("ticker").innerHTML = tickerHTML + tickerHTML;
document.getElementById("announceList").innerHTML = listHTML;

// ---------- 3. Featured events (first 3 events with featured: true) ----------
let featuredHTML = "";

EVENTS.forEach(function (event) {
  if (event.featured) {
    featuredHTML += createEventCard(event);
  }
});

document.getElementById("featuredEvents").innerHTML = featuredHTML;
