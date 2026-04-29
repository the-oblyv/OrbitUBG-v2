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
    overflow: hidden;
    transition: width 0.25s ease;
    z-index: 1000;
}

#sidebar.collapsed {
    width: 60px;
}

.sidebar-inner {
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 12px 8px;
    box-sizing: border-box;
}

/* TOP */
.sidebar-top {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 16px;
}

/* LOGO */
.sidebar-logo {
    width: 62px;
    height: 62px;
    border-radius: 14px;
    transition: all 0.25s ease;
}

#sidebar.collapsed .sidebar-logo {
    width: 40px;
    height: 40px;
}

/* TOGGLE (FIXED - NO MORE OVERLAP) */
.sidebar-toggle {
    position: absolute;
    top: -6px;
    right: -2px;
    background: #1c1c1c;
    border: none;
    color: white;
    padding: 5px 6px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 12px;
    transition: 0.2s;
}

.sidebar-toggle:hover {
    background: #222;
}

/* NAV */
.sidebar-nav,
.sidebar-bottom {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.sidebar-bottom {
    margin-top: auto;
}

/* BUTTONS (SMALLER + TIGHTER) */
.sidebar-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #1c1c1c;
    color: #fff;
    text-decoration: none;
    transition: all 0.2s ease;
    min-height: 36px;
}

.sidebar-btn i {
    width: 18px;
    min-width: 18px;
    text-align: center;
    flex-shrink: 0;
}

.sidebar-btn:hover {
    background: #222;
    transform: translateX(2px);
}

/* LABEL */
.label {
    white-space: nowrap;
    transition: opacity 0.2s ease, transform 0.2s ease;
}

/* COLLAPSED */
#sidebar.collapsed .sidebar-btn {
    justify-content: center;
    padding: 8px 0;
    gap: 0;
}

#sidebar.collapsed .label {
    opacity: 0;
    transform: translateX(-6px);
    pointer-events: none;
    width: 0;
}

/* MAIN SHIFT */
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
