document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    sidebar.innerHTML = `
        <div class="sidebar-inner">
            <img src="/orbit.png" class="sidebar-logo" alt="Orbit Logo">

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
        .sidebar-inner {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px 10px;
        }

        .sidebar-logo {
            width: 80px;
            height: 80px;
            border-radius: 16px;
            margin-bottom: 25px; /* space under image */
            object-fit: cover;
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
            padding: 10px 12px;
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
});
