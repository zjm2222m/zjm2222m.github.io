const modal = document.querySelector("[data-contact-modal]");
const openButtons = document.querySelectorAll("[data-open-contact]");
const closeButton = document.querySelector("[data-close-contact]");

let lastFocusedElement = null;

function openContactModal() {
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  closeButton.focus();
}

function closeContactModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

openButtons.forEach((button) => {
  button.addEventListener("click", openContactModal);
});

closeButton.addEventListener("click", closeContactModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeContactModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeContactModal();
  }
});
