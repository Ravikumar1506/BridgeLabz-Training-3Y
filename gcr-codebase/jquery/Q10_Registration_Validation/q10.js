$(document).ready(function () {
  // Sample list of already registered emails to verify uniqueness on the client side
  const registeredEmails = [
    "admin@example.com",
    "rohan@example.com",
    "priya@example.com",
    "meera@example.com",
    "support@example.com"
  ];

  // Scenario 5: Helper to apply red border on invalid fields or reset border on valid fields using .css()
  function setFieldState($input, $errorSpan, errorMessage) {
    if (errorMessage) {
      $input.css("border", "2px solid #e53e3e");
      $errorSpan.text(errorMessage);
      return false;
    } else {
      $input.css("border", "1px solid #38a169");
      $errorSpan.text("");
      return true;
    }
  }

  // Scenario 1: Validate that the Name field is not empty
  function validateName() {
    const val = $.trim($("#fullName").val());
    if (val === "") {
      return setFieldState($("#fullName"), $("#nameError"), "Name cannot be empty.");
    }
    return setFieldState($("#fullName"), $("#nameError"), "");
  }

  // Scenario 2: Validate Email format and check uniqueness against registeredEmails
  function validateEmail() {
    const val = $.trim($("#email").val()).toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (val === "") {
      return setFieldState($("#email"), $("#emailError"), "Email address is required.");
    }
    if (!emailPattern.test(val)) {
      return setFieldState($("#email"), $("#emailError"), "Please enter a valid email format.");
    }
    if (registeredEmails.indexOf(val) !== -1) {
      return setFieldState($("#email"), $("#emailError"), "This email is already registered.");
    }
    return setFieldState($("#email"), $("#emailError"), "");
  }

  // Scenario 3: Validate Password has at least 8 characters
  function validatePassword() {
    const val = $("#password").val();
    if (val.length < 8) {
      return setFieldState($("#password"), $("#passwordError"), "Password must be at least 8 characters long.");
    }
    return setFieldState($("#password"), $("#passwordError"), "");
  }

  // Also check that Confirm Password matches Password
  function validateConfirmPassword() {
    const pass = $("#password").val();
    const confirmPass = $("#confirmPassword").val();
    if (confirmPass === "" || confirmPass !== pass) {
      return setFieldState($("#confirmPassword"), $("#confirmError"), "Passwords do not match.");
    }
    return setFieldState($("#confirmPassword"), $("#confirmError"), "");
  }

  // Validate dynamically as the user types or leaves a field
  $("#fullName").on("blur keyup", validateName);
  $("#email").on("blur keyup", validateEmail);
  $("#password").on("blur keyup", validatePassword);
  $("#confirmPassword").on("blur keyup", validateConfirmPassword);

  // Handle form submission
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    const $status = $("#formStatus");

    // Scenario 4: Show success message when all fields pass validation
    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
      const newEmail = $.trim($("#email").val()).toLowerCase();
      registeredEmails.push(newEmail); // Add to registered list so resubmitting same email triggers uniqueness check

      $status
        .addClass("success")
        .text("Registration successful! Welcome, " + $.trim($("#fullName").val()) + ".")
        .fadeIn(200);

      // Reset form fields and border styles
      this.reset();
      $("#registrationForm input").css("border", "1px solid #cbd5e0");
    } else {
      $status.hide();
    }
  });
});
