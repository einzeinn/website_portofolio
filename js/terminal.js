// ===== TERMINAL.JS =====
// Fake interactive terminal for contact section

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('t-input');
    const body = document.getElementById('terminal-body');
    if (!input || !body) return;

    // Known commands
    const commands = {
        help: () => `Available: whoami | contact | skills | projects | clear | hire`,
        whoami: () => `M. Rifki Haipal (quiiplle) — Creative AI Engineer & Indie Builder, Jakarta ID`,
        contact: () => `EMAIL: quiiplle@gmail.com\nGITHUB: github.com/einzeinn\nCAKE: cake.me/me/quiiplle\nIG: instagram.com/quiiplle\nWA: wa.me/+6285693002734`,
        skills: () => `Python · OpenAI API · Gemini API · YOLOv8 · OpenCV · RAG · LangChain · Ollama · Kotlin · Flutter/Dart · Streamlit · FastAPI`,
        projects: () => `1. AI Vision Assistant — YOLOv8 + Gemini real-time scene analysis\n2. AI PDF Chat — RAG-based offline PDF Q&A\n3. Insomnia Care — Android CBT-I app with AES-256`,
        hire: () => `🟢 OPEN TO WORK (Full Time & Freelance)\n   DM on IG, WA, or drop an email!`,
        clear: () => '__clear__',
    };

    let buffer = '';

    // Capture keystrokes globally when terminal section is visible
    document.addEventListener('keydown', (e) => {
        const section = document.getElementById('contact');
        const rect = section.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) return;

        if (e.key === 'Enter') {
            runCommand(buffer.trim().toLowerCase());
            buffer = '';
            input.textContent = '\u00A0';
        } else if (e.key === 'Backspace') {
            buffer = buffer.slice(0, -1);
            input.textContent = buffer || '\u00A0';
        } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
            buffer += e.key;
            input.textContent = buffer;
        }
    });

    function runCommand(cmd) {
        // Echo user input
        appendLine(`$ ${cmd}`, 'terminal__line');

        if (!cmd) return;

        const fn = commands[cmd];
        if (fn) {
            const result = fn();
            if (result === '__clear__') {
                // keep only the active input line
                const lines = body.querySelectorAll('.terminal__line:not(.terminal__line--active), .terminal__output');
                lines.forEach(l => l.remove());
                return;
            }
            result.split('\n').forEach(line => appendOutput(line));
        } else {
            appendOutput(`command not found: ${cmd} — try 'help'`, 'terminal__output t-warn');
        }

        // ensure active line is last
        const activeLine = body.querySelector('.terminal__line--active');
        if (activeLine) body.appendChild(activeLine);
        body.scrollTop = body.scrollHeight;
    }

    function appendLine(text, cls) {
        const el = document.createElement('div');
        el.className = cls;
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.2s';
        el.innerHTML = `<span class="t-prompt">$</span> <span class="t-cmd">${text.replace(/^\$\s*/, '')}</span>`;
        body.insertBefore(el, body.querySelector('.terminal__line--active'));
        requestAnimationFrame(() => el.style.opacity = '1');
    }

    function appendOutput(text, cls = 'terminal__output') {
        const el = document.createElement('div');
        el.className = cls;
        el.textContent = text;
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.25s 0.05s';
        body.insertBefore(el, body.querySelector('.terminal__line--active'));
        requestAnimationFrame(() => el.style.opacity = '1');
    }

    // Add t-warn style if not in CSS
    const s = document.createElement('style');
    s.textContent = `.t-warn { color: var(--accent-warn); } `;
    document.head.appendChild(s);
});