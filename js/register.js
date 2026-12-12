// =====================================================
// register.js — Registration page
// 1. Fill the event dropdown
// 2. Show event details + teammate boxes when an event is chosen
// 3. Validate the form and show the confirmation ticket
// =====================================================

const form = document.getElementById("regForm");
const eventSelect = document.getElementById("event");
const eventInfo = document.getElementById("eventInfo");
const teamSection = document.getElementById("teamSection");
const teamSizeInput = document.getElementById("teamSize");
const teamMembers = document.getElementById("teamMembers");

// ---------- 1. Fill the dropdown ----------
EVENTS.forEach(function (event) {
  const option = document.createElement("option");
  option.value = event.id;
  option.textContent = event.title + " — " + getFeeText(event.fee);
  eventSelect.appendChild(option);
});

// If the page was opened as register.html?event=hackathon, select that event
const params = new URLSearchParams(window.location.search);
const eventFromLink = params.get("event");
if (eventFromLink) {
  eventSelect.value = eventFromLink;
}

// Find an event object by its id
function findEvent(id) {
  return EVENTS.find(function (event) {
    return event.id === id;
  });
}

// ---------- 2. Event details + teammates ----------
function onEventChange() {
  const event = findEvent(eventSelect.value);

  // no event chosen: hide extra parts
  if (!event) {
    eventInfo.style.display = "none";
    teamSection.style.display = "none";
    return;
  }

  eventInfo.style.display = "block";
  eventInfo.innerHTML = `
    <strong>${event.title}</strong> · Day ${event.day}, ${event.time} · ${event.venue}<br>
    ${getTeamText(event.team)} · Fee: <strong>${getFeeText(event.fee)}</strong> · Prize: ${event.prize}
  `;

  const min = event.team[0];
  const max = event.team[1];

  if (max === 1) {
    // solo event: no teammates needed
    teamSection.style.display = "none";
    teamMembers.innerHTML = "";
  } else {
    teamSection.style.display = "block";
    teamSizeInput.min = min;
    teamSizeInput.max = max;
    teamSizeInput.value = min;
    document.getElementById("teamHint").textContent =
      "This event needs " + min + " to " + max + " members (including you).";
    showTeamBoxes();
  }
}

// Creates one name box for each teammate (team size minus you)
function showTeamBoxes() {
  const size = Number(teamSizeInput.value);
  let html = "";
  for (let i = 2; i <= size; i++) {
    html += `
      <div class="field">
        <label for="member${i}">Member ${i} name</label>
        <input type="text" id="member${i}" placeholder="Full name">
      </div>
    `;
  }
  teamMembers.innerHTML = html;
}

eventSelect.addEventListener("change", onEventChange);
teamSizeInput.addEventListener("input", showTeamBoxes);
onEventChange(); // run once in case an event was pre-selected

// ---------- 3. Validation ----------
// Show an error message under a field
function showError(fieldId, message) {
  document.getElementById(fieldId + "Error").textContent = message;
  document.getElementById(fieldId + "Field").classList.add("invalid");
}

// Remove the error message
function clearError(fieldId) {
  document.getElementById(fieldId + "Error").textContent = "";
  document.getElementById(fieldId + "Field").classList.remove("invalid");
}

function validateForm() {
  let isValid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const college = document.getElementById("college").value.trim();
  const year = document.querySelector('input[name="year"]:checked'); // null if none ticked
  const terms = document.getElementById("terms").checked;

  // Name: at least 3 letters
  if (name.length < 3) {
    showError("name", "Please enter your full name.");
    isValid = false;
  } else {
    clearError("name");
  }

  // Email: something@something.something
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "Enter a valid email address.");
    isValid = false;
  } else {
    clearError("email");
  }

  // Phone: 10 digits starting with 6, 7, 8 or 9
  const phonePattern = /^[6-9][0-9]{9}$/;
  if (!phonePattern.test(phone)) {
    showError("phone", "Enter a valid 10-digit mobile number.");
    isValid = false;
  } else {
    clearError("phone");
  }

  // College
  if (college.length < 3) {
    showError("college", "Enter your college name.");
    isValid = false;
  } else {
    clearError("college");
  }

  // Year of study
  if (year === null) {
    showError("year", "Select your year of study.");
    isValid = false;
  } else {
    clearError("year");
  }

  // Event
  if (eventSelect.value === "") {
    showError("event", "Choose an event.");
    isValid = false;
  } else {
    clearError("event");
  }

  // Terms checkbox
  if (!terms) {
    showError("terms", "Please accept the rules to continue.");
    isValid = false;
  } else {
    clearError("terms");
  }

  return isValid;
}

// ---------- When the form is submitted ----------
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the page from reloading

  if (!validateForm()) {
    return; // stop here if anything is wrong
  }

  const event = findEvent(eventSelect.value);
  const name = document.getElementById("name").value.trim();

  // make a simple registration ID, e.g. SPX-4821
  const regId = "SPX-" + Math.floor(1000 + Math.random() * 9000);

  // fill in the ticket
  document.getElementById("successName").textContent = name;
  document.getElementById("ticketId").textContent = regId;
  document.getElementById("ticketEvent").textContent = event.title;
  document.getElementById("ticketWhen").textContent = "Day " + event.day + ", " + event.time;
  document.getElementById("ticketVenue").textContent = event.venue;
  document.getElementById("ticketFee").textContent = getFeeText(event.fee);

  // hide the form, show the success box
  form.style.display = "none";
  document.getElementById("success").style.display = "block";
});

// "Register for another event" button
document.getElementById("againBtn").addEventListener("click", function () {
  form.reset();
  onEventChange();
  form.style.display = "block";
  document.getElementById("success").style.display = "none";
});
