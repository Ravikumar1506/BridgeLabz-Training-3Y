$(document).ready(function () {
  // Scenario 1: Click a manager to highlight all direct reports in their list
  $(".manager").on("click", function () {
    const $directReports = $(this).next(".member-list").find(".employee");
    $directReports.toggleClass("direct-report-highlight");
  });

  // Scenario 2: Hover on an employee to show contact info using .next()
  $(".employee").hover(
    function () {
      $(this).next(".contact-info").stop(true, true).fadeIn(150);
    },
    function () {
      $(this).next(".contact-info").stop(true, true).fadeOut(150);
    }
  );

  // Scenario 3: Click a department title to change background of all members using .children()
  $(".dept-title").on("click", function () {
    const $deptSection = $(this).closest(".department");
    // Traverse down via .children() to reach the member list items
    const $rows = $deptSection.children(".team-body").children(".member-list").children(".employee-row");

    if ($deptSection.data("tinted")) {
      $rows.css("background-color", "");
      $deptSection.data("tinted", false);
    } else {
      $rows.css("background-color", "#ebf8ff");
      $deptSection.data("tinted", true);
    }
  });

  // Scenario 4: Pick a random employee and highlight their sibling employees
  $("#randomEmpBtn").on("click", function () {
    $(".employee").removeClass("sibling-highlight selected-random");

    const $allRows = $(".employee-row");
    const randomIndex = Math.floor(Math.random() * $allRows.length);
    const $chosenRow = $allRows.eq(randomIndex);

    // Mark the chosen employee and highlight all sibling rows in the same team
    $chosenRow.find(".employee").addClass("selected-random");
    $chosenRow.siblings(".employee-row").find(".employee").addClass("sibling-highlight");
  });

  // Scenario 5: Collapse/expand team using .parent() and .find()
  $(".toggle-team-btn").on("click", function () {
    // Move up from button -> .dept-header -> .department, then find .team-body
    $(this).parent().parent().find(".team-body").slideToggle(250);
  });

  // Clear all active highlights
  $("#resetHighlightsBtn").on("click", function () {
    $(".employee").removeClass("direct-report-highlight sibling-highlight selected-random");
    $(".employee-row").css("background-color", "");
    $(".department").data("tinted", false);
  });
});
