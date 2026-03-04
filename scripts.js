const burger = document.querySelector(".burger");
const mobileMenu = document.querySelector("[data-mobile-menu]");
burger?.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(isOpen));
});
mobileMenu?.addEventListener("click", (e) => {
  if (e.target.matches("a")) {
    mobileMenu.classList.remove("is-open");
    burger?.setAttribute("aria-expanded", "false");
  }
});
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("is-visible");
  });
}, { threshold: 0.14 });
revealEls.forEach(el => io.observe(el));
document.getElementById("year").textContent = new Date().getFullYear();
const form = document.getElementById("contactForm");
const hint = document.getElementById("formHint");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  hint.textContent = "Message sent (demo). Replace this with your backend/email service.";
  hint.style.color = "rgba(53,242,209,.9)";
  form.animate(
    [{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }],
    { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }
  );
  form.reset();
});