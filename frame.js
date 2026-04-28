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
            <i class="fa-solid fa-bars"></i>
        </button>

        <div class="sidebar-inner">
            <img src="/orbit.svg" class="sidebar-logo" alt="Orbit Logo">

            <div class="sidebar-nav">
                <a href="/" class="sidebar-btn">
                    <i class="fa-solid fa-house"></i>
                    <span class="label">Home</span>
                </a>

                <a href="math.html" class="sidebar-btn">
                    <i class="fa-solid fa-gamepad"></i>
                    <span class="label">Games</span>
                </a>
            </div>
        </div>
    `;

    const style = document.createElement("style");
    style.innerHTML = `
        #sidebar {
            width: 180px;
            transition: width 0.2s ease;
            position: relative;
        }

        #sidebar.collapsed {
            width: 60px;
        }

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
            z-index: 10;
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

        #sidebar.collapsed .label {
            display: none;
        }

        #sidebar.collapsed .sidebar-logo {
            width: 40px;
            height: 40px;
        }
    `;
    document.head.appendChild(style);

    const toggleBtn = document.getElementById("sidebarToggle");
    const icon = toggleBtn.querySelector("i");

    toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");

        if (sidebar.classList.contains("collapsed")) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        } else {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        }
    });
});
