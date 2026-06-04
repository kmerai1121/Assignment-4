const form = document.getElementById("surveyForm");

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error");

    errors.forEach(error => {
        error.textContent = "";
    });
}

function isNotEmpty(value) {
    return value.trim() !== "";
}

function isValidEmail(email) {
    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}

function isValidUsername(username) {
    const pattern =
        /^[a-zA-Z0-9]{4,15}$/;

    return pattern.test(username);
}

function hasCheckedRadio(name) {
    return document.querySelector(
        `input[name="${name}"]:checked`
    );
}

function hasCheckedCheckbox() {
    return document.querySelectorAll(
        'input[name="tech"]:checked'
    ).length > 0;
}

function isSelected(selectElement) {
    return selectElement.value !== "";
}

// form.addEventListener("submit", function (event) {

//     clearErrors();

//     let valid = true;

//     const name =
//         document.getElementById("name").value;

//     const email =
//         document.getElementById("email").value;

//     const username =
//         document.getElementById("username").value;

//     const experience =
//         document.getElementById("experience");

//     const hours =
//         document.getElementById("hours").value;

//     const surveyDate =
//         document.getElementById("surveyDate").value;

//     if (!isNotEmpty(name)) {
//         showError(
//             "nameError",
//             "Please enter your name."
//         );
//         valid = false;
//     }

//     if (!isNotEmpty(email)) {
//         showError(
//             "emailError",
//             "Email is required."
//         );
//         valid = false;
//     } else if (!isValidEmail(email)) {
//         showError(
//             "emailError",
//             "Please enter a valid email."
//         );
//         valid = false;
//     }

//     if (!isValidUsername(username)) {
//         showError(
//             "usernameError",
//             "Username must be 4-15 letters/numbers only."
//         );
//         valid = false;
//     }

//     if (!hasCheckedRadio("device")) {
//         showError(
//             "deviceError",
//             "Select a device."
//         );
//         valid = false;
//     }

//     if (!hasCheckedCheckbox()) {
//         showError(
//             "techError",
//             "Select at least one technology."
//         );
//         valid = false;
//     }

//     if (!isSelected(experience)) {
//         showError(
//             "experienceError",
//             "Choose an experience level."
//         );
//         valid = false;
//     }

//     if (hours === "") {
//         showError(
//             "hoursError",
//             "Enter daily usage hours."
//         );
//         valid = false;
//     }

//     if (surveyDate === "") {
//         showError(
//             "dateError",
//             "Select a date."
//         );
//         valid = false;
//     }

//     if (!valid) {
//         event.preventDefault();
//     }

// });