const BASE_URL = "http://localhost:3004";

// Fetch all three resources at the same time.
async function loadDashboard() {
  const countElements = ["usersCount", "ordersCount", "productsCount"];
  countElements.forEach(id => document.getElementById(id).textContent = "Loading...");

  const endpoints = ["users", "orders", "products"];
  const results = await Promise.allSettled(
    endpoints.map(endpoint => fetch(BASE_URL + "/" + endpoint).then(response => {
      if (!response.ok) throw new Error(endpoint + " request failed");
      return response.json();
    }))
  );

  const elementIds = ["usersCount", "ordersCount", "productsCount"];
  let hasError = false;

  results.forEach(function (result, index) {
    const output = document.getElementById(elementIds[index]);
    if (result.status === "fulfilled") {
      output.textContent = result.value.length;
    } else {
      output.textContent = "Unavailable";
      hasError = true;
    }
  });

  if (hasError) {
    document.getElementById("warning").textContent =
      "Some data could not be loaded.";
  }
}

loadDashboard();
