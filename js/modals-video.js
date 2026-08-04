/**
 * Video Modal, Resume Viewer & Toast Notification System
 * Customized for Aditya Raj Srivastava Portfolio
 */

// Video Pitch Modal Functions
window.openVideoModal = function() {
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('intro-video-element');
    if (!modal) return;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
    }
};

window.closeVideoModal = function() {
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('intro-video-element');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (video) {
        video.pause();
    }
};

// Toast Notification System
window.showToast = function(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'fixed bottom-6 right-6 z-50 flex flex-col space-y-2 pointer-events-none';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-emerald-500/90 border-emerald-400' : 'bg-cyan-500/90 border-cyan-400';
    
    toast.className = `pointer-events-auto px-4 py-3 rounded-xl border text-slate-950 font-mono text-xs font-bold shadow-2xl backdrop-blur-md transition duration-300 transform translate-y-4 opacity-0 flex items-center space-x-2 ${bgColor}`;
    toast.innerHTML = `
        <i class="fas fa-check-circle text-sm"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
    }, 10);

    setTimeout(() => {
        toast.classList.add('translate-y-4', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
};

// Copy Triggers (Email / Phone)
document.addEventListener('DOMContentLoaded', () => {
    const copyTriggers = document.querySelectorAll('.copy-trigger');
    copyTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.getAttribute('data-copy');
            if (text) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast(`Copied "${text}" to clipboard!`);
                });
            }
        });
    });

    // Close Modals on ESC key or Backdrop Click
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVideoModal();
            if (typeof closeCaseStudyModal === 'function') closeCaseStudyModal();
        }
    });

    const videoModal = document.getElementById('video-modal');
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) closeVideoModal();
        });
    }

    const csModal = document.getElementById('case-study-modal');
    if (csModal) {
        csModal.addEventListener('click', (e) => {
            if (e.target === csModal && typeof closeCaseStudyModal === 'function') closeCaseStudyModal();
        });
    }
});
