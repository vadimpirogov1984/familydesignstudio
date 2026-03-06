(function () {
  const burger = document?.querySelector("[data-burger]");
  const menu = document?.querySelector("[data-menu]");
  const overlay = document?.querySelector("[data-menu-overlay]");

  // Находим все ссылки в меню
  const menuLinks = menu?.querySelectorAll("a");

  function closeMenu() {
    if (!burger || !menu) return;
    burger.classList.remove("burger--active");
    menu.classList.remove("menu--active");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
  }

  // Обработчик бургера
  burger?.addEventListener("click", () => {
    burger?.classList.toggle("burger--active");
    menu?.classList.toggle("menu--active");

    const isActive = menu?.classList.contains("menu--active");
    burger?.setAttribute("aria-expanded", isActive ? "true" : "false");
    burger?.setAttribute(
      "aria-label",
      isActive ? "Закрыть меню" : "Открыть меню",
    );
  });

  // Закрытие по оверлею
  overlay?.addEventListener("click", closeMenu);

  // Обработка всех ссылок в меню
  if (menuLinks?.length) {
    menuLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");

        // Проверяем, является ли ссылка якорной
        if (href?.startsWith("#")) {
          e.preventDefault();
          const targetId = href;
          const targetElement = document.querySelector(targetId);

          if (targetElement) {
            // Закрываем меню перед скроллом
            closeMenu();

            // Плавный скролл к якорю
            setTimeout(() => {
              targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }, 300); // Небольшая задержка для закрытия меню
          }
        } else {
          // Обычная ссылка - просто закрываем меню
          closeMenu();
        }
      });
    });
  }

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu?.classList.contains("menu--active")) {
      closeMenu();
    }
  });
})();
