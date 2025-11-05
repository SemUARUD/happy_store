// Чекаємо, поки весь HTML-документ завантажиться
document.addEventListener("DOMContentLoaded", () => {
    
    // --- ЛОГІКА АНІМАЦІЇ ІНТРО ---
    
    const introLogo = document.getElementById("intro-logo");
    const logoH = document.querySelector(".logo-h");
    const logoS = document.querySelector(".logo-s");
    const logoFullText = document.querySelector(".logo-full-text");
    const mainContentWrapper = document.getElementById("main-content-wrapper");

    // 1. Запускаємо анімацію логотипу "H S" через 0.5 сек
    setTimeout(() => {
        logoH.classList.add("animated");
        logoS.classList.add("animated");
        logoFullText.classList.add("visible");
    }, 500); 

    // 2. Повністю приховуємо інтро і показуємо контент через 3 сек
    setTimeout(() => {
        introLogo.style.opacity = "0"; // Плавно приховуємо інтро
        
        // Чекаємо, поки завершиться анімація зникнення (1с)
        setTimeout(() => {
            introLogo.style.display = "none"; // Повністю прибираємо його
            mainContentWrapper.classList.remove("hidden"); // Показуємо основний контент
            mainContentWrapper.classList.add("visible-content");
        }, 1000); 
        
    }, 3000); // Загальна тривалість анімації (можете змінити)


    // --- ЛОГІКА ЗАВАНТАЖЕННЯ МЕНЮ ---
    
    const menuGrid = document.getElementById("menu-grid");
    
    // Завантажуємо дані з файлу menu.json
    fetch("menu.json")
        .then(response => response.json()) // Перетворюємо відповідь у JSON
        .then(data => {
            // "data" - це наш об'єкт з файлу menu.json
            
            // Проходимо по кожному елементу (item) в масиві "items"
            data.items.forEach(item => {
                
                // 1. Створюємо HTML-елемент для картки
                const card = document.createElement("article");
                card.classList.add("menu-item");
                
                // 2. Наповнюємо картку HTML-вмістом
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="menu-item-content">
                        <h3>${item.name}</h3>
                        <p class="menu-item-description">${item.description}</p>
                        <p class="menu-item-price">${item.price}</p>
                    </div>
                `;
                
                // 3. Додаємо готову картку в сітку
                menuGrid.appendChild(card);
            });
        })
        .catch(error => {
            // Обробка помилок (наприклад, якщо файл menu.json не знайдено)
            console.error("Помилка завантаження меню:", error);
            menuGrid.innerHTML = "<p>Не вдалося завантажити меню. Спробуйте оновити сторінку.</p>";
        });
});