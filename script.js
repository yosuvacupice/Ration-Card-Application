// =================== INPUTS CHANGE ================
if (document.querySelectorAll(".input_placeholder_change").length > 0) {
  const inputs = document.querySelectorAll(".input_placeholder_change");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      const newPlaceholder = input.getAttribute("data-input");
      setTimeout(function () {
        input.setAttribute("placeholder", newPlaceholder);
      }, 1000);
    });
  });
}

// =================== APPLICATION DROPDOWN ================
if (document.querySelectorAll(".application_dropdown").length > 0) {
  const dropdowns = document.querySelectorAll(".application_dropdown");
  dropdowns.forEach(function (dropdown) {
    const inputBox = dropdown.querySelector(".dropdown_input");
    const input = dropdown.querySelector("input");
    const optionsBox = dropdown.querySelector(".dropdown_options");
    const options = dropdown.querySelectorAll(".option");
    inputBox.addEventListener("click", function () {
      optionsBox.style.display =
        optionsBox.style.display === "block" ? "none" : "block";
    });
    options.forEach(function (option) {
      option.addEventListener("click", function () {
        input.value = option.textContent;
        optionsBox.style.display = "none";
      });
    });
  });
}

// ==================== APPLICATION 4 UPLOAD BTN ================
if (document.querySelectorAll(".app_4_change_btn_txt").length > 0) {
  const buttons = document.querySelectorAll(".app_4_change_btn_txt");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.classList.contains("active")) {
        btn.classList.remove("active");
        btn.innerText = "Upload";
      } else {
        btn.classList.add("active");
        btn.innerText = "Uploaded";
      }
    });
  });
}

// ==================== DOWNLOAD BTN TXT CHANGE ==================
if(document.getElementById("download-btn-txt-change")){
  const button = document.getElementById("download-btn-txt-change");
  button.addEventListener("click", function () {
    button.classList.toggle("active");
    button.innerText = button.classList.contains("active") ? "Downloaded Successfully" : "Download PDF";
  })
}

// ==================== MANAGE PROFILE BG CHANGE =================
if(document.getElementById("manage-profile-bg-change-btn")){
  const button = document.getElementById("manage-profile-bg-change-btn");
  button.addEventListener("click", function () {
    button.classList.toggle("active");
  })
}