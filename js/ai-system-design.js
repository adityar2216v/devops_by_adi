/**
 * Applied AI & Database System Design Module
 * Customized for Aditya Raj Srivastava Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. AI Pipeline Tabs
    const aiTabBtns = document.querySelectorAll('.ai-tab-btn');
    const aiTabPanes = document.querySelectorAll('.ai-tab-pane');

    aiTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            
            aiTabBtns.forEach(b => {
                b.classList.remove('bg-violet-500', 'text-white', 'font-bold');
                b.classList.add('bg-slate-900', 'text-slate-400');
            });

            btn.classList.remove('bg-slate-900', 'text-slate-400');
            btn.classList.add('bg-violet-500', 'text-white', 'font-bold');

            aiTabPanes.forEach(pane => {
                if (pane.id === targetId) {
                    pane.classList.remove('hidden');
                    pane.classList.add('block');
                } else {
                    pane.classList.add('hidden');
                    pane.classList.remove('block');
                }
            });
        });
    });

    // 2. System Design Tabs
    const sdTabBtns = document.querySelectorAll('.sd-tab-btn');
    const sdTabPanes = document.querySelectorAll('.sd-tab-pane');

    sdTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            
            sdTabBtns.forEach(b => {
                b.classList.remove('bg-cyan-500', 'text-slate-950', 'font-bold');
                b.classList.add('bg-slate-900', 'text-slate-400');
            });

            btn.classList.remove('bg-slate-900', 'text-slate-400');
            btn.classList.add('bg-cyan-500', 'text-slate-950', 'font-bold');

            sdTabPanes.forEach(pane => {
                if (pane.id === targetId) {
                    pane.classList.remove('hidden');
                    pane.classList.add('block');
                } else {
                    pane.classList.add('hidden');
                    pane.classList.remove('block');
                }
            });
        });
    });
});
