/**
 * Command Palette Engine (⌘K Search)
 * Customized for Aditya Raj Srivastava Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('cmd-palette-modal');
    const cmdInput = document.getElementById('cmd-input');
    const cmdList = document.getElementById('cmd-list');
    const openBtns = document.querySelectorAll('.open-cmd-palette');

    if (!modal || !cmdInput || !cmdList) return;

    const paletteItems = [
        { title: "Go to Hero / Mission Control", section: "home", category: "Navigation", icon: "fa-home" },
        { title: "View Executive Story & Vision", section: "story", category: "Story", icon: "fa-book-open" },
        { title: "Explore Telemetry & Live Stats", section: "live-stats", category: "Metrics", icon: "fa-chart-line" },
        { title: "Inspect Featured Product Case Studies", section: "projects", category: "Products", icon: "fa-code-branch" },
        { title: "Applied AI & Computer Vision Hub", section: "ai-hub", category: "AI & ML", icon: "fa-brain" },
        { title: "Database & System Design Specs", section: "system-design", category: "Architecture", icon: "fa-database" },
        { title: "Interactive Skill Galaxy", section: "stack", category: "Skills", icon: "fa-layer-group" },
        { title: "Career Timeline & Internships", section: "experience", category: "Career", icon: "fa-briefcase" },
        { title: "Verified Credentials Shelf", section: "certificates", category: "Credentials", icon: "fa-certificate" },
        { title: "Direct Contact Dispatch", section: "contact", category: "Outreach", icon: "fa-paper-plane" },
        { title: "Download Official Resume PDF", link: "resume.pdf", category: "Action", icon: "fa-file-pdf" }
    ];

    let selectedIndex = 0;

    function renderList(query = '') {
        cmdList.innerHTML = '';
        const filtered = paletteItems.filter(item => 
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length === 0) {
            cmdList.innerHTML = `<div class="px-4 py-6 text-center text-xs font-mono text-slate-500">No matching commands found.</div>`;
            return;
        }

        filtered.forEach((item, index) => {
            const el = document.createElement('div');
            el.className = `px-4 py-3 cursor-pointer flex items-center justify-between text-xs font-mono transition ${
                index === selectedIndex ? 'bg-cyan-500/15 text-cyan-300 border-l-2 border-cyan-400' : 'text-slate-300 hover:bg-slate-800/60'
            }`;
            
            el.innerHTML = `
                <div class="flex items-center space-x-3">
                    <i class="fas ${item.icon} text-cyan-400 text-sm"></i>
                    <span class="font-medium">${item.title}</span>
                </div>
                <span class="text-[10px] text-slate-500 uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-800">${item.category}</span>
            `;

            el.addEventListener('click', () => {
                selectItem(item);
            });

            cmdList.appendChild(el);
        });
    }

    function selectItem(item) {
        closeModal();
        if (item.section) {
            const target = document.getElementById(item.section);
            if (target) {
                if (window.lenis) {
                    window.lenis.scrollTo(target, { offset: -60, duration: 1.2 });
                } else {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        } else if (item.link) {
            window.open(item.link, '_blank');
        } else if (item.action === 'video') {
            if (typeof openVideoModal === 'function') openVideoModal();
        }
    }

    function openModal() {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        cmdInput.value = '';
        selectedIndex = 0;
        renderList();
        setTimeout(() => cmdInput.focus(), 50);
    }

    function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    // Global Hotkeys (Ctrl+K / Cmd+K / ESC)
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            if (modal.classList.contains('hidden')) {
                openModal();
            } else {
                closeModal();
            }
        }
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    openBtns.forEach(btn => btn.addEventListener('click', openModal));

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    cmdInput.addEventListener('input', (e) => {
        selectedIndex = 0;
        renderList(e.target.value);
    });
});
