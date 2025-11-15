// step select all products
// log all poroducts

document.addEventListener('DOMContentLoaded', () => {
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  const cartItemsContainer = document.getElementById('cart-items');
  const totalPriceElement = document.getElementById('total');
  let totalPrice = 0;

  function updateTotalPrice() {
    totalPriceElement.innerText = totalPrice.toFixed(2);
  }

  function addToCart(productName, productPrice) {
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item', 'bg-white', 'p-4', 'rounded-lg', 'shadow-md', 'mb-4', 'flex', 'items-center', 'justify-between');

    cartItem.innerHTML = `
      <span>${productName}</span>
      <span>₱${productPrice.toFixed(2)}</span>
    `;

    cartItemsContainer.appendChild(cartItem);
    totalPrice += productPrice;
    updateTotalPrice();
  }

  addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
      const productName = button.getAttribute('data-name');
      const productPrice = parseFloat(button.getAttribute('data-price'));

      addToCart(productName, productPrice);
    });
  });
});


document.addEventListener('DOMContentLoaded', function () {
  const main = document.querySelector('#main');

  if (main) {
    const h1 = main.firstElementChild;
    const div = main.querySelector('div');
    const section = div.firstElementChild;
    const h2 = main.querySelector('h2');


    console.log(h1);
    console.log(div);
    console.log(section);
    console.log(h2);
  } else {
    console.error('Element with id "main" not found!');
  }
});

console.log(main)

// Get cart
const cart = main
    .firstElementChild
    .nextElemetntChild
    .lastElementChild

console.log(cart)

const productArray = Array.from(products);


