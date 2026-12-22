const businessName = "Congo Web Studio"
let websitePrice = 1200;
let deposit = websitePrice / 2;

console.log(businessName);
console.log("Full price:", websitePrice);
console.log("Deposit 50%:", deposit)

websitePrice = 800;
console.log("New price:", websitePrice)
console.log("5" + 5)
console.log(5 + 5)

const myName = "Alain Matongo";
console.log("Hello, I am " + myName) 
function calculateDeposit(price) {
  return price / 2;
}
function canStartWork(paidDeposit, signedAgreement) {
  if (paidDeposit && signedAgreement) {
    return "Start Work"
  }
  else {
    return "Wait: deposit and agreement first";
  }
}
console.log(calculateDeposit(800));    // 250
console.log(calculateDeposit(1500));   // 600
console.log(canStartWork(true,false));

function totalWithDelivery(price) {
  if (price >= 1000) {
    return price;
  }
  else {
    return price + 50;
  }
}
console.log(totalWithDelivery(500));
console.log(totalWithDelivery(1000));
console.log(totalWithDelivery(1500));

function calculateDiscount(price) {
  if (price >= 1000) {
    return price *0.9;   // 10% off
  }
  else {
    return price * 0.95;   // 5% off
  }
}
console.log(calculateDiscount(800));
console.log(calculateDiscount(1500));

const btn = document.querySelector("#calcBtn")
btn.addEventListener("click", function (){
  const price = Number(document.querySelector("#priceInput").value);
  const dep = price / 2;
  document.querySelector("#result").textContent =
  "Deposit to start: $" + dep;
});
function calculateDeposit(price) {
  return price * 0.5
}
const priceInput = document.querySelector("#priceInput");
const calcBtn = document.querySelector("#calcBtn");
const result = document.querySelector("#result");

calcBtn.addEventListener("click", function () {
  const price = Number(priceInput.value);
  const deposit = calculateDeposit(price);
  const balance = price - deposit;
  result.textContent = "Deposit 50%: " + deposit + " | Remaining balance: 50%: " + balance;
});
