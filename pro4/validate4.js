function validationName(name) {
    const regex = /^[A-Za-z\s]+$/;
    if (name.trim() === "") {
        return "name cannot be empty";
    }
    if (!regex.test(name)) {
        return "name can only contain letters and spaces";
    }
    return "name is valid";
}

function validationEmail(email) {
    const regex = /^[A-Za-z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (email.trim() === "") {
        return "email cannot be empty";
    }
    if (!regex.test(email)) {
        return "invalid email format";
    }
    return "email is valid";
}

function validationPassword(password) {
    const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (password.trim() === "") {
        return "password cannot be empty";
    }
    if (!regex.test(password)) {
        return "password must be at least 8 characters long, contain an uppercase letter and a number";
    }
    return "password is valid";
}

function validationPhone(phone) {
    const regex = /^[0-9]{10}$/;
    if (phone.trim() === "") {
        return "phone number cannot be empty";
    }
    if (!regex.test(phone)) {
        return "phone number must be 10 digits long";
    }
    return "phone is valid";
}

function validationForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone").value;

    const nameError = validationName(name);
    const emailError = validationEmail(email);
    const passwordError = validationPassword(password);
    const phoneError = validationPhone(phone);

    // Show error messages or clear them
    document.getElementById("nameError").innerText = nameError === "name is valid" ? "" : nameError;
    document.getElementById("emailError").innerText = emailError === "email is valid" ? "" : emailError;
    document.getElementById("passwordError").innerText = passwordError === "password is valid" ? "" : passwordError;
    document.getElementById("phoneError").innerText = phoneError === "phone is valid" ? "" : phoneError;

    // Only submit if all validations are successful
    if (
        nameError === "name is valid" &&
        emailError === "email is valid" &&
        passwordError === "password is valid" &&
        phoneError === "phone is valid"
    ) {
        return true;
    }

    return false;
}
