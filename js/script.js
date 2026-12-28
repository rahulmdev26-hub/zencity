console.log("Zencity JavaScript is running");

const jacketPrice = 699;
const discountPercent = 15;

function calculateOffer(price, percent) {
    return Math.round(price - (price * percent / 100));
}

const offerBtn = document.getElementById("offer-btn");
const offerText = document.getElementById("offer-text");

offerBtn.addEventListener("click", function () {
    const finalPrice = calculateOffer(jacketPrice, discountPercent);
    offerText.textContent = `Today only: ${discountPercent}% off Denim Jacket — ₹${jacketPrice} becomes ₹${finalPrice}!`;
});
