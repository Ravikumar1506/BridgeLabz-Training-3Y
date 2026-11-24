$(document).ready(function () {
  // Scenario 5: Helper to dynamically insert a success message into the DOM
  function showSuccessMessage(messageText) {
    const $msg = $('<div class="alert-success"></div>').text(messageText);
    $("#statusMessages").empty().append($msg);
  }

  // Helper to bind Subscribe, Unsubscribe, and Remove handlers to a topic item
  function bindTopicEvents($item) {
    // Scenario 1: Subscribe enables notifications for the topic
    $item.find(".sub-btn").on("click", function () {
      const topicName = $item.find(".topic-name").text();
      $item.find(".status-badge").text("Enabled").addClass("active");
      showSuccessMessage('Subscribed to "' + topicName + '" notifications.');
    });

    // Scenario 2: Unsubscribe disables notifications for the topic
    $item.find(".unsub-btn").on("click", function () {
      const topicName = $item.find(".topic-name").text();
      $item.find(".status-badge").text("Disabled").removeClass("active");
      showSuccessMessage('Unsubscribed from "' + topicName + '" notifications.');
    });

    // Scenario 4: Detach events using .off() and remove the topic from the DOM
    $item.find(".remove-btn").on("click", function () {
      const topicName = $item.find(".topic-name").text();
      // Detach click handlers before removing the element
      $item.find("button").off("click");
      $item.fadeOut(200, function () {
        $(this).remove();
      });
      showSuccessMessage('Removed "' + topicName + '" and detached its events.');
    });
  }

  // Attach events to the 5 initial subscription topics
  $("#topicList .topic-item").each(function () {
    bindTopicEvents($(this));
  });

  // Scenario 3: Dynamically add a new subscription topic and attach .on() click events
  $("#addTopicBtn").on("click", function () {
    const topicTitle = $.trim($("#newTopicInput").val());
    if (topicTitle === "") {
      alert("Please enter a topic name first.");
      return;
    }

    const $newItem = $(
      '<li class="topic-item">' +
        '<div>' +
          '<span class="topic-name"></span> ' +
          '<span class="status-badge">Disabled</span>' +
        '</div>' +
        '<div class="btn-group">' +
          '<button type="button" class="sub-btn">Subscribe</button>' +
          '<button type="button" class="unsub-btn">Unsubscribe</button>' +
          '<button type="button" class="remove-btn">Remove</button>' +
        '</div>' +
      '</li>'
    );

    // Use .text() to safely insert user-entered topic title
    $newItem.find(".topic-name").text(topicTitle);

    $("#topicList").append($newItem);
    bindTopicEvents($newItem);

    $("#newTopicInput").val("");
    showSuccessMessage('Added new topic: "' + topicTitle + '".');
  });
});
