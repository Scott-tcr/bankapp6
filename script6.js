let balance = 670;
 
 
 
let catagorie = ["Crypto", "Aandeel", "ETF"]
 
let assets = [
    { name: "1", price: 12, owned: 0 },
    { name: "2", price: 33, owned: 0 },
    { name: "3", price: 4, owned: 0 }
];
 
 
const balanceEl = document.getElementById("balance");
const marketList = document.getElementById("market-list");
const portfolioEl = document.getElementById("portfolio");
const assetSelect = document.getElementById("asset");
 
const amountInput = document.getElementById("amount");
const messageEl = document.getElementById("message");
 
 
assets.forEach((a, i) => {
    let option = document.createElement("option");
    option.value = i;
    option.textContent = a.name;
    assetSelect.appendChild(option);
});
 
 
function renderMarket() {
    marketList.innerHTML = "";
    assets.forEach(asset => {
        let div = document.createElement("div");
        div.className = "market-item";
        div.innerHTML = `
            <span>${asset.name}</span>
            <span>€ ${asset.price}</span>
        `;
        marketList.appendChild(div);
    });
}
 
 
function renderPortfolio() {
    portfolioEl.innerHTML = "";
    assets.forEach(asset => {
        if (asset.owned > 0) {
            let div = document.createElement("div");
            div.className = "portfolio-item";
            div.innerHTML = `
                <span>${asset.name}</span>
                <span>${asset.owned} stuks</span>
            `;
            portfolioEl.appendChild(div);
        }
    });
}
 
 
setInterval(() => {
    assets.forEach(asset => {
        let change = (Math.random() * 10 - 5);
        asset.price = Math.max(1, Math.round(asset.price + change));
    });
    renderMarket();
}, 4000);
 
 
 
document.getElementById("buyBtn").addEventListener("click", () => {
    let index = assetSelect.value;
    let amount = parseInt(amountInput.value);
    let asset = assets[index];
 
    if (!amount || amount <= 0) {
        messageEl.textContent = "Voer een geldig aantal in.";
        return;
    }
 
    let cost = amount * asset.price;
 
    if (cost > balance) {
        messageEl.textContent = "Onvoldoende saldo!";
        return;
    }
 
    balance -= cost;
    asset.owned += amount;
 
    balanceEl.textContent = balance;
    renderPortfolio();
    messageEl.textContent = `Je hebt ${amount} ${asset.name} gekocht.`;
});
 
 
 
document.getElementById("sellBtn").addEventListener("click", () => {
    let index = assetSelect.value;
    let amount = parseInt(amountInput.value);
    let asset = assets[index];
 
    if (!amount || amount <= 0) {
        messageEl.textContent = "Voer een geldig aantal in.";
        return;
    }
 
    if (amount > asset.owned) {
        messageEl.textContent = "Je bezit niet genoeg om te verkopen.";
        return;
    }
 
    let revenue = amount * asset.price;
 
    balance += revenue;
    asset.owned -= amount;
 
    balanceEl.textContent = balance;
    renderPortfolio();
    messageEl.textContent = `Je hebt ${amount} ${asset.name} verkocht.`;
});
 
 
renderMarket();
renderPortfolio();
 