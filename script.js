/* ============================================
   PranavOS — Desktop Engine v4
   Dock Fix + Mac Wallpapers + Widgets
   ============================================ */

(function () {

    // ---- Project Data (rich content for immersive view) ----
    const PROJECT_DATA = {
        xai: {
            icon: '🧠',
            gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
            title: 'Explainable Vision System',
            tagline: 'Medical imaging AI with Grad-CAM trust layers that let doctors see why the AI flagged a region.',
            problem: 'Medical AI systems are often black boxes. Radiologists can\'t trust a diagnosis if they can\'t see the reasoning. This creates a dangerous gap between AI capability and clinical adoption.',
            solution: 'I built an end-to-end pipeline that pairs a high-accuracy CNN classifier with Grad-CAM visual explanations. Every prediction comes with a heatmap overlay showing exactly which pixels influenced the decision — giving doctors the "why" alongside the "what".',
            features: [
                { icon: '🔍', title: 'Grad-CAM Overlays', desc: 'Real-time visual explanations highlighting decision-critical regions' },
                { icon: '⚡', title: 'Sub-200ms Inference', desc: 'Optimized ONNX runtime for production-grade latency' },
                { icon: '🛡️', title: 'Trust Calibration', desc: 'Confidence scoring with uncertainty quantification for safe deployment' },
                { icon: '📊', title: 'Audit Dashboard', desc: 'Interactive dashboard tracking model performance and explanation drift' }
            ],
            tech: ['PyTorch', 'Grad-CAM', 'FastAPI', 'ONNX', 'React', 'Docker'],
            metrics: [
                { value: '94.2%', label: 'Accuracy' },
                { value: '<200ms', label: 'Latency' },
                { value: '50K+', label: 'Images Processed' }
            ]
        },
        trustml: {
            icon: '🔗',
            gradient: 'linear-gradient(135deg, #10b981, #059669)',
            title: 'Trustworthy ML Pipeline',
            tagline: 'Blockchain-anchored audit trail ensuring every ML prediction is verifiable and tamper-proof.',
            problem: 'In regulated industries (finance, healthcare, legal), ML predictions need to be auditable. Traditional logging is vulnerable to tampering — you can\'t prove a prediction hasn\'t been altered after the fact.',
            solution: 'I designed a pipeline that hashes every inference result and anchors it to a blockchain. Each prediction gets an immutable receipt — model version, input hash, output, timestamp — all cryptographically linked. Auditors can verify any prediction independently.',
            features: [
                { icon: '⛓️', title: 'Blockchain Anchoring', desc: 'Immutable audit receipts for every single prediction' },
                { icon: '🔐', title: 'Tamper Detection', desc: 'Cryptographic verification that no prediction has been altered' },
                { icon: '📋', title: 'Compliance Reports', desc: 'Auto-generated audit reports for regulatory submissions' },
                { icon: '🔄', title: 'Version Tracking', desc: 'Full lineage from training data to deployed model to prediction' }
            ],
            tech: ['Python', 'Solidity', 'IPFS', 'PostgreSQL', 'Docker', 'Ethereum'],
            metrics: [
                { value: '100%', label: 'Verifiable' },
                { value: '0', label: 'Tamper Incidents' },
                { value: '1M+', label: 'Predictions Logged' }
            ]
        },
        detectapi: {
            icon: '⚡',
            gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            title: 'Real-Time Detection API',
            tagline: 'Sub-50ms object detection serving 10K+ concurrent requests with auto-scaling infrastructure.',
            problem: 'Computer vision at scale needs to be fast AND reliable. Most detection APIs choke under load or add unacceptable latency. Production ML serving is a hard engineering problem.',
            solution: 'Built a Rust-based inference server with ONNX Runtime, behind a load-balanced auto-scaling cluster. The system dynamically adjusts GPU allocation based on traffic, maintaining sub-50ms p99 latency even under surge conditions.',
            features: [
                { icon: '🚀', title: 'Rust Inference Server', desc: 'Zero-copy deserialization and async I/O for minimal overhead' },
                { icon: '📈', title: 'Auto-Scaling', desc: 'GPU cluster scales 2x-10x based on real-time traffic analysis' },
                { icon: '🎯', title: 'Multi-Model Support', desc: 'Hot-swap between YOLOv8, EfficientDet, and custom models' },
                { icon: '📊', title: 'Live Monitoring', desc: 'Grafana dashboards with latency, throughput, and error tracking' }
            ],
            tech: ['Rust', 'ONNX Runtime', 'AWS', 'Kubernetes', 'Terraform', 'Grafana'],
            metrics: [
                { value: '<50ms', label: 'P99 Latency' },
                { value: '10K+', label: 'Reqs/Min' },
                { value: '99.9%', label: 'Uptime' }
            ]
        },
        styletransfer: {
            icon: '🎨',
            gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
            title: 'Neural Style Transfer',
            tagline: 'Transform any photo into art — Van Gogh, Monet, Kandinsky — in real-time on the web.',
            problem: 'Style transfer models are compute-heavy and typically require GPU servers. Making this accessible as a web app with real-time preview demanded creative optimization.',
            solution: 'Optimized a fast neural style transfer model to run via WebGL shaders in the browser. No server needed — all computation happens client-side. Users see live previews as they adjust style intensity and blend modes.',
            features: [
                { icon: '🖼️', title: 'Live Preview', desc: 'Real-time style application as you drag the intensity slider' },
                { icon: '💻', title: 'Client-Side ML', desc: 'Runs entirely in-browser via WebGL — no server round-trips' },
                { icon: '🎭', title: '12+ Art Styles', desc: 'Van Gogh, Monet, Kandinsky, Picasso, and more pre-loaded styles' },
                { icon: '📱', title: 'Mobile Ready', desc: 'Responsive design with touch-optimized controls' }
            ],
            tech: ['TensorFlow.js', 'WebGL', 'React', 'Canvas API', 'PWA', 'CSS Houdini'],
            metrics: [
                { value: '30fps', label: 'Render Speed' },
                { value: '12+', label: 'Art Styles' },
                { value: '0ms', label: 'Server Latency' }
            ]
        }
    };

    // ---- Boot Screen ----
    const bootScreen = document.getElementById('bootScreen');
    const bootBarFill = document.getElementById('bootBarFill');
    const desktop = document.getElementById('desktop');
    let bootProgress = 0;

    function animateBoot() {
        bootProgress += 2 + Math.random() * 3;
        if (bootProgress > 100) bootProgress = 100;
        bootBarFill.style.width = bootProgress + '%';
        if (bootProgress < 100) {
            setTimeout(animateBoot, 40 + Math.random() * 30);
        } else {
            setTimeout(() => {
                bootScreen.classList.add('hidden');
                desktop.classList.add('visible');
            }, 400);
        }
    }
    setTimeout(animateBoot, 300);

    // ---- Clock ----
    const menuClock = document.getElementById('menuClock');
    function updateClock() {
        const now = new Date();
        const opts = { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true };
        menuClock.textContent = now.toLocaleString('en-US', opts).replace(',', '');
    }
    updateClock();
    setInterval(updateClock, 10000);

    // ---- Toast Notification ----
    const toastEl = document.getElementById('toast');
    function showToast(msg, duration = 2500) {
        toastEl.textContent = msg;
        toastEl.classList.add('visible');
        setTimeout(() => toastEl.classList.remove('visible'), duration);
    }

    // ---- Window Manager ----
    let topZ = 100;
    const openWindows = new Set();

    function openWindow(id) {
        if (id === 'terminal') { window.location.href = 'terminal.html'; return; }
        const win = document.getElementById('window-' + id);
        if (!win) return;
        if (win.style.display === 'none' || !win.style.display) {
            win.style.display = 'flex';
            win.style.animation = 'none';
            void win.offsetWidth;
            win.style.animation = '';
        }
        bringToFront(win);
        openWindows.add(id);
        updateDockDots();
    }

    function closeWindow(id) {
        const win = document.getElementById('window-' + id);
        if (!win) return;
        win.classList.add('closing');
        setTimeout(() => {
            win.style.display = 'none';
            win.classList.remove('closing');
            openWindows.delete(id);
            updateDockDots();
        }, 200);
    }

    function minimizeWindow(id) {
        const win = document.getElementById('window-' + id);
        if (!win) return;
        win.classList.add('closing');
        setTimeout(() => { win.style.display = 'none'; win.classList.remove('closing'); }, 200);
    }

    function bringToFront(win) { topZ++; win.style.zIndex = topZ; }

    function updateDockDots() {
        document.querySelectorAll('.dock-dot').forEach(dot => {
            const id = dot.id.replace('dot-', '');
            dot.classList.toggle('active', openWindows.has(id));
        });
    }

    function closeFrontWindow() {
        let topWin = null, topZVal = 0;
        document.querySelectorAll('.os-window').forEach(w => {
            if (w.style.display !== 'none') {
                const z = parseInt(w.style.zIndex) || 0;
                if (z >= topZVal) { topZVal = z; topWin = w; }
            }
        });
        if (topWin) closeWindow(topWin.getAttribute('data-id'));
    }

    function closeAllWindows() {
        document.querySelectorAll('.os-window').forEach(w => {
            const id = w.getAttribute('data-id');
            closeWindow(id);
        });
    }

    function minimizeAllWindows() {
        document.querySelectorAll('.os-window').forEach(w => {
            if (w.style.display !== 'none') minimizeWindow(w.getAttribute('data-id'));
        });
    }

    function tileWindows() {
        const visibleWindows = [];
        document.querySelectorAll('.os-window').forEach(w => {
            if (w.style.display !== 'none') visibleWindows.push(w);
        });
        if (visibleWindows.length === 0) return;
        const cols = Math.ceil(Math.sqrt(visibleWindows.length));
        const rows = Math.ceil(visibleWindows.length / cols);
        const tileW = Math.floor((window.innerWidth - 20) / cols);
        const tileH = Math.floor((window.innerHeight - 80) / rows);
        visibleWindows.forEach((w, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            w.style.transition = 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
            w.style.left = (10 + col * tileW) + 'px';
            w.style.top = (30 + row * tileH) + 'px';
            w.style.width = (tileW - 10) + 'px';
            setTimeout(() => { w.style.transition = ''; }, 450);
        });
        showToast('🪟 Windows tiled');
    }

    // ---- Desktop Icons: Free Position + Drag ----
    const desktopIconsContainer = document.querySelector('.desktop-icons');
    const allDesktopIcons = document.querySelectorAll('.desktop-icon');

    // Position icons initially in a column from top-right (macOS default)
    function positionDesktopIcons() {
        const containerRect = desktopIconsContainer.getBoundingClientRect();
        const iconW = 78, iconH = 88, padX = 10, padY = 10;
        const cols = Math.floor(containerRect.width / (iconW + padX));
        const startX = containerRect.width - iconW - padX;
        let col = 0, row = 0;

        allDesktopIcons.forEach((icon, i) => {
            const x = startX - col * (iconW + padX);
            const y = padY + row * (iconH + padY);
            icon.style.left = x + 'px';
            icon.style.top = y + 'px';
            row++;
            if ((row + 1) * (iconH + padY) + padY > containerRect.height) {
                row = 0;
                col++;
            }
        });
    }
    positionDesktopIcons();
    window.addEventListener('resize', positionDesktopIcons);

    // Drag logic for desktop icons
    let dragIcon = null, dragStartX = 0, dragStartY = 0, iconStartX = 0, iconStartY = 0, hasDragged = false;
    let clickTimer = null;

    allDesktopIcons.forEach(icon => {
        icon.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            dragIcon = icon;
            hasDragged = false;
            const rect = icon.getBoundingClientRect();
            const containerRect = desktopIconsContainer.getBoundingClientRect();
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            iconStartX = rect.left - containerRect.left;
            iconStartY = rect.top - containerRect.top;
            icon.classList.add('dragging');
            e.preventDefault();
        });

        // Single click to select, double click to open
        icon.addEventListener('click', (e) => {
            if (hasDragged) return;
            if (clickTimer) {
                clearTimeout(clickTimer);
                clickTimer = null;
                // Double click — open window
                openWindow(icon.getAttribute('data-window'));
            } else {
                // First click — select, wait for potential double
                allDesktopIcons.forEach(i => i.classList.remove('selected'));
                icon.classList.add('selected');
                clickTimer = setTimeout(() => {
                    clickTimer = null;
                    // Single click — just open the window too (macOS-like behavior)
                    openWindow(icon.getAttribute('data-window'));
                }, 350);
            }
        });

        icon.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') openWindow(icon.getAttribute('data-window'));
        });
    });

    document.addEventListener('mousemove', (e) => {
        if (!dragIcon) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) hasDragged = true;
        if (hasDragged) {
            const containerRect = desktopIconsContainer.getBoundingClientRect();
            let newX = iconStartX + dx;
            let newY = iconStartY + dy;
            newX = Math.max(0, Math.min(newX, containerRect.width - 78));
            newY = Math.max(0, Math.min(newY, containerRect.height - 88));
            dragIcon.style.left = newX + 'px';
            dragIcon.style.top = newY + 'px';
        }
    });

    document.addEventListener('mouseup', () => {
        if (dragIcon) {
            dragIcon.classList.remove('dragging');
            dragIcon = null;
        }
    });

    // Click on empty desktop to deselect all
    desktopIconsContainer.addEventListener('click', (e) => {
        if (e.target === desktopIconsContainer) {
            allDesktopIcons.forEach(i => i.classList.remove('selected'));
        }
    });

    // ---- Dock Clicks with Bounce ----
    document.querySelectorAll('.dock-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = item.getAttribute('data-window');
            if (id === 'terminal') { window.location.href = 'terminal.html'; return; }
            const win = document.getElementById('window-' + id);
            if (win && win.style.display !== 'none') {
                bringToFront(win);
            } else {
                // Bounce animation
                item.classList.add('bouncing');
                item.addEventListener('animationend', () => {
                    item.classList.remove('bouncing');
                }, { once: true });
                // Slight delay so bounce starts before window opens
                setTimeout(() => openWindow(id), 180);
            }
        });
    });

    // ===== APPLE DOCK MAGNIFICATION (Advanced Physics) =====
    const dockItems = document.querySelectorAll('.dock-item');
    const dock = document.getElementById('dock');
    
    // Apple's exact magnification algorithm
    const DOCK_CONFIG = {
        maxScale: 2.2,        // Maximum icon scale
        minScale: 1.0,        // Normal icon scale
        influenceRange: 140,  // Pixels of influence from cursor
        springStiffness: 0.18, // Spring animation stiffness
        springDamping: 0.65,   // Spring damping
        verticalLift: -16     // Pixels to lift on max scale
    };
    
    let dockItemStates = [];
    let rafId = null;
    let mouseX = 0;
    let mouseY = 0;
    let isMouseOverDock = false;
    
    // Initialize state for each dock item
    dockItems.forEach((item, index) => {
        dockItemStates[index] = {
            element: item,
            targetScale: 1,
            currentScale: 1,
            velocity: 0,
            targetY: 0,
            currentY: 0,
            centerX: 0,
            centerY: 0
        };
    });
    
    function updateDockItemPositions() {
        dockItems.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            dockItemStates[index].centerX = rect.left + rect.width / 2;
            dockItemStates[index].centerY = rect.top + rect.height / 2;
        });
    }
    
    function calculateMagnification(item, cursorX, cursorY) {
        const dx = cursorX - item.centerX;
        const dy = cursorY - item.centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (!isMouseOverDock || distance > DOCK_CONFIG.influenceRange) {
            return { scale: DOCK_CONFIG.minScale, y: 0 };
        }
        
        // Gaussian-like falloff curve (Apple's secret sauce)
        const influence = Math.max(0, 1 - (distance / DOCK_CONFIG.influenceRange));
        const eased = Math.pow(influence, 1.5); // Exponential easing
        
        const scale = DOCK_CONFIG.minScale + (DOCK_CONFIG.maxScale - DOCK_CONFIG.minScale) * eased;
        const y = DOCK_CONFIG.verticalLift * eased;
        
        return { scale, y };
    }
    
    function animateDock() {
        let hasChanges = false;
        
        dockItemStates.forEach((state) => {
            const { scale, y } = calculateMagnification(state, mouseX, mouseY);
            
            // Spring physics for smooth animation
            const scaleDiff = scale - state.currentScale;
            const yDiff = y - state.currentY;
            
            if (Math.abs(scaleDiff) > 0.001 || Math.abs(yDiff) > 0.01) {
                hasChanges = true;
                
                // Spring physics
                state.velocity += scaleDiff * DOCK_CONFIG.springStiffness;
                state.velocity *= DOCK_CONFIG.springDamping;
                state.currentScale += state.velocity;
                
                // Y position with easing
                state.currentY += yDiff * 0.25;
                
                // Apply transform
                state.element.style.transform = `scale(${state.currentScale}) translateY(${state.currentY}px)`;
                state.element.style.transformOrigin = '50% 100%';
            } else if (state.currentScale !== scale) {
                // Snap to final position
                state.currentScale = scale;
                state.currentY = y;
                state.velocity = 0;
                state.element.style.transform = `scale(${state.currentScale}) translateY(${state.currentY}px)`;
            }
        });
        
        if (hasChanges) {
            rafId = requestAnimationFrame(animateDock);
        } else {
            rafId = null;
        }
    }
    
    function startDockAnimation() {
        if (rafId === null) {
            rafId = requestAnimationFrame(animateDock);
        }
    }
    
    // Mouse tracking
    if (dock) {
        dock.addEventListener('mouseenter', () => {
            isMouseOverDock = true;
            updateDockItemPositions();
            startDockAnimation();
        });
        
        dock.addEventListener('mouseleave', () => {
            isMouseOverDock = false;
            startDockAnimation(); // Animate back to normal
        });
        
        dock.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            startDockAnimation();
        });
        
        // Update positions on window resize
        window.addEventListener('resize', () => {
            if (isMouseOverDock) {
                updateDockItemPositions();
            }
        });
        
        // Initial position calculation
        updateDockItemPositions();
    }

    // ---- Traffic Light Buttons ----
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.tl[data-action]');
        if (!btn) return;
        e.stopPropagation();
        const action = btn.getAttribute('data-action');
        const target = btn.getAttribute('data-target');
        if (action === 'close') closeWindow(target);
        if (action === 'minimize') minimizeWindow(target);
    });

    // ---- Click window to bring to front ----
    document.querySelectorAll('.os-window').forEach(win => {
        win.addEventListener('mousedown', () => bringToFront(win));
    });

    // ===== APPLE WINDOW DRAGGING (With Momentum & Lift Effect) =====
    let dragWin = null;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let dragStartTime = 0;
    let dragLastX = 0;
    let dragLastY = 0;
    let dragVelocityX = 0;
    let dragVelocityY = 0;
    
    function applyWindowLift(win, isLifting) {
        if (isLifting) {
            win.style.transform = 'scale(1.01) translateZ(0)';
            win.style.boxShadow = `
                0 0 0 0.5px rgba(0, 0, 0, 0.08),
                0 24px 48px rgba(0, 0, 0, 0.18),
                0 12px 24px rgba(0, 0, 0, 0.12),
                0 4px 8px rgba(0, 0, 0, 0.06)
            `;
            win.style.transition = 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1)';
        } else {
            win.style.transform = '';
            win.style.boxShadow = '';
            win.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1)';
            setTimeout(() => {
                win.style.transition = '';
            }, 250);
        }
    }
    
    function constrainWindowPosition(x, y, win) {
        const rect = win.getBoundingClientRect();
        const minX = -rect.width + 100;
        const maxX = window.innerWidth - 100;
        const minY = 24; // Below menu bar
        const maxY = window.innerHeight - 60;
        
        return {
            x: Math.max(minX, Math.min(x, maxX)),
            y: Math.max(minY, Math.min(y, maxY))
        };
    }
    
    document.querySelectorAll('.window-titlebar[data-drag]').forEach(bar => {
        bar.addEventListener('mousedown', (e) => {
            if (e.target.closest('.tl')) return;
            
            const id = bar.getAttribute('data-drag');
            dragWin = document.getElementById('window-' + id);
            
            // Get current position from style, not getBoundingClientRect
            const currentLeft = parseInt(dragWin.style.left) || 0;
            const currentTop = parseInt(dragWin.style.top) || 0;
            
            // Calculate offset from cursor to window's top-left corner
            dragOffsetX = e.clientX - currentLeft;
            dragOffsetY = e.clientY - currentTop;
            
            dragStartTime = Date.now();
            dragLastX = e.clientX;
            dragLastY = e.clientY;
            dragVelocityX = 0;
            dragVelocityY = 0;
            
            bringToFront(dragWin);
            applyWindowLift(dragWin, true);
            document.body.style.userSelect = 'none';
            document.body.style.cursor = 'grabbing';
        });
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!dragWin) return;
        
        const now = Date.now();
        const dt = Math.max(1, now - dragStartTime);
        
        // Calculate velocity for momentum
        dragVelocityX = (e.clientX - dragLastX) / dt * 16;
        dragVelocityY = (e.clientY - dragLastY) / dt * 16;
        
        const pos = constrainWindowPosition(
            e.clientX - dragOffsetX,
            e.clientY - dragOffsetY,
            dragWin
        );
        
        dragWin.style.left = pos.x + 'px';
        dragWin.style.top = pos.y + 'px';
        
        dragLastX = e.clientX;
        dragLastY = e.clientY;
        dragStartTime = now;
    });
    
    document.addEventListener('mouseup', () => {
        if (dragWin) {
            applyWindowLift(dragWin, false);
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
            
            // Apply momentum (subtle)
            const speed = Math.sqrt(dragVelocityX * dragVelocityX + dragVelocityY * dragVelocityY);
            if (speed > 0.5) {
                const rect = dragWin.getBoundingClientRect();
                const momentumX = Math.min(Math.abs(dragVelocityX), 50) * Math.sign(dragVelocityX);
                const momentumY = Math.min(Math.abs(dragVelocityY), 50) * Math.sign(dragVelocityY);
                
                const pos = constrainWindowPosition(
                    rect.left + momentumX,
                    rect.top + momentumY,
                    dragWin
                );
                
                dragWin.style.transition = 'left 0.4s cubic-bezier(0.16, 1, 0.3, 1), top 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
                dragWin.style.left = pos.x + 'px';
                dragWin.style.top = pos.y + 'px';
                
                setTimeout(() => {
                    dragWin.style.transition = '';
                }, 400);
            }
            
            dragWin = null;
        }
    });

    // Touch drag
    document.querySelectorAll('.window-titlebar[data-drag]').forEach(bar => {
        bar.addEventListener('touchstart', (e) => {
            if (e.target.closest('.tl')) return;
            const touch = e.touches[0];
            const id = bar.getAttribute('data-drag');
            dragWin = document.getElementById('window-' + id);
            const rect = dragWin.getBoundingClientRect();
            dragOffsetX = touch.clientX - rect.left;
            dragOffsetY = touch.clientY - rect.top;
            bringToFront(dragWin);
        }, { passive: true });
    });
    document.addEventListener('touchmove', (e) => {
        if (!dragWin) return;
        const touch = e.touches[0];
        dragWin.style.left = Math.max(0, Math.min(touch.clientX - dragOffsetX, window.innerWidth - 120)) + 'px';
        dragWin.style.top = Math.max(25, Math.min(touch.clientY - dragOffsetY, window.innerHeight - 60)) + 'px';
    }, { passive: true });
    document.addEventListener('touchend', () => { dragWin = null; });

    // ========================================
    // MENU BAR DROPDOWNS
    // ========================================
    let activeMenu = null;

    function openMenu(menuId) {
        closeAllMenus();
        const dropdown = document.getElementById('menu-' + menuId);
        const trigger = document.querySelector(`.menu-trigger[data-menu="${menuId}"]`);
        if (dropdown) {
            dropdown.classList.add('visible');
            if (trigger) trigger.classList.add('active');
            activeMenu = menuId;
        }
    }

    function closeAllMenus() {
        document.querySelectorAll('.menu-dropdown').forEach(d => d.classList.remove('visible'));
        document.querySelectorAll('.menu-trigger').forEach(t => t.classList.remove('active'));
        activeMenu = null;
    }

    // Click to toggle menu
    document.querySelectorAll('.menu-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const menuId = trigger.getAttribute('data-menu');
            if (activeMenu === menuId) {
                closeAllMenus();
            } else {
                openMenu(menuId);
            }
        });

        // Hover to switch between menus when one is already open
        trigger.addEventListener('mouseenter', () => {
            if (activeMenu) {
                const menuId = trigger.getAttribute('data-menu');
                if (activeMenu !== menuId) openMenu(menuId);
            }
        });
    });

    // Close menus when clicking anywhere else
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.menu-dropdown-wrapper')) closeAllMenus();
    });

    // Dropdown actions
    document.querySelectorAll('.dropdown-item[data-action]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const action = item.getAttribute('data-action');
            closeAllMenus();

            switch (action) {
                case 'open-about':
                    openWindow('about');
                    break;
                case 'open-settings':
                case 'change-wallpaper':
                    document.getElementById('wallpaperPicker').classList.add('visible');
                    break;
                case 'open-terminal':
                    window.location.href = 'terminal.html';
                    break;
                case 'close-front':
                    closeFrontWindow();
                    break;
                case 'close-all':
                    closeAllWindows();
                    showToast('All windows closed');
                    break;
                case 'copy-email':
                    navigator.clipboard.writeText('saipranav@example.com').then(() => {
                        showToast('📋 Email copied to clipboard');
                    });
                    break;
                case 'copy-link':
                    navigator.clipboard.writeText(window.location.href).then(() => {
                        showToast('🔗 Portfolio link copied');
                    });
                    break;
                case 'toggle-dock':
                    const dock = document.getElementById('dockContainer');
                    dock.classList.toggle('hidden');
                    showToast(dock.classList.contains('hidden') ? 'Dock hidden' : 'Dock visible');
                    break;
                case 'tile-windows':
                    tileWindows();
                    break;
                case 'minimize-all':
                    minimizeAllWindows();
                    showToast('All windows minimized');
                    break;
                case 'sleep':
                    document.body.style.transition = 'filter 1s ease';
                    document.body.style.filter = 'brightness(0)';
                    showToast('💤 Click anywhere to wake');
                    setTimeout(() => {
                        document.addEventListener('click', function wake() {
                            document.body.style.filter = '';
                            document.removeEventListener('click', wake);
                        }, { once: true });
                    }, 1200);
                    break;
                case 'restart':
                    document.body.style.transition = 'opacity 0.8s ease';
                    document.body.style.opacity = '0';
                    setTimeout(() => location.reload(), 1000);
                    break;
            }
        });
    });

    // ========================================
    // IMMERSIVE PROJECT VIEW
    // ========================================
    const projectImmersive = document.getElementById('projectImmersive');
    const piBackdrop = document.getElementById('piBackdrop');
    const piContent = document.getElementById('piContent');

    function openProjectDeepDive(projectId) {
        const data = PROJECT_DATA[projectId];
        if (!data) return;

        // Fill content
        document.getElementById('piIcon').textContent = data.icon;
        document.getElementById('piIcon').style.background = 'none';
        document.getElementById('piTitle').textContent = data.title;
        document.getElementById('piTagline').textContent = data.tagline;
        document.getElementById('piProblem').textContent = data.problem;
        document.getElementById('piSolution').textContent = data.solution;

        // Features
        const featContainer = document.getElementById('piFeatures');
        featContainer.innerHTML = data.features.map(f => `
            <div class="pi-feature-card">
                <div class="feat-icon">${f.icon}</div>
                <h4>${f.title}</h4>
                <p>${f.desc}</p>
            </div>
        `).join('');

        // Tech
        const techContainer = document.getElementById('piTech');
        techContainer.innerHTML = data.tech.map(t => `<span class="pi-tech-tag">${t}</span>`).join('');

        // Metrics
        const metricsContainer = document.getElementById('piMetrics');
        metricsContainer.innerHTML = data.metrics.map(m => `
            <div class="pi-metric">
                <div class="pi-metric-value">${m.value}</div>
                <div class="pi-metric-label">${m.label}</div>
            </div>
        `).join('');

        // Show
        projectImmersive.classList.add('visible');
        piContent.scrollTop = 0;
    }

    function closeProjectDeepDive() {
        projectImmersive.classList.remove('visible');
    }

    // Project card clicks
    document.querySelectorAll('.project-card-mini').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            openProjectDeepDive(projectId);
        });
    });

    document.getElementById('piBack').addEventListener('click', closeProjectDeepDive);
    piBackdrop.addEventListener('click', closeProjectDeepDive);

    // Escape key closes project view
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const sl = document.getElementById('spotlightOverlay');
            if (sl && sl.classList.contains('visible')) {
                sl.classList.remove('visible');
            } else if (projectImmersive.classList.contains('visible')) {
                closeProjectDeepDive();
            } else if (widgetsPanel.classList.contains('visible')) {
                closeWidgets();
            } else {
                closeAllMenus();
            }
        }
    });

    // ===== APPLE WATER RIPPLE (Optimized & Smooth) =====
    const canvas = document.getElementById('rippleCanvas');
    const ctx = canvas.getContext('2d', { alpha: true });
    let ripples = [];
    let rippleRafId = null;

    function resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = window.innerWidth + 'px';
        canvas.style.height = window.innerHeight + 'px';
        ctx.scale(dpr, dpr);
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Ripple {
        constructor(x, y, opts = {}) {
            this.x = x;
            this.y = y;
            this.radius = 0;
            this.maxRadius = opts.maxRadius || (80 + Math.random() * 40);
            this.alpha = opts.alpha || 0.25;
            this.speed = opts.speed || (2.5 + Math.random() * 1);
            this.lineWidth = opts.lineWidth || 1.8;
            this.color = opts.color || 'rgba(255, 255, 255';
        }
        
        update() {
            // Eased expansion (Apple's ease-out)
            const progress = this.radius / this.maxRadius;
            const eased = 1 - Math.pow(1 - progress, 3); // Cubic ease-out
            this.radius += this.speed * (1 - eased * 0.5);
            
            // Fade with easing
            this.alpha = 0.25 * Math.pow(1 - progress, 2);
            
            return this.radius < this.maxRadius;
        }
        
        draw() {
            const progress = this.radius / this.maxRadius;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `${this.color}, ${this.alpha})`;
            ctx.lineWidth = this.lineWidth * (1 - progress * 0.5);
            ctx.stroke();
        }
    }

    desktop.addEventListener('click', (e) => {
        const target = e.target;
        if (target === desktop || target.classList.contains('wallpaper') ||
            (target.closest('.desktop-icons') && !target.closest('.desktop-icon'))) {
            
            // Primary ripple
            ripples.push(new Ripple(e.clientX, e.clientY, {
                maxRadius: 120,
                alpha: 0.28,
                speed: 2.8,
                lineWidth: 2
            }));
            
            // Secondary ripple (delayed)
            setTimeout(() => {
                ripples.push(new Ripple(e.clientX, e.clientY, {
                    maxRadius: 80,
                    alpha: 0.15,
                    speed: 1.8,
                    lineWidth: 1.2
                }));
            }, 80);
            
            if (!rippleRafId) {
                rippleRafId = requestAnimationFrame(animateRipples);
            }
        }
    });

    let lastRippleTime = 0;
    desktop.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastRippleTime < 500) return;
        
        if (e.target === desktop || e.target.classList.contains('wallpaper')) {
            lastRippleTime = now;
            ripples.push(new Ripple(e.clientX, e.clientY, {
                maxRadius: 35,
                alpha: 0.08,
                speed: 1.2,
                lineWidth: 1
            }));
            
            if (!rippleRafId) {
                rippleRafId = requestAnimationFrame(animateRipples);
            }
        }
    });

    function animateRipples() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ripples = ripples.filter(r => {
            const alive = r.update();
            if (alive) r.draw();
            return alive;
        });
        
        if (ripples.length > 0) {
            rippleRafId = requestAnimationFrame(animateRipples);
        } else {
            rippleRafId = null;
        }
    }

    // ---- Right-Click Context Menu ----
    const contextOverlay = document.getElementById('contextOverlay');
    const contextMenu = document.getElementById('contextMenu');

    desktop.addEventListener('contextmenu', (e) => {
        if (e.target === desktop || e.target.classList.contains('wallpaper') || e.target.closest('.desktop-icons')) {
            e.preventDefault();
            contextMenu.style.left = Math.min(e.clientX, window.innerWidth - 220) + 'px';
            contextMenu.style.top = Math.min(e.clientY, window.innerHeight - 120) + 'px';
            contextOverlay.classList.add('visible');
        }
    });
    contextOverlay.addEventListener('click', () => contextOverlay.classList.remove('visible'));

    document.getElementById('ctxChangeWallpaper').addEventListener('click', () => {
        contextOverlay.classList.remove('visible');
        document.getElementById('wallpaperPicker').classList.add('visible');
    });
    document.getElementById('ctxAbout').addEventListener('click', () => {
        contextOverlay.classList.remove('visible');
        openWindow('about');
    });
    document.getElementById('ctxGetInfo').addEventListener('click', () => {
        contextOverlay.classList.remove('visible');
        showToast('ℹ️ PranavOS v4.0 — Built with vanilla HTML, CSS & JS');
    });

    // ---- Wallpaper Picker (fixed: no auto-change) ----
    const wallpaperEl = document.getElementById('wallpaper');
    const wallpaperPicker = document.getElementById('wallpaperPicker');
    let currentWallpaper = 'wallpaper-sequoia.png';

    document.getElementById('pickerClose').addEventListener('click', () => wallpaperPicker.classList.remove('visible'));

    document.querySelectorAll('.wallpaper-thumb').forEach(thumb => {
        thumb.addEventListener('click', () => {
            const wp = thumb.getAttribute('data-wallpaper');
            if (wp === currentWallpaper) return; // Don't re-apply the same wallpaper

            wallpaperEl.classList.add('wallpaper-transitioning');
            setTimeout(() => {
                wallpaperEl.style.backgroundImage = `url('${wp}')`;
                wallpaperEl.classList.remove('wallpaper-transitioning');
                currentWallpaper = wp;
            }, 400);
            document.querySelectorAll('.wallpaper-thumb').forEach(t => t.classList.remove('selected'));
            thumb.classList.add('selected');
            showToast('🖼️ Wallpaper changed');
        });
    });

    document.addEventListener('click', (e) => {
        if (wallpaperPicker.classList.contains('visible') &&
            !wallpaperPicker.contains(e.target) && e.target.id !== 'ctxChangeWallpaper') {
            wallpaperPicker.classList.remove('visible');
        }
    });

    // ---- Contact Form ----
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.send-btn');
            const originalText = btn.textContent;
            btn.textContent = 'Sent ✓';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            showToast('✅ Message sent! I\'ll get back to you soon.');
            setTimeout(() => { btn.textContent = originalText; btn.style.background = ''; contactForm.reset(); }, 3000);
        });
    }

    // ========================================
    // CONTROL CENTER PANEL
    // ========================================
    const widgetsPanel = document.getElementById('widgetsPanel');
    const widgetsBackdrop = document.getElementById('widgetsBackdrop');
    const widgetsToggle = document.getElementById('widgetsToggle');

    function openWidgets() {
        widgetsPanel.classList.add('visible');
        widgetsBackdrop.classList.add('visible');
        updateCodingTime();
    }

    function closeWidgets() {
        widgetsPanel.classList.remove('visible');
        widgetsBackdrop.classList.remove('visible');
    }

    function toggleWidgets() {
        if (widgetsPanel.classList.contains('visible')) {
            closeWidgets();
        } else {
            openWidgets();
        }
    }

    if (widgetsToggle) {
        widgetsToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleWidgets();
        });
    }

    widgetsBackdrop.addEventListener('click', closeWidgets);

    // --- CC Toggle Tiles ---
    document.querySelectorAll('.cc-tile-round[data-cc], .cc-action-tile[data-cc]').forEach(tile => {
        tile.addEventListener('click', (e) => {
            e.stopPropagation();
            const cc = tile.getAttribute('data-cc');

            tile.classList.toggle('active');
            const isActive = tile.classList.contains('active');

            // Update sub label if exists
            const sub = tile.querySelector('.cc-tile-sub');

            switch (cc) {
                case 'darkmode':
                    if (sub) sub.textContent = isActive ? 'On' : 'Off';
                    showToast(isActive ? '🌙 Dark Mode enabled' : '☀️ Light Mode');
                    break;
                case 'airdrop':
                    if (sub) sub.textContent = isActive ? 'Everyone' : 'Off';
                    showToast(isActive ? '📡 AirDrop: Everyone' : '📡 AirDrop: Off');
                    break;
                case 'stagemanager':
                    showToast(isActive ? '🪟 Stage Manager On' : '🪟 Stage Manager Off');
                    break;
                case 'dnd':
                    showToast(isActive ? '🔕 Do Not Disturb On' : '🔔 Notifications On');
                    break;
                case 'screenshot':
                    tile.classList.remove('active');
                    showToast('📸 Screenshot saved to Desktop');
                    document.body.style.transition = 'opacity 0.15s';
                    document.body.style.opacity = '0.7';
                    setTimeout(() => { document.body.style.opacity = '1'; }, 200);
                    break;
                case 'timer':
                    showToast(isActive ? '⏱ Timer started: 25 min' : '⏱ Timer cancelled');
                    break;
                case 'screensaver':
                    tile.classList.remove('active');
                    showToast('🖥 Screen saver activated');
                    const overlay = document.createElement('div');
                    overlay.style.cssText = 'position:fixed;inset:0;background:black;z-index:9999;opacity:0;transition:opacity 1s;cursor:pointer;';
                    document.body.appendChild(overlay);
                    requestAnimationFrame(() => overlay.style.opacity = '1');
                    overlay.addEventListener('click', () => {
                        overlay.style.opacity = '0';
                        setTimeout(() => overlay.remove(), 1000);
                    });
                    break;
            }
        });
    });

    // --- CC Sliders ---
    const displaySlider = document.getElementById('ccDisplay');
    const soundSlider = document.getElementById('ccSound');

    if (displaySlider) {
        displaySlider.addEventListener('input', (e) => {
            const val = e.target.value;
            document.querySelector('.desktop').style.filter = `brightness(${0.3 + val * 0.007})`;
        });
    }

    // --- Now Playing — Real Audio Playback ---
    const tracks = [
        { title: 'Lo-Fi Beats', artist: 'Chill Mode', src: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3' },
        { title: 'Good Night', artist: 'FASSounds', src: 'https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3' },
        { title: 'Ambient Piano', artist: 'Lesfm', src: 'https://cdn.pixabay.com/audio/2024/11/04/audio_4956b4edd1.mp3' },
        { title: 'Abstract World', artist: 'QubeSounds', src: 'https://cdn.pixabay.com/audio/2023/07/12/audio_4a30a12cc7.mp3' },
        { title: 'Documentary', artist: 'Lexin Music', src: 'https://cdn.pixabay.com/audio/2024/09/10/audio_6e1eae0a3f.mp3' }
    ];
    let currentTrack = 0;
    let isPlaying = false;
    let audioPlayer = new Audio();
    audioPlayer.volume = 0.65;
    audioPlayer.preload = 'metadata';

    const npTitle = document.getElementById('npTitle');
    const npArtist = document.getElementById('npArtist');
    const npPlayPause = document.getElementById('npPlayPause');
    const npPlayIcon = document.getElementById('npPlayIcon');
    const npPrev = document.getElementById('npPrev');
    const npNext = document.getElementById('npNext');
    const npProgressFill = document.getElementById('npProgressFill');
    const npTimeNow = document.getElementById('npTimeNow');
    const npTimeDur = document.getElementById('npTimeDur');
    const npBlock = document.getElementById('ccNowPlaying');

    function formatTime(sec) {
        if (!sec || isNaN(sec)) return '--:--';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    }

    function loadTrack(index) {
        currentTrack = index;
        if (npTitle) npTitle.textContent = tracks[index].title;
        if (npArtist) npArtist.textContent = tracks[index].artist;
        audioPlayer.src = tracks[index].src;
        if (npProgressFill) npProgressFill.style.width = '0%';
        if (npTimeNow) npTimeNow.textContent = '0:00';
        if (npTimeDur) npTimeDur.textContent = '--:--';
    }

    function togglePlayPause() {
        if (isPlaying) {
            audioPlayer.pause();
            isPlaying = false;
            if (npPlayIcon) npPlayIcon.innerHTML = '<path d="M4 2.5v11l9-5.5z"/>';
            if (npBlock) npBlock.classList.remove('playing');
            showToast('⏸ Paused');
        } else {
            if (!audioPlayer.src || audioPlayer.src === window.location.href) loadTrack(currentTrack);
            audioPlayer.play().then(() => {
                isPlaying = true;
                if (npPlayIcon) npPlayIcon.innerHTML = '<rect x="3" y="2" width="4" height="12" rx="1"/><rect x="9" y="2" width="4" height="12" rx="1"/>';
                if (npBlock) npBlock.classList.add('playing');
                showToast(`🎵 Playing: ${tracks[currentTrack].title}`);
            }).catch(() => {
                showToast('⚠️ Audio blocked — click play again');
            });
        }
    }

    audioPlayer.addEventListener('timeupdate', () => {
        if (!audioPlayer.duration) return;
        const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        if (npProgressFill) npProgressFill.style.width = pct + '%';
        if (npTimeNow) npTimeNow.textContent = formatTime(audioPlayer.currentTime);
    });

    audioPlayer.addEventListener('loadedmetadata', () => {
        if (npTimeDur) npTimeDur.textContent = formatTime(audioPlayer.duration);
    });

    audioPlayer.addEventListener('ended', () => {
        currentTrack = (currentTrack + 1) % tracks.length;
        loadTrack(currentTrack);
        audioPlayer.play().catch(() => {});
    });

    if (npPlayPause) {
        npPlayPause.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePlayPause();
        });
    }

    if (npNext) {
        npNext.addEventListener('click', (e) => {
            e.stopPropagation();
            currentTrack = (currentTrack + 1) % tracks.length;
            loadTrack(currentTrack);
            if (isPlaying) {
                audioPlayer.play().catch(() => {});
                showToast(`⏭ ${tracks[currentTrack].title}`);
            }
        });
    }

    if (npPrev) {
        npPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            if (audioPlayer.currentTime > 3) {
                audioPlayer.currentTime = 0;
            } else {
                currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
                loadTrack(currentTrack);
                if (isPlaying) audioPlayer.play().catch(() => {});
            }
            if (isPlaying) showToast(`⏮ ${tracks[currentTrack].title}`);
        });
    }

    // Volume slider controls audio
    if (soundSlider) {
        soundSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            audioPlayer.volume = val / 100;
            if (val == 0) showToast('🔇 Muted');
        });
    }

    // --- Now Coding Time ---
    function updateCodingTime() {
        const el = document.getElementById('ccCodingTime');
        if (!el) return;
        const now = new Date();
        const hours = now.getHours();
        const mins = now.getMinutes();
        const codingMins = hours * 60 + mins - 8 * 60; // pretend coding since 8am
        const h = Math.max(0, Math.floor(codingMins / 60));
        const m = Math.max(0, codingMins % 60);
        el.textContent = `${h}h ${m}m today`;
    }

    // ---- Keyboard Shortcuts ----
    document.addEventListener('keydown', (e) => {
        if (e.metaKey || e.ctrlKey) {
            switch (e.key.toLowerCase()) {
                case 'w':
                    e.preventDefault();
                    if (e.altKey) closeAllWindows();
                    else closeFrontWindow();
                    break;
                case 't':
                    e.preventDefault();
                    window.location.href = 'terminal.html';
                    break;
                case 'n':
                    e.preventDefault();
                    openWindow('about');
                    break;
                case ',':
                    e.preventDefault();
                    document.getElementById('wallpaperPicker').classList.add('visible');
                    break;
                case 'm':
                    e.preventDefault();
                    minimizeAllWindows();
                    break;
                case 'k':
                    e.preventDefault();
                    toggleSpotlight();
                    break;
                case 'd':
                    if (e.altKey) {
                        e.preventDefault();
                        document.getElementById('dockContainer').classList.toggle('hidden');
                    }
                    break;
            }
        }
    });

    // ========================================
    // SPOTLIGHT SEARCH
    // ========================================
    const spotlightOverlay = document.getElementById('spotlightOverlay');
    const spotlightInput = document.getElementById('spotlightInput');
    const spotlightResults = document.getElementById('spotlightResults');
    const spotlightToggleBtn = document.getElementById('spotlightToggle');
    
    const SPOTLIGHT_ITEMS = [
        { id: 'about',    icon: 'icons/finder.png',   isImg: true,  title: 'About Me',              sub: 'Who I am & my journey',             action: () => openWindow('about') },
        { id: 'projects', icon: 'icons/projects.png',  isImg: true,  title: 'Projects',               sub: 'My work & case studies',            action: () => openWindow('projects') },
        { id: 'skills',   icon: '⭐',                  isImg: false, title: 'Skills',                  sub: 'AI, Backend, Infra, Frontend',      action: () => openWindow('skills') },
        { id: 'contact',  icon: '✉️',                  isImg: false, title: 'Contact',                 sub: 'Get in touch with me',              action: () => openWindow('contact') },
        { id: 'terminal', icon: 'icons/terminal.png',  isImg: true,  title: 'Terminal',                sub: 'Interactive command line',           action: () => { window.location.href = 'terminal.html'; } },
        { id: 'resume',   icon: 'icons/resume.png',    isImg: true,  title: 'Resume',                  sub: 'Education & experience',            action: () => openWindow('resume') },
        { id: 'wallpaper',icon: '🖼️',                  isImg: false, title: 'Change Wallpaper',        sub: 'Customize your desktop',            action: () => document.getElementById('wallpaperPicker').classList.add('visible') },
        { id: 'cc',       icon: '⚙️',                  isImg: false, title: 'Control Center',          sub: 'System preferences & controls',     action: () => openWidgets() },
    ];
    
    let spotlightActiveIndex = 0;
    let filteredItems = [];
    
    function toggleSpotlight() {
        if (spotlightOverlay.classList.contains('visible')) {
            closeSpotlight();
        } else {
            openSpotlight();
        }
    }
    
    function openSpotlight() {
        spotlightOverlay.classList.add('visible');
        spotlightInput.value = '';
        spotlightActiveIndex = 0;
        renderSpotlightResults('');
        setTimeout(() => spotlightInput.focus(), 100);
    }
    
    function closeSpotlight() {
        spotlightOverlay.classList.remove('visible');
        spotlightInput.blur();
    }
    
    function renderSpotlightResults(query) {
        if (!query.trim()) {
            filteredItems = SPOTLIGHT_ITEMS;
        } else {
            const q = query.toLowerCase();
            filteredItems = SPOTLIGHT_ITEMS.filter(item =>
                item.title.toLowerCase().includes(q) ||
                item.sub.toLowerCase().includes(q)
            );
        }
        
        spotlightActiveIndex = Math.min(spotlightActiveIndex, Math.max(0, filteredItems.length - 1));
        
        if (filteredItems.length === 0) {
            spotlightResults.innerHTML = '<div class="spotlight-hint">No results found</div>';
            return;
        }
        
        spotlightResults.innerHTML = filteredItems.map((item, i) => `
            <div class="spotlight-result-item ${i === spotlightActiveIndex ? 'active' : ''}" data-index="${i}">
                <div class="spotlight-result-icon">
                    ${item.isImg ? `<img src="${item.icon}" alt="" draggable="false">` : item.icon}
                </div>
                <div class="spotlight-result-info">
                    <h4>${item.title}</h4>
                    <p>${item.sub}</p>
                </div>
            </div>
        `).join('');
        
        // Click handlers
        spotlightResults.querySelectorAll('.spotlight-result-item').forEach(el => {
            el.addEventListener('click', () => {
                const idx = parseInt(el.dataset.index);
                closeSpotlight();
                filteredItems[idx].action();
            });
        });
    }
    
    if (spotlightInput) {
        spotlightInput.addEventListener('input', () => {
            spotlightActiveIndex = 0;
            renderSpotlightResults(spotlightInput.value);
        });
        
        spotlightInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                spotlightActiveIndex = Math.min(spotlightActiveIndex + 1, filteredItems.length - 1);
                renderSpotlightResults(spotlightInput.value);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                spotlightActiveIndex = Math.max(spotlightActiveIndex - 1, 0);
                renderSpotlightResults(spotlightInput.value);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredItems[spotlightActiveIndex]) {
                    closeSpotlight();
                    filteredItems[spotlightActiveIndex].action();
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeSpotlight();
            }
        });
    }
    
    if (spotlightToggleBtn) {
        spotlightToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSpotlight();
        });
    }
    
    spotlightOverlay.addEventListener('click', (e) => {
        if (e.target === spotlightOverlay) closeSpotlight();
    });

})();
