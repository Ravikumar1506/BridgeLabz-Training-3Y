const API_URL = "http://localhost:3005/timetable";
const daySelect = document.getElementById("daySelect");
const timetable = document.getElementById("timetable");

async function loadTimetable(day) {
  timetable.textContent = "Loading timetable...";
  try {
    const response = await fetch(API_URL + "?day=" + encodeURIComponent(day));
    if (!response.ok) throw new Error("Timetable request failed");
    const classes = await response.json();

    timetable.innerHTML = "";
    if (classes.length === 0) {
      timetable.textContent = "No classes today.";
      return;
    }

    classes.forEach(function (classItem) {
      const article = document.createElement("article");
      const subject = document.createElement("h2");
      subject.textContent = classItem.subject;
      const faculty = document.createElement("p");
      faculty.textContent = "Faculty: " + classItem.faculty;
      const time = document.createElement("p");
      time.textContent = "Time: " + classItem.time;
      article.append(subject, faculty, time);
      timetable.appendChild(article);
    });
  } catch (error) {
    timetable.textContent = "Unable to load timetable. Check JSON Server.";
  }
}

daySelect.addEventListener("change", function () {
  loadTimetable(this.value);
});

loadTimetable(daySelect.value);
