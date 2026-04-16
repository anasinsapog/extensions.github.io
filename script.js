// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Модальные окна
const productCards = document.querySelectorAll('.product-card');
const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

const modals = {
    yandex: `
        <div class="modal-product">
            <h2><i class="fas fa-map-marked-alt"></i> Парсер Яндекс.Карт</h2>
            <div class="modal-features">
                <div class="feature-badge success">Скорость ×10</div>
                <div class="feature-badge primary">Антибот защита</div>
                <div class="feature-badge warning">500+ городов</div>
            </div>
            <p class="modal-desc">Полный парсинг Яндекс.Карт: компании, адреса, телефоны, отзывы, фото, часы работы, сайты.</p>
            <div class="modal-specs">
                <h4>Что парсит:</h4>
                <ul>
                    <li>Названия организаций</li>
                    <li>Адреса и координаты</li>
                    <li>Телефоны, сайты, соцсети</li>
                    <li>Рейтинги и отзывы</li>
                    <li>Фото и часы работы</li>
                </ul>
            </div>
            <div class="modal-price">
                <span class="price-big">990₽</span>
                <span class="price-desc">за лицензию (пожизненно)</span>
            </div>
            <div class="modal-actions">
                <button class="btn-primary large">Купить сейчас</button>
                <button class="btn-secondary large">Посмотреть демо</button>
            </div>
        </div>
    `,
    digis: `
        <div class="modal-product">
            <h2><i class="fas fa-city"></i> Парсер 2ГИС</h2>
            <div class="modal-features">
                <div class="feature-badge success">500+ городов</div>
                <div class="feature-badge primary">Автоочистка</div>
                <div class="feature-badge warning">Глубокий парсинг</div>
            </div>
            <p class="modal-desc">Детальный парсинг 2ГИС по всем городам России и СНГ. Максимум данных за минимум времени.</p>
            <!-- Аналогичная структура -->
            <div class="modal-specs"><h4>Что парсит:</h4><ul><li>Контакты компаний</li><li>Часы работы</li><li>Категории бизнеса</li><li>Координаты GPS</li><li>Дополнительные услуги</li></ul></div>
            <div class="modal-price"><span class="price-big">1290₽</span><span class="price-desc">за лицензию</span></div>
            <div class="modal-actions"><button class="btn-primary large">Купить сейчас</button><button class="btn-secondary large">Демо</button></div>
        </div>
    `,
    // Добавь остальные модалки по аналогии
    google: `...`, proxy: `...`
};

productCards.forEach(card => {
    card.addEventListener('click', () => {
        const modalId = card.dataset.modal;
        modalBody.innerHTML = modals[modalId] || '';
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

modalClose.addEventListener('click', closeModal);

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Переключатель темы
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const icon = themeToggle.querySelector('i');
    icon.classList.toggle('fa-sun');
    icon.classList.toggle('fa-moon');
});

// Анимация счётчиков
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        let current = 0;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        updateCounter();
    });
}

// Анимация при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .section, .feature-item').forEach(el => {
    observer.observe(el);
});

// Запуск анимации счётчиков при появлении hero
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
});
heroObserver.observe(document.querySelector('.hero'));

// Мобильное меню
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});