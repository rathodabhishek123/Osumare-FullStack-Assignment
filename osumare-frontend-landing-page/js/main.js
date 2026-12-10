// FAQ Accordion
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = item.classList.contains("is-open");

    // Close all items first
    document.querySelectorAll(".faq-item").forEach((otherItem) => {
      otherItem.classList.remove("is-open");
      const otherBtn = otherItem.querySelector(".faq-question");
      const otherAns = document.getElementById(otherBtn.getAttribute("aria-controls"));
      otherBtn.setAttribute("aria-expanded", "false");
      otherBtn.querySelector(".faq-chevron").innerHTML = "&#9662;";
      otherAns.hidden = true;
    });

    // Open clicked item if it was closed
    if (!isOpen) {
      item.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      button.querySelector(".faq-chevron").innerHTML = "&#9652;";
      answer.hidden = false;
    }
  });
});

// Testimonial Slider
const testimonials = [
  {
    name: "Tabish Khan",
    initials: "TK",
    quote:
      "Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth."
  },
  {
    name: "Rohan Deshmukh",
    initials: "RD",
    quote:
      "Our property inquiries grew steadily after Osumare redesigned our landing pages and streamlined our paid search campaigns."
  },
  {
    name: "Sneha Kulkarni",
    initials: "SK",
    quote:
      "The team's clear reporting and mobile-first approach made a noticeable difference in how buyers engaged with our listings."
  }
];

let currentSlide = 0;
const nameEl = document.getElementById("testimonial-name");
const initialsEl = document.getElementById("testimonial-initials");
const quoteEl = document.getElementById("testimonial-quote");
const prevBtn = document.getElementById("prev-testimonial");
const nextBtn = document.getElementById("next-testimonial");

function showTestimonial(index) {
  const item = testimonials[index];
  nameEl.textContent = item.name;
  initialsEl.textContent = item.initials;
  quoteEl.textContent = item.quote;
}

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentSlide);
});

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % testimonials.length;
  showTestimonial(currentSlide);
});

// Contact Form Validation
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !email || !message) {
    formStatus.textContent = "Please fill in all fields before submitting.";
    formStatus.className = "form-status error";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    formStatus.className = "form-status error";
    return;
  }

  formStatus.textContent = "Thank you! Your message has been received. Our team will reach out shortly.";
  formStatus.className = "form-status success";
  contactForm.reset();
});
