document.addEventListener('DOMContentLoaded', function () {
    // Мобильное меню
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    if (burger && nav) {
        burger.addEventListener('click', function () {
            this.classList.toggle('active');
            nav.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        });

        const navLinks = nav.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Валидация и отправка формы
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const formSuccess = document.getElementById('formSuccess');

    function validateName() {
        const name = nameInput.value.trim();
        if (!name) {
            nameError.textContent = 'Пожалуйста, введите ваше имя.';
            return false;
        } else if (name.length < 2) {
            nameError.textContent = 'Имя должно содержать минимум 2 символа.';
            return false;
        } else {
            nameError.textContent = '';
            return true;
        }
    }

    function validatePhone() {
        const phone = phoneInput.value.trim();
        const phonePattern = /^\+?\d{10,13}$/;
        if (!phone) {
            phoneError.textContent = 'Введите номер телефона.';
            return false;
        } else if (!phonePattern.test(phone.replace(/[\s\-\(\)]/g, ''))) {
            phoneError.textContent = 'Введите корректный номер (например, +375291234567).';
            return false;
        } else {
            phoneError.textContent = '';
            return true;
        }
    }

    nameInput.addEventListener('input', validateName);
    phoneInput.addEventListener('input', validatePhone);

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const isNameValid = validateName();
            const isPhoneValid = validatePhone();

            if (isNameValid && isPhoneValid) {
                const submitBtn = form.querySelector('.form-btn');
                submitBtn.disabled = true;
                submitBtn.textContent = 'Отправка...';

                setTimeout(() => {
                    form.reset();
                    formSuccess.style.display = 'block';
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Отправить';
                    setTimeout(() => {
                        formSuccess.style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });
    }

    // Изменение прозрачности хедера при скролле
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(0, 0, 0, 0.92)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.85)';
        }
    });
});