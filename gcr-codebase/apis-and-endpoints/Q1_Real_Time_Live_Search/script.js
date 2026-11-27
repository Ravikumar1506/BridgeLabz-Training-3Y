const API_URL = "http://localhost:3001/products";
let searchTimer;

// Load all products initially, then search as the user types.
function loadProducts(searchValue = "") {
  $("#loading").prop("hidden", false);
  $.ajax({
    url: API_URL,
    method: "GET",
    data: searchValue ? { q: searchValue } : {},
    success: function (products) {
      $("#loading").prop("hidden", true);
      $("#results").empty();

      if (products.length === 0) {
        $("#results").text("No products found");
        return;
      }

      products.forEach(function (product) {
        const card = $("<article>");
        const image = $("<img>")
          .attr("src", product.image)
          .attr("alt", product.name)
          .attr("width", 160);
        $("<h2>").text(product.name).appendTo(card);
        $("<p>").text("Price: ₹" + product.price).appendTo(card);
        card.prepend(image);
        $("#results").append(card);
      });
    },
    error: function () {
      $("#loading").prop("hidden", true);
      $("#results").text("Unable to load products. Check JSON Server.");
    }
  });
}

$("#searchInput").on("input", function () {
  const value = $(this).val().trim();
  clearTimeout(searchTimer);
  searchTimer = setTimeout(function () {
    loadProducts(value);
  }, 250);
});

loadProducts();
