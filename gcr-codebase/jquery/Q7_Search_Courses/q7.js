$(document).ready(function () {
  const $courses = $(".course-card");
  const totalCourses = $courses.length;

  // Store original plain text of each title and description so highlights can be cleanly reset
  $courses.each(function () {
    const $title = $(this).find(".course-title");
    const $desc = $(this).find(".course-desc");
    $title.data("original", $title.text());
    $desc.data("original", $desc.text());
  });

  // Escape regex special characters in user search input
  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function filterCourses() {
    const query = $.trim($("#courseSearch").val());
    let visibleCount = 0;

    $courses.each(function () {
      const $card = $(this);
      const $title = $card.find(".course-title");
      const $desc = $card.find(".course-desc");

      const originalTitle = $title.data("original");
      const originalDesc = $desc.data("original");

      // Restore plain text before applying any new highlight
      $title.text(originalTitle);
      $desc.text(originalDesc);

      if (query === "") {
        $card.show();
        visibleCount++;
        return;
      }

      const regex = new RegExp("(" + escapeRegex(query) + ")", "gi");
      const matched = regex.test(originalTitle) || regex.test(originalDesc);

      // Scenario 3: Toggle visibility of courses that do not match
      if (matched) {
        $card.show();
        visibleCount++;

        // Scenario 2: Wrap matched text and style it using .css()
        $title.html(originalTitle.replace(regex, '<span class="hl">$1</span>'));
        $desc.html(originalDesc.replace(regex, '<span class="hl">$1</span>'));
        $card.find(".hl").css({
          "background-color": "#fef08a",
          "font-weight": "bold",
          "padding": "0 2px"
        });
      } else {
        $card.hide();
      }
    });

    // Scenario 4: Update matched course count dynamically
    $("#matchCount").text("Showing " + visibleCount + " of " + totalCourses + " courses");
  }

  // Scenario 1: Filter courses in real time on keyup
  $("#courseSearch").on("keyup", filterCourses);

  // Scenario 5: Clear search input and reset the list to show all courses
  $("#clearSearchBtn").on("click", function () {
    $("#courseSearch").val("");
    filterCourses();
  });
});
