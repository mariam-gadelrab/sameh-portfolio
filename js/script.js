const navbar = document.querySelector(".navbar");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const langBtn = document.getElementById("langBtn");

let currentLang = "en";

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  langBtn.textContent = currentLang === "en" ? "AR" : "EN";

  document.querySelectorAll("[data-en]").forEach((element) => {
    element.textContent = element.getAttribute(`data-${currentLang}`);
  });

  navLinks.classList.remove("active");
});