
const button = document.getElementById("eligibilityBtn");
const result = document.getElementById("result");

button.addEventListener("click", function() {
    
    let age =Number(prompt("Please enter your age:"));

    if (age >= 18) {
        result.textContent = "You are eligible to register";
        result.style.color = "green";
    } else {
        result.textContent = "You are not eligible to register";
        result.style.color = "orange";
    }
});