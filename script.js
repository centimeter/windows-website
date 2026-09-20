// --- Dynamically generated art content windows (kept from original; currently orphaned) ---
const windowData = [
    {
        id: "dragonSticker",
        title: "Dragon Sticker",
        content: `
            <img style="width:100%" src="img/art/dragonSticker.jpg" alt="image of dragon sticker" loading="lazy">
            <p class="portfolio-text">I made this sticker as a gift for friends. I still have a few around if anyone is interested!</p>
            <img style="width:100%" src="img/art/dragonGreen.jpg" alt="image of dragon sticker" loading="lazy">
        `
    },
    {
        id: "floating",
        title: "Floating",
        content: `
            <img style="width:100%" src="img/art/floating.png" alt="Floating Art" loading="lazy">
            <p class="portfolio-text">I started this. Maybe one day I'll finish it.</p>
        `
    },
    {
        id: "monk",
        title: "Monk",
        content: `
            <img style="width:100%" src="img/art/monk.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">A silly little sketch but I liked this one in particular</p>
        `
    },
    {
        id: "opposites",
        title: "Opposites",
        content: `
            <img style="width:100%" src="img/art/opposites.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">I spent a lot of time on this. The cuts and anatomy came out well.</p>
        `
    },
    {
        id: "statue1",
        title: "Statue 1",
        content: `
            <img style="width:100%" src="img/art/statue1.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">I made this for a class in 2018</p>
        `
    },
    {
        id: "statue2",
        title: "Statue 2",
        content: `
            <img style="width:100%" src="img/art/statue2.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">I drew this for a class in 2018</p>
        `
    },
    {
        id: "mask",
        title: "Mask",
        content: `
            <img style="width:100%" src="img/art/mask.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">I made this for a masquerade. It functioned quite well!</p>
        `
    },
    {
        id: "eyes",
        title: "Eyes",
        content: `
            <img style="width:100%" src="img/art/eyes.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">Matches my custom eyeball shirt, made with leftover parts from the antler mask.</p>
        `
    },
    {
        id: "cake",
        title: "Cake",
        content: `
            <img style="width:100%" src="img/art/cake.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">Sometimes cakes are made</p>
        `
    },
    {
        id: "cloak",
        title: "Cloak",
        content: `
            <img style="width:100%" src="img/art/cloak.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">I sewed this</p>
        `
    },
    {
        id: "reflectivecoat",
        title: "Reflective Coat",
        content: `
            <img style="width:100%" src="img/art/reflectivecoat.jpg" alt="image of canvas" loading="lazy">
            <p class="portfolio-text">First big sewing project in a while.</p>
        `
    }
];

function createWindows() {
    windowData.forEach(win => {
        const windowHtml = `
            <div class="window" id="${win.id}-window">
                <div class="title-bar">
                    <div class="title-bar-text">${win.title}</div>
                    <div class="title-bar-controls">
                        <button aria-label="Close" class="close"></button>
                    </div>
                </div>
                <div class="window-body">
                    ${win.content}
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', windowHtml);
    });
}

createWindows();

// --- Cascade positioning for windows opening at their default coords ---
let cascadeIndex = 0;
function applyCascadeIfDefault(win) {
    if (!win.style.top && !win.style.left && !win.style.right) {
        const offset = 50 + ((cascadeIndex * 30) % 200);
        win.style.top = offset + 'px';
        win.style.left = offset + 'px';
        cascadeIndex++;
    }
}

// --- Keep windows inside the viewport and let tall bodies scroll ---
function fitToViewport(win) {
    const maxTop = Math.max(0, window.innerHeight - 28 - 80);
    if (win.offsetTop > maxTop) {
        win.style.top = maxTop + 'px';
    } else if (win.offsetTop < 0) {
        win.style.top = '0px';
    }
    const maxLeft = Math.max(0, window.innerWidth - win.offsetWidth);
    if (win.offsetLeft > maxLeft) {
        win.style.left = maxLeft + 'px';
        win.style.right = '';
    } else if (win.offsetLeft < 0) {
        win.style.left = '0px';
    }
    win.style.setProperty('--body-max', Math.max(120, window.innerHeight - 28 - win.offsetTop - 44) + 'px');
}

// --- Z-index stacking ---
let activeWindow = null;
function bringToFront(win) {
    let maxZIndex = 0;
    document.querySelectorAll('.window, .win95-window').forEach(w => {
        const z = parseInt(w.style.zIndex || 0);
        if (z > maxZIndex) maxZIndex = z;
    });
    win.style.zIndex = maxZIndex + 1;
    activeWindow = win;
}

// --- Taskbar program buttons ---
const taskbarButtons = new Map();

function ensureTaskbarButton(win) {
    if (taskbarButtons.has(win)) return;
    const btn = document.createElement('button');
    btn.className = 'taskbar-button';
    btn.textContent = win.querySelector('.title-bar-text')?.textContent || 'Window';
    btn.addEventListener('click', e => {
        e.stopPropagation();
        if (win.style.display === 'none') {
            win.style.display = 'block';
            fitToViewport(win);
            bringToFront(win);
        } else if (activeWindow === win) {
            win.style.display = 'none';
        } else {
            bringToFront(win);
        }
    });
    document.getElementById('taskbar-programs').appendChild(btn);
    taskbarButtons.set(win, btn);
}

function removeTaskbarButton(win) {
    const btn = taskbarButtons.get(win);
    if (btn) {
        btn.remove();
        taskbarButtons.delete(win);
    }
}

// --- Window lifecycle ---
function openWindow(win) {
    applyCascadeIfDefault(win);
    win.style.display = 'block';
    fitToViewport(win);
    bringToFront(win);
    ensureTaskbarButton(win);
}

function closeWindow(win) {
    win.style.display = 'none';
    removeTaskbarButton(win);
    if (activeWindow === win) activeWindow = null;
}

function minimizeWindow(win) {
    win.style.display = 'none';
    ensureTaskbarButton(win);
}

function toggleMaximize(win) {
    if (win.classList.contains('maximized')) {
        win.classList.remove('maximized');
        win.style.top = win.dataset.preTop || '';
        win.style.left = win.dataset.preLeft || '';
        win.style.right = win.dataset.preRight || '';
        win.style.width = win.dataset.preWidth || '';
        win.style.height = win.dataset.preHeight || '';
        fitToViewport(win);
    } else {
        win.dataset.preTop = win.style.top;
        win.dataset.preLeft = win.style.left;
        win.dataset.preRight = win.style.right;
        win.dataset.preWidth = win.style.width;
        win.dataset.preHeight = win.style.height;
        win.classList.add('maximized');
        fitToViewport(win);
    }
}

// --- Dragging ---
function makeWindowDraggable(win) {
    const titleBar = win.querySelector('.title-bar');
    if (!titleBar) return;
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    titleBar.addEventListener('mousedown', dragMouseDown);

    function dragMouseDown(e) {
        if (e.target.closest('.title-bar-controls')) return;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.addEventListener('mouseup', closeDragElement);
        document.addEventListener('mousemove', elementDrag);
        bringToFront(win);
    }

    function elementDrag(e) {
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        win.style.top = (win.offsetTop - pos2) + 'px';
        win.style.left = (win.offsetLeft - pos1) + 'px';
        win.style.right = '';
    }

    function closeDragElement() {
        document.removeEventListener('mouseup', closeDragElement);
        document.removeEventListener('mousemove', elementDrag);
        fitToViewport(win);
    }
}

document.querySelectorAll('.window, .win95-window').forEach(makeWindowDraggable);

// --- Title bar controls ---
document.querySelectorAll('.title-bar-controls button[aria-label="Close"]').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const win = this.closest('.window, .win95-window');
        if (win) closeWindow(win);
    });
});

document.querySelectorAll('.title-bar-controls button[aria-label="Minimize"]').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const win = this.closest('.window, .win95-window');
        if (win) minimizeWindow(win);
    });
});

document.querySelectorAll('.title-bar-controls button[aria-label="Maximize"]').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const win = this.closest('.window, .win95-window');
        if (win) toggleMaximize(win);
    });
});

// --- Desktop icon clicks ---
document.querySelectorAll('.icon').forEach(icon => {
    icon.addEventListener('click', function() {
        const href = this.getAttribute('data-href');
        if (href) {
            window.open(href, '_blank');
            return;
        }
        const win = document.getElementById(this.getAttribute('id') + '-window');
        if (win) openWindow(win);
    });
});

// --- File-item clicks inside explorer windows ---
document.querySelectorAll('.file-item').forEach(item => {
    item.addEventListener('click', function() {
        const contentId = this.getAttribute('data-content');
        if (!contentId) return;
        const contentWindow = document.getElementById(contentId + '-window');
        if (contentWindow) openWindow(contentWindow);
    });
});

// --- Chapter "next" links inside content windows ---
document.querySelectorAll('.next-chapter').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('data-target');
        if (!targetId) return;
        const targetWindow = document.getElementById(targetId);
        if (targetWindow) openWindow(targetWindow);
    });
});

// --- Explorer menu bar stubs ---
document.querySelectorAll('.menu-bar a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        showDialog('Not implemented', "Whoops, this feature has not been implemented yet, use the desktop instead.");
    });
});

// --- Clock ---
function updateClock() {
    const now = new Date();
    document.getElementById('clock').textContent =
        now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();

// --- Start menu ---
const startMenu = document.getElementById('start-menu');
const startButton = document.getElementById('start-button');

startButton.addEventListener('click', e => {
    e.stopPropagation();
    startMenu.style.display = startMenu.style.display === 'block' ? 'none' : 'block';
});

document.addEventListener('click', e => {
    if (startMenu.style.display === 'block'
        && !startMenu.contains(e.target)
        && !startButton.contains(e.target)) {
        startMenu.style.display = 'none';
    }
});

document.querySelectorAll('#start-menu .menu-item').forEach(item => {
    item.addEventListener('click', () => {
        startMenu.style.display = 'none';
        const action = item.dataset.action;
        const href = item.dataset.href;
        if (action === 'shutdown') {
            showShutdownScreen();
        } else if (href) {
            window.open(href, '_blank');
        } else if (action) {
            const target = document.getElementById(action + '-window');
            if (target) openWindow(target);
        }
    });
});

// --- Shutdown flavor screen ---
function showShutdownScreen() {
    const overlay = document.createElement('div');
    overlay.id = 'shutdown-overlay';
    overlay.textContent = 'It is now safe to turn off your computer.';
    overlay.title = 'Click anywhere to return';
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
}

// --- Re-fit visible windows on viewport resize ---
window.addEventListener('resize', () => {
    document.querySelectorAll('.window').forEach(w => {
        if (w.style.display !== 'none' && w.style.display !== '') fitToViewport(w);
    });
});

// --- Generic Win95-styled dialog ---
function showDialog(title, message) {
    const dlg = document.createElement('div');
    dlg.className = 'window dialog-window';
    dlg.innerHTML = `
        <div class="title-bar">
            <div class="title-bar-text">${title}</div>
            <div class="title-bar-controls">
                <button aria-label="Close" class="close"></button>
            </div>
        </div>
        <div class="window-body">
            <div class="dialog-content">
                <img src="img/warning.png" alt="">
                <p>${message}</p>
            </div>
            <div class="dialog-actions">
                <button class="dialog-ok">OK</button>
            </div>
        </div>
    `;
    dlg.style.display = 'block';
    dlg.style.top = '30%';
    dlg.style.left = '50%';
    dlg.style.transform = 'translateX(-50%)';
    dlg.style.width = '320px';
    document.body.appendChild(dlg);
    bringToFront(dlg);
    makeWindowDraggable(dlg);

    const cleanup = () => dlg.remove();
    dlg.querySelector('.close').addEventListener('click', cleanup);
    dlg.querySelector('.dialog-ok').addEventListener('click', cleanup);
}
