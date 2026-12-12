// =====================================================
// contact.js — Contact page
// 1. Character counter for the message box
// 2. Validate the contact form
// (The FAQ uses HTML <details> tags, so it needs no JavaScript.)
// =====================================================

const contactForm = document.getElementById("contactForm");
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");

// ---------- 1. Character counter ----------
message.addEventListener("input", function () {
  charCount.textContent = message.value.length + " / 500";
});

// ---------- 2. Validation ----------
function setError(fieldId, text) {
  document.getElementById(fieldId + "Error").textContent = text;
  if (text === "") {
    document.getElementById(fieldId + "Field").classList.remove("invalid");
  } else {
    document.getElementById(fieldId + "Field").classList.add("invalid");
  }
}

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("cname").value.trim();
  const email = document.getElementById("cemail").value.trim();
  const text = message.value.trim();
  let isValid = true;

  if (name === "") {
    setError("cname", "Please enter your name.");
    isValid = false;
  } else {
    setError("cname", "");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("cemail", "Enter a valid email address.");
    isValid = false;
  } else {
    setError("cemail", "");
  }

  if (text.length < 10) {
    setError("message", "Message should be at least 10 characters.");
    isValid = false;
  } else {
    setError("message", "");
  }

  if (isValid) {
    document.getElementById("formMsg").textContent =
      "Thank you, " + name + "! Your message has been received. We will reply within 24 hours.";
    contactForm.reset();
    charCount.textContent = "0 / 500";
  }
});
