// Armstrong Electrical Techniques — minimal progressive enhancement.
// The site works without JS (call + WhatsApp links are plain anchors);
// this only improves the callback form.

(function () {
  "use strict";

  var form = document.getElementById("quote-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.name.value.trim();
      var phone = form.phone.value.trim();

      if (!name || !phone) {
        status.hidden = false;
        status.textContent = "Please add your name and a number we can call back on.";
        status.style.color = "#a12";
        status.style.background = "rgba(200, 40, 40, 0.1)";
        return;
      }

      status.hidden = false;
      status.textContent =
        "Thanks " + name + " — we've got your details and will call you back shortly.";
      status.style.color = "#0f6b34";
      status.style.background = "rgba(37, 211, 102, 0.12)";
      form.reset();
    });
  }
})();
