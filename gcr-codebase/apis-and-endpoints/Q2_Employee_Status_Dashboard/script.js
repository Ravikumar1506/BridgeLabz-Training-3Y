const API_URL = "http://localhost:3002/employees";
const employeeList = document.getElementById("employeeList");
const message = document.getElementById("message");

// Fetch employees with XMLHttpRequest.
function loadEmployees() {
  const request = new XMLHttpRequest();
  request.open("GET", API_URL);
  request.onload = function () {
    if (request.status >= 200 && request.status < 300) {
      renderEmployees(JSON.parse(request.responseText));
    } else {
      employeeList.textContent = "Could not load employees.";
    }
  };
  request.onerror = function () {
    employeeList.textContent = "Network error while loading employees.";
  };
  request.send();
}

function renderEmployees(employees) {
  employeeList.innerHTML = "";
  employees.forEach(function (employee) {
    const row = document.createElement("article");
    row.dataset.id = employee.id;

    const name = document.createElement("strong");
    name.textContent = employee.name + " - ";

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = employee.status;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = employee.status === "active" ? "Set Inactive" : "Set Active";
    button.addEventListener("click", function () {
      toggleStatus(employee, status, button);
    });

    row.append(name, status, document.createTextNode(" "), button);
    employeeList.appendChild(row);
  });
}

function toggleStatus(employee, statusElement, button) {
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";

  // Update the screen immediately (optimistic update).
  employee.status = newStatus;
  statusElement.textContent = newStatus;
  button.textContent = newStatus === "active" ? "Set Inactive" : "Set Active";
  message.textContent = "";

  const request = new XMLHttpRequest();
  request.open("PATCH", API_URL + "/" + employee.id);
  request.setRequestHeader("Content-Type", "application/json");
  request.onload = function () {
    if (request.status < 200 || request.status >= 300) {
      revertStatus();
    }
  };
  request.onerror = revertStatus;
  request.send(JSON.stringify({ status: newStatus }));

  function revertStatus() {
    employee.status = oldStatus;
    statusElement.textContent = oldStatus;
    button.textContent = oldStatus === "active" ? "Set Inactive" : "Set Active";
    message.textContent = "Error: status could not be updated. The previous status was restored.";
  }
}

loadEmployees();
