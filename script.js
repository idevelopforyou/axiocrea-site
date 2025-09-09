// Modal open/close logic
const contactBtn = document.getElementById("contactBtn");
const contactModal = document.getElementById("contactModal");
const closeModal = document.getElementById("closeModal");
const footerContact = document.getElementById("footerContact");

contactBtn.onclick = function (e) {
  e.preventDefault();
  contactModal.style.display = "block";
};
closeModal.onclick = function () {
  contactModal.style.display = "none";
};
window.onclick = function (event) {
  if (event.target == contactModal) {
    contactModal.style.display = "none";
  }
};

// Add this for the footer contact link

 footerContact.onclick = function (e) {
  e.preventDefault();
  contactModal.style.display = "block";
}; 

// Navbar toggle logic
const navbarToggle = document.getElementById("navbarToggle");
const navbarLinks = document.getElementById("navbarLinks");

// Toggle menu on hamburger click
navbarToggle.onclick = function () {
  navbarLinks.classList.toggle("active");
};

// Close menu when a link is clicked (on mobile)
const navbarLinksList = navbarLinks.querySelectorAll("a");
navbarLinksList.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 600) {
      navbarLinks.classList.remove("active");
    }
  });
});

// Back to Top button logic
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});
backToTop.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Smooth scroll to contact section
// If you want the footerContact to scroll instead of opening the modal, comment out the above footerContact.onclick and uncomment below:

/*
footerContact.onclick = function (e) {
  e.preventDefault();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
};
*/