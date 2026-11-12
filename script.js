// =========================================================
// CONFIG
// =========================================================
// Point this at your running Node + Nodemailer backend (see /server).
const CONTACT_ENDPOINT = "http://localhost:3000/send";

// =========================================================
// Year in footer
// =========================================================
document.getElementById("year").textContent = new Date().getFullYear();

// =========================================================
// Typing animation in hero terminal line
// =========================================================
const typedEl = document.getElementById("typed-text");
const phrases = [
  "whoami",
  "building modern web applications",
  "open --to work"
];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typedEl) return;
  const current = phrases[phraseIndex];

  if (!deleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

// =========================================================
// Active tab highlighting + smooth nav + mobile menu
// =========================================================
const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll(".section[id]");
const menuToggle = document.getElementById("menu-toggle");
const navTabs = document.getElementById("nav-tabs");

menuToggle.addEventListener("click", () => {
  navTabs.classList.toggle("open");
});

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    navTabs.classList.remove("open");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        tabs.forEach(t => t.classList.toggle("active", t.getAttribute("href") === `#${id}`));
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
);
sections.forEach(sec => observer.observe(sec));

// =========================================================
// Scroll reveal
// =========================================================
const revealTargets = document.querySelectorAll(
  ".section-head, .about-copy, .meta-card, .skill-card, .project-card, .timeline-item, .edu-card, .cert-card, .resume-card, .contact-info, .contact-form"
);
revealTargets.forEach(el => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach(el => revealObserver.observe(el));

// =========================================================
// Contact form -> Node + Nodemailer backend
// =========================================================
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    statusEl.textContent = "Please fill in every field.";
    statusEl.className = "form-status mono error";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.querySelector(".btn-text").textContent = "Sending...";
  statusEl.textContent = "";
  statusEl.className = "form-status mono";

  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    if (!res.ok) throw new Error("Request failed");

    statusEl.textContent = "Message sent — thank you! I'll reply soon.";
    statusEl.className = "form-status mono success";
    form.reset();
  } catch (err) {
    statusEl.textContent =
      "Couldn't send right now. Please email sandilenkosi267@gmail.com directly, or check that the contact server is running.";
    statusEl.className = "form-status mono error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector(".btn-text").textContent = "Send Message";
  }
});
