
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const peopleInput = document.getElementById("people");

const tipResult = document.getElementById("tipResult");
const totalResult = document.getElementById("totalResult");
const message = document.getElementById("message");

const tipButtons = document.querySelectorAll(".tip-btn");

// Calculate tip and total per person
function calculateTip() {
    const bill = parseFloat(billInput.value);
    const tipPercent = parseFloat(tipInput.value);
    const people = parseInt(peopleInput.value);

    message.textContent = "";

    if (billInput.value === "" || tipInput.value === "") {
        tipResult.textContent = "₹0.00";
        totalResult.textContent = "₹0.00";
        return;
    }

    if (bill < 0 || tipPercent < 0) {
        message.textContent = "Please enter valid positive values.";
        return;
    }

    if (!Number.isInteger(people) || people < 1) {
        message.textContent = "Number of people must be at least 1.";
        return;
    }

    const tipAmount = bill * tipPercent / 100;
    const totalAmount = bill + tipAmount;

    const tipPerPerson = tipAmount / people;
    const totalPerPerson = totalAmount / people;

    tipResult.textContent = "₹" + tipPerPerson.toFixed(2);
    totalResult.textContent = "₹" + totalPerPerson.toFixed(2);
}

// Tip percentage buttons
tipButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        tipButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        tipInput.value = button.dataset.tip;

        calculateTip();
    });
});

// Update results when inputs change
billInput.addEventListener("input", calculateTip);
tipInput.addEventListener("input", function() {
    tipButtons.forEach(function(btn) {
        btn.classList.remove("active");
    });
    calculateTip();
});
peopleInput.addEventListener("input", calculateTip);

// Initial calculation
calculateTip();
