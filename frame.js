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
                <img src="/orbit.svg" class="sidebar-logo" alt="Orbit Logo">
                <button id="sidebarToggle" class="sidebar-toggle">
                    <i class="fa-solid fa-bars"></i>
                </button>
            </div>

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
        }

        #sidebar.collapsed {
            width: 60px;
        }

        .sidebar-inner {
            display: flex;
            flex-direction: column;
            height: 100%;
            padding: 15px 8px;
        }

        .sidebar-top {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            margin-bottom: 20px;
        }

        .sidebar-logo {
            width: 70px;
            height: 70px;
            border-radius: 14px;
            object-fit: cover;
        }

        .sidebar-toggle {
            background: #1c1c1c;
            border: none;
            color: #fff;
            padding: 8px;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.2s;
        }

        .sidebar-toggle:hover {
            background: #222;
        }

        .sidebar-nav {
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

    toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");
    });
});
