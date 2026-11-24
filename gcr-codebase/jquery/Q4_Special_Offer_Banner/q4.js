$(document).ready(function () {
  // Scenario 1: Hide a specific banner when its own "Hide" button is clicked
  $(".hide-single-btn").on("click", function () {
    $(this).closest(".promo-banner").hide();
  });

  // Also allow hiding all banners at once
  $("#hideAllBtn").on("click", function () {
    $(".promo-banner").hide();
  });

  // Scenario 2: Show all hidden banners
  $("#showAllBtn").on("click", function () {
    $(".promo-banner").show();
  });

  // Scenario 3: Slide Up and Slide Down buttons to toggle banner visibility smoothly
  $("#slideUpBtn").on("click", function () {
    $(".promo-banner").slideUp(350);
  });

  $("#slideDownBtn").on("click", function () {
    $(".promo-banner").slideDown(350);
  });

  // Scenario 4: Fade Out and Fade In buttons to gradually hide/show banners
  $("#fadeOutBtn").on("click", function () {
    $(".promo-banner").fadeOut(500);
  });

  $("#fadeInBtn").on("click", function () {
    $(".promo-banner").fadeIn(500);
  });

  // Scenario 5: Automatically rotate through the 5 spotlight banners every 5 seconds
  const $slides = $(".rotator-slide");
  let currentIndex = 0;

  // Show the first slide immediately on load
  $slides.eq(currentIndex).fadeIn(400);

  setInterval(function () {
    const $currentSlide = $slides.eq(currentIndex);
    currentIndex = (currentIndex + 1) % $slides.length;
    const $nextSlide = $slides.eq(currentIndex);

    // Fade out current slide, then fade in the next slide
    $currentSlide.fadeOut(400, function () {
      $nextSlide.fadeIn(400);
    });
  }, 5000);
});
