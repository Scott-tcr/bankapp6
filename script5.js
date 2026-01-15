let saldo = 1000;
let price = 100;

const saldoSpan = document.getElementById("saldo");
const priceInput = document.getElementById("price");
const amountInput = document.getElementById("amount");
const message = document.getElementById("message");
const form = document.querySelector("form");

setInterval(() => {
    price += Math.floor(Math.random() * 21 - 10); 
    if (price < 10) price = 10;
    priceInput.value = price;
}, 3000);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const amount = Number(amountInput.value);

    if (amount > saldo) {
        message.textContent = "Onvoldoende saldo!";
        return;
    }

    saldo -= amount;
    saldoSpan.textContent = saldo;
    message.textContent = "Investering succesvol!";
    amountInput.value = "";
});
