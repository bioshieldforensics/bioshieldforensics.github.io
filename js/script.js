// BioShield Cyber & Forensics script
// Beatriz Martinez, Capstone Milestone 3
// Adds the contact form message and cyber safety tips.

console.log("BioShield script loaded.");

const contactForm =
  document.querySelector(".contact-form");

const formMessage =
  document.querySelector("#form-message");

const nameField =
  document.querySelector("#name");

function showMessage(event) {

  event.preventDefault();

  formMessage.textContent =
    `Thanks, ${nameField.value}! This is a class project, so your message was not sent.`;

  contactForm.reset();

}

if (contactForm) {

  contactForm.addEventListener(
    "submit",
    showMessage
  );

}

const tipsButton =
  document.querySelector("#tips-button");

const tips =
  document.querySelector("#tips");

function toggleTips() {

  if (tips.hidden) {

    tips.hidden = false;

    tipsButton.textContent =
      "Hide Cyber Safety Tips";

    tipsButton.setAttribute(
      "aria-expanded",
      "true"
    );

  } else {

    tips.hidden = true;

    tipsButton.textContent =
      "Show Cyber Safety Tips";

    tipsButton.setAttribute(
      "aria-expanded",
      "false"
    );

  }

}

if (tipsButton) {

  tipsButton.addEventListener(
    "click",
    toggleTips
  );

}
