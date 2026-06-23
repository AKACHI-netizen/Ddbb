const STORAGE_KEY = 'kirastore_products';

function getProducts() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveProducts(products) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function displayProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const products = getProducts();

    // تحديث عداد المنتجات في الهيرو
    const countEl = document.getElementById('productCount');
    if (countEl) countEl.textContent = products.length;

    if (products.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <p>لا توجد منتجات بعد</p>
                <a href="admin.html">أضف منتجك الأول</a>
            </div>
        `;
        return;
    }

    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="img-wrap">
                <span class="card-badge">✦ جديد</span>
                <img src="${p.image || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop'}"
                     alt="${p.name}"
                     onerror="this.src='https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop'">
            </div>
            <div class="card-body">
                <h3>${p.name}</h3>
                <div class="price">${Number(p.price).toLocaleString()} ريال</div>
                ${p.desc ? `<p class="desc">${p.desc}</p>` : ''}
            </div>
        </div>
    `).join('');
}

function displayAdminProducts() {
    const container = document.getElementById('adminProducts');
    if (!container) return;

    const products = getProducts();

    if (products.length === 0) {
        container.innerHTML = '<p>لم تضف أي منتج بعد</p>';
        return;
    }

    container.innerHTML = products.map((p, i) => `
        <div class="admin-product-item">
            <img src="${p.image || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=60&h=60&fit=crop'}"
                 alt="${p.name}"
                 onerror="this.src='https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=60&h=60&fit=crop'">
            <div class="info">
                <h4>${p.name}</h4>
                <span>${Number(p.price).toLocaleString()} ريال</span>
                ${p.desc ? `<p>${p.desc}</p>` : ''}
            </div>
            <button class="delete-btn" onclick="deleteProduct(${i})">حذف</button>
        </div>
    `).join('');
}

function addProduct(event) {
    event.preventDefault();

    const name = document.getElementById('productName').value.trim();
    const price = document.getElementById('productPrice').value;
    const image = document.getElementById('productImage').value.trim();
    const desc = document.getElementById('productDesc').value.trim();

    if (!name || !price) {
        alert('الرجاء إدخال اسم المنتج والسعر');
        return;
    }

    const products = getProducts();
    products.push({ name, price, image, desc });
    saveProducts(products);
    document.getElementById('productForm').reset();
    displayAdminProducts();
    alert('✅ تم إضافة المنتج بنجاح');
}

function deleteProduct(index) {
    if (!confirm('هل أنت متأكد من الحذف؟')) return;
    const products = getProducts();
    products.splice(index, 1);
    saveProducts(products);
    displayAdminProducts();
    if (document.getElementById('productsGrid')) displayProducts();
}

document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    displayAdminProducts();
    const form = document.getElementById('productForm');
    if (form) form.addEventListener('submit', addProduct);
});
