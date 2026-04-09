const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const testimonials = [
  {
    image: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?auto=format&fit=crop&w=300&q=80",
    text: "I doubled my client pipeline within 90 days and finally felt in control of my weekly priorities.",
    name: "Sophie M.",
    role: "Founder, Creative Studio"
  },
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    text: "My coach helped me build a realistic plan I could actually maintain while leading a growing team.",
    name: "Natalie R.",
    role: "Operations Lead"
  },
  {
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    text: "The structure and accountability were exactly what I needed to transition into leadership confidently.",
    name: "Jason K.",
    role: "Senior Product Manager"
  }
];

const tImage = document.getElementById("tImage");
const tText = document.getElementById("tText");
const tName = document.getElementById("tName");
const tRole = document.getElementById("tRole");
const prevBtn = document.getElementById("prevTestimonial");
const nextBtn = document.getElementById("nextTestimonial");
let index = 0;

function renderTestimonial(i) {
  const item = testimonials[i];
  if (!item) return;
  tImage.src = item.image;
  tText.textContent = `\"${item.text}\"`;
  tName.textContent = item.name;
  tRole.textContent = item.role;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    index = (index - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(index);
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % testimonials.length;
    renderTestimonial(index);
  });
}

setInterval(() => {
  index = (index + 1) % testimonials.length;
  renderTestimonial(index);
}, 6000);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}