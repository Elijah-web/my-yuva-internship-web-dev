// 1. Dark / light mode button
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

// 2. Contact form email check
const form = document.getElementById("contactForm");
const emailInput = document.getElementById("email");
const formMsg = document.getElementById("formMsg");

function showMessage(text, type) {
  formMsg.textContent = text;
  formMsg.className = type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const email = emailInput.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showMessage("Please enter your email address.", "error");
  } else if (!pattern.test(email)) {
    showMessage("Please enter a valid email, like name@example.com.", "error");
  } else {
    showMessage("Email looks good!", "success");
  }
});

// 3. Back to top button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  topBtn.hidden = window.scrollY < 300;
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
