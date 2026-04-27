// Fade page in when it loads
document.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("loaded");
});

// Smooth reveal sections as you scroll
const revealElements = document.querySelectorAll(
  ".about-intro, .about-split, .products-intro, .product-card, .contact-box"
);

const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.18
});

revealElements.forEach(function (element) {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// Slight image movement on product cards
const productCards = document.querySelectorAll(".product-card");

productCards.forEach(function (card) {
  card.addEventListener("mousemove", function (e) {
    const image = card.querySelector("img");
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const moveX = (x / rect.width - 0.5) * 10;
    const moveY = (y / rect.height - 0.5) * 10;

    image.style.transform = `scale(1.04) translate(${moveX}px, ${moveY}px)`;
  });

  card.addEventListener("mouseleave", function () {
    const image = card.querySelector("img");
    image.style.transform = "scale(1) translate(0, 0)";
  });
});

// Contact form simple interaction
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const button = contactForm.querySelector("button");
    button.textContent = "Message Sent";
    button.classList.add("sent");

    setTimeout(function () {
      button.textContent = "Send Message";
      button.classList.remove("sent");
      contactForm.reset();
    }, 2500);
  });
}

// NAVBAR SCROLL EFFECT
const nav = document.querySelector(".nav-links");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


// NAV LINK FADE (focus effect)
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
  link.addEventListener("mouseenter", () => {
    navLinks.forEach(l => l.style.opacity = "0.35");
    link.style.opacity = "1";
  });

  link.addEventListener("mouseleave", () => {
    navLinks.forEach(l => l.style.opacity = "0.8");
  });
});



