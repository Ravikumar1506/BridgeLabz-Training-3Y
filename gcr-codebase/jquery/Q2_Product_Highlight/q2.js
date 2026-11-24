$(document).ready(function () {
  // Scenario 4: Style products that have a data-discount attribute using an attribute selector
  $(".product-card[data-discount]").each(function () {
    const discountVal = $(this).attr("data-discount");
    $(this).css({
      "border": "2px solid #2b6cb0",
      "border-top": "5px solid #2b6cb0"
    });
    // Add a small discount label inside discounted cards
    $(this).find(".price").append(
      ' <span style="font-size:0.8rem; color:#c53030;">(' + discountVal + '% OFF)</span>'
    );
  });

  // Scenario 1 & Scenario 5: Click on a product card to highlight it and check stock status
  $(".product-card").on("click", function () {
    const stockStatus = $(this).data("stock");
    const productName = $(this).find("h2").text();

    // Toggle highlight background on the clicked card
    $(this).toggleClass("highlighted");

    // Alert the user if the product's data-stock attribute is marked "out"
    if (stockStatus === "out") {
      alert(productName + " is currently out of stock!");
    }
  });

  // Scenario 2: Hover over a product to show/hide additional specifications
  $(".product-card").hover(
    function () {
      $(this).find(".extra-details").stop(true, true).slideDown(180);
    },
    function () {
      $(this).find(".extra-details").stop(true, true).slideUp(180);
    }
  );

  // Scenario 3: Clicking the Favorite icon toggles the "selected" class
  $(".fav-btn").on("click", function (event) {
    // Stop propagation so clicking Favorite does not trigger the card click/out-of-stock alert
    event.stopPropagation();
    $(this).toggleClass("selected");

    if ($(this).hasClass("selected")) {
      $(this).html("&#9733; Saved");
    } else {
      $(this).html("&#9734; Fav");
    }
  });
});
