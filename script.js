// تشغيل قائمة الموبايل (الهامبرجر منيو) تفتح وتقفل بسلاسة
const mobileMenu = document.getElementById('mobile-menu');
const navContainer = document.querySelector('.nav-container');

mobileMenu.addEventListener('click', () => {
    navContainer.classList.toggle('active');
    // تغيير شكل الأيقونة من قائمة لـ اكس عند الفتح
    const icon = mobileMenu.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// قفل المنيو تلقائياً لما تدوس على أي لينك عشان ينزل للسيكشن عل طول
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navContainer.classList.remove('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// خاصية البحث الفوري والذكي داخل المنتجات
document.getElementById('searchInput').addEventListener('input', function(e) {
    const text = e.target.value.toLowerCase();
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const name = product.getAttribute('data-name').toLowerCase();
        if (name.includes(text)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});