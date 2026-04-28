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
        <button id="sidebarToggle" class="sidebar-toggle">
            <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="sidebar-inner">
            <img src="/orbit.svg" class="sidebar-logo" alt="Orbit Logo">

            <div class="sidebar-nav">
                <a href="/" class="sidebar-btn">
                    <i class="fa-solid fa-house"></i>
                    <span>Home</span>
                </a>

                <a href="math.html" class="sidebar-btn">
                    <i class="fa-solid fa-gamepad"></i>
                    <span>Games</span>
                </a>
            </div>
        </div>
    `;

    const style = document.createElement("style");
    style.innerHTML = `
        .sidebar-toggle {
            position: absolute;
            top: 10px;
            right: 10px;
            background: #1c1c1c;
            border: none;
            color: #fff;
            padding: 8px;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.2s;
            z-index: 1001;
        }

        .sidebar-toggle:hover {
            background: #222;
        }

        .sidebar-inner {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px 8px;
        }

        .sidebar-logo {
            width: 70px;
            height: 70px;
            border-radius: 14px;
            object-fit: cover;
            margin-bottom: 25px;
        }

        .sidebar-nav {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .sidebar-btn {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px;
            border-radius: 10px;
            color: #fff;
            text-decoration: none;
            background: #1c1c1c;
            transition: 0.2s;
            font-size: 14px;
        }

        .sidebar-btn i {
            width: 18px;
            text-align: center;
        }

        .sidebar-btn:hover {
            background: #222;
            transform: scale(1.03);
        }
    `;
    document.head.appendChild(style);

    const toggleBtn = document.getElementById("sidebarToggle");
    const icon = toggleBtn.querySelector("i");

    let isOpen = true;

    toggleBtn.addEventListener("click", () => {
        isOpen = !isOpen;

        if (isOpen) {
            sidebar.style.transform = "translateX(0)";
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            sidebar.style.transform = "translateX(-100%)";
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });
});
