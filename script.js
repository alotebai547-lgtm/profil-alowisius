
// Mengambil tombol menu dan daftar navigasi
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Membuka dan menutup menu
menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.textContent = isOpen ? "×" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Menutup menu setelah diklik
const menuItems = navLinks.querySelectorAll("a");

menuItems.forEach(function (item) {
  item.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Menampilkan tahun otomatis
document.getElementById("year").textContent =
  new Date().getFullYear();
