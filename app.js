// Глобальна змінна для зберігання всіх завантажених позицій
let allMenuItems = [];

// DOM-елементи, які ми будемо часто використовувати
const menuGrid = document.getElementById("menu-grid");
const menuTitle = document.getElementById("menu-title");

/**
 * Функція для рендерингу (малювання) карток меню
 * @param {Array} itemsToShow - Масив об'єктів меню, які потрібно показати
 */
function renderMenu(itemsToShow) {
    // 1. Очищуємо поточну сітку
    menuGrid.innerHTML = "";
    
    // 2. Якщо масив порожній, показуємо повідомлення
    if (itemsToShow.length === 0) {
        menuGrid.innerHTML = "<p>У цій категорії поки що немає страв.</p>";
        return;
    }

    // 3. Створюємо та додаємо картки для кожної позиції
    itemsToShow.forEach(item => {
        const card = document.createElement("article");
        card.classList.add("menu-item");
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                <p class="menu-item-price">${item.price}</p>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

/**
 * Функція для управління станом сайдбару
 */
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("visible");
    document.getElementById("overlay").classList.toggle("visible");
    document.getElementById("menu-toggle").classList.toggle("open");
}

// =======================================================
// ОСНОВНА ЛОГІКА, ЯКА ЗАПУСКАЄТЬСЯ ПІСЛЯ ЗАВАНТАЖЕННЯ СТОРІНКИ
// =======================================================
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Анімація Інтро ---
    
    const introLogo = document.getElementById("intro-logo");
    const logoH = document.querySelector(".logo-h");
    const logoS = document.querySelector(".logo-s");
    const logoFullText = document.querySelector(".logo-full-text");
    const mainContentWrapper = document.getElementById("main-content-wrapper");

    setTimeout(() => {
        logoH.classList.add("animated");
        logoS.classList.add("animated");
        logoFullText.classList.add("visible");
    }, 500); 

    setTimeout(() => {
        introLogo.style.opacity = "0";
        setTimeout(() => {
            introLogo.style.display = "none";
            mainContentWrapper.classList.remove("hidden");
            mainContentWrapper.classList.add("visible-content");
        }, 1000); 
    }, 3000);

    
    // --- 2. Логіка Сайдбару та Меню ---

    // Знаходимо елементи керування сайдбаром
    const menuToggleBtn = document.getElementById("menu-toggle");
    const overlay = document.getElementById("overlay");
    const sidebar = document.getElementById("sidebar");

    // Натискання на "бургер" або "накладку" відкриває/закриває сайдбар
    menuToggleBtn.addEventListener("click", toggleSidebar);
    overlay.addEventListener("click", toggleSidebar);

    // --- 3. Завантаження та Фільтрація Меню ---

    // Завантажуємо JSON один раз
    fetch("menu.json")
        .then(response => response.json())
        .then(data => {
            allMenuItems = data.items; // Зберігаємо всі позиції глобально
            
            // За замовчуванням показуємо "Топ Позиції"
            const topItems = allMenuItems.filter(item => item.isTop === true);
            renderMenu(topItems);
        })
        .catch(error => {
            console.error("Помилка завантаження меню:", error);
            menuGrid.innerHTML = "<p>Не вдалося завантажити меню. Спробуйте оновити сторінку.</p>";
        });

    // Додаємо обробник подій на *весь* сайдбар
    sidebar.addEventListener("click", (event) => {
        // Перевіряємо, чи клікнули саме на посилання з класом 'category-link'
        if (event.target.classList.contains("category-link")) {
            event.preventDefault(); // Забороняємо перехід за посиланням
            
            const category = event.target.dataset.category; // Отримуємо 'data-category'
            const categoryName = event.target.textContent; // Отримуємо текст ("🌯 Шаурма")

            let itemsToRender = [];

            // Фільтруємо меню
            if (category === "all") {
                itemsToRender = allMenuItems;
                menuTitle.textContent = "Всі Смаколики";
            } else if (category === "top") {
                itemsToRender = allMenuItems.filter(item => item.isTop === true);
                menuTitle.textContent = "Топ Позиції";
            } else {
                itemsToRender = allMenuItems.filter(item => item.category === category);
                menuTitle.textContent = categoryName; // Встановлюємо заголовок
            }

            // "Малюємо" відфільтровані позиції
            renderMenu(itemsToRender);
            
            // Закриваємо сайдбар
            toggleSidebar();
        }
    });
});