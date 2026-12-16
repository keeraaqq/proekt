/*jslint browser, long */
"use strict";

(function () {
    const FORM_URL = "https://formcarry.com/s/OgN8UPJy25M";

    const dolls = [
        {
            id: "bloom",
            img: "img/bloom.jpg",
            name: "Блум",
            desc: "Фея пламени дракона",
            price: 2490,
            color: "#e0368f",
            size: "29 см",
            text: "Блум — главная героиня Winx Club. Кукла в наряде Чармикс с подвижными руками и ногами, крылья крепятся на спине.",
            kit: "Кукла, крылья, расчёска"
        },
        {
            id: "flora",
            img: "img/flora.jpg",
            name: "Флора",
            desc: "Фея природы",
            price: 2390,
            color: "#3cb878",
            size: "28 см",
            text: "Флора в зелёном наряде с цветочными деталями. Подойдёт для игры и для коллекции.",
            kit: "Кукла, крылья, цветок"
        },
        {
            id: "stella",
            img: "img/stella.jpg",
            name: "Стелла",
            desc: "Фея солнца и луны",
            price: 2590,
            color: "#ffb020",
            size: "29 см",
            text: "Яркая Стелла в золотистом платье. Волосы можно расчёсывать и укладывать, на спине съёмные крылья.",
            kit: "Кукла, крылья, сумочка"
        },
        {
            id: "musa",
            img: "img/musa.jpg",
            name: "Муза",
            desc: "Фея музыки",
            price: 2390,
            color: "#c0397a",
            size: "28 см",
            text: "Муза в сценическом образе с наушниками. Руки и ноги подвижные, одежда снимается.",
            kit: "Кукла, крылья, наушники"
        },
        {
            id: "layla",
            img: "img/layla.jpg",
            name: "Лейла",
            desc: "Фея волн",
            price: 2390,
            color: "#2bbbe0",
            size: "28 см",
            text: "Лейла в голубом наряде в морской тематике. Кукла стоит на подставке и держит позу.",
            kit: "Кукла, крылья, подставка"
        },
        {
            id: "tecna",
            img: "img/tecna.jpg",
            name: "Текна",
            desc: "Фея технологий",
            price: 2490,
            color: "#7a4cd6",
            size: "28 см",
            text: "Текна в фиолетово-розовом костюме с яркими аксессуарами. Крылья снимаются.",
            kit: "Кукла, крылья, планшет"
        }
    ];

    function byId(id) {
        return document.getElementById(id);
    }

    function formatPrice(value) {
        return value.toLocaleString("ru-RU") + " ₽";
    }

    // ---------- Каталог ----------
    const grid = byId("grid");

    grid.innerHTML = dolls.map(function (d) {
        return `<article class="card">
            <a class="pic" href="#doll/${d.id}"><img src="${d.img}" alt="Кукла ${d.name}" loading="lazy"></a>
            <div class="card__body">
                <h3><a href="#doll/${d.id}">${d.name}</a></h3>
                <small>${d.desc}</small>
                <div class="price">${formatPrice(d.price)}</div>
                <a class="btn" href="#doll/${d.id}">Подробнее</a>
            </div>
        </article>`;
    }).join("");

    // ---------- Страница куклы (маршрутизация по hash) ----------
    const home = byId("home");
    const product = byId("product");
    const box = byId("product-box");
    const text = byId("text");

    function showProduct(d) {
        box.innerHTML = `<a class="back" href="#catalog">&#8592; Все куклы</a>
            <div class="prod">
                <div class="prod__photo" style="background: ${d.color}22">
                    <img src="${d.img}" alt="Кукла ${d.name}">
                </div>
                <div>
                    <h2>${d.name}</h2>
                    <p class="prod__lead">${d.desc}</p>
                    <p>${d.text}</p>
                    <div class="price">${formatPrice(d.price)}</div>
                    <table class="specs">
                        <tr><th>Высота</th><td>${d.size}</td></tr>
                        <tr><th>Комплект</th><td>${d.kit}</td></tr>
                        <tr><th>Возраст</th><td>от 3 лет</td></tr>
                        <tr><th>Доставка</th><td>1–7 дней по России</td></tr>
                    </table>
                    <a class="btn" href="#contact" data-doll="${d.name}">Заказать</a>
                </div>
            </div>`;
        document.title = d.name + " — Winx Doll Shop";
        home.hidden = true;
        product.hidden = false;
        window.scrollTo(0, 0);
    }

    function route() {
        const match = (/^#doll\/([a-z0-9]+)$/).exec(window.location.hash);
        const found = (
            match
            ? dolls.find(function (d) {
                return d.id === match[1];
            })
            : undefined
        );

        if (found) {
            showProduct(found);
            return;
        }

        product.hidden = true;
        home.hidden = false;
        document.title = "Winx Doll Shop — куклы Winx Club";
        const target = byId(window.location.hash.slice(1));
        if (target) {
            target.scrollIntoView();
        }
    }

    box.addEventListener("click", function (event) {
        const name = event.target.getAttribute("data-doll");
        if (name) {
            text.value = "Хочу заказать куклу: " + name;
        }
    });
    window.addEventListener("hashchange", route);
    route();

    // ---------- Меню ----------
    const burger = byId("burger");
    const nav = byId("nav");
    const subItem = byId("sub-item");
    const subBtn = byId("sub-btn");

    function setMenu(isOpen) {
        nav.classList.toggle("open", isOpen);
        burger.setAttribute("aria-expanded", String(isOpen));
        burger.setAttribute(
            "aria-label",
            (
                isOpen
                ? "Закрыть меню"
                : "Открыть меню"
            )
        );
    }

    burger.addEventListener("click", function () {
        setMenu(!nav.classList.contains("open"));
    });

    subBtn.addEventListener("click", function () {
        const isOpen = subItem.classList.toggle("open");
        subBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // После перехода по ссылке закрываем мобильное меню
    Array.from(nav.querySelectorAll("a")).forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    // ---------- Слайдер отзывов ----------
    const slides = Array.from(document.querySelectorAll(".slide"));
    const count = byId("count");
    let index = 0;

    function showSlide(next) {
        slides[index].classList.remove("on");
        index = (next + slides.length) % slides.length;
        slides[index].classList.add("on");
        count.textContent = (index + 1) + " / " + slides.length;
    }

    byId("prev").addEventListener("click", function () {
        showSlide(index - 1);
    });
    byId("next").addEventListener("click", function () {
        showSlide(index + 1);
    });

    // ---------- Форма: отправка через fetch без перезагрузки ----------
    const form = byId("form");
    const send = byId("send");
    const msg = byId("msg");

    function setMessage(message, type) {
        msg.className = (
            type
            ? "msg " + type
            : "msg"
        );
        msg.textContent = message;
    }

        function isValid() {
        const name = form.elements.name.value.trim();
        const phone = form.elements.phone.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();
        const agreeInput = form.elements.agree;

        const nameOk = (/^[А-Яа-яЁёA-Za-z\s-]{2,}$/).test(name);
        const phoneOk = (/^[\d+\-\s()]{10,}$/).test(phone) && (/\d/).test(phone);
        const emailOk = (/^\S+@\S+\.\S+$/).test(email);
        const messageOk = (/[А-Яа-яЁёA-Za-z]{5,}/).test(message);
        const agreeOk = agreeInput && agreeInput.checked;

        if (!nameOk) {
            setMessage("Имя должно содержать только буквы (минимум 2 символа).", "err");
            return false;
        }
        if (!phoneOk) {
            setMessage("Введите корректный телефон (только цифры и знаки + - ( )).", "err");
            return false;
        }
        if (!emailOk) {
            setMessage("Введите корректный e-mail.", "err");
            return false;
        }
        if (!messageOk) {
            setMessage("Комментарий должен содержать минимум 5 букв.", "err");
            return false;
        }
        if (!agreeOk) {
            setMessage("Необходимо согласие на обработку персональных данных.", "err");
            return false;
        }
        return true;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!isValid()) {
            return;
        }

        send.disabled = true;
        send.textContent = "Отправляем…";
        setMessage("", "");

        fetch(FORM_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: form.elements.name.value.trim(),
                phone: form.elements.phone.value.trim(),
                email: form.elements.email.value.trim(),
                message: form.elements.message.value.trim()
            })
        }).then(function (response) {
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            form.reset();
            setMessage("Спасибо! Заявка отправлена, мы скоро свяжемся с вами.", "ok");
        }).catch(function () {
            setMessage("Не удалось отправить заявку. Пожалуйста, отправьте форму ещё раз.", "err");
        }).then(function () {
            send.disabled = false;
            send.textContent = "Отправить заявку";
        });
    });
}());
