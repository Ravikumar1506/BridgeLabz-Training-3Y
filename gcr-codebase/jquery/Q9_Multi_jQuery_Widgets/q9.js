// Scenario 5: Both jQuery versions operate simultaneously using jq1 (1.12.4) and jq2 (3.7.1)
// Display loaded versions on the page to confirm noConflict() worked
jq1(document).ready(function () {
  jq1("#versionInfo").text(
    "Loaded simultaneously -> Version 1 (jq1): " + jq1.fn.jquery +
    " | Version 2 (jq2): " + jq2.fn.jquery
  );

  // Scenario 1 (Version 1): Handle carousel slider rotation
  var $slides = jq1(".carousel-slide");
  var slideIndex = 0;

  function showSlide(index) {
    $slides.hide();
    $slides.eq(index).fadeIn(250);
  }

  showSlide(slideIndex);

  jq1("#nextSlideBtn").on("click", function () {
    slideIndex = (slideIndex + 1) % $slides.length;
    showSlide(slideIndex);
  });

  jq1("#prevSlideBtn").on("click", function () {
    slideIndex = (slideIndex - 1 + $slides.length) % $slides.length;
    showSlide(slideIndex);
  });

  // Auto-rotate carousel every 4 seconds using Version 1
  setInterval(function () {
    slideIndex = (slideIndex + 1) % $slides.length;
    showSlide(slideIndex);
  }, 4000);

  // Scenario 3 (Version 1): Highlight the active widget when clicked
  jq1(".widget-card").on("click", function () {
    jq1(".widget-card").removeClass("active-widget");
    jq1(this).addClass("active-widget");
  });
});

// Version 2 (jq2) handles modal popups and hover tooltips
jq2(document).ready(function () {
  // Scenario 2 (Version 2): Manage modal popup for widget notifications
  jq2(".notify-btn").on("click", function (event) {
    event.stopPropagation();
    const msg = jq2(this).data("msg");
    jq2("#modalMessage").text(msg);
    jq2("#modalOverlay").fadeIn(200);
  });

  jq2("#closeModalBtn").on("click", function () {
    jq2("#modalOverlay").fadeOut(200);
  });

  // Close modal when clicking outside the dialog box
  jq2("#modalOverlay").on("click", function (event) {
    if (event.target.id === "modalOverlay") {
      jq2(this).fadeOut(200);
    }
  });

  // Scenario 4 (Version 2): Attach tooltips on hover over each widget card
  const $tooltip = jq2("#customTooltip");

  jq2(".widget-card").hover(
    function (event) {
      const tipText = jq2(this).data("tip");
      $tooltip.text(tipText).css({
        top: event.pageY + 12 + "px",
        left: event.pageX + 12 + "px"
      }).fadeIn(120);
    },
    function () {
      $tooltip.hide();
    }
  ).on("mousemove", function (event) {
    $tooltip.css({
      top: event.pageY + 12 + "px",
      left: event.pageX + 12 + "px"
    });
  });
});
