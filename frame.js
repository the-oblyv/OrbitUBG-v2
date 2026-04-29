document.addEventListener("DOMContentLoaded", () => {
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const fa = document.createElement("link");
        fa.rel = "stylesheet";
        fa.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css";
        document.head.appendChild(fa);
    }

    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    sidebar.innerHTML = `
        <div class="sidebar-inner">
            <div class="sidebar-top">
                <img src="/orbit.svg" class="sidebar-logo">
                <button id="sidebarToggle" class="sidebar-toggle">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <div class="sidebar-nav">
                <a href="/" class="sidebar-btn">
                    <i class="fa-solid fa-house"></i>
                    <span class="label">Home</span>
                </a>

                <a href="math.html" class="sidebar-btn">
                    <i class="fa-solid fa-gamepad"></i>
                    <span class="label">Gαmes</span>
                </a>
            </div>

            <div class="sidebar-bottom">
                <a href="partners.html" class="sidebar-btn">
                    <i class="fa-solid fa-handshake"></i>
                    <span class="label">Partners</span>
                </a>

                <a href="science.html" class="sidebar-btn">
                    <i class="fa-solid fa-gear"></i>
                    <span class="label">Settings</span>
                </a>
            </div>
        </div>
    `;

    const style = document.createElement("style");
    style.innerHTML = `
#sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: 180px;
    background: #0d0d0d;
    transition: width 0.25s ease;
    overflow: hidden;
    z-index: 1000;
    display: flex;
    flex-direction: column;
}

#sidebar.collapsed {
    width: 60px;
}

.sidebar-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 15px 8px;
    transition: padding 0.25s ease;
}

.sidebar-top {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    width: 100%;
    position: relative;
}

.sidebar-logo {
    width: 70px;
    height: 70px;
    border-radius: 14px;
    transition: width 0.25s ease, height 0.25s ease, transform 0.25s ease;
}

#sidebar.collapsed .sidebar-logo {
    width: 40px;
    height: 40px;
    transform: scale(0.95);
}

.sidebar-toggle {
    position: absolute;
    top: 0;
    right: 0;
    background: #1c1c1c;
    border: none;
    color: #fff;
    padding: 6px;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.2s ease;
}

.sidebar-toggle:hover {
    background: #222;
    transform: scale(1.1);
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.sidebar-bottom {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.sidebar-btn {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px;
    border-radius: 10px;
    color: #fff;
    text-decoration: none;
    background: #1c1c1c;
    transition: background 0.2s ease, transform 0.2s ease, padding 0.25s ease, gap 0.25s ease;
    overflow: hidden;
}

.sidebar-btn:hover {
    background: #222;
    transform: translateX(3px);
}

.sidebar-btn i {
    min-width: 18px;
    text-align: center;
    transition: transform 0.25s ease;
}

#sidebar.collapsed .sidebar-btn {
    justify-content: center;
    padding: 10px 0;
    gap: 0;
}

#sidebar.collapsed .sidebar-btn i {
    transform: scale(1.1);
}

.label {
    transition: opacity 0.2s ease, transform 0.2s ease;
    white-space: nowrap;
}

#sidebar.collapsed .label {
    opacity: 0;
    transform: translateX(-10px);
    pointer-events: none;
}

#main {
    margin-left: 180px;
    transition: margin-left 0.25s ease;
}

#sidebar.collapsed ~ #main {
    margin-left: 60px;
}
`;
    document.head.appendChild(style);

    const toggleBtn = document.getElementById("sidebarToggle");
    const icon = toggleBtn.querySelector("i");

    let collapsed = false;

    toggleBtn.addEventListener("click", () => {
        collapsed = !collapsed;
        sidebar.classList.toggle("collapsed", collapsed);

        if (collapsed) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        } else {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        }
    });
});
