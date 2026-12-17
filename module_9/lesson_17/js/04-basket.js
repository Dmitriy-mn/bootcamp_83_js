const PRODUCT_LS_KEY = 'basket';

const totalPrice = document.querySelector(".js-total-price");
const clearBtn = document.querySelector(".js-clear");
const container = document.querySelector(".js-list");

const products = JSON.parse(localStorage.getItem(PRODUCT_LS_KEY)) || [];
let totalCost;

if(products.length) {
    clearBtn.hidden = false;
    totalCost = products.reduce((acc, { price, qty }) => acc + price * qty, 0);
}

totalPrice.textContent = totalCost ? `Total cost ${totalCost} грн` : "Your basket is empty";
container.insertAdjacentHTML("beforeend", createMarkup(products));

clearBtn.addEventListener("click", handleClearBasket);

function handleClearBasket() {
    localStorage.removeItem(PRODUCT_LS_KEY);
    window.location.href = "./03-shop.html";
}

function createMarkup(arr) {
    return arr.map(({ img, price, qty, name }) => `
        <li class="cart-item">
            <img src="${img}" alt="${name}" class="product-img"/>
            <h2>${name}</h2>
            <p>Quantity: ${qty}</p>
            <p>Total price: ${price * qty} грн</p>
        </li>
    `).join("");
}





