// 1. وظيفة تبديل الصور
function updateImg(element) {
    document.getElementById('main-display').src = element.src;
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    element.classList.add('active');
}

// 2. وظيفة التحكم بالكمية (عداد الصفحة)
let currentQty = 1;
function changeQty(amount) {
    currentQty += amount;
    if (currentQty < 1) currentQty = 1;
    document.getElementById('quantity').innerText = currentQty;
}

// --- الجزء الجديد الخاص بـ LocalStorage ---

// 3. تحديث واجهة السلة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    const savedCart = localStorage.getItem('totalCartItems');
    if (savedCart) {
        updateCartBadge(parseInt(savedCart));
    }
});

// 4. وظيفة الإضافة للسلة مع الحفظ في المتصفح
function addToCart() {
    // جلب القيمة الحالية من التخزين المحلي أو البدء من 0
    let totalItems = parseInt(localStorage.getItem('totalCartItems')) || 0;
    
    // إضافة الكمية الجديدة
    totalItems += currentQty;
    
    // حفظ القيمة الجديدة في التخزين المحلي
    localStorage.setItem('totalCartItems', totalItems);
    
    // تحديث الشكل (Badge)
    updateCartBadge(totalItems);

    // تنبيه بسيط للمستخدم
    alert(`تم إضافة ${currentQty} عنصر بنجاح. إجمالي السلة الآن: ${totalItems}`);
    
    // إعادة العداد في الصفحة للرقم 1
    currentQty = 1;
    document.getElementById('quantity').innerText = currentQty;
}

// 5. وظيفة تحديث شارة السلة (Badge)
function updateCartBadge(count) {
    const badge = document.getElementById('cart-count');
    if (count > 0) {
        badge.innerText = count;
        badge.style.display = 'block';
    }
}
        // 6. وظيفة مسح السلة بالكامل
function clearCart() {
    if (confirm("هل أنتِ متأكدة من رغبتك في تفريغ السلة؟")) {
        // حذف البيانات من التخزين المحلي
        localStorage.removeItem('totalCartItems');
        
        // تحديث الواجهة
        const badge = document.getElementById('cart-count');
        badge.innerText = '0';
        badge.style.display = 'none';
        
        alert("تم تفريغ السلة بنجاح.");
    }
}