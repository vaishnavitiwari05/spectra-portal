// =====================================================
// data.js — all the fest content in one place.
// To add or change an event, edit this file only.
// (Sample data for demonstration.)
// =====================================================

const FEST = {
  name: "Spectra 2027",
  startDate: "2027-02-18T09:00:00", // used by the countdown timer
};

// Each event: id, title, category, icon, day, time, venue,
// team [min, max], fee (₹), prize, description, featured (shown on homepage)
const EVENTS = [
  { id: "hackathon", title: "HackSpectra 24h", category: "technical", icon: "💻", day: 1, time: "10:00 AM", venue: "CSE Block, Lab 3", team: [2, 4], fee: 200, prize: "₹50,000", featured: true,
    desc: "A 24-hour build sprint on smart campus, health and sustainability themes." },
  { id: "robowars", title: "RoboWars", category: "technical", icon: "🤖", day: 2, time: "11:00 AM", venue: "Central Arena", team: [2, 5], fee: 300, prize: "₹30,000",
    desc: "Bring your 8 kg combat robot and fight it out in a knock-out arena." },
  { id: "circuit", title: "Circuit Rush", category: "technical", icon: "🔌", day: 1, time: "2:00 PM", venue: "ECE Lab 1", team: [1, 2], fee: 100, prize: "₹10,000",
    desc: "Design and debug circuits against the clock. Breadboards provided." },
  { id: "codesprint", title: "CodeSprint", category: "technical", icon: "⌨️", day: 3, time: "10:00 AM", venue: "IT Block, Lab 5", team: [1, 1], fee: 50, prize: "₹15,000",
    desc: "Three-hour coding contest. C, C++, Java and Python allowed." },
  { id: "battle-bands", title: "Battle of Bands", category: "cultural", icon: "🎸", day: 2, time: "5:00 PM", venue: "Open Air Theatre", team: [3, 8], fee: 500, prize: "₹40,000", featured: true,
    desc: "Original songs and covers, 15-minute sets, judged by musicians." },
  { id: "nritya", title: "Nritya — Group Dance", category: "cultural", icon: "💃", day: 3, time: "4:00 PM", venue: "Main Auditorium", team: [6, 15], fee: 400, prize: "₹25,000",
    desc: "Classical, folk, western or fusion. 8 minutes on stage." },
  { id: "nukkad", title: "Nukkad Natak", category: "cultural", icon: "🎭", day: 1, time: "3:00 PM", venue: "Central Lawn", team: [8, 20], fee: 300, prize: "₹20,000",
    desc: "Street play on a social theme. No mics, no big props." },
  { id: "open-mic", title: "Open Mic", category: "cultural", icon: "🎤", day: 1, time: "6:00 PM", venue: "Café Courtyard", team: [1, 1], fee: 0, prize: "Goodies",
    desc: "Poetry, stand-up, storytelling or a song. Five minutes on stage." },
  { id: "futsal", title: "Futsal Cup", category: "sports", icon: "⚽", day: 1, time: "9:00 AM", venue: "Sports Complex", team: [5, 8], fee: 400, prize: "₹15,000",
    desc: "Five-a-side knock-out football tournament." },
  { id: "chess", title: "Rapid Chess", category: "sports", icon: "♟️", day: 2, time: "10:00 AM", venue: "Library Hall", team: [1, 1], fee: 50, prize: "₹8,000",
    desc: "Swiss format, 10 minutes + 5 seconds per move." },
  { id: "iot-workshop", title: "IoT with ESP32", category: "workshop", icon: "📡", day: 2, time: "10:00 AM", venue: "ECE Seminar Hall", team: [1, 1], fee: 250, prize: "Certificate", featured: true,
    desc: "Hands-on session with sensors, Wi-Fi and a live dashboard. Kits provided." },
  { id: "genai-workshop", title: "GenAI for Builders", category: "workshop", icon: "✨", day: 3, time: "11:00 AM", venue: "Seminar Hall 2", team: [1, 1], fee: 250, prize: "Certificate",
    desc: "Learn prompting and build a small AI app in one afternoon." },
  { id: "valorant", title: "Valorant LAN", category: "gaming", icon: "🎮", day: 2, time: "1:00 PM", venue: "E-Sports Zone", team: [5, 6], fee: 500, prize: "₹20,000",
    desc: "5 vs 5 LAN tournament, single elimination." },
  { id: "bgmi", title: "BGMI Showdown", category: "gaming", icon: "📱", day: 3, time: "1:00 PM", venue: "E-Sports Zone", team: [4, 4], fee: 200, prize: "₹12,000",
    desc: "Squad battle across three maps. Bring your own phone." },
];

// Schedule for each day ("1", "2", "3")
const SCHEDULE = {
  "1": [
    { time: "09:00", title: "Inauguration Ceremony", place: "Main Auditorium" },
    { time: "09:30", title: "Futsal Cup", place: "Sports Complex" },
    { time: "10:00", title: "HackSpectra 24h begins", place: "CSE Block" },
    { time: "14:00", title: "Circuit Rush", place: "ECE Lab 1" },
    { time: "15:00", title: "Nukkad Natak", place: "Central Lawn" },
    { time: "18:00", title: "Open Mic Night", place: "Café Courtyard" },
  ],
  "2": [
    { time: "10:00", title: "IoT with ESP32 Workshop", place: "ECE Seminar Hall" },
    { time: "10:00", title: "Rapid Chess", place: "Library Hall" },
    { time: "11:00", title: "RoboWars", place: "Central Arena" },
    { time: "13:00", title: "Valorant LAN", place: "E-Sports Zone" },
    { time: "17:00", title: "Battle of Bands", place: "Open Air Theatre" },
  ],
  "3": [
    { time: "10:00", title: "CodeSprint", place: "IT Block, Lab 5" },
    { time: "11:00", title: "GenAI for Builders Workshop", place: "Seminar Hall 2" },
    { time: "13:00", title: "BGMI Showdown", place: "E-Sports Zone" },
    { time: "16:00", title: "Nritya — Group Dance", place: "Main Auditorium" },
    { time: "19:00", title: "Prize Distribution & Star Night", place: "Open Air Theatre" },
  ],
};

const ANNOUNCEMENTS = [
  { date: "10 Dec", title: "Early-bird registration is open", text: "Register before 31 January and get 20% off paid events.", isNew: true },
  { date: "05 Dec", title: "Star Night artist reveal soon", text: "The headline act will be announced on our social media.", isNew: true },
  { date: "28 Nov", title: "Hackathon themes published", text: "Smart campus, health tech and sustainability.", isNew: false },
  { date: "20 Nov", title: "Volunteers wanted", text: "Join the organising team and get a certificate.", isNew: false },
];

// Gallery tiles (coloured placeholders — replace with real photos later)
const GALLERY = [
  { title: "Opening Ceremony", year: 2026, tag: "cultural", icon: "🎆", bg: "linear-gradient(135deg,#ff5e7e,#8c7bff)" },
  { title: "Hackathon Night", year: 2026, tag: "technical", icon: "💻", bg: "linear-gradient(135deg,#4d5bff,#4de1c1)" },
  { title: "RoboWars Finals", year: 2026, tag: "technical", icon: "🤖", bg: "linear-gradient(135deg,#2b2f77,#8c7bff)" },
  { title: "Battle of Bands", year: 2025, tag: "cultural", icon: "🎸", bg: "linear-gradient(135deg,#ff9f5e,#ff5e7e)" },
  { title: "Futsal Cup", year: 2025, tag: "sports", icon: "⚽", bg: "linear-gradient(135deg,#18b68f,#c1f05a)" },
  { title: "Group Dance", year: 2026, tag: "cultural", icon: "💃", bg: "linear-gradient(135deg,#ff5ec8,#ffc94d)" },
  { title: "Star Night", year: 2025, tag: "cultural", icon: "🌟", bg: "linear-gradient(135deg,#1b1630,#a33bd1)" },
  { title: "IoT Workshop", year: 2026, tag: "technical", icon: "📡", bg: "linear-gradient(135deg,#d9962b,#4de1c1)" },
  { title: "Chess Hall", year: 2025, tag: "sports", icon: "♟️", bg: "linear-gradient(135deg,#3a3a5c,#b3aed6)" },
  { title: "Nukkad Natak", year: 2026, tag: "cultural", icon: "🎭", bg: "linear-gradient(135deg,#ff5e7e,#d9962b)" },
  { title: "E-Sports Arena", year: 2026, tag: "technical", icon: "🎮", bg: "linear-gradient(135deg,#a33bd1,#4d5bff)" },
  { title: "Relay Race", year: 2025, tag: "sports", icon: "🏃", bg: "linear-gradient(135deg,#4de1c1,#4d5bff)" },
];
