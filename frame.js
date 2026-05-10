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

                <a href="literature.html" class="sidebar-btn">
                    <i class="fa-solid fa-robot"></i>
                    <span class="label">AI</span>
                </a>

                <div class="sidebar-dropdown">
                    <button class="sidebar-btn dropdown-btn" id="mediaDropdown">
                        <span style="display:flex; align-items:center; gap:10px;">
                            <i class="fa-solid fa-photo-film"></i>
                            <span class="label">Media</span>
                        </span>
                        <i class="fa-solid fa-chevron-down dropdown-icon"></i>
                    </button>

                    <div class="submenu">
                        <a href="music.html" class="sidebar-btn sub-btn">
                            <i class="fa-solid fa-music"></i>
                            <span class="label">Music</span>
                        </a>
                        <a href="vds.html" class="sidebar-btn sub-btn">
                            <i class="fa-brands fa-youtube"></i>
                            <span class="label">YouTube</span>
                        </a>
                    </div>
                </div>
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
    padding: 15px 8px;
    box-sizing: border-box;
}

/* TOP */
.sidebar-top {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
}

/* LOGO */
.sidebar-logo {
    width: 70px;
    height: 70px;
    border-radius: 14px;
    transition: all 0.25s ease;
}

#sidebar.collapsed .sidebar-logo {
    width: 40px;
    height: 40px;
}

/* TOGGLE */
.sidebar-toggle {
    position: absolute;
    top: -6px;
    right: -6px;
    background: #1c1c1c;
    border: none;
    color: #fff;
    padding: 5px 6px;
    border-radius: 8px;
    cursor: pointer;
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

/* BUTTONS */
.sidebar-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 10px;
    background: #1c1c1c;
    color: #fff;
    text-decoration: none;
    transition: all 0.25s ease;
    min-height: 36px;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
}

.sidebar-btn:hover {
    background: #222;
    transform: translateX(3px);
}

/* LABEL */
.label {
    white-space: nowrap;
    transition: opacity 0.2s ease, transform 0.2s ease;
}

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

/* DROPDOWN */
.sidebar-dropdown {
    display: flex;
    flex-direction: column;
}

.dropdown-btn {
    justify-content: space-between;
    cursor: pointer;
    background: #1c1c1c;
    box-shadow: none !important;
}

.dropdown-btn:focus {
    outline: none !important;
    box-shadow: none !important;
}

.dropdown-icon {
    transition: transform 0.2s ease;
}

.sidebar-dropdown.open .dropdown-icon {
    transform: rotate(180deg);
}

/* SUBMENU (REMOVED GREY SHADOW COMPLETELY) */
.submenu {
    display: none;
    flex-direction: column;
    margin-left: 10px;
    margin-top: 5px;
    gap: 6px;
    background: transparent;
    box-shadow: none !important;
    filter: none !important;
}

.sidebar-dropdown.open .submenu {
    display: flex;
}

/* SUB BUTTONS */
.sub-btn {
    padding: 7px 10px;
    background: #1c1c1c;
    border-radius: 8px;
    box-shadow: none !important;
}

.sub-btn:hover {
    background: #222;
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

    const mediaDropdown = document.getElementById("mediaDropdown");
    const dropdownWrapper = mediaDropdown.closest(".sidebar-dropdown");

    mediaDropdown.addEventListener("click", () => {
        dropdownWrapper.classList.toggle("open");
    });
});
