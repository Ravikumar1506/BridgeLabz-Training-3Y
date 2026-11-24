$(document).ready(function () {
  let postCounter = 6;

  // Build a clean blog post element from user input or default sample text
  function createPostElement(isFeatured) {
    let title = $.trim($("#postTitleInput").val());
    let body = $.trim($("#postBodyInput").val());

    if (title === "") {
      title = (isFeatured ? "Featured: " : "") + "New Blog Post #" + postCounter;
    }
    if (body === "") {
      body = "This post was dynamically added using jQuery DOM manipulation methods.";
    }
    postCounter++;

    const $article = $('<article class="blog-post"></article>');
    if (isFeatured) {
      $article.addClass("featured-post");
    }
    $article.append($("<h3></h3>").text(title));
    $article.append($("<p></p>").text(body));

    // Clear inputs after adding
    $("#postTitleInput").val("");
    $("#postBodyInput").val("");
    return $article;
  }

  // Scenario 1: Append a new post to the bottom of the list
  $("#addPostBtn").on("click", function () {
    $("#blogList").append(createPostElement(false));
  });

  // Scenario 2: Prepend a featured post to the top of the list
  $("#prependFeaturedBtn").on("click", function () {
    $("#blogList").prepend(createPostElement(true));
  });

  // Scenario 3: Remove the last blog post from the list
  $("#removeLastBtn").on("click", function () {
    const $lastPost = $("#blogList .blog-post").last();
    if ($lastPost.length > 0) {
      $lastPost.remove();
    } else {
      alert("No posts left to remove.");
    }
  });

  // Scenario 4: Add tags using .before() and .after() on each post heading/body
  $("#addTagsBtn").on("click", function () {
    const tagText = $.trim($("#tagInput").val()) || "#General";

    // Remove previously inserted tag badges so clicking again updates cleanly
    $(".tag-before, .tag-after").remove();

    $("#blogList .blog-post").each(function () {
      $(this).find("h3").before('<span class="tag-before">Category: Article</span>');
      $(this).find("p").after($('<span class="tag-after"></span>').text("Tag: " + tagText));
    });
  });

  // Scenario 5: Dynamically highlight posts containing the entered keyword
  $("#highlightKeywordBtn").on("click", function () {
    const keyword = $.trim($("#keywordInput").val()).toLowerCase();
    $(".blog-post").removeClass("keyword-match");

    if (keyword === "") {
      alert("Please enter a keyword to highlight.");
      return;
    }

    $("#blogList .blog-post").each(function () {
      const content = $(this).text().toLowerCase();
      if (content.indexOf(keyword) !== -1) {
        $(this).addClass("keyword-match");
      }
    });
  });
});
