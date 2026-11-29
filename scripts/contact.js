document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("contactResponse").textContent =
      "Thank you! Your message has been received.";

    document.getElementById("contactResponse").className =
      "text-sm text-center text-green-700";

    this.reset();
  });
