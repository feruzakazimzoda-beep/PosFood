const products = [
    { id: 1, name: "Original Burger", price: 5.99, img: "https://i.pinimg.com/736x/3f/4e/2e/3f4e2e8d73a51499cae29647ba21b599.jpg", qty: "11 items" },
    { id: 2, name: "Double Burger", price: 10.99, img: "https://i.pinimg.com/1200x/2a/47/77/2a4777c99efdddb32d28544ca0d4df48.jpg", qty: "11 items" },
    { id: 3, name: "Cheese Burger", price: 6.99, img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=200", qty: "9 items" },
    { id: 4, name: "Double Cheese Burger", price: 12.99, img: "https://i.pinimg.com/736x/a2/69/70/a2697077180e7575cb30213a5db034e9.jpg", qty: "11 items" },
    { id: 5, name: "Spicy Burger", price: 5.99, img: "https://i.pinimg.com/1200x/39/67/7d/39677d7139c413da3be654fb3c204889.jpg", qty: "11 items" },
    { id: 6, name: "Special Black Burger", price: 7.39, img: "https://i.pinimg.com/736x/25/d5/53/25d5533d58c58143cf18c2cff8e6be7e.jpg", qty: "11 items" },
    { id: 7, name: "Spicy Cheese Burger", price: 8.01, img: "https://i.pinimg.com/1200x/8e/cc/34/8ecc34fb07cb09a08f76caf172be1374.jpg", qty: "11 items" },
    { id: 8, name: "Jumbo Cheese Burger", price: 15.99, img: "https://i.pinimg.com/1200x/a8/58/0a/a8580a315bd5ce41172efaabaae2b72d.jpg", qty: "11 items" },
];

let cart = [];

// Mahsulotlarni chiqarish
function displayProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="addToCart(${p.id})">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p class="price">$ ${p.price}</p>
            <span class="qty">${p.qty}</span>
        </div>
    `).join('');
}

// Savatga qo'shish
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const inCart = cart.find(item => item.id === id);

    if (inCart) {
        inCart.count++;
    } else {
        cart.push({ ...product, count: 1 });
    }
    renderCart();
}

// Savatni yangilash
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <p><b>${item.name}</b></p>
                <small>$ ${item.price} x ${item.count}</small>
            </div>
            <p>$ ${(item.price * item.count).toFixed(2)}</p>
        </div>
    `).join('');

    calculateTotal();
}

function calculateTotal() {
    const subTotal = cart.reduce((sum, item) => sum + (item.price * item.count), 0);
    const tax = subTotal * 0.1;
    const total = subTotal + tax;

    document.getElementById('sub-total').innerText = `$${subTotal.toFixed(2)}`;
    document.getElementById('tax-amount').innerText = `$${tax.toFixed(2)}`;
    document.getElementById('total-price').innerText = `$${total.toFixed(2)}`;
}

// Modal funksiyalari
function openOrderModal() {
    if(cart.length === 0) return alert("Savat bo'sh!");
    document.getElementById('orderModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('orderModal').style.display = 'none';
}

function submitOrder() {
    const name = document.getElementById('userName').value;
    const phone = document.getElementById('userPhone').value;

    if(name && phone) {
        closeModal();
        document.getElementById('successModal').style.display = 'flex';
        cart = [];
        renderCart();
    } else {
        alert("Iltimos ma'lumotlarni to'ldiring!");
    }
}

function closeSuccess() {
    document.getElementById('successModal').style.display = 'none';
}

// Dastlabki yuklash
displayProducts();