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

const products = [
    { name: "Denim Jacket", category: "Men's Clothing", price: 699, condition: "Like New" },
    { name: "Cotton Kurti", category: "Women's Clothing", price: 499, condition: "Good" },
    { name: "Running Shoes", category: "Footwear", price: 899, condition: "Excellent" },
    { name: "Leather Bag", category: "Accessories", price: 1199, condition: "Good" },
    { name: "Vintage Shirt", category: "Men's Clothing", price: 500, condition: "Like New" },
    { name: "Silver Watch", category: "Accessories", price: 1499, condition: "Excellent" },
    { name: "Sports Cap", category: "Accessories", price: 299, condition: "Good" },
];

function renderProducts(list) { 
    const container = document.querySelector(".products");

    container.innerHTML = list.map(function (product) {
         return `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p>₹${product.price.toLocaleString("en-IN")} · ${product.condition}</p>
            </div>
        `;
        }).join("");
}

renderProducts(products);

document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "All") {
            renderProducts(products);
        } else {
            const filtered = products.filter(function (product) {
                return product.category === category;
            });
            renderProducts(filtered);
        }
    });
});