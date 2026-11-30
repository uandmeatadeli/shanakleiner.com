(() => {
    const button = document.getElementById("menu-btn");
    const menu = document.getElementById("side-menu");
    if (!button || !menu) return;

    const compact = window.matchMedia("(max-width: 1100px)");
    const isHome = Boolean(menu.querySelector('[href="/home/"][aria-current="page"]'));

    const setOpen = (open) => {
        menu.hidden = !open;
        button.setAttribute("aria-expanded", String(open));
    };

    setOpen(isHome && !compact.matches);
    menu.classList.add("menu-enhanced");
    button.hidden = false;

    const close = () => {
        if (menu.hidden) return;
        if (menu.contains(document.activeElement)) button.focus();
        setOpen(false);
    };

    button.addEventListener("click", () => setOpen(menu.hidden));

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) close();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !menu.hidden) {
            button.focus();
            close();
        }
    });

    document.addEventListener("click", (event) => {
        if (!menu.contains(event.target) && !button.contains(event.target)) close();
    });

    compact.addEventListener("change", () => {
        if (compact.matches) close();
        else setOpen(isHome);
    });

    window.addEventListener("pageshow", (event) => {
        if (event.persisted) setOpen(isHome && !compact.matches);
    });
})();
