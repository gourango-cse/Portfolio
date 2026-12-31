/* Site interactions and editable configuration */
const SITE_CONFIG = {
  // Add your professional email address here before publishing.
  email: "gourangomandal.cse@gmail.com",
  // Add your Google Scholar profile URL when available.
  googleScholarUrl: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("gm-portfolio-theme");
  if (savedTheme === "dark") document.body.classList.add("dark-mode");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      localStorage.setItem("gm-portfolio-theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
    });
  }

  document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());

  const filterButtons = document.querySelectorAll("[data-filter]");
  const publicationItems = document.querySelectorAll("[data-category]");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    publicationItems.forEach(item => {
      item.hidden = filter !== "all" && item.dataset.category !== filter;
    });
  }));

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const status = document.getElementById("formStatus");
      if (!SITE_CONFIG.email) {
        status.textContent = "Please add your professional email in SITE_CONFIG in script.js before using this form.";
        return;
      }
      const data = new FormData(contactForm);
      const subject = encodeURIComponent(data.get("subject"));
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
      );
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
      status.textContent = "Your email application should open with the message prepared.";
    });
  }
});