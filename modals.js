// Opens and closes the pop-ups, and runs the small interactive bits:
// picking an album, previewing a cover photo, and filtering photos by year.
//
// How to use it in the HTML:
//   data-open="some-id"    on a button opens the pop-up with that id
//   data-switch="some-id"  closes the open pop-up and opens another one
//   data-close             on a button closes the pop-up it is in

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("is-open");
  // Put the keyboard focus on the close button so Esc and Tab work right away
  const closeButton = modal.querySelector("[data-close]");
  if (closeButton) closeButton.focus();
}

function closeModals() {
  document.querySelectorAll(".modal-overlay.is-open").forEach(function (modal) {
    modal.classList.remove("is-open");
  });
}

document.addEventListener("click", function (event) {
  const opener = event.target.closest("[data-open]");
  if (opener) {
    event.preventDefault();
    openModal(opener.dataset.open);
    return;
  }

  const switcher = event.target.closest("[data-switch]");
  if (switcher) {
    event.preventDefault();
    closeModals();
    openModal(switcher.dataset.switch);
    return;
  }

  // Close when you press a close button, or click the dark area around the box
  if (event.target.closest("[data-close]") || event.target.classList.contains("modal-overlay")) {
    closeModals();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeModals();
});


// ----- Choose an album: only one can be picked at a time -----
document.querySelectorAll(".album-grid").forEach(function (grid) {
  const label = document.getElementById("selected-album");

  grid.addEventListener("click", function (event) {
    const choice = event.target.closest(".album-choice");
    if (!choice) return;

    grid.querySelectorAll(".album-choice").forEach(function (other) {
      other.setAttribute("aria-pressed", "false");
    });
    choice.setAttribute("aria-pressed", "true");

    if (label) label.textContent = "Selected: " + choice.dataset.album;
  });
});


// ----- Cover photo: show the picked photo inside the dashed box -----
document.querySelectorAll(".cover-upload input").forEach(function (input) {
  input.addEventListener("change", function () {
    const preview = input.parentElement.querySelector(".cover-preview");
    const file = input.files[0];
    if (!file || !preview) return;
    preview.src = URL.createObjectURL(file);
    preview.hidden = false;
  });
});


// ----- Year chips: All / 2024 / 2025 / 2026 -----
document.querySelectorAll(".chips").forEach(function (chips) {
  chips.addEventListener("click", function (event) {
    const chip = event.target.closest(".chip");
    if (!chip) return;

    chips.querySelectorAll(".chip").forEach(function (other) {
      other.classList.remove("chip-active");
      other.setAttribute("aria-pressed", "false");
    });
    chip.classList.add("chip-active");
    chip.setAttribute("aria-pressed", "true");

    const year = chip.dataset.year;
    document.querySelectorAll(".grid-photo").forEach(function (photo) {
      photo.hidden = year !== "all" && photo.dataset.year !== year;
    });
  });
});


// ----- Care calendar: switch the Light and Water buttons on and off -----
document.querySelectorAll(".care-toggle button").forEach(function (button) {
  button.addEventListener("click", function () {
    const isOn = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", isOn ? "false" : "true");
  });
});
