/**
 * Single-Frame Laptop Experience Inspector
 * Master-Detail IDE Layout for Aditya Raj Srivastava Portfolio
 */

const experienceData = [
    {
        id: "youthtalks",
        role: "Web Developer",
        company: "TheYouthTalks",
        commit: "#c8b9d40",
        branch: "feat/frontend",
        branchClass: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
        period: "June 2026 – December 2026",
        location: "India (Remote)",
        tagline: "Developing modern digital platforms and reusable component UI libraries.",
        highlights: [
            "Built modular UI components with React and JavaScript for content distribution.",
            "Optimized state management and client-side performance across web pages.",
            "Collaborated with cross-functional teams to ship new platform features."
        ],
        metrics: [
            { label: "UI COMPONENTS", value: "15+ Reusable" },
            { label: "RESPONSIVENESS", value: "100% Mobile" },
            { label: "FRAMEWORK", value: "React" }
        ],
        stack: ["React", "JavaScript", "CSS3", "Frontend Architecture"],
        codeSnippet: `export const youthTalksComponent = ({ title, content }) => (
    <article className="glass-card p-4 hover:border-cyan-400">
        <h3>{title}</h3>
        <p>{content}</p>
    </article>
);`
    },
    {
        id: "abhinav",
        role: "Web Developer",
        company: "Abhinav Immigration Services Pvt. Ltd.",
        commit: "#a7f3e12",
        branch: "prod/delivered",
        branchClass: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
        period: "June 2026 – July 2026",
        location: "Nehru Place, New Delhi",
        tagline: "Building scalable web solutions and enterprise business software modules.",
        highlights: [
            "Architected responsive web modules and user interfaces for high-traffic immigration workflows.",
            "Optimized frontend asset loading and bundle chunking, resulting in faster first contentful paint.",
            "Engineered Supabase and PostgreSQL database integrations securing user authentication and data flows."
        ],
        metrics: [
            { label: "PAGE RENDER", value: "35% Faster" },
            { label: "DB INTEGRATION", value: "PostgreSQL" },
            { label: "STACK", value: "TypeScript & Python" }
        ],
        stack: ["TypeScript", "Python", "Flask", "Supabase", "PostgreSQL", "Tailwind CSS"],
        codeSnippet: `const abhinavDevStack = {
    frontend: "TypeScript + Tailwind CSS v4",
    backend: "Python / Flask REST APIs",
    database: "PostgreSQL + Supabase Auth",
    status: "PROD_DEPLOYED"
};`
    },
    {
        id: "codealpha",
        role: "Full Stack Intern",
        company: "CodeAlpha",
        commit: "#f1e2d3c",
        branch: "internship/fullstack",
        branchClass: "text-amber-400 border-amber-500/30 bg-amber-500/10",
        period: "May 2026 – June 2026",
        location: "India (Remote)",
        tagline: "End-to-end full stack web application development and API integration.",
        highlights: [
            "Engineered full-stack features with frontend UI consuming backend REST API endpoints.",
            "Implemented form validation, security controls, and clean database schema interactions."
        ],
        metrics: [
            { label: "ROLE", value: "Full Stack" },
            { label: "APIs", value: "REST Integration" },
            { label: "STATUS", value: "Completed" }
        ],
        stack: ["Full Stack", "REST Integration", "JavaScript", "Node.js"],
        codeSnippet: `async function submitFormData(payload) {
    const res = await fetch('/api/v1/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return res.json();
}`
    },
    {
        id: "codec",
        role: "Artificial Intelligence Intern",
        company: "Codec Technologies India",
        commit: "#b9a8c7f",
        branch: "internship/ai",
        branchClass: "text-violet-400 border-violet-500/30 bg-violet-500/10",
        period: "May 2026 – June 2026",
        location: "India (Remote)",
        tagline: "Practical AI model workflows and automated data processing pipelines.",
        highlights: [
            "Built Python AI scripts for dataset preprocessing, model evaluation, and inference validation.",
            "Worked on practical AI applications integrating ML logic into developer tools."
        ],
        metrics: [
            { label: "AI PIPELINES", value: "Python ML" },
            { label: "DOMAIN", value: "Applied AI" },
            { label: "STATUS", value: "Completed" }
        ],
        stack: ["Artificial Intelligence", "Python", "Machine Learning", "Data Processing"],
        codeSnippet: `def run_ai_inference(input_tensor):
    preprocessed = normalize_matrix(input_tensor)
    prediction = model.predict(preprocessed)
    return {"status": "SUCCESS", "confidence": float(prediction.max())}`
    },
    {
        id: "arena",
        role: "Development & Python Intern",
        company: "Developers Arena",
        commit: "#e8d7c6b",
        branch: "feat/soa-backends",
        branchClass: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
        period: "Aug 2025 – Nov 2025",
        location: "India (Remote)",
        tagline: "Service-Oriented Architecture (SOA) backends & LLM pipeline integrations.",
        highlights: [
            "Architected 3+ modular Python backend services using OOP & Service-Oriented Architecture (SOA).",
            "Integrated LLM-based reasoning pipelines, reducing downstream logic defects by 30%.",
            "Engineered 5+ production REST APIs consumed by React applications.",
            "Improved API reliability by 30% through bottleneck resolution & automated 4 data workflows."
        ],
        metrics: [
            { label: "DEFECT REDUCTION", value: "30% Lower" },
            { label: "API RELIABILITY", value: "30% Higher" },
            { label: "REST ENDPOINTS", value: "5+ Built" }
        ],
        stack: ["Python", "Flask", "REST APIs", "LLMs", "SOA Architecture"],
        codeSnippet: `class SOABackendService:
    def __init__(self, config):
        self.llm_pipeline = LLMReasoningEngine(config.model)
        
    def process_payload(self, data):
        cleaned = self.sanitize(data)
        return self.llm_pipeline.evaluate(cleaned)`
    },
    {
        id: "codersera",
        role: "Founder & President",
        company: "Coders Era Community",
        commit: "#d5c4b3a",
        branch: "community/founder",
        branchClass: "text-violet-400 border-violet-500/30 bg-violet-500/10",
        period: "2025 – Present",
        location: "NIET Campus",
        tagline: "Student developer leadership, peer programming workshops & tech bootcamps.",
        highlights: [
            "Founded & scaled a technical student community promoting open-source and coding discipline.",
            "Mentored 200+ student developers across algorithm bootcamps, workshops, and hackathons.",
            "Organized technical speaker sessions on Web Development, AI, and competitive programming."
        ],
        metrics: [
            { label: "STUDENTS MENTORED", value: "200+ Mentored" },
            { label: "COMMUNITY ROLE", value: "Founder & Pres." },
            { label: "IMPACT", value: "Hackathons" }
        ],
        stack: ["Community Leadership", "Technical Mentorship", "Peer Code Reviews", "Public Speaking"],
        codeSnippet: `const communityMission = {
    name: "Coders Era",
    members: "200+ Mentored Students",
    goal: "Democratizing Production Software Engineering"
};`
    },
    {
        id: "niet",
        role: "B.Tech CSE (AI) Student",
        company: "Noida Institute of Engineering & Technology",
        commit: "#a1b2c3d",
        branch: "education/btech",
        branchClass: "text-slate-400 border-slate-700 bg-slate-800",
        period: "2024 – 2028",
        location: "Greater Noida, UP",
        tagline: "Undergraduate Computer Science & Engineering with Artificial Intelligence specialization.",
        highlights: [
            "Rigorous coursework in Data Structures, Algorithms, DBMS, OOP, and Computer Networks.",
            "Maintaining strong academic discipline while building production software and AI projects."
        ],
        metrics: [
            { label: "DEGREE", value: "B.Tech CSE (AI)" },
            { label: "LEETCODE", value: "221+ Solved" },
            { label: "YEARS", value: "2024 – 2028" }
        ],
        stack: ["C", "Python", "Data Structures", "Algorithms", "DBMS", "OOP"],
        codeSnippet: `struct Student {
    char name[50];
    char major[50];
    int leetcode_solved;
};
struct Student aditya = {"Aditya Raj Srivastava", "CSE (AI)", 221};`
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const commitList = document.getElementById('exp-commit-list');
    const specInspector = document.getElementById('exp-spec-inspector');
    if (!commitList || !specInspector) return;

    let activeId = experienceData[0].id;

    function renderCommitList() {
        commitList.innerHTML = '';
        experienceData.forEach(item => {
            const isSelected = item.id === activeId;
            const btn = document.createElement('button');
            btn.className = `w-full text-left p-3 rounded-xl transition duration-300 font-mono flex items-center justify-between group border ${
                isSelected 
                    ? 'bg-slate-800/90 border-cyan-500/50 shadow-lg shadow-cyan-500/10' 
                    : 'bg-slate-900/50 border-slate-800/80 hover:bg-slate-800/40 hover:border-slate-700'
            }`;

            btn.innerHTML = `
                <div class="flex items-center space-x-3 overflow-hidden">
                    <span class="w-2 h-2 rounded-full flex-shrink-0 ${isSelected ? 'bg-cyan-400 animate-ping' : 'bg-slate-600'}"></span>
                    <div class="truncate">
                        <div class="flex items-center space-x-2">
                            <span class="text-[10px] ${isSelected ? 'text-cyan-400 font-bold' : 'text-slate-500'}">${item.commit}</span>
                            <span class="text-slate-200 text-xs font-bold truncate">${item.role}</span>
                        </div>
                        <span class="text-[11px] text-slate-400 block truncate">${item.company}</span>
                    </div>
                </div>
                <span class="text-[9px] px-2 py-0.5 rounded border flex-shrink-0 ml-2 ${item.branchClass}">
                    ${item.branch.split('/')[0]}
                </span>
            `;

            btn.addEventListener('click', () => {
                activeId = item.id;
                renderCommitList();
                renderInspector();
            });

            commitList.appendChild(btn);
        });
    }

    function renderInspector() {
        const data = experienceData.find(x => x.id === activeId) || experienceData[0];
        
        const stackTags = data.stack.map(t => 
            `<span class="tech-tag text-[10px]">${t}</span>`
        ).join('');

        const metricsGrid = data.metrics.map(m => `
            <div class="p-3 rounded-xl bg-slate-950 border border-slate-800/80 font-mono">
                <div class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">${m.label}</div>
                <div class="text-sm font-extrabold text-cyan-400 mt-0.5">${m.value}</div>
            </div>
        `).join('');

        const highlightsList = data.highlights.map(h => `
            <li class="flex items-start space-x-2 text-xs text-slate-300">
                <i class="fas fa-terminal text-cyan-400 text-[10px] mt-1 flex-shrink-0"></i>
                <span>${h}</span>
            </li>
        `).join('');

        specInspector.innerHTML = `
            <div class="animate-fade-in space-y-4">
                <!-- Top IDE Tab Header -->
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800 font-mono text-xs">
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-file-code text-cyan-400"></i>
                        <span class="text-slate-200 font-bold">${data.id}_spec.ts</span>
                        <span class="text-[10px] px-2 py-0.5 rounded border ${data.branchClass}">${data.branch}</span>
                    </div>
                    <span class="text-slate-500 text-[11px]">${data.period}</span>
                </div>

                <!-- Main Role Header -->
                <div>
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <h3 class="text-xl font-bold text-slate-100">${data.company}</h3>
                        <span class="text-xs font-mono text-slate-400"><i class="fas fa-map-marker-alt text-rose-400 mr-1"></i>${data.location}</span>
                    </div>
                    <div class="text-sm font-mono text-cyan-400 font-bold mt-0.5">${data.role}</div>
                    <p class="text-xs text-slate-300 mt-1 italic font-light">${data.tagline}</p>
                </div>

                <!-- Key Achievements List -->
                <div class="space-y-2">
                    <div class="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest">// ENGINEERING_DELIVERABLES</div>
                    <ul class="space-y-1.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                        ${highlightsList}
                    </ul>
                </div>

                <!-- Metrics Grid -->
                <div class="grid grid-cols-3 gap-3">
                    ${metricsGrid}
                </div>

                <!-- Tech Stack Badges -->
                <div>
                    <div class="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest mb-1.5">// TECH_STACK</div>
                    <div class="flex flex-wrap gap-1.5">
                        ${stackTags}
                    </div>
                </div>

                <!-- Code Snippet -->
                <div class="p-3 rounded-xl bg-slate-950 border border-slate-800/90 font-mono text-[11px] text-slate-300 overflow-x-auto relative group">
                    <div class="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                        <span>// ARCHITECTURE_MANIFEST</span>
                        <button class="copy-trigger text-slate-500 hover:text-cyan-400 transition flex items-center gap-1" data-copy="${data.codeSnippet.replace(/"/g, '&quot;')}">
                            <i class="fas fa-copy text-[10px]"></i>
                            <span>Copy</span>
                        </button>
                    </div>
                    <pre class="text-cyan-300"><code>${data.codeSnippet}</code></pre>
                </div>
            </div>
        `;
    }

    renderCommitList();
    renderInspector();
});
