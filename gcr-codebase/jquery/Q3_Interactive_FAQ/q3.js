$(document).ready(function () {
  // Scenario 1: Click on a question to toggle its matching answer visibility
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").slideToggle(200);
  });

  // Scenario 2: Hover over a question to change its text color
  $(".faq-question").hover(
    function () {
      $(this).css("color", "#2b6cb0");
    },
    function () {
      $(this).css("color", "#2d3748");
    }
  );

  // Scenario 3: Double-click any question to collapse all open answers at once
  $(".faq-question").on("dblclick", function () {
    $(".faq-answer").slideUp(200);
  });

  // Scenario 4: Focusing on an input inside an answer highlights the parent question
  $(".answer-input").on("focus", function () {
    $(this)
      .closest(".faq-item")
      .find(".faq-question")
      .css("background-color", "#fefcbf");
  });

  // Scenario 5: Blurring out of the input resets the parent question's background color
  $(".answer-input").on("blur", function () {
    $(this)
      .closest(".faq-item")
      .find(".faq-question")
      .css("background-color", "#ffffff");
  });
});
