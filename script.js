// --------------------
// SCREENS
// --------------------
const titleScreen = document.getElementById("title-screen");
const tutorialScreen = document.getElementById("tutorial-screen");
const appScreen = document.getElementById("app-screen");

document.getElementById("enter").onclick = () => {
  titleScreen.classList.remove("active");
  tutorialScreen.classList.add("active");
};

document.getElementById("begin").onclick = () => {
  tutorialScreen.classList.remove("active");
  appScreen.classList.add("active");
};

// --------------------
// NAVIGATION
// --------------------
const pages = document.querySelectorAll(".page");
const introNavBtn = document.querySelector('[data-page="introductions"]');

document.querySelectorAll(".bottom-nav button").forEach(btn => {
  btn.onclick = () => {
    const target = btn.dataset.page;

    // Block returning to introductions after completion
    if (introductionsComplete && target === "introductions") {
      return;
    }

    pages.forEach(p => p.classList.remove("active"));
    document
      .getElementById(`page-${target}`)
      .classList.add("active");
  };
});

// --------------------
// PROFILES
// --------------------
const profiles = [
  {
    name: "Edmund Ashcroft",
    age: 32,
    shortBio: "A discreet gentleman with traditional values.",
    img: "images/edmund1.png",
    estate: "Ashcroft Manor, Kent",
    education: "Oxford, Classics",
    reputation: "Impeccable",
    fullBio:
      "Heir to Ashcroft Manor, Edmund values discretion, tradition, and lineage."
  },
  {
    name: "Beatrice Montague",
    age: 28,
    shortBio: "A patron of the arts with refined tastes.",
    img: "images/beatrice1.png",
    estate: "Montague Hall",
    education: "Sorbonne",
    reputation: "Enigmatic",
    fullBio:
      "Educated abroad and deeply involved in the arts, Beatrice carries herself with elegance and mystery."
  },
  {
    name: "Julian Fairchild",
    age: 35,
    shortBio: "A modern heir with restrained ambition.",
    img: "images/julian1.png",
    estate: "Fairchild Estate, Surrey",
    education: "Cambridge, Engineering",
    reputation: "Reserved",
    fullBio:
      "Julian balances industrial progress with family tradition."
  },
  {
    name: "Cordelia Hawthorne",
    age: 30,
    shortBio: "Quiet, perceptive, and difficult to read.",
    img: "images/cordelia1.png",
    estate: "Hawthorne House",
    education: "Private Tutoring",
    reputation: "Unspoken",
    fullBio:
      "Cordelia’s presence is subtle yet commanding."
  }
];

let currentProfile = 0;
let introductionsComplete = false;

const card = document.querySelector(".profile-card");

// --------------------
// SHOW PROFILE
// --------------------
function showProfile() {
  const p = profiles[currentProfile];
  document.getElementById("profile-name").textContent = `${p.name}, ${p.age}`;
  document.getElementById("profile-bio").textContent = p.shortBio;
  document.getElementById("profile-img").src = p.img;
}

showProfile();

// --------------------
// PROFILE PROGRESSION
// --------------------
function nextProfile() {
  currentProfile++;

  // Reset card visuals
  card.className = "profile-card";

  if (currentProfile >= profiles.length) {
    introductionsComplete = true;

    // Disable introductions nav ONLY NOW
    introNavBtn.classList.add("disabled");

    // Hide all pages
    pages.forEach(p => p.classList.remove("active"));

    // Show completion page
    document
      .getElementById("page-complete")
      .classList.add("active");

    return;
  }

  showProfile();
}

// --------------------
// SWIPE ACTIONS
// --------------------
document.getElementById("favor").onclick = () => {
  card.classList.add("accept");
  setTimeout(() => card.classList.add("swipe-right"), 150);
  setTimeout(nextProfile, 650);
};

document.getElementById("decline").onclick = () => {
  card.classList.add("reject");
  setTimeout(() => card.classList.add("swipe-left"), 150);
  setTimeout(nextProfile, 650);
};

// --------------------
// MODAL
// --------------------
const modal = document.getElementById("profile-modal");

document.getElementById("view-profile").onclick = () => {
  const p = profiles[currentProfile];
  document.getElementById("modal-name").textContent = `${p.name}, ${p.age}`;
  document.getElementById("modal-estate").textContent = `Estate: ${p.estate}`;
  document.getElementById("modal-education").textContent = `Education: ${p.education}`;
  document.getElementById("modal-reputation").textContent = `Reputation: ${p.reputation}`;
  document.getElementById("modal-fullbio").textContent = p.fullBio;
  modal.classList.add("show");
};

document.getElementById("close-profile").onclick = () => {
  modal.classList.remove("show");
};
