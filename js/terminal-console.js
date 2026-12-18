/**
 * Interactive Developer Terminal Engine v5.2
 * Customized for Aditya Raj Srivastava Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    const terminalOutput = document.getElementById('terminal-output');
    const terminalForm = document.getElementById('terminal-form');
    const terminalInput = document.getElementById('terminal-input');
    const cmdButtons = document.querySelectorAll('.cmd-btn');

    if (!terminalForm || !terminalInput || !terminalOutput) return;

    const commandHistory = [];
    let historyIndex = -1;

    const validCommandsList = [
        'help', 'whoami', 'skills', 'projects', 'ai', 
        'system-design', 'stats', 'experience', 'contact', 
        'matrix', 'sudo hire', 'clear'
    ];

    const commands = {
        'help': `
<span class="text-cyan-400 font-bold">AVAILABLE SYSTEM COMMANDS:</span>
  <span class="text-emerald-400 font-bold">whoami</span>       - Executive profile & core engineering philosophy
  <span class="text-emerald-400 font-bold">skills</span>       - Full Stack, AI & Systems skill breakdown
  <span class="text-emerald-400 font-bold">projects</span>     - Production products & case studies overview
  <span class="text-emerald-400 font-bold">ai</span>           - Applied AI, Vision (MediaPipe) & LLM architectures
  <span class="text-emerald-400 font-bold">system-design</span>- PostgreSQL schemas, microservices & caching specs
  <span class="text-emerald-400 font-bold">stats</span>        - Live LeetCode, GitHub & Codolio telemetry metrics
  <span class="text-emerald-400 font-bold">experience</span>   - Internships, engineering roles & leadership history
  <span class="text-emerald-400 font-bold">contact</span>      - Instant communication channels & location
  <span class="text-emerald-400 font-bold">matrix</span>       - Toggle Cybernetic Digital Rain background mode
  <span class="text-emerald-400 font-bold">sudo hire</span>    - Fast-track recruiter briefing & direct outreach
  <span class="text-emerald-400 font-bold">clear</span>        - Clear the terminal screen
`,
        'whoami': `
<span class="text-cyan-400 font-bold">[USER IDENTITY PROTOCOL]</span>
Name: <span class="text-slate-100 font-bold">Aditya Raj Srivastava</span>
Role: <span class="text-cyan-300">Full Stack Software Engineer | AI Engineer | Database Architect</span>
Education: <span class="text-slate-300">B.Tech CSE (AI) @ NIET Greater Noida (2024–2028)</span>
Leadership: <span class="text-amber-400">Founder & President of Coders Era Community (200+ Developers)</span>
Motto: <span class="text-emerald-400 font-semibold">"I build products. Not projects."</span>
`,
        'skills': `
<span class="text-cyan-400 font-bold">[ENGINEERING SKILL MATRIX]</span>
<span class="text-amber-400">Frontend Architecture:</span> React, Next.js 15, TypeScript, Tailwind CSS v4, HTML5/CSS3
<span class="text-emerald-400">Backend & Systems:</span> Node.js, Express, Python (Flask/FastAPI), REST APIs, WebSockets
<span class="text-violet-400">AI & Computer Vision:</span> OpenCV, MediaPipe, Speech Processing, PyTorch, LLM Prompt Engineering, RAG
<span class="text-cyan-400">Databases & Cloud:</span> PostgreSQL, Supabase, MySQL, MongoDB, Vercel Edge, Docker Basics
<span class="text-rose-400">Problem Solving:</span> Data Structures & Algorithms, System Design, OOP & SOA Patterns
`,
        'projects': `
<span class="text-cyan-400 font-bold">[FEATURED PRODUCTS & CASE STUDIES]</span>
1. <span class="text-emerald-400 font-bold">FinTech AI Invoice Processor</span> - Next.js 15, Python, Tesseract OCR [85% time reduction]
2. <span class="text-violet-400 font-bold">Jarvis AI Voice Assistant</span> - Neural speech recognition, OpenCV & OS API controls
3. <span class="text-cyan-400 font-bold">Real-time Face Tracking</span> - 60 FPS sub-15ms MediaPipe & OpenCV landmark detection
4. <span class="text-amber-400 font-bold">Tw33t Social Engine</span> - Micro-blogging platform with zero layout shift
5. <span class="text-rose-400 font-bold">Rising Welfare Portal</span> - Full-stack MERN & Supabase non-profit portal
6. <span class="text-cyan-300 font-bold">Coders Era Platform</span> - Tech portal serving 200+ student developers
`,
        'ai': `
<span class="text-violet-400 font-bold">[APPLIED AI & COMPUTER VISION ENGINE]</span>
• <span class="text-slate-200">Vision Pipelines:</span> OpenCV matrix optimizations & MediaPipe landmark graphs.
• <span class="text-slate-200">Voice Intelligence:</span> Custom PyTorch & SpeechRecognition intent parsing.
• <span class="text-slate-200">LLMs & RAG:</span> Context window management, embeddings, structured JSON schemas.
`,
        'system-design': `
<span class="text-cyan-400 font-bold">[SYSTEM ARCHITECTURE & DATABASE SPECIFICATIONS]</span>
• <span class="text-slate-200">PostgreSQL / Supabase:</span> B-tree indexing, 3NF normalization, optimized query execution.
• <span class="text-slate-200">Security & Auth:</span> JWT token rotators, Role-Based Access Control (RBAC).
• <span class="text-slate-200">Services:</span> Service-Oriented Architecture (SOA) & modular REST API design.
`,
        'stats': `
<span class="text-amber-400 font-bold">[TELEMETRY SNAPSHOT]</span>
• <span class="text-slate-200">LeetCode Solved:</span> <span class="text-amber-400 font-bold">221+</span> (61 Easy, 123 Medium, 37 Hard) | Top 25% Rank
• <span class="text-slate-200">Codolio Rating:</span> <span class="text-violet-400 font-bold">1580</span> (Top 12% Percentile)
• <span class="text-slate-200">GitHub Repositories:</span> <span class="text-cyan-400 font-bold">21+ Public Repos</span>
• <span class="text-slate-200">Internships Completed:</span> <span class="text-emerald-400 font-bold">4+ Engineering Internships</span>
`,
        'experience': `
<span class="text-emerald-400 font-bold">[ENGINEERING EXPERIENCE TIMELINE]</span>
• <span class="text-slate-100 font-bold">TheYouthTalks</span> - Web Developer (June 2026 – December 2026)
• <span class="text-slate-100 font-bold">Abhinav Immigration Services</span> - Web Developer (June 2026 – July 2026)
• <span class="text-slate-100 font-bold">CodeAlpha</span> - Full Stack Intern (May 2026 – June 2026)
• <span class="text-slate-100 font-bold">Codec Technologies</span> - Artificial Intelligence Intern (May 2026 – June 2026)
• <span class="text-slate-100 font-bold">Developers Arena</span> - Development & Python Intern (July 2025 – Nov 2025)
• <span class="text-slate-100 font-bold">YHills</span> - Full Stack & Web Dev Intern (2024 – 2025)
`,
        'contact': `
<span class="text-cyan-400 font-bold">[DIRECT DISPATCH CHANNELS]</span>
Email: <span class="text-cyan-300">srivastavaadityaraj751@gmail.com</span>
Phone: <span class="text-emerald-400">+91 9170806003</span>
Location: <span class="text-amber-400">Greater Noida, Uttar Pradesh, India 🇮🇳</span>
GitHub: <span class="text-slate-300">github.com/adityar2216v</span>
LinkedIn: <span class="text-slate-300">linkedin.com/in/aditya-raj-srivastava-401b75328</span>
`,
        'matrix': `
<span class="text-emerald-400 font-bold">[CYBERNETIC MATRIX MODE]</span>
Toggled Cybernetic Matrix Digital Rain background mode on Hero Canvas!
Type <span class="text-cyan-400 font-bold">matrix</span> again to restore default particle particle grid.
`,
        'sudo hire': `
<span class="text-emerald-400 font-bold">🚀 RECRUITER FAST-TRACK ACTIVATED:</span>
Aditya is actively seeking Full-Time & Internship roles in Full-Stack Software Engineering, AI Engineering, and Product Development.
<span class="text-cyan-400 font-bold">Why Hire Aditya?</span>
1. High-speed delivery: Built & launched 6+ production apps and 4+ internships.
2. Algorithmic rigor: 221+ LeetCode problems solved with 60% Med/Hard ratio.
3. Proven ownership: Founder of Coders Era technical community (200+ members).

<span class="text-amber-400">Dispatching contact form focus...</span>
`
    };

    function printOutput(htmlContent) {
        const line = document.createElement('div');
        line.className = 'mb-3 font-mono text-xs leading-relaxed animate-fade-in';
        line.innerHTML = htmlContent;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    function executeCommand(inputCmd) {
        const cleanCmd = inputCmd.trim().toLowerCase();
        
        // Print user input prompt
        printOutput(`<span class="terminal-prompt">aditya@workbench:~$</span> <span class="text-cyan-300 font-bold">${inputCmd}</span>`);

        if (cleanCmd === '') return;

        commandHistory.push(inputCmd);
        historyIndex = commandHistory.length;

        if (cleanCmd === 'clear') {
            terminalOutput.innerHTML = '';
            printOutput(`<span class="text-slate-500">Terminal buffer cleared. Type <span class="text-cyan-400">help</span> for commands.</span>`);
            return;
        }

        if (cleanCmd === 'matrix') {
            printOutput(commands['matrix']);
            window.dispatchEvent(new CustomEvent('toggle-matrix-rain'));
            return;
        }

        if (cleanCmd === 'sudo hire') {
            printOutput(commands['sudo hire']);
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                if (window.lenis) {
                    window.lenis.scrollTo(contactSection, { offset: -60, duration: 1.2 });
                } else {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
            return;
        }

        if (commands[cleanCmd]) {
            printOutput(commands[cleanCmd]);
        } else {
            printOutput(`<span class="text-rose-400">command not found: '${inputCmd}'</span>. Type <span class="text-cyan-400 font-bold">help</span> to view all valid commands.`);
        }
    }

    terminalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = terminalInput.value;
        executeCommand(value);
        terminalInput.value = '';
    });

    // Terminal Navigation & Autocompletion (Tab / Up / Down)
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const val = terminalInput.value.trim().toLowerCase();
            if (!val) return;
            const matches = validCommandsList.filter(c => c.startsWith(val));
            if (matches.length === 1) {
                terminalInput.value = matches[0];
            } else if (matches.length > 1) {
                printOutput(`<span class="text-slate-500">Possible completions: ${matches.join(', ')}</span>`);
            }
        } else if (e.key === 'ArrowUp') {
            if (historyIndex > 0) {
                historyIndex--;
                terminalInput.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                terminalInput.value = '';
            }
        }
    });

    // Quick Command Chip Clicks
    cmdButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            if (cmd) {
                executeCommand(cmd);
            }
        });
    });
});
