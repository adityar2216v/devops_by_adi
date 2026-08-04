/**
 * Developer Workbench - Certificates Stack
 * Render Interactive Developer Certificates Carousel/Grid
 */

const certificatesList = [
    {
        id: 1,
        title: "AI For All Badge & Certificate",
        issuer: "Intel",
        category: "AI / ML",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_aiforall-artificialintelligence-digitalindia-activity-7372571701395488768-Hkwk"
    },
    {
        id: 2,
        title: "Data Structures using Python",
        issuer: "Infosys Springboard",
        category: "Algorithms",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_certificate-activity-7362169028594835457-Vcpu"
    },
    {
        id: 3,
        title: "Technology Job Simulation",
        issuer: "Deloitte",
        category: "Engineering",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_forage-certificate-activity-7337613444277309440-9Ry-"
    },
    {
        id: 4,
        title: "Intro to Large Language Models",
        issuer: "Microsoft",
        category: "Generative AI",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_introduction-to-large-language-models-activity-7348779026137636864-ZXpq"
    },
    {
        id: 5,
        title: "Prompt Engineering with GitHub Copilot",
        issuer: "Microsoft",
        category: "Developer Tools",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_introduction-to-prompt-engineering-with-github-activity-7348783577687285764-lZGA"
    },
    {
        id: 6,
        title: "Programming Fundamentals using Python",
        issuer: "Infosys Springboard",
        category: "Python",
        image: "https://images.unsplash.com/photo-1649180556628-9ba704115795?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_python-programming-coding-activity-7310895484221501441-wBMo"
    },
    {
        id: 7,
        title: "Programming in C",
        issuer: "Infosys Springboard",
        category: "C Programming",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_programming-c-certification-activity-7311475985277706241-fDw4"
    },
    {
        id: 8,
        title: "Python Developer Internship",
        issuer: "Developers Arena",
        category: "Internship",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
        link: "https://www.linkedin.com/posts/aditya-raj-srivastava-401b75328_pythondeveloper-internshipcompletion-developersarena-activity-7393579196423479296-YQVG"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const certGrid = document.getElementById('cert-grid');
    if (!certGrid) return;

    certificatesList.forEach(cert => {
        const card = document.createElement('div');
        card.className = 'dev-card p-5 flex flex-col justify-between group hover:border-emerald-500/50 transition duration-300 w-[260px] sm:w-[300px] lg:w-[calc(25%-18px)] flex-shrink-0';
        card.innerHTML = `
            <div>
                <div class="relative h-36 w-full mb-4 rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
                    <img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-80 group-hover:opacity-100">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
                    <span class="absolute top-2 left-2 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900/90 text-emerald-400 border border-emerald-500/30">
                        ${cert.category}
                    </span>
                </div>
                <h4 class="font-bold text-sm text-slate-200 group-hover:text-emerald-400 transition-colors line-clamp-2 mb-1">${cert.title}</h4>
                <p class="text-xs font-mono text-slate-400 mb-4">${cert.issuer}</p>
            </div>
            <a href="${cert.link}" target="_blank" class="inline-flex items-center justify-between w-full text-xs font-mono px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition">
                <span>verify badge</span>
                <i class="fas fa-external-link-alt text-[10px] text-emerald-400"></i>
            </a>
        `;
        certGrid.appendChild(card);
    });

    const prevBtn = document.getElementById('certs-prev-btn');
    const nextBtn = document.getElementById('certs-next-btn');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            certGrid.scrollBy({ left: -320, behavior: 'smooth' });
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            certGrid.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }

    // 60FPS Smooth Continuous Auto-Moving Certifications Carousel
    let isCertHovered = false;
    const certScrollSpeed = 0.75; // Smooth pixels per frame

    function smoothCertAutoScroll() {
        if (!isCertHovered && certGrid) {
            certGrid.scrollLeft += certScrollSpeed;
            if (certGrid.scrollLeft >= certGrid.scrollWidth - certGrid.clientWidth - 2) {
                certGrid.scrollLeft = 0; // Infinite loop
            }
        }
        requestAnimationFrame(smoothCertAutoScroll);
    }

    requestAnimationFrame(smoothCertAutoScroll);

    if (certGrid) {
        certGrid.addEventListener('mouseenter', () => { isCertHovered = true; });
        certGrid.addEventListener('mouseleave', () => { isCertHovered = false; });
        certGrid.addEventListener('touchstart', () => { isCertHovered = true; }, { passive: true });
        certGrid.addEventListener('touchend', () => { isCertHovered = false; }, { passive: true });
    }
});
