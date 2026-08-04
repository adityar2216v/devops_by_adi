/**
 * Startup Products & Interactive Case Studies Module
 * Customized for Aditya Raj Srivastava Portfolio
 */

const caseStudiesData = [
    {
        id: "fintech-ai",
        title: "FinTech AI Invoice Processor",
        tagline: "Autonomous PDF & Image Receipt Data Normalization Pipeline",
        category: "ai",
        categoryLabel: "AI & OCR Architecture",
        stack: ["Next.js 15", "TypeScript", "Python", "Tesseract OCR", "Tailwind CSS", "Supabase"],
        image: "fintech.png",
        problem: "Accounting teams face hours of tedious manual data entry processing unstructured financial invoices, leading to high human error rates and operational bottlenecks.",
        solution: "Engineered an AI OCR normalization pipeline that automatically parses unstructured receipts, standardizes currency line items, and outputs validated JSON schemas.",
        architecture: `
<div class="space-y-4 text-xs font-mono">
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-cyan-400 font-bold">1. Ingestion Layer:</span> Client uploads PDF/Image -> Edge storage trigger.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-violet-400 font-bold">2. OCR Normalization:</span> OpenCV image binarization -> Tesseract character recognition engine.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-emerald-400 font-bold">3. Schema Parsing:</span> Regex & NLP field extractor maps fields to Pydantic/Zod schemas.
    </div>
</div>
        `,
        metrics: ["85% Manual Effort Reduction", "Sub-2.5s Processing Speed", "99.2% Line Item Precision"],
        github: "https://github.com/adityar2216v",
        demo: "https://github.com/adityar2216v"
    },
    {
        id: "jarvis-voice",
        title: "Jarvis AI Voice Assistant",
        tagline: "Neural Speech Control & Autonomous OS Execution Engine",
        category: "ai",
        categoryLabel: "AI & Speech Automation",
        stack: ["Python", "PyTorch", "SpeechRecognition", "OpenCV", "OS APIs", "Flask"],
        image: "jarvis.png",
        problem: "Traditional desktop interfaces require continuous manual mouse/keyboard inputs, slowing down multi-tasking workflows for power users.",
        solution: "Built a Python-based voice automation assistant utilizing neural speech recognition, system command hooks, and local LLM/NLP intent routing for instant hands-free control.",
        architecture: `
<div class="space-y-4 text-xs font-mono">
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-cyan-400 font-bold">1. Audio Ingestion:</span> Continuous microphone stream buffer -> PyAudio noise filter.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-violet-400 font-bold">2. Intent Classification:</span> SpeechRecognition tokenization -> Natural Language Intent matcher.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-emerald-400 font-bold">3. System Hook Execution:</span> Subprocess OS invocation -> Voice response synthesizer.
    </div>
</div>
        `,
        metrics: ["Sub-400ms Voice Command Latency", "50+ Executable OS Hooks", "Hands-free Workflow Automation"],
        github: "https://github.com/adityar2216v",
        demo: "https://github.com/adityar2216v"
    },
    {
        id: "face-tracking",
        title: "Real-time Face Tracking System",
        tagline: "60 FPS Low-Latency Landmark Detection Pipeline",
        category: "ai",
        categoryLabel: "Computer Vision",
        stack: ["Python", "OpenCV", "MediaPipe", "NumPy", "Matplotlib"],
        image: "facetracking.jpg.png",
        problem: "Standard computer vision models suffer frame drops and latency spikes during real-time multi-face landmark tracking on commodity hardware.",
        solution: "Implemented low-latency landmark tracking using MediaPipe pipelines and optimized OpenCV matrix operations for 60 FPS video processing.",
        architecture: `
<div class="space-y-4 text-xs font-mono">
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-cyan-400 font-bold">1. Video Pipeline:</span> WebCam feed capture -> RGB color space transformation.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-violet-400 font-bold">2. Mesh Inference:</span> MediaPipe 468 3D landmark coordinate matrix calculation.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-emerald-400 font-bold">3. Spatial Projection:</span> OpenCV overlay rendering & gaze direction vectors.
    </div>
</div>
        `,
        metrics: ["60 FPS Continuous Frame Rate", "Sub-15ms Inference Latency", "468 Facial Coordinates Tracked"],
        github: "https://github.com/adityar2216v",
        demo: "https://github.com/adityar2216v"
    },
    {
        id: "tweet-app",
        title: "Tw33t Social Media Engine",
        tagline: "High-Throughput Micro-Blogging Web Application",
        category: "fullstack",
        categoryLabel: "Full Stack Architecture",
        stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "REST API", "Zustand"],
        image: "tweet.png",
        problem: "Dynamic feed updates often trigger layout shifts and unoptimized database queries, degrading user experience.",
        solution: "Architected a modular Next.js application with optimistic UI updates, custom feed state hooks, and zero-layout-shift rendering.",
        architecture: `
<div class="space-y-4 text-xs font-mono">
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-cyan-400 font-bold">1. SSR / ISR Strategy:</span> Next.js App Router server components for instantaneous initial page paint.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-violet-400 font-bold">2. Optimistic UI:</span> Instant local state mutations before server acknowledgment.
    </div>
</div>
        `,
        metrics: ["Sub-200ms Page Load Time", "Zero Cumulative Layout Shift", "100% Responsive Feed"],
        github: "https://github.com/adityar2216v",
        demo: "https://github.com/adityar2216v"
    },
    {
        id: "rwf-ngo",
        title: "Rising Welfare Foundation Portal",
        tagline: "Full-Stack MERN & Supabase Non-Profit Platform",
        category: "fullstack",
        categoryLabel: "MERN Stack & Supabase",
        stack: ["MongoDB", "Express.js", "React", "Node.js", "Supabase", "Tailwind"],
        image: "rwf.png",
        problem: "Non-profit organization needed a secure, unified platform to publish initiatives, manage volunteer onboarding, and process donor inquiries.",
        solution: "Developed a full-stack MERN portal featuring dynamic backend routes, secure donor request handling, and responsive galleries.",
        architecture: `
<div class="space-y-4 text-xs font-mono">
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-cyan-400 font-bold">1. API Middleware:</span> Express REST endpoints protected with JWT authorization headers.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-emerald-400 font-bold">2. Database Operations:</span> MongoDB BSON queries & Supabase storage buckets.
    </div>
</div>
        `,
        metrics: ["300+ Active Community Users", "100% Uptime on Vercel", "Seamless Volunteer Onboarding"],
        github: "https://github.com/adityar2216v",
        demo: "https://github.com/adityar2216v"
    },
    {
        id: "coders-era",
        title: "Coders Era Community Platform",
        tagline: "Central Technical Student Community & Event Ecosystem",
        category: "fullstack",
        categoryLabel: "Community Platform",
        stack: ["React", "JavaScript", "Node.js", "Tailwind CSS", "Vercel"],
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
        problem: "Student developers lacked a centralized, peer-led platform to coordinate hackathons, share technical resources, and track project mentorship.",
        solution: "Founded and engineered the official platform for Coders Era Community, managing event schedules, resource archives, and tech blogs.",
        architecture: `
<div class="space-y-4 text-xs font-mono">
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-cyan-400 font-bold">1. Modular Frontend:</span> Reusable React component library for event cards & archives.
    </div>
    <div class="p-3 rounded-lg bg-slate-950 border border-slate-800">
        <span class="text-amber-400 font-bold">2. Mentorship Engine:</span> Structured workshop announcements and peer coding schedules.
    </div>
</div>
        `,
        metrics: ["200+ Student Developers Mentored", "10+ Technical Workshops Organized", "Active Peer Network"],
        github: "https://github.com/adityar2216v",
        demo: "https://github.com/adityar2216v"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('projects-grid');
    const filterBtns = document.querySelectorAll('.project-filter-btn');

    if (!grid) return;

    let activeFilter = 'all';

    function renderCards() {
        grid.innerHTML = '';
        const filtered = activeFilter === 'all' 
            ? caseStudiesData 
            : caseStudiesData.filter(item => item.category === activeFilter);

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'dev-card p-6 flex flex-col justify-between group hover:border-cyan-500/50 transition duration-300 w-[310px] sm:w-[380px] lg:w-[calc(33.333%-16px)] flex-shrink-0';
            
            const stackBadges = p.stack.map(tech => 
                `<span class="tech-tag">${tech}</span>`
            ).join('');

            const metricsBadges = p.metrics.map(m => 
                `<span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">${m}</span>`
            ).join('');

            card.innerHTML = `
                <div>
                    <div class="relative h-48 w-full mb-5 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                        <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500 opacity-90 group-hover:opacity-100">
                        <div class="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent opacity-80"></div>
                        <span class="absolute top-3 left-3 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900/90 text-cyan-400 border border-slate-700 backdrop-blur-md">
                            ${p.categoryLabel}
                        </span>
                    </div>

                    <h3 class="text-xl font-bold text-slate-100 mb-1 group-hover:text-cyan-400 transition-colors">${p.title}</h3>
                    <p class="text-xs font-mono text-slate-400 mb-4">${p.tagline}</p>

                    <div class="flex flex-wrap gap-1.5 mb-4">
                        ${stackBadges}
                    </div>

                    <div class="space-y-2.5 text-xs leading-relaxed border-t border-slate-800/80 pt-4 mb-4">
                        <div>
                            <span class="font-mono text-amber-400 font-bold uppercase text-[10px]">Problem:</span>
                            <p class="text-slate-400 mt-0.5">${p.problem}</p>
                        </div>
                        <div>
                            <span class="font-mono text-cyan-400 font-bold uppercase text-[10px]">Solution:</span>
                            <p class="text-slate-300 mt-0.5">${p.solution}</p>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-1.5 mb-4">
                        ${metricsBadges}
                    </div>
                </div>

                <div class="flex items-center justify-between pt-4 border-t border-slate-800">
                    <button onclick="openCaseStudyModal('${p.id}')" class="inline-flex items-center text-xs font-mono text-cyan-400 hover:underline">
                        <i class="fas fa-microchip mr-1.5"></i> Inspect Architecture &rarr;
                    </button>
                    <a href="${p.github}" target="_blank" class="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 transition" title="Source Repository">
                        <i class="fab fa-github"></i>
                    </a>
                </div>
            `;

            grid.appendChild(card);
        });
    }

    const prevBtn = document.getElementById('projects-prev-btn');
    const nextBtn = document.getElementById('projects-next-btn');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            grid.scrollBy({ left: -400, behavior: 'smooth' });
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            grid.scrollBy({ left: 400, behavior: 'smooth' });
        });
    }

    // 60FPS Smooth Continuous Auto-Moving Projects Carousel
    let isHovered = false;
    const scrollSpeed = 0.75; // Smooth pixels per frame

    function smoothAutoScroll() {
        if (!isHovered && grid) {
            grid.scrollLeft += scrollSpeed;
            if (grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 2) {
                grid.scrollLeft = 0; // Infinite loop
            }
        }
        requestAnimationFrame(smoothAutoScroll);
    }

    requestAnimationFrame(smoothAutoScroll);

    if (grid) {
        grid.addEventListener('mouseenter', () => { isHovered = true; });
        grid.addEventListener('mouseleave', () => { isHovered = false; });
        grid.addEventListener('touchstart', () => { isHovered = true; }, { passive: true });
        grid.addEventListener('touchend', () => { isHovered = false; }, { passive: true });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-cyan-500', 'text-slate-950', 'font-bold');
                b.classList.add('bg-slate-800', 'text-slate-300');
            });
            btn.classList.remove('bg-slate-800', 'text-slate-300');
            btn.classList.add('bg-cyan-500', 'text-slate-950', 'font-bold');

            activeFilter = btn.getAttribute('data-filter') || 'all';
            renderCards();
        });
    });

    renderCards();
});

// Modal inspection logic
window.openCaseStudyModal = function(id) {
    const study = caseStudiesData.find(item => item.id === id);
    if (!study) return;

    const modal = document.getElementById('case-study-modal');
    const titleEl = document.getElementById('cs-modal-title');
    const taglineEl = document.getElementById('cs-modal-tagline');
    const bodyEl = document.getElementById('cs-modal-body');

    if (!modal) return;

    if (titleEl) titleEl.textContent = study.title;
    if (taglineEl) taglineEl.textContent = study.tagline;

    if (bodyEl) {
        bodyEl.innerHTML = `
            <div class="space-y-6">
                <div>
                    <h4 class="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">// SYSTEM_OVERVIEW</h4>
                    <p class="text-slate-300 text-sm leading-relaxed">${study.solution}</p>
                </div>

                <div>
                    <h4 class="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">// DETAILED_ARCHITECTURE_FLOW</h4>
                    ${study.architecture}
                </div>

                <div>
                    <h4 class="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">// QUANTITATIVE_IMPACT_METRICS</h4>
                    <ul class="space-y-1.5 font-mono text-xs text-emerald-400 list-disc list-inside">
                        ${study.metrics.map(m => `<li>${m}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

window.closeCaseStudyModal = function() {
    const modal = document.getElementById('case-study-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
};
