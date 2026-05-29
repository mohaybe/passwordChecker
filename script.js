const passwordInput = document.getElementById ("password");
const strengthText  = document.getElementById ("strength");
const checkBtn      = document.getElementById ("checkBtn");


checkBtn.addEventListener("click", function () {
    const password = passwordInput.value;
    const hasNum = /\d/.test(password)
    const hasSymbol = /[!@#$%^&*]/.test(password);

 

    if (password.trim() === "") {
        strengthText.textContent = "Password cannot be emptied";
        strengthText.style.color = "gray";
    }
    else if (password.length <= 4 ) {
        strengthText.textContent = "Strength: Weak";
        strengthText.style.color = " red";
    }
    else if (password.length <= 10) {
        strengthText.textContent = "Strength: medium";
        strengthText.style.color = "orange";
    }
    else if (password.length > 12 && hasNum && hasSymbol) {
         strengthText.textContent = "Strength: Strong";
        strengthText.style.color = "lime";
    }
    else {
        strengthText.textContent = "This password didn't meet requirement"
    }

});
passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkBtn.click();
    }
});