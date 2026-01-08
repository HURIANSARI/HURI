document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");

  // ❗ Error fix: element check
  if (!form || !submitBtn) {
    console.error("Form or Button not found");
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerText = "Message Sent ✅";

      // 🔊 Voice (unchanged)
      const utter = new SpeechSynthesisUtterance("Contact successfully!");
      speechSynthesis.speak(utter);

      alert("Your message has been sent!");

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerText = "Send Message";
      }, 2000);
    }, 1000);
  });
});
