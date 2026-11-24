$(document).ready(function () {
  // List of 5 motivational quotes used when the user clicks "Change Greeting"
  const quotes = [
    "Small daily improvements over time lead to big results.",
    "Consistency beats intensity when building new skills.",
    "Focus on progress, not perfection.",
    "Every expert was once a beginner who kept practicing.",
    "Start where you are, use what you have, do what you can."
  ];

  let quoteIndex = 0;

  // Helper function to generate a greeting based on current hour
  function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
      return "Good Morning, Visitor!";
    } else if (hour < 17) {
      return "Good Afternoon, Visitor!";
    } else {
      return "Good Evening, Visitor!";
    }
  }

  // Scenario 1: Display personalized time-of-day greeting on page load
  $("#greetingHeading").text(getTimeBasedGreeting());

  // Scenario 2: Replace greeting text with a motivational quote on button click
  $("#changeGreetingBtn").on("click", function () {
    $("#greetingHeading").text(quotes[quoteIndex]);
    // Cycle through the 5 quotes in order
    quoteIndex = (quoteIndex + 1) % quotes.length;
  });

  // Reset back to the time-based greeting
  $("#resetGreetingBtn").on("click", function () {
    $("#greetingHeading").text(getTimeBasedGreeting());
  });

  // Scenario 3: Toggle visibility of the welcome message paragraph
  $("#toggleMsgBtn").on("click", function () {
    $("#welcomeMessage").toggle(250);
  });

  // Scenario 4: Show an alert when the greeting heading itself is clicked
  $("#greetingHeading").on("click", function () {
    const currentText = $(this).text();
    alert("Current Greeting: " + currentText);
  });
});
