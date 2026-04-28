const SETTINGS_KEY = "orbitSettings";

const defaultSettings = {
    cloak: true,
    cloakTitle: "Google Classroom",
    cloakIcon: "https://ssl.gstatic.com/classroom/favicon.png",
    panic: true,
    panicKey: "`"
};

function getSettings() {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || structuredClone(defaultSettings);
}

function saveSettings(s) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

const settings = getSettings();

const originalTitle = document.title;
let originalIcon = document.querySelector("link[rel='icon']");
originalIcon = originalIcon ? originalIcon.href : null;

function applyCloak() {
    document.title = settings.cloakTitle;

    let icon = document.querySelector("link[rel='icon']");
    if (!icon) {
        icon = document.createElement("link");
        icon.rel = "icon";
        document.head.appendChild(icon);
    }

    icon.href = settings.cloakIcon;
}

function removeCloak() {
    document.title = originalTitle;

    if (originalIcon) {
        let icon = document.querySelector("link[rel='icon']");
        if (!icon) {
            icon = document.createElement("link");
            icon.rel = "icon";
            document.head.appendChild(icon);
        }
        icon.href = originalIcon;
    }
}

if (settings.cloak) applyCloak();

if (settings.panic) {
    document.addEventListener("keydown", (e) => {
        if (e.key === settings.panicKey) {
            location.href = "https://classroom.google.com";
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const cloakToggle = document.getElementById("cloakToggle");
    const cloakTitleInput = document.getElementById("cloakTitleInput");
    const cloakIconInput = document.getElementById("cloakIconInput");

    const panicToggle = document.getElementById("panicToggle");
    const panicKeyInput = document.getElementById("panicKeyInput");

    cloakToggle.checked = settings.cloak;
    cloakTitleInput.value = settings.cloakTitle;
    cloakIconInput.value = settings.cloakIcon;

    panicToggle.checked = settings.panic;
    panicKeyInput.value = settings.panicKey;

    cloakToggle.onchange = () => {
        settings.cloak = cloakToggle.checked;
        saveSettings(settings);
        settings.cloak ? applyCloak() : removeCloak();
    };

    cloakTitleInput.oninput = () => {
        settings.cloakTitle = cloakTitleInput.value;
        saveSettings(settings);
        if (settings.cloak) applyCloak();
    };

    cloakIconInput.oninput = () => {
        settings.cloakIcon = cloakIconInput.value;
        saveSettings(settings);
        if (settings.cloak) applyCloak();
    };

    panicToggle.onchange = () => {
        settings.panic = panicToggle.checked;
        saveSettings(settings);
    };

    panicKeyInput.onkeydown = (e) => {
        e.preventDefault();
        settings.panicKey = e.key;
        panicKeyInput.value = e.key;
        saveSettings(settings);
    };
});
