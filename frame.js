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
            <a href="/" class="sidebar-btn" title="Home">
                <i class="fa-solid fa-house"></i>
                <span class="label">Home</span>
            </a>

            <a href="math.html" class="sidebar-btn" title="Games">
                <i class="fa-solid fa-gamepad"></i>
                <span class="label">Gαmes</span>
            </a>

            <a href="literature.html" class="sidebar-btn" title="AI">
                <i class="fa-solid fa-robot"></i>
                <span class="label">AI</span>
            </a>

            <a href="cht.html" class="sidebar-btn" title="Chat">
                <i class="fas fa-comment-alt"></i>
                <span class="label">Chat</span>
            </a>

            <a href="prx.html" class="sidebar-btn" title="Proxy">
                <i class="fa-solid fa-globe"></i>
                <span class="label">Proxy</span>
            </a>

            <div class="sidebar-dropdown">
                <button class="sidebar-btn dropdown-btn" id="mediaDropdown" title="Media">
                    <span class="dropdown-label-group">
                        <i class="fa-solid fa-photo-film"></i>
                        <span class="label">Media</span>
                    </span>
                    <i class="fa-solid fa-chevron-down dropdown-icon"></i>
                </button>

                <div class="submenu">
                    <a href="music.html" class="sidebar-btn sub-btn" title="Music">
                        <i class="fa-solid fa-music"></i>
                        <span class="label">Music</span>
                    </a>
                    <a href="mvs.html" class="sidebar-btn sub-btn" title="Movies">
                        <i class="fa-solid fa-film"></i>
                        <span class="label">Movies</span>
                    </a>
                </div>
            </div>
        </div>

        <div class="sidebar-bottom">
            <a href="partners.html" class="sidebar-btn" title="Partners">
                <i class="fa-solid fa-handshake"></i>
                <span class="label">Partners</span>
            </a>

            <a href="science.html" class="sidebar-btn" title="Settings">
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

.sidebar-top {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
}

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

.sidebar-nav, .sidebar-bottom {
    display: flex;
    flex-direction: column;
    gap: 6px; /* Tighter gap to save vertical space */
}

.sidebar-bottom {
    margin-top: auto;
}

.sidebar-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 10px;
    border-radius: 10px;
    background: #1c1c1c;
    color: #fff;
    text-decoration: none;
    transition: all 0.25s ease;
    
    height: 36px; 
    min-height: 36px;
    box-sizing: border-box;
    
    border: none !important;
    outline: none !important;
    cursor: pointer;
}

.sidebar-btn i {
    width: 20px;
    text-align: center;
}

.sidebar-btn:hover {
    background: #222;
    transform: translateX(3px);
}

.label {
    white-space: nowrap;
    transition: opacity 0.2s ease, transform 0.2s ease;
}

#sidebar.collapsed .sidebar-btn {
    justify-content: center;
    padding: 0;
    gap: 0;
}

#sidebar.collapsed .label {
    opacity: 0;
    width: 0;
    display: none;
}

.sidebar-dropdown {
    display: flex;
    flex-direction: column;
}

.dropdown-btn {
    justify-content: space-between;
}

.dropdown-label-group {
    display: flex;
    align-items: center;
    gap: 10px;
}

.dropdown-icon {
    font-size: 0.8rem;
    transition: transform 0.2s ease;
}

.sidebar-dropdown.open .dropdown-icon {
    transform: rotate(180deg);
}

.submenu {
    display: none;
    flex-direction: column;
    margin-left: 12px;
    margin-top: 4px;
    gap: 4px;
}

.sidebar-dropdown.open .submenu {
    display: flex;
}

#sidebar.collapsed .submenu {
    display: none !important;
}

.sub-btn {
    height: 32px;
    min-height: 32px;
    font-size: 0.9rem;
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
    const mediaDropdown = document.getElementById("mediaDropdown");
    const dropdownWrapper = mediaDropdown.closest(".sidebar-dropdown");

    let collapsed = false;

    toggleBtn.addEventListener("click", () => {
        collapsed = !collapsed;
        sidebar.classList.toggle("collapsed", collapsed);

        if (collapsed) {
            icon.classList.replace("fa-xmark", "fa-bars");
            dropdownWrapper.classList.remove("open"); 
        } else {
            icon.classList.replace("fa-bars", "fa-xmark");
        }
    });

    mediaDropdown.addEventListener("click", () => {
        if (collapsed) {
            collapsed = false;
            sidebar.classList.remove("collapsed");
            icon.classList.replace("fa-bars", "fa-xmark");
        }
        dropdownWrapper.classList.toggle("open");
    });
});
