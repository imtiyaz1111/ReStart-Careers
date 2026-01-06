const menuToggle = document.getElementById("rcMenuToggle");
const navMenu = document.getElementById("rcNavMenu");
const navLinks = document.querySelectorAll(".rc-nav-link");

/* MOBILE MENU */
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

/* ACTIVE LINK */
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    navMenu.classList.remove("active");
  });
});

/* POPUP */
function openRcPopup() {
  document.getElementById("rcPopup").style.display = "flex";
}

function closeRcPopup() {
  document.getElementById("rcPopup").style.display = "none";
}
