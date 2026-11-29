// login.js – functionality for your existing login form

var form = document.getElementById("loginForm");
var emailInput = document.getElementById("loginEmail");
var passwordInput = document.getElementById("loginPassword");
var rememberMe = document.getElementById("rememberMe");
var forgotBtn = document.getElementById("forgotBtn");
var googleBtn = document.getElementById("googleBtn");
var signUpBtn = document.getElementById("signUpBtn");
var togglePassword = document.getElementById("togglePassword");

// Prefill email if user chose "Remember me" before
var savedEmail = localStorage.getItem("ecoRememberEmail");
if (savedEmail && emailInput) {
  emailInput.value = savedEmail;
  if (rememberMe) rememberMe.checked = true;
}

// Show / hide password (only if you have a toggle button)
if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
    } else {
      passwordInput.type = "password";
    }
  });
}

// Log In
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var email = (emailInput && emailInput.value ? emailInput.value : "").trim();
    var password = passwordInput ? passwordInput.value : "";

    if (!email || email.indexOf("@") === -1) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password.length < 4) {
      alert("Password must be at least 4 characters.");
      return;
    }

    var user = {
      email: email,
      name: email.split("@")[0],
      loggedInAt: new Date().toISOString(),
    };

    localStorage.setItem("ecoUser", JSON.stringify(user));

    if (rememberMe && rememberMe.checked) {
      localStorage.setItem("ecoRememberEmail", email);
    } else {
      localStorage.removeItem("ecoRememberEmail");
    }

    alert("Welcome, " + user.name + "!\nYou are logged in.");
    window.location.href = "my-eco-track.html";
  });
}

// Forgot password
if (forgotBtn) {
  forgotBtn.addEventListener("click", function (e) {
    e.preventDefault();
    alert(
      "Password reset is not connected to a server in this project.\n\n" +
        "Use any email and a password with at least 4 characters.",
    );
  });
}

// Continue with Google (prototype – no real Google login)
if (googleBtn) {
  googleBtn.addEventListener("click", function (e) {
    e.preventDefault();
    var user = {
      email: "google.user@ecotrack.app",
      name: "Google User",
      loggedInAt: new Date().toISOString(),
      provider: "google",
    };
    localStorage.setItem("ecoUser", JSON.stringify(user));
    alert("Signed in with Google (prototype).\nWelcome!");
    window.location.href = "my-eco-track.html";
  });
}

// Sign up
if (signUpBtn) {
  signUpBtn.addEventListener("click", function (e) {
    e.preventDefault();
    alert(
      "Sign up needs a server in a full version.\n\n" +
        "For this project, log in with any email and a password of 4+ characters.",
    );
  });
}
