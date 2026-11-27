const API_URL = "http://localhost:3003/tasks";

function loadTasks(filterValue = "all") {
  const query = {};
  if (filterValue === "completed") {
    query.completed = true;
  } else if (filterValue !== "all") {
    query.priority = filterValue;
  }

  // jQuery AJAX sends the selected filter as query parameters.
  $.ajax({
    url: API_URL,
    method: "GET",
    data: query,
    success: function (tasks) {
      $("#taskList").empty();
      $("#message").text("");

      if (tasks.length === 0) {
        $("#message").text("No tasks found.");
        return;
      }

      tasks.forEach(function (task) {
        const item = $("<li>");
        const checkbox = $("<input>", {
          type: "checkbox",
          checked: task.completed
        });

        checkbox.on("change", function () {
          const updatedValue = $(this).is(":checked");
          // PATCH only the completed field for the selected task.
          $.ajax({
            url: API_URL + "/" + task.id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: updatedValue }),
            error: function () {
              checkbox.prop("checked", !updatedValue);
              $("#message").text("Could not update task status.");
            }
          });
        });

        item.append(checkbox, document.createTextNode(
          " " + task.title + " (" + task.priority + ")"
        ));
        if (task.completed) item.css("text-decoration", "line-through");
        $("#taskList").append(item);
      });
    },
    error: function () {
      $("#message").text("Unable to load tasks. Check JSON Server.");
    }
  });
}

$("#taskFilter").on("change", function () {
  loadTasks($(this).val());
});

loadTasks();
