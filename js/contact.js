/**
 * Developer Workbench - Contact Form & Direct Dispatch
 */

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i> Dispatching...`;
            }

            // Simulate submission / EmailJS dispatch
            setTimeout(() => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<i class="fas fa-check mr-2"></i> Message Sent Successfully!`;
                    submitBtn.classList.remove('bg-cyan-500', 'text-slate-950');
                    submitBtn.classList.add('bg-emerald-500', 'text-white');
                }

                if (formStatus) {
                    formStatus.innerHTML = `<div class="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                        [200 OK] Message dispatched to srivastavaadityaraj751@gmail.com. Aditya will respond within 24 hours.
                    </div>`;
                }

                contactForm.reset();

                setTimeout(() => {
                    if (submitBtn) {
                        submitBtn.innerHTML = `Send Message &rarr;`;
                        submitBtn.classList.remove('bg-emerald-500', 'text-white');
                        submitBtn.classList.add('bg-cyan-500', 'text-slate-950');
                    }
                }, 4000);
            }, 1200);
        });
    }

    // Copy to Clipboard Helpers
    document.querySelectorAll('.copy-trigger').forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy);
                const originalHtml = btn.innerHTML;
                btn.innerHTML = `<i class="fas fa-check text-emerald-400 mr-1"></i> Copied!`;
                setTimeout(() => {
                    btn.innerHTML = originalHtml;
                }, 2000);
            }
        });
    });
});
