
document.addEventListener("DOMContentLoaded", function () {
  const categoryButtons = document.querySelectorAll(".category");
  const productCards = document.querySelectorAll(".product-card");

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedCategory = button.dataset.category;

      // Atur tombol kategori yang aktif
      categoryButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      // Tampilkan produk sesuai kategori
      productCards.forEach(function (card) {
        const productCategory = card.dataset.category;

        if (
          selectedCategory === "semua" ||
          selectedCategory === productCategory
        ) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});
