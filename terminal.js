/* =================================================
   PranavOS Terminal Engine v2.0 — Hyper-Grade
   ================================================= */
(function () {
  'use strict';

  /* ---- DOM References ---- */
  const body     = document.getElementById('terminalBody');
  const canvas   = document.getElementById('matrixCanvas');
  const sbCmd    = document.getElementById('sbCmdCount');
  const sbUp     = document.getElementById('sbUptime');
  const dotClose = document.getElementById('dotClose');

  /* ---- State ---- */
  let inputActive    = false;
  let commandHistory = [];
  let historyIndex   = -1;
  let commandCount   = 0;
  let bootTime       = Date.now();
  let matrixRunning  = false;
  let matrixRaf      = null;
  let currentDir     = '~';

  /* ---- Constants ---- */
  const TYPEWRITER_SPEED = 12;   // ms per char for typewriter lines
  const BOOT_LINE_DELAY  = 45;

  /* ---- ASCII Art (Isometric-style) ---- */
  const ASCII_ART = [
    '██████╗ ██████╗  █████╗ ███╗   ██╗ █████╗ ██╗   ██╗',
    '██╔══██╗██╔══██╗██╔══██╗████╗  ██║██╔══██╗██║   ██║',
    '██████╔╝██████╔╝███████║██╔██╗ ██║███████║██║   ██║',
    '██╔═══╝ ██╔══██╗██╔══██║██║╚██╗██║██╔══██║╚██╗ ██╔╝',
    '██║     ██║  ██║██║  ██║██║ ╚████║██║  ██║ ╚████╔╝ ',
    '╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝  ╚═══╝ ',
  ];

  const NEOFETCH_LOGO = [
    '        ███████       ',
    '      ███████████     ',
    '    ████       ████   ',
    '   ████  █████  ████  ',
    '  ████  ███████  ████ ',
    '  ████  ███████  ████ ',
    '  ████  ███████  ████ ',
    '   ████  █████  ████  ',
    '    ████       ████   ',
    '      ███████████     ',
    '        ███████       ',
  ];

  /* ---- Virtual File System ---- */
  const FS = {
    '~': {
      type: 'dir',
      children: {
        'portfolio': { type: 'dir', children: {
          'projects': { type: 'dir', children: {
            'karyos.md': { type: 'file', content: '# KaryOS\nPersonal Linux distro built from scratch.\nArchitecture: Custom kernel modules + Hyprland WM\nFeatures: 100ms boot, Nix packages, Wayland-native' },
            'architrust.md': { type: 'file', content: '# ArchiTrust\nAI-powered architectural review system.\nStack: Python, GPT-4, Vector DB, FastAPI\nAnalyzes building plans for safety compliance' },
            'astroguard.md': { type: 'file', content: '# AstroGuard\nNEO tracking & impact prediction system.\nStack: TensorFlow, NASA API, Three.js\nReal-time orbital visualization dashboard' },
            'neuralmesh.md': { type: 'file', content: '# NeuralMesh\nDistributed AI inference network.\nStack: Rust, gRPC, ONNX Runtime, Kubernetes\n10ms P99 latency at 100K QPS' },
          }},
          'resume.txt': { type: 'file', content: 'Sai Pranav Amirisetti\n═══════════════════════\nB.Tech CSE (AI & ML) • Amrita Vishwa Vidyapeetham\nKey Skills: AI/ML, Full-Stack, Systems Programming, Cloud\nExperience: 3 years building production AI systems\nEmail: saipranav.ami@gmail.com' },
          'about.txt': { type: 'file', content: 'AI engineer and full-stack developer who loves building\nthings that live at the intersection of intelligence and design.\nCurrently pursuing B.Tech in CSE (AI & ML).\nPassionate about systems programming, neural architectures,\nand crafting interfaces that feel like magic.' },
          '.gitconfig': { type: 'file', content: '[user]\n  name = Sai Pranav\n  email = saipranav.ami@gmail.com\n[core]\n  editor = nvim\n  pager = delta' },
        }},
        '.zshrc': { type: 'file', content: '# PranavOS Shell Config\nexport EDITOR="nvim"\nexport PATH="$HOME/.local/bin:$PATH"\neval "$(starship init zsh)"\nalias ll="ls -la"\nalias gs="git status"' },
      }
    }
  };

  /* ---- Command Descriptions (for help + tab complete) ---- */
  const CMD_META = {
    help:         { icon: '?',  hint: 'Show commands',        desc: 'Display all available commands' },
    about:        { icon: '👤', hint: 'Who am I',             desc: 'About Sai Pranav' },
    whoami:       { icon: '→',  hint: 'Quick intro',          desc: 'Quick one-line intro' },
    skills:       { icon: '⚡', hint: 'Technical skills',     desc: 'Categorized skill showcase' },
    projects:     { icon: '📦', hint: 'Featured projects',    desc: 'Browse featured projects' },
    experience:   { icon: '💼', hint: 'Work timeline',        desc: 'Professional experience' },
    education:    { icon: '🎓', hint: 'Academics',            desc: 'Education & coursework' },
    contact:      { icon: '✉',  hint: 'Get in touch',         desc: 'Contact information & links' },
    neofetch:     { icon: '🖥', hint: 'System info',          desc: 'Display system information' },
    open:         { icon: '🔗', hint: 'Open project details', desc: 'open <project> — detailed view' },
    ls:           { icon: '📁', hint: 'List files',           desc: 'List directory contents' },
    cd:           { icon: '→',  hint: 'Change directory',     desc: 'cd <path> — navigate filesystem' },
    pwd:          { icon: '📍', hint: 'Print working dir',    desc: 'Print current directory' },
    cat:          { icon: '📄', hint: 'View file',            desc: 'cat <file> — display file contents' },
    tree:         { icon: '🌳', hint: 'Directory tree',       desc: 'Show filesystem as tree' },
    clear:        { icon: '🧹', hint: 'Clear terminal',       desc: 'Clear terminal output' },
    date:         { icon: '📅', hint: 'Current date',         desc: 'Display current date & time' },
    uptime:       { icon: '⏱',  hint: 'Session uptime',       desc: 'Time since terminal started' },
    history:      { icon: '📜', hint: 'Command history',      desc: 'Show command history' },
    echo:         { icon: '💬', hint: 'Print text',           desc: 'echo <text> — print to terminal' },
    theme:        { icon: '🎨', hint: 'Change theme',         desc: 'theme <name> — switch color scheme' },
    matrix:       { icon: '🟢', hint: 'Matrix rain',          desc: 'Toggle matrix rain easter egg' },
    weather:      { icon: '☀',  hint: 'Weather report',       desc: 'Current weather (simulated)' },
    sudo:         { icon: '🔒', hint: 'Superuser',            desc: 'Nice try ;)' },
    architecture: { icon: '🏗', hint: 'System design',        desc: 'ASCII architecture diagram' },
    welcome:      { icon: '🚀', hint: 'Replay boot',         desc: 'Replay the boot sequence' },
    gui:          { icon: '🖼', hint: 'Back to GUI',          desc: 'Return to portfolio desktop' },
  };

  const ALL_COMMANDS = Object.keys(CMD_META);

  /* ---- Available themes ---- */
  const THEMES = {
    'ayu-dark': {
      '--t-bg': '#0a0e14', '--t-bg-deep': '#01060e', '--t-surface': '#0f131a',
      '--t-text': '#b3b1ad', '--t-blue': '#59c2ff', '--t-green': '#aad94c',
      '--t-red': '#f07178', '--t-yellow': '#ffb454', '--t-magenta': '#d2a6ff',
      '--t-cyan': '#95e6cb', '--t-orange': '#ff8f40',
    },
    'tokyo-night': {
      '--t-bg': '#1a1b26', '--t-bg-deep': '#13141c', '--t-surface': '#1e1f2e',
      '--t-text': '#c0caf5', '--t-blue': '#7aa2f7', '--t-green': '#9ece6a',
      '--t-red': '#f7768e', '--t-yellow': '#e0af68', '--t-magenta': '#bb9af7',
      '--t-cyan': '#7dcfff', '--t-orange': '#ff9e64',
    },
    'dracula': {
      '--t-bg': '#282a36', '--t-bg-deep': '#1e1f29', '--t-surface': '#313348',
      '--t-text': '#f8f8f2', '--t-blue': '#8be9fd', '--t-green': '#50fa7b',
      '--t-red': '#ff5555', '--t-yellow': '#f1fa8c', '--t-magenta': '#ff79c6',
      '--t-cyan': '#8be9fd', '--t-orange': '#ffb86c',
    },
    'monokai': {
      '--t-bg': '#272822', '--t-bg-deep': '#1e1f1c', '--t-surface': '#3e3d32',
      '--t-text': '#f8f8f2', '--t-blue': '#66d9ef', '--t-green': '#a6e22e',
      '--t-red': '#f92672', '--t-yellow': '#e6db74', '--t-magenta': '#ae81ff',
      '--t-cyan': '#66d9ef', '--t-orange': '#fd971f',
    },
    'nord': {
      '--t-bg': '#2e3440', '--t-bg-deep': '#242933', '--t-surface': '#3b4252',
      '--t-text': '#d8dee9', '--t-blue': '#88c0d0', '--t-green': '#a3be8c',
      '--t-red': '#bf616a', '--t-yellow': '#ebcb8b', '--t-magenta': '#b48ead',
      '--t-cyan': '#8fbcbb', '--t-orange': '#d08770',
    },
    'solarized': {
      '--t-bg': '#002b36', '--t-bg-deep': '#001f27', '--t-surface': '#073642',
      '--t-text': '#839496', '--t-blue': '#268bd2', '--t-green': '#859900',
      '--t-red': '#dc322f', '--t-yellow': '#b58900', '--t-magenta': '#d33682',
      '--t-cyan': '#2aa198', '--t-orange': '#cb4b16',
    },
    'catppuccin': {
      '--t-bg': '#1e1e2e', '--t-bg-deep': '#181825', '--t-surface': '#313244',
      '--t-text': '#cdd6f4', '--t-blue': '#89b4fa', '--t-green': '#a6e3a1',
      '--t-red': '#f38ba8', '--t-yellow': '#f9e2af', '--t-magenta': '#cba6f7',
      '--t-cyan': '#94e2d5', '--t-orange': '#fab387',
    },
  };

  /* ---- Project Details ---- */
  const PROJECT_DETAILS = {
    karyos: {
      name: 'KaryOS',
      tagline: 'Custom Linux distribution built from the kernel up',
      tech: ['Linux Kernel', 'Hyprland', 'Nix', 'Wayland', 'Systemd', 'Rust'],
      features: [
        'Custom kernel config with <100ms boot time',
        'Hyprland compositor with GPU-accelerated animations',
        'Nix-based reproducible package management',
        'Declarative system configuration',
        'Custom Wayland bar with IPC protocol',
        'Auto-tiling with workspace persistence',
      ],
      color: 'cyan',
    },
    architrust: {
      name: 'ArchiTrust',
      tagline: 'AI-powered architectural safety review system',
      tech: ['Python', 'GPT-4', 'FAISS', 'FastAPI', 'React', 'PostgreSQL'],
      features: [
        'Automated building plan analysis using vision AI',
        'Safety compliance checking against building codes',
        'Vector similarity search across regulation database',
        'Real-time collaboration for review teams',
        'PDF/DXF blueprint parsing pipeline',
        'Custom fine-tuned model for structural elements',
      ],
      color: 'yellow',
    },
    astroguard: {
      name: 'AstroGuard',
      tagline: 'Near-Earth Object tracking & impact prediction',
      tech: ['TensorFlow', 'Three.js', 'NASA API', 'Python', 'WebGL', 'Redis'],
      features: [
        'Real-time NEO orbit visualization in 3D',
        'Impact probability prediction using LSTM networks',
        'Integration with NASA JPL Horizons system',
        'Automated alert system for high-risk objects',
        'Historical impact data analysis dashboard',
        'WebGL-powered interactive solar system view',
      ],
      color: 'orange',
    },
    neuralmesh: {
      name: 'NeuralMesh',
      tagline: 'Distributed AI inference at the edge',
      tech: ['Rust', 'gRPC', 'ONNX', 'Kubernetes', 'Prometheus', 'Tokio'],
      features: [
        'P99 latency under 10ms at 100K QPS',
        'Dynamic model sharding across nodes',
        'Zero-downtime model hot-swapping',
        'Auto-scaling based on inference load',
        'Built-in A/B testing for model versions',
        'gRPC streaming for batch predictions',
      ],
      color: 'magenta',
    },
  };

  /* =============================================
     COMMAND REGISTRY
     ============================================= */
  const COMMANDS = {};

  /* ---- help ---- */
  COMMANDS.help = () => {
    const lines = [
      { html: '<span class="c-bold c-blue">╭─ Available Commands ───────────────────╮</span>' },
      { html: '<span class="c-dim">│</span>' },
    ];
    const categories = {
      'About Me':     ['about', 'whoami', 'skills', 'experience', 'education', 'contact'],
      'Projects':     ['projects', 'open', 'architecture'],
      'Filesystem':   ['ls', 'cd', 'pwd', 'cat', 'tree'],
      'System':       ['neofetch', 'date', 'uptime', 'history', 'echo'],
      'Fun & Extras': ['theme', 'matrix', 'weather', 'sudo', 'welcome', 'gui'],
      'Terminal':     ['clear', 'help'],
    };
    for (const [cat, cmds] of Object.entries(categories)) {
      lines.push({ html: `<span class="c-dim">│</span>  <span class="c-yellow c-bold">${cat}</span>` });
      cmds.forEach(c => {
        const m = CMD_META[c] || {};
        lines.push({ html: `<span class="c-dim">│</span>    <span class="c-green">${c.padEnd(14)}</span> <span class="c-dim">${m.desc || ''}</span>` });
      });
      lines.push({ html: '<span class="c-dim">│</span>' });
    }
    lines.push({ html: '<span class="c-dim">│</span>  <span class="c-dim">Tab</span> to auto-complete · <span class="c-dim">↑↓</span> history · <span class="c-dim">Ctrl+L</span> clear · <span class="c-dim">Ctrl+C</span> cancel' });
    lines.push({ html: '<span class="c-bold c-blue">╰────────────────────────────────────────╯</span>' });
    return lines;
  };

  /* ---- whoami ---- */
  COMMANDS.whoami = () => [
    { html: '<span class="c-green c-bold">Sai Pranav Amirisetti</span> <span class="c-dim">—</span> <span class="c-cyan">AI Engineer & Full-Stack Developer</span>' },
  ];

  /* ---- about ---- */
  COMMANDS.about = () => [
    { cls: 'blank' },
    { html: '<span class="c-bold c-blue">┌─ About Me ─────────────────────────────┐</span>' },
    { html: '<span class="c-dim">│</span>' },
    { html: '<span class="c-dim">│</span>  AI engineer and full-stack developer who builds' },
    { html: '<span class="c-dim">│</span>  at the intersection of <span class="c-magenta">intelligence</span> and <span class="c-cyan">design</span>.' },
    { html: '<span class="c-dim">│</span>' },
    { html: '<span class="c-dim">│</span>  Currently pursuing <span class="c-yellow">B.Tech in CSE (AI & ML)</span>' },
    { html: '<span class="c-dim">│</span>  at Amrita Vishwa Vidyapeetham.' },
    { html: '<span class="c-dim">│</span>' },
    { html: '<span class="c-dim">│</span>  Passionate about <span class="c-green">systems programming</span>,' },
    { html: '<span class="c-dim">│</span>  <span class="c-orange">neural architectures</span>, and crafting interfaces' },
    { html: '<span class="c-dim">│</span>  that feel like magic.' },
    { html: '<span class="c-dim">│</span>' },
    { html: '<span class="c-dim">│</span>  <span class="c-dim">Philosophy:</span> <span class="c-italic c-cyan">"Ship fast, learn faster, build forever."</span>' },
    { html: '<span class="c-dim">│</span>' },
    { html: '<span class="c-bold c-blue">└─────────────────────────────────────────┘</span>' },
    { cls: 'blank' },
  ];

  /* ---- skills ---- */
  COMMANDS.skills = () => {
    const categories = [
      { name: 'AI & Machine Learning', color: 'magenta', items: ['TensorFlow', 'PyTorch', 'Transformers', 'LangChain', 'ONNX Runtime', 'Computer Vision'] },
      { name: 'Backend & Systems',     color: 'green',   items: ['Python', 'Rust', 'Go', 'FastAPI', 'Node.js', 'gRPC'] },
      { name: 'Infrastructure',        color: 'cyan',    items: ['Docker', 'Kubernetes', 'Linux', 'AWS', 'Terraform', 'Prometheus'] },
      { name: 'Frontend & Design',     color: 'yellow',  items: ['React', 'TypeScript', 'Three.js', 'Tailwind', 'WebGL', 'Figma'] },
    ];
    const lines = [
      { cls: 'blank' },
      { html: '<span class="c-bold c-blue">⚡ Technical Arsenal</span>' },
      { cls: 'blank' },
    ];
    categories.forEach(cat => {
      lines.push({ html: `  <span class="c-bold c-${cat.color}">▸ ${cat.name}</span>` });
      const barItems = cat.items.map(s => `<span class="c-dim">[</span><span class="c-${cat.color}">${s}</span><span class="c-dim">]</span>`);
      lines.push({ html: `    ${barItems.join(' ')}` });
      lines.push({ cls: 'blank' });
    });
    return lines;
  };

  /* ---- projects ---- */
  COMMANDS.projects = () => {
    const lines = [
      { cls: 'blank' },
      { html: '<span class="c-bold c-blue">📦 Featured Projects</span>  <span class="c-dim">— use</span> <span class="c-green">open &lt;name&gt;</span> <span class="c-dim">for details</span>' },
      { cls: 'blank' },
    ];
    Object.entries(PROJECT_DETAILS).forEach(([key, p]) => {
      lines.push({ html: `  <span class="c-bold c-${p.color}">◆ ${p.name}</span>  <span class="c-dim">(${key})</span>` });
      lines.push({ html: `    <span class="c-dim">${p.tagline}</span>` });
      lines.push({ html: `    <span class="c-dim">Stack:</span> ${p.tech.map(t => `<span class="c-cyan">${t}</span>`).join(', ')}` });
      lines.push({ cls: 'blank' });
    });
    return lines;
  };

  /* ---- experience ---- */
  COMMANDS.experience = () => [
    { cls: 'blank' },
    { html: '<span class="c-bold c-blue">💼 Experience Timeline</span>' },
    { cls: 'blank' },
    { html: '  <span class="c-green c-bold">2024 ─ Present</span>  <span class="c-dim">│</span>  <span class="c-bold">AI Research Intern</span>' },
    { html: '                     <span class="c-dim">│</span>  Building production ML pipelines & LLM apps' },
    { html: '                     <span class="c-dim">│</span>  <span class="c-dim">Technologies: Python, PyTorch, LangChain, AWS</span>' },
    { cls: 'blank' },
    { html: '  <span class="c-cyan c-bold">2023 ─ 2024</span>     <span class="c-dim">│</span>  <span class="c-bold">Full-Stack Developer</span>' },
    { html: '                     <span class="c-dim">│</span>  Shipped 5+ production web applications' },
    { html: '                     <span class="c-dim">│</span>  <span class="c-dim">Technologies: React, Node.js, PostgreSQL, Docker</span>' },
    { cls: 'blank' },
    { html: '  <span class="c-yellow c-bold">2022 ─ 2023</span>     <span class="c-dim">│</span>  <span class="c-bold">Open Source Contributor</span>' },
    { html: '                     <span class="c-dim">│</span>  Contributed to Linux kernel & ML frameworks' },
    { html: '                     <span class="c-dim">│</span>  <span class="c-dim">Technologies: C, Rust, Python, Git</span>' },
    { cls: 'blank' },
  ];

  /* ---- education ---- */
  COMMANDS.education = () => [
    { cls: 'blank' },
    { html: '<span class="c-bold c-blue">🎓 Education</span>' },
    { cls: 'blank' },
    { html: '  <span class="c-bold c-green">B.Tech — Computer Science (AI & ML)</span>' },
    { html: '  <span class="c-cyan">Amrita Vishwa Vidyapeetham</span>  <span class="c-dim">•  2022 ─ 2026</span>' },
    { cls: 'blank' },
    { html: '  <span class="c-yellow">Key Coursework:</span>' },
    { html: '  <span class="c-dim">├─</span> Deep Learning & Neural Networks' },
    { html: '  <span class="c-dim">├─</span> Computer Vision & NLP' },
    { html: '  <span class="c-dim">├─</span> Distributed Systems' },
    { html: '  <span class="c-dim">├─</span> Operating Systems & Architecture' },
    { html: '  <span class="c-dim">├─</span> Data Structures & Algorithms' },
    { html: '  <span class="c-dim">└─</span> Cloud Computing & DevOps' },
    { cls: 'blank' },
  ];

  /* ---- contact ---- */
  COMMANDS.contact = () => [
    { cls: 'blank' },
    { html: '<span class="c-bold c-blue">✉ Contact & Socials</span>' },
    { cls: 'blank' },
    { html: '  <span class="c-yellow">Email</span>     <span class="c-dim">→</span>  <a href="mailto:saipranav.ami@gmail.com">saipranav.ami@gmail.com</a>' },
    { html: '  <span class="c-cyan">GitHub</span>    <span class="c-dim">→</span>  <a href="https://github.com/saipranav" target="_blank">github.com/saipranav</a>' },
    { html: '  <span class="c-blue">LinkedIn</span>  <span class="c-dim">→</span>  <a href="https://linkedin.com/in/saipranav" target="_blank">linkedin.com/in/saipranav</a>' },
    { html: '  <span class="c-magenta">Twitter</span>   <span class="c-dim">→</span>  <a href="https://twitter.com/saipranav" target="_blank">@saipranav</a>' },
    { cls: 'blank' },
  ];

  /* ---- architecture ---- */
  COMMANDS.architecture = () => [
    { cls: 'blank' },
    { html: '<span class="c-bold c-blue">🏗 System Architecture</span>' },
    { cls: 'blank' },
    { html: '<span class="c-dim">  ╭──────────────────────────────────────────╮</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>  <span class="c-yellow c-bold">        Presentation Layer</span>             <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>   React  •  Three.js  •  WebGL           <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  ├──────────────────────────────────────────┤</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>  <span class="c-green c-bold">         API Gateway</span>                   <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>   FastAPI  •  gRPC  •  GraphQL           <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  ├──────────────────────────────────────────┤</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>  <span class="c-cyan c-bold">       Service Mesh</span>                    <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>   ML Pipeline • Auth • Data Processing   <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  ├──────────────────────────────────────────┤</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>  <span class="c-magenta c-bold">      Infrastructure</span>                   <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  │</span>   K8s  •  Docker  •  Terraform  •  AWS   <span class="c-dim">│</span>', cls: 'ascii' },
    { html: '<span class="c-dim">  ╰──────────────────────────────────────────╯</span>', cls: 'ascii' },
    { cls: 'blank' },
  ];

  /* ---- neofetch ---- */
  COMMANDS.neofetch = () => {
    const now = new Date();
    const uptime = formatUptime();
    const logoHtml = NEOFETCH_LOGO.map(l => escapeHtml(l)).join('\n');
    const info = [
      { key: 'pranav', val: '@portfolio', isBold: true },
      { sep: true },
      { key: 'OS', val: 'PranavOS 2.0 (macOS-based)' },
      { key: 'Host', val: 'Apple Silicon M-Series' },
      { key: 'Kernel', val: 'Neural Engine v4.2.0' },
      { key: 'Uptime', val: uptime },
      { key: 'Shell', val: 'zsh 5.9 + starship' },
      { key: 'Terminal', val: 'PranavOS Terminal v2.0' },
      { key: 'Editor', val: 'Neovim / VS Code' },
      { key: 'Languages', val: 'Python, Rust, Go, TypeScript' },
      { key: 'AI Stack', val: 'PyTorch, TensorFlow, LangChain' },
      { key: 'DE', val: 'Hyprland / Aqua (custom)' },
      { key: 'Theme', val: 'Ayu Dark' },
      { key: 'Icons', val: 'Papirus-Dark' },
      { key: 'Font', val: 'JetBrains Mono Nerd Font' },
      { sep: true },
      { colors: true },
    ];

    // Build neofetch HTML
    let html = '<div class="neofetch-grid"><div class="neofetch-logo">' + logoHtml + '</div>';
    info.forEach(item => {
      if (item.sep) {
        html += '<div class="neofetch-sep"></div>';
      } else if (item.colors) {
        html += '<div class="neofetch-colors">';
        ['#f7768e', '#9ece6a', '#e0af68', '#7aa2f7', '#bb9af7', '#7dcfff', '#ff9e64', '#c0caf5'].forEach(c => {
          html += `<div class="neofetch-color" style="background:${c}"></div>`;
        });
        html += '</div>';
      } else if (item.isBold) {
        html += `<div class="neofetch-line"><span class="c-green c-bold">${item.key}</span><span class="c-dim">${item.val}</span></div>`;
      } else {
        html += `<div class="neofetch-line"><span class="neofetch-key">${item.key}: </span><span class="neofetch-val">${item.val}</span></div>`;
      }
    });
    html += '</div>';
    return [{ cls: 'blank' }, { html }, { cls: 'blank' }];
  };

  /* ---- date ---- */
  COMMANDS.date = () => {
    const now = new Date();
    const formatted = now.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
    });
    return [{ html: `<span class="c-cyan">${formatted}</span>` }];
  };

  /* ---- uptime ---- */
  COMMANDS.uptime = () => [
    { html: `<span class="c-dim">Session uptime:</span> <span class="c-green">${formatUptime()}</span>` },
  ];

  /* ---- history ---- */
  COMMANDS.history = () => {
    if (commandHistory.length === 0) return [{ html: '<span class="c-dim">No commands in history.</span>' }];
    return commandHistory.map((cmd, i) => ({
      html: `  <span class="c-dim">${String(i + 1).padStart(3)}</span>  <span class="c-text">${escapeHtml(cmd)}</span>`,
    }));
  };

  /* ---- pwd ---- */
  COMMANDS.pwd = () => [{ html: `<span class="c-cyan">${currentDir === '~' ? '/home/pranav' : currentDir.replace('~', '/home/pranav')}</span>` }];

  /* ---- weather ---- */
  COMMANDS.weather = () => [
    { cls: 'blank' },
    { html: '<span class="c-bold c-yellow">☀ Weather Report — Bangalore, IN</span>' },
    { cls: 'blank' },
    { html: '  <span class="c-yellow">  \\  /</span>       <span class="c-bold">Partly Cloudy</span>' },
    { html: '  <span class="c-yellow">_ /""</span><span class="c-dim">.-.    </span><span class="c-dim">Temp:</span> <span class="c-orange">28°C</span> <span class="c-dim">(feels 32°C)</span>' },
    { html: '  <span class="c-dim">  \\_</span><span class="c-dim">(   ).  </span><span class="c-dim">Humidity:</span> <span class="c-cyan">65%</span>' },
    { html: '  <span class="c-dim">  /(___(__) </span><span class="c-dim">Wind:</span> <span class="c-green">12 km/h SW</span>' },
    { html: '               <span class="c-dim">UV Index:</span> <span class="c-red">High (7)</span>' },
    { cls: 'blank' },
  ];

  /* ---- sudo ---- */
  COMMANDS.sudo = () => [
    { html: '<span class="c-red c-bold">⚠ Permission denied.</span>' },
    { html: '<span class="c-dim">Nice try! This incident will be reported to /dev/null 😄</span>' },
  ];

  /* ---- echo ---- */
  COMMANDS.echo = (args) => {
    const text = args.join(' ');
    return [{ html: `<span class="c-text">${escapeHtml(text)}</span>` }];
  };

  /* ---- gui ---- */
  COMMANDS.gui = () => {
    setTimeout(() => window.location.href = 'index.html', 500);
    return [{ html: '<span class="c-green">Returning to desktop...</span>' }];
  };

  /* ---- welcome (replay boot) ---- */
  COMMANDS.welcome = () => {
    return '__BOOT__';
  };

  /* ---- theme ---- */
  COMMANDS.theme = (args) => {
    const name = (args[0] || '').toLowerCase();
    if (!name) {
      const lines = [
        { html: '<span class="c-bold c-blue">Available themes:</span>' },
      ];
      Object.keys(THEMES).forEach(t => {
        lines.push({ html: `  <span class="c-green">•</span> ${t}` });
      });
      lines.push({ cls: 'blank' });
      lines.push({ html: '<span class="c-dim">Usage: theme &lt;name&gt;</span>' });
      return lines;
    }
    if (!THEMES[name]) {
      return [{ html: `<span class="c-red">Unknown theme:</span> ${escapeHtml(name)}. Type <span class="c-green">theme</span> to see options.` }];
    }
    const vars = THEMES[name];
    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    return [{ html: `<span class="c-green">✓</span> Theme switched to <span class="c-bold c-blue">${name}</span>` }];
  };

  /* ---- clear ---- */
  COMMANDS.clear = () => '__CLEAR__';

  /* ---- matrix ---- */
  COMMANDS.matrix = () => {
    if (matrixRunning) {
      stopMatrix();
      return [{ html: '<span class="c-green">Matrix rain stopped.</span>' }];
    }
    startMatrix();
    return [{ html: '<span class="c-green">Matrix rain activated!</span> <span class="c-dim">Type</span> <span class="c-green">matrix</span> <span class="c-dim">again to stop.</span>' }];
  };

  /* ---- ls ---- */
  COMMANDS.ls = (args) => {
    const target = args[0] || currentDir;
    const node = resolvePath(target);
    if (!node || node.type !== 'dir') {
      return [{ html: `<span class="c-red">ls: cannot access '${escapeHtml(target)}': Not a directory</span>` }];
    }
    const entries = Object.entries(node.children);
    if (entries.length === 0) return [{ html: '<span class="c-dim">(empty)</span>' }];
    const items = entries.map(([name, n]) => {
      if (n.type === 'dir') return `<span class="c-blue c-bold">${name}/</span>`;
      if (name.startsWith('.')) return `<span class="c-dim">${name}</span>`;
      return `<span class="c-text">${name}</span>`;
    });
    return [{ html: items.join('  ') }];
  };

  /* ---- cd ---- */
  COMMANDS.cd = (args) => {
    const target = args[0] || '~';
    if (target === '~' || target === '/home/pranav') {
      currentDir = '~';
      updateToolbarPath();
      return [];
    }
    const resolved = resolveAbsPath(target);
    const node = resolvePath(resolved);
    if (!node || node.type !== 'dir') {
      return [{ html: `<span class="c-red">cd: no such directory: ${escapeHtml(target)}</span>` }];
    }
    currentDir = resolved;
    updateToolbarPath();
    return [];
  };

  /* ---- cat ---- */
  COMMANDS.cat = (args) => {
    if (!args[0]) return [{ html: '<span class="c-red">Usage: cat &lt;filename&gt;</span>' }];
    const resolved = resolveAbsPath(args[0]);
    const node = resolvePath(resolved);
    if (!node) return [{ html: `<span class="c-red">cat: ${escapeHtml(args[0])}: No such file</span>` }];
    if (node.type === 'dir') return [{ html: `<span class="c-red">cat: ${escapeHtml(args[0])}: Is a directory</span>` }];
    return node.content.split('\n').map(l => ({ html: `<span class="c-text">${escapeHtml(l)}</span>` }));
  };

  /* ---- tree ---- */
  COMMANDS.tree = (args) => {
    const target = args[0] || currentDir;
    const node = resolvePath(target);
    if (!node || node.type !== 'dir') {
      return [{ html: `<span class="c-red">tree: '${escapeHtml(target)}' is not a directory</span>` }];
    }
    const lines = [];
    const displayName = target === '~' ? '~' : target.split('/').pop();
    lines.push({ html: `<span class="c-blue c-bold">${displayName}</span>` });
    buildTree(node, '', lines);
    return lines;
  };

  function buildTree(node, prefix, lines) {
    const entries = Object.entries(node.children);
    entries.forEach(([name, child], i) => {
      const isLast = i === entries.length - 1;
      const connector = isLast ? '└── ' : '├── ';
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');
      if (child.type === 'dir') {
        lines.push({ html: `<span class="c-dim">${prefix}${connector}</span><span class="c-blue c-bold">${name}/</span>` });
        buildTree(child, nextPrefix, lines);
      } else {
        lines.push({ html: `<span class="c-dim">${prefix}${connector}</span><span class="c-text">${name}</span>` });
      }
    });
  }

  /* ---- open <project> ---- */
  function openProject(name) {
    const p = PROJECT_DETAILS[name.toLowerCase()];
    if (!p) {
      const available = Object.keys(PROJECT_DETAILS).join(', ');
      return [{ html: `<span class="c-red">Unknown project:</span> ${escapeHtml(name)}. Available: <span class="c-green">${available}</span>` }];
    }
    const lines = [
      { cls: 'blank' },
      { html: `<span class="c-bold c-${p.color}">╔${'═'.repeat(42)}╗</span>` },
      { html: `<span class="c-bold c-${p.color}">║</span>  <span class="c-bold c-${p.color}">${p.name}</span>` },
      { html: `<span class="c-bold c-${p.color}">║</span>  <span class="c-dim c-italic">${p.tagline}</span>` },
      { html: `<span class="c-bold c-${p.color}">╠${'═'.repeat(42)}╣</span>` },
      { html: `<span class="c-bold c-${p.color}">║</span>` },
      { html: `<span class="c-bold c-${p.color}">║</span>  <span class="c-yellow c-bold">Tech Stack</span>` },
      { html: `<span class="c-bold c-${p.color}">║</span>  ${p.tech.map(t => `<span class="c-cyan">${t}</span>`).join(' · ')}` },
      { html: `<span class="c-bold c-${p.color}">║</span>` },
      { html: `<span class="c-bold c-${p.color}">║</span>  <span class="c-green c-bold">Features</span>` },
    ];
    p.features.forEach(f => {
      lines.push({ html: `<span class="c-bold c-${p.color}">║</span>  <span class="c-dim">▸</span> ${f}` });
    });
    lines.push({ html: `<span class="c-bold c-${p.color}">║</span>` });
    lines.push({ html: `<span class="c-bold c-${p.color}">╚${'═'.repeat(42)}╝</span>` });
    lines.push({ cls: 'blank' });
    return lines;
  }

  /* =============================================
     FILESYSTEM HELPERS
     ============================================= */
  function resolveAbsPath(path) {
    if (path.startsWith('~') || path.startsWith('/')) return path;
    if (currentDir === '~') return '~/' + path;
    return currentDir + '/' + path;
  }

  function resolvePath(pathStr) {
    let path = pathStr.replace(/^\/home\/pranav\/?/, '~/').replace(/\/+/g, '/').replace(/\/$/, '');
    if (path === '' || path === '~') path = '~';
    const parts = path.split('/').filter(Boolean);
    let node = FS['~'];
    if (parts[0] === '~') parts.shift();
    if (parts.length === 0) return node;
    for (const part of parts) {
      if (part === '..') continue; // simplified
      if (!node || node.type !== 'dir' || !node.children[part]) return null;
      node = node.children[part];
    }
    return node;
  }

  function updateToolbarPath() {
    const el = document.querySelector('.term-toolbar-path');
    if (el) el.textContent = currentDir;
  }

  /* =============================================
     MATRIX RAIN
     ============================================= */
  function startMatrix() {
    matrixRunning = true;
    canvas.style.display = 'block';
    const ctx = canvas.getContext('2d');
    canvas.width = body.offsetWidth;
    canvas.height = body.offsetHeight;
    const cols = Math.floor(canvas.width / 14);
    const drops = Array(cols).fill(1);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,./<>?アイウエオカキクケコサシスセソ';

    function draw() {
      ctx.fillStyle = 'rgba(26, 27, 38, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#9ece6a';
      ctx.font = '13px JetBrains Mono';
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.globalAlpha = Math.random() * 0.5 + 0.3;
        ctx.fillText(text, i * 14, drops[i] * 16);
        if (drops[i] * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      ctx.globalAlpha = 1;
      matrixRaf = requestAnimationFrame(draw);
    }
    draw();
  }

  function stopMatrix() {
    matrixRunning = false;
    canvas.style.display = 'none';
    if (matrixRaf) cancelAnimationFrame(matrixRaf);
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /* =============================================
     COMMAND PROCESSING
     ============================================= */
  async function processCommand(input) {
    const trimmed = input.trim();
    if (!trimmed) { showPrompt(); return; }

    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;
    commandCount++;
    updateStatusBar();

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    triggerRipple();

    // Special: open
    if (cmd === 'open') {
      if (!args[0]) {
        addLine('<span class="c-red">Usage: open &lt;project_name&gt;</span>');
        showPrompt();
        return;
      }
      const lines = openProject(args[0]);
      await typeLines(lines);
      showPrompt();
      return;
    }

    // Special: clear
    if (cmd === 'clear') {
      body.querySelectorAll('.line, .input-line').forEach(el => el.remove());
      showPrompt();
      return;
    }

    // Special: welcome
    if (cmd === 'welcome') {
      body.querySelectorAll('.line, .input-line').forEach(el => el.remove());
      await runBoot();
      return;
    }

    // Known command
    if (COMMANDS[cmd]) {
      const result = COMMANDS[cmd](args);
      if (typeof result === 'string') {
        showPrompt();
        return;
      }
      await typeLines(result);
      showPrompt();
      return;
    }

    // Unknown
    addLine(`<span class="c-red">zsh: command not found:</span> ${escapeHtml(cmd)}`);
    addLine(`<span class="c-dim">Type <span class="c-green">help</span> for available commands.</span>`);
    showPrompt();
  }

  /* ---- Typewriter-style output ---- */
  async function typeLines(lines) {
    for (const l of lines) {
      if (l.cls === 'blank') {
        addLine('', 'blank');
      } else if (l.html) {
        addLine(l.html, l.cls || '');
      }
      await wait(15);
    }
  }

  /* =============================================
     DOM HELPERS
     ============================================= */
  function addLine(html, cls) {
    const div = document.createElement('div');
    div.className = 'line' + (cls ? ` line--${cls}` : '');
    div.innerHTML = html;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function showPrompt() {
    inputActive = true;
    const line = document.createElement('div');
    line.className = 'input-line';
    line.innerHTML = `
      <span class="prompt-segment">
        <span class="prompt-user">pranav</span>
        <span class="prompt-at">@</span>
        <span class="prompt-host">portfolio</span>
        <span class="prompt-at">:</span>
        <span class="prompt-path">${currentDir}</span>
        <span class="prompt-branch"> main</span>
        <span class="prompt-char">❯</span>
      </span>
      <div class="input-wrapper">
        <div class="input-ghost" id="inputGhost"></div>
        <input type="text" class="input-field" id="cmdInput"
          autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" />
      </div>
    `;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;

    const input = document.getElementById('cmdInput');
    const ghost = document.getElementById('inputGhost');

    setTimeout(() => input.focus(), 10);

    input.addEventListener('keydown', handleInputKey);
    input.addEventListener('input', () => updateGhostText(input, ghost));
  }

  function handleInputKey(e) {
    const input = e.target;

    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input.value;
      inputActive = false;
      // Replace input line with static command display
      const line = input.closest('.input-line');
      if (line) {
        line.innerHTML = `
          <span class="prompt-segment">
            <span class="prompt-user">pranav</span>
            <span class="prompt-at">@</span>
            <span class="prompt-host">portfolio</span>
            <span class="prompt-at">:</span>
            <span class="prompt-path">${currentDir}</span>
            <span class="prompt-branch"> main</span>
            <span class="prompt-char">❯</span>
          </span>
          <span class="c-text">${escapeHtml(val)}</span>
        `;
      }
      processCommand(val);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input.value = commandHistory[historyIndex];
        updateGhostText(input, document.getElementById('inputGhost'));
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        input.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        input.value = '';
      }
      updateGhostText(input, document.getElementById('inputGhost'));
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      tabComplete(input);
      return;
    }

    // Ctrl+L = clear
    if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      body.querySelectorAll('.line').forEach(el => el.remove());
      return;
    }

    // Ctrl+C = cancel
    if (e.ctrlKey && e.key === 'c') {
      e.preventDefault();
      const line = input.closest('.input-line');
      if (line) {
        line.innerHTML = `
          <span class="prompt-segment">
            <span class="prompt-user">pranav</span>
            <span class="prompt-at">@</span>
            <span class="prompt-host">portfolio</span>
            <span class="prompt-at">:</span>
            <span class="prompt-path">${currentDir}</span>
            <span class="prompt-branch"> main</span>
            <span class="prompt-char">❯</span>
          </span>
          <span class="c-text">${escapeHtml(input.value)}</span><span class="c-red">^C</span>
        `;
      }
      inputActive = false;
      showPrompt();
      return;
    }
  }

  /* ---- Ghost text / auto-suggest ---- */
  function updateGhostText(input, ghost) {
    if (!ghost) return;
    const val = input.value;
    if (!val) { ghost.textContent = ''; return; }
    const match = ALL_COMMANDS.find(c => c.startsWith(val.toLowerCase()) && c !== val.toLowerCase());
    ghost.textContent = match ? match : '';
  }

  /* ---- Tab Completion ---- */
  function tabComplete(input) {
    const val = input.value.trim().toLowerCase();
    if (!val) return;

    const parts = val.split(/\s+/);

    // If completing a command name
    if (parts.length === 1) {
      const matches = ALL_COMMANDS.filter(c => c.startsWith(val));
      if (matches.length === 1) {
        input.value = matches[0] + ' ';
        updateGhostText(input, document.getElementById('inputGhost'));
      } else if (matches.length > 1) {
        addLine(`<span class="c-dim">${matches.join('  ')}</span>`);
        body.scrollTop = body.scrollHeight;
      }
      return;
    }

    // If completing arguments (for open, theme, cd, cat)
    const cmd = parts[0];
    const partial = parts[parts.length - 1] || '';

    if (cmd === 'open') {
      const projects = Object.keys(PROJECT_DETAILS).filter(p => p.startsWith(partial));
      if (projects.length === 1) {
        parts[parts.length - 1] = projects[0];
        input.value = parts.join(' ');
      } else if (projects.length > 1) {
        addLine(`<span class="c-dim">${projects.join('  ')}</span>`);
        body.scrollTop = body.scrollHeight;
      }
    } else if (cmd === 'theme') {
      const themes = Object.keys(THEMES).filter(t => t.startsWith(partial));
      if (themes.length === 1) {
        parts[parts.length - 1] = themes[0];
        input.value = parts.join(' ');
      } else if (themes.length > 1) {
        addLine(`<span class="c-dim">${themes.join('  ')}</span>`);
      }
    } else if (cmd === 'cd' || cmd === 'cat' || cmd === 'ls') {
      const dirNode = resolvePath(currentDir);
      if (dirNode && dirNode.type === 'dir') {
        const matches = Object.keys(dirNode.children).filter(n => n.startsWith(partial));
        if (matches.length === 1) {
          parts[parts.length - 1] = matches[0];
          input.value = parts.join(' ');
        } else if (matches.length > 1) {
          addLine(`<span class="c-dim">${matches.join('  ')}</span>`);
        }
      }
    }
  }

  /* ---- Ripple ---- */
  function triggerRipple() {
    const r = document.createElement('div');
    r.className = 'ripple';
    document.body.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  }

  /* ---- Utilities ---- */
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  function formatUptime() {
    const s = Math.floor((Date.now() - bootTime) / 1000);
    if (s < 60) return `${s}s`;
    if (s < 3600) return `${Math.floor(s / 60)}m ${s % 60}s`;
    return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
  }

  /* ---- Status Bar Update ---- */
  function updateStatusBar() {
    if (sbCmd) sbCmd.textContent = `${commandCount} command${commandCount !== 1 ? 's' : ''}`;
  }

  setInterval(() => {
    if (sbUp) sbUp.textContent = formatUptime();
  }, 1000);

  /* =============================================
     BOOT SEQUENCE
     ============================================= */
  async function runBoot() {
    // ASCII Art
    for (let i = 0; i < ASCII_ART.length; i++) {
      addLine(`<span class="c-blue">${escapeHtml(ASCII_ART[i])}</span>`, 'ascii');
      await wait(BOOT_LINE_DELAY);
    }
    await wait(100);

    addLine('', 'blank');
    addLine('<span class="c-dim">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>');
    addLine('<span class="c-bold c-blue">  PranavOS Terminal v2.0</span>  <span class="c-dim">·</span>  <span class="c-magenta">Interactive Resume Shell</span>');
    addLine('<span class="c-dim">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>');
    addLine('', 'blank');

    // Boot progress simulation
    const bootSteps = [
      { text: 'Initializing neural engine',   color: 'cyan' },
      { text: 'Loading AI modules',            color: 'magenta' },
      { text: 'Mounting project registry',     color: 'yellow' },
      { text: 'Configuring shell environment', color: 'green' },
      { text: 'Establishing secure connection', color: 'blue' },
    ];

    for (const step of bootSteps) {
      const container = document.createElement('div');
      container.className = 'line progress-container';
      container.innerHTML = `
        <span class="c-dim">[</span><span class="c-${step.color}">⣿</span><span class="c-dim">]</span>
        <div class="progress-bar">
          <div class="progress-fill" style="width: 0%; background: var(--t-${step.color})"></div>
        </div>
        <span class="progress-label">0%</span>
        <span class="c-${step.color}">${step.text}</span>
      `;
      body.appendChild(container);
      body.scrollTop = body.scrollHeight;

      const fill = container.querySelector('.progress-fill');
      const label = container.querySelector('.progress-label');
      for (let pct = 0; pct <= 100; pct += 20) {
        fill.style.width = pct + '%';
        label.textContent = pct + '%';
        await wait(30);
      }
    }

    addLine('', 'blank');
    addLine('<span class="c-green c-bold">✓ All systems operational</span>');
    addLine('', 'blank');
    addLine('<span class="c-dim">Type <span class="c-green">help</span> to see available commands, or start exploring!</span>');
    addLine('', 'blank');

    showPrompt();
  }

  /* =============================================
     INIT
     ============================================= */

  // Close button → back to portfolio
  if (dotClose) {
    dotClose.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }

  // Click to focus
  document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') return;
    const input = document.getElementById('cmdInput');
    if (input && inputActive) input.focus();
  });

  // Start boot
  runBoot();

})();
