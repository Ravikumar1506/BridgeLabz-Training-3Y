const API_URL = "http://localhost:3006/users";
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  message.textContent = "Checking email...";

  try {
    // First check whether the email already exists.
    const checkResponse = await axios.get(API_URL, {
      params: { email: email }
    });

    if (checkResponse.data.length > 0) {
      message.textContent = "Email already registered.";
      return;
    }

    // Only create the user when the email is not already registered.
    await axios.post(API_URL, {
      name: name,
      email: email,
      password: password
    });

    message.textContent = "Registration successful!";
    form.reset();
  } catch (error) {
    message.textContent = "Registration failed. Please check that JSON Server is running.";
  }
});
