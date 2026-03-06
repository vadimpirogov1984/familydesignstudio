//Попап
const popupLinks = document.querySelectorAll(".popup-link");
const body = document.querySelector("body");
const lockPadding = document.querySelectorAll(".lock-padding");

let unlock = true;

const timeout = 800;

if (popupLinks.length > 0) {
  for (let index = 0; index < popupLinks.length; index++) {
    const popupLink = popupLinks[index];
    popupLink.addEventListener("click", function (e) {
      const popupName = popupLink.getAttribute("href").replace("#", "");
      const curentPopup = document.getElementById(popupName);
      popupOpen(curentPopup);
      e.preventDefault();
    });
  }
}

const popupCloseIcon = document.querySelectorAll(".close-popup");
if (popupCloseIcon.length > 0) {
  for (let index = 0; index < popupCloseIcon.length; index++) {
    const el = popupCloseIcon[index];
    el.addEventListener("click", function (e) {
      popupClose(el.closest(".sign-up__popup"));
      e.preventDefault();
    });
  }
}

function popupOpen(curentPopup) {
  if (curentPopup && unlock) {
    const popupActive = document.querySelector(".sign-up__popup.open");
    if (popupActive) {
      popupClose(popupActive, false);
    } else {
      bodyLock();
    }
    curentPopup.classList.add("open");
    curentPopup.addEventListener("click", function (e) {
      if (!e.target.closest(".sign-up__container")) {
        popupClose(e.target.closest(".sign-up__popup"));
      }
    });
  }
}

function popupClose(popupActive, doUnlock = true) {
  if (unlock) {
    popupActive.classList.remove("open");
    if (doUnlock) {
      bodyUnLock();
    }
  }
}
function bodyLock() {
  const lockPaddingValue =
    window.innerWidth - document.querySelector(".wrapper").offsetWidth + "px";
  if (lockPadding.length > 0) {
    for (let index = 0; index < lockPadding.length; index++) {
      const el = lockPadding[index];
      el.style.paddingRight = lockPaddingValue;
    }
  }
  body.style.paddingRight = lockPaddingValue;
  body.classList.add("lock");

  unlock = false;
  setTimeout(function () {
    unlock = true;
  }, timeout);
}

function bodyUnLock() {
  setTimeout(function () {
    if (lockPadding.length > 0) {
      for (let index = 0; index < lockPadding.length; index++) {
        const el = lockPadding[index];
        el.style.paddingRight = "0px";
      }
    }
    body.style.paddingRight = "0px";
    body.classList.remove("lock");
  }, timeout);

  unlock = false;
  setTimeout(function () {
    unlock = true;
  }, timeout);
}

// Флаг объявляем вне обработчика
// Функция загрузки reCAPTCHA
function loadRecaptcha() {
  // Проверяем, не загружена ли уже
  if (document.querySelector('script[src*="recaptcha"]')) {
    console.log("reCAPTCHA уже загружена");
    initRecaptcha();
    return;
  }

  console.log("Загружаем reCAPTCHA...");

  const script = document.createElement("script");
  script.src =
    "https://www.google.com/recaptcha/api.js?render=6LeYzHAsAAAAALEgyCJcM8meedohFth-G1_6A3xF"; // Ваш ключ
  script.async = true;
  script.defer = true;

  script.onload = function () {
    console.log("reCAPTCHA загружена успешно");
    initRecaptcha();
  };

  script.onerror = function () {
    console.error("Ошибка загрузки reCAPTCHA");
  };

  document.head.appendChild(script);
}

// Инициализация reCAPTCHA после загрузки
function initRecaptcha() {
  if (typeof grecaptcha === "undefined") {
    console.error("grecaptcha не определен");
    return;
  }

  grecaptcha.ready(function () {
    console.log("grecaptcha готова");

    // Обновляем токен для всех форм
    updateAllRecaptchaTokens();

    // Обновляем каждые 2 минуты
    setInterval(updateAllRecaptchaTokens, 115000);
  });
}

// Обновление токенов для всех форм
function updateAllRecaptchaTokens() {
  const forms = document.querySelectorAll(".form");

  forms.forEach((form) => {
    const recaptchaInput = form.querySelector(
      'input[name="recaptchaResponse"]',
    );

    if (recaptchaInput && typeof grecaptcha !== "undefined") {
      grecaptcha.ready(function () {
        grecaptcha
          .execute("6LeYzHAsAAAAALEgyCJcM8meedohFth-G1_6A3xF", {
            action: "contact",
          })
          .then(function (token) {
            recaptchaInput.value = token;
            console.log(
              "Токен обновлен для формы",
              token.substring(0, 20) + "...",
            );
          })
          .catch(function (error) {
            console.error("Ошибка получения токена:", error);
          });
      });
    }
  });
}

// Ждем, когда пользователь дойдет до формы
document.addEventListener("DOMContentLoaded", function () {
  const contactSection = document.getElementById("contacts");
  const footer = document.querySelector(".footer");

  if (!contactSection && !footer) {
    console.log("Секция контактов не найдена, загружаем сразу");
    loadRecaptcha();
    return;
  }

  console.log("Наблюдаем за секцией контактов");

  // Следим за секцией контактов или футером
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log("Секция контактов видна, загружаем reCAPTCHA");
          loadRecaptcha();
          observer.disconnect(); // Отключаем после загрузки
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "200px",
    },
  );

  if (contactSection) observer.observe(contactSection);
  if (footer) observer.observe(footer);
});
/**/

// Ждем загрузки DOM
document.addEventListener("DOMContentLoaded", function () {
  // Ждем загрузки DOM
  const menuItems = document.querySelectorAll(".header__list-item");

  menuItems.forEach((item) => {
    const link = item.querySelector(".header__list-link");
    const subMenu = item.querySelector(".sub-menu");

    // Проверяем, есть ли в этом пункте подменю
    if (subMenu) {
      link.addEventListener("click", function (e) {
        e.preventDefault(); // Теперь работает, т.к. есть href

        // Закрываем все другие открытые меню
        menuItems.forEach((otherItem) => {
          if (otherItem !== item) {
            const otherSubMenu = otherItem.querySelector(".sub-menu");
            if (otherSubMenu) {
              otherSubMenu.classList.remove("active");
            }
          }
        });

        // Открываем/закрываем текущее меню
        subMenu.classList.toggle("active");

        console.log("Клик сработал!"); // Для проверки
      });
    }
  });

  // Проверяем, существует ли кнопка на странице
  const showMore = document.querySelector(".show-more");

  if (showMore) {
    // Если кнопка есть на странице
    const productsLength = document.querySelectorAll(".content-item").length; // исправил на .content-item
    let items = 6;

    showMore.addEventListener("click", () => {
      items += 2;
      const array = Array.from(
        document.querySelector(".content-items").children,
      );
      const visItems = array.slice(0, items);

      visItems.forEach((el) => el.classList.add("is-visible"));

      if (items >= productsLength) {
        // исправил условие
        showMore.style.display = "none";
      }
      console.log(visItems.length);
    });
  }
});

// Баннер
document.addEventListener("DOMContentLoaded", function () {
  const cookiesBanner = document.getElementById("cookiesBanner");
  const acceptCookies = document.getElementById("acceptCookies");

  // Если баннера нет на странице - ничего не делаем
  if (!cookiesBanner || !acceptCookies) return;

  if (!localStorage.getItem("cookiesAccepted")) {
    cookiesBanner.style.display = "block";
  } else {
    cookiesBanner.style.display = "none";
  }
  acceptCookies.addEventListener("click", function () {
    localStorage.setItem("cookiesAccepted", "true");
    cookiesBanner.style.display = "none";
  });
});

const goTopButton = document.querySelector(".go-top");

if (goTopButton) {
  goTopButton.addEventListener("click", goTop);
  window.addEventListener("scroll", trackScroll);
}

function goTop() {
  // Современный и плавный способ
  window.scrollTo({
    top: 0,
    behavior: "smooth", // плавная прокрутка
  });
}

function trackScroll() {
  const offset = window.pageYOffset;
  const coordinate = document.documentElement.clientHeight;

  if (offset > coordinate) {
    goTopButton.classList.add("go-top--show");
  } else {
    goTopButton.classList.remove("go-top--show");
  }
}
