// ============================================
// PORTFOLIO LOU FORTIN - JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🚀 Portfolio Lou Fortin', 'color:#0066ff;font-size:20px;font-weight:bold');
    console.log('%c🎮 Code Konami : ↑↑↓↓←→←→BA', 'color:#00d4aa;font-size:12px');
    
    initCursor();
    initParticles();
    initNavigation();
    initTheme();
    initTypingEffect();
    initCounters();
    initScrollAnimations();
    initModal();
    initTerminal();
    initKonamiCode();
    initAchievements();
    initLogoEasterEgg();
});

// === CUSTOM CURSOR ===
function initCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    if (!cursor || !follower || window.innerWidth < 768) return;

    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, followerX = 0, followerY = 0;

    document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

    (function animate() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        requestAnimationFrame(animate);
    })();

    document.querySelectorAll('a,button,.project-card,.skill-card,.game-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// === PARTICLES ===
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [], mouse = { x: null, y: null };

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (mouse.x && mouse.y) {
                const dx = mouse.x - this.x, dy = mouse.y - this.y;
                if (Math.sqrt(dx*dx + dy*dy) < 100) { this.x -= dx * 0.02; this.y -= dy * 0.02; }
            }
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = `rgba(0,102,255,${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 50; i++) particles.push(new Particle());

    (function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 120) {
                    ctx.strokeStyle = `rgba(0,102,255,${0.1 * (1 - dist/120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    })();
}

// === NAVIGATION ===
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 50), { passive: true });

    navToggle?.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu?.classList.toggle('active');
        document.body.style.overflow = navMenu?.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => link.addEventListener('click', () => {
        navToggle?.classList.remove('active');
        navMenu?.classList.remove('active');
        document.body.style.overflow = '';
    }));

    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop, height = section.offsetHeight, id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
            }
        });
    }, { passive: true });
}

// === THEME ===
function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    document.documentElement.setAttribute('data-theme', localStorage.getItem('theme') || 'light');
    toggle?.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        if (next === 'dark') unlockAchievement('darkmode');
    });
}

// === TYPING EFFECT ===
function initTypingEffect() {
    const container = document.getElementById('typing-effect');
    if (!container) return;
    const lines = [
        { type: 'prompt', text: '$ cat skills.txt' }, { type: 'text', text: '' },
        { type: 'comment', text: '# Systèmes' }, { type: 'text', text: 'Windows Server, Linux, AD, GPO' },
        { type: 'text', text: '' }, { type: 'comment', text: '# Réseaux' },
        { type: 'text', text: 'VLAN, Firewall, VPN, Routing' }, { type: 'text', text: '' },
        { type: 'comment', text: '# Virtualisation' }, { type: 'text', text: 'Proxmox, Docker, VMware' },
        { type: 'text', text: '' }, { type: 'comment', text: '# Sécurité' },
        { type: 'text', text: 'pfSense, Zabbix, GLPI' }, { type: 'text', text: '' },
        { type: 'prompt', text: '$ _' }
    ];
    let lineIdx = 0, charIdx = 0, current = '';

    function type() {
        if (lineIdx >= lines.length) return;
        if (charIdx < lines[lineIdx].text.length) {
            current += lines[lineIdx].text[charIdx++];
            render();
            setTimeout(type, 30 + Math.random() * 20);
        } else { lineIdx++; charIdx = 0; current = ''; setTimeout(type, 100); }
    }

    function render() {
        let html = '';
        for (let i = 0; i < lineIdx; i++) html += format(lines[i]) + '<br>';
        if (lineIdx < lines.length) {
            html += format({ type: lines[lineIdx].type, text: current });
            if (lineIdx === lines.length - 1) html += '<span class="cursor-blink">▌</span>';
        }
        container.innerHTML = html;
    }

    function format(l) {
        if (l.type === 'prompt') return `<span class="prompt">${l.text}</span>`;
        if (l.type === 'comment') return `<span class="comment">${l.text}</span>`;
        return l.text;
    }
    setTimeout(type, 500);
}

// === COUNTERS ===
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.count);
                let current = 0;
                const timer = setInterval(() => {
                    current += target / 30;
                    if (current >= target) { entry.target.textContent = target + '+'; clearInterval(timer); }
                    else entry.target.textContent = Math.floor(current);
                }, 50);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}

// === SCROLL ANIMATIONS ===
function initScrollAnimations() {
    const elements = document.querySelectorAll('.skill-card,.project-card,.veille-card,.timeline-item,.contact-card,.game-card');
    const observer = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity .5s,transform .5s';
        observer.observe(el);
    });
}

// === PROJECTS DATA ===
const projectsData = {
    1: { icon:'🖥️', title:'Infrastructure Proxmox VE', duration:'6 mois', status:'Production',
        context:'Infrastructure de virtualisation complète pour Diam Bouchage SAS avec cluster HA et stockage Ceph.',
        objectives:['Cluster Proxmox HA','Stockage Ceph distribué','Migration VMs sans interruption','Sauvegardes PBS','Documentation complète'],
        tasks:['Installation 3 nœuds Proxmox VE 8','Configuration cluster + quorum','Déploiement Ceph','Migration 15+ VMs','Politiques de sauvegarde','Documentation technique'],
        technologies:['Proxmox VE 8','Ceph','ZFS','VLAN','iSCSI','PBS'],
        results:['99.9% disponibilité','-40% coûts serveurs','15 VMs migrées','PRA fonctionnel','Doc livrée'],
        skills:['Gérer le patrimoine','Mode projet','Mettre à disposition'] },
    2: { icon:'🔥', title:'Firewall pfSense', duration:'3 mois', status:'Production',
        context:'Sécurité périmétrique avec pfSense HA pour le réseau de production industrielle.',
        objectives:['Remplacer firewall obsolète','Segmentation VLAN','VPN site-à-site + nomades','Failover CARP','Règles de filtrage'],
        tasks:['Installation pfSense','Config CARP HA','8 VLANs métier','OpenVPN + LDAP','Règles firewall','Suricata IDS/IPS'],
        technologies:['pfSense','CARP/HA','OpenVPN','Suricata','HAProxy','VLAN'],
        results:['IDS/IPS actif','0 incident sécurité','50+ users VPN','Failover < 3s'],
        skills:['Gérer le patrimoine','Répondre aux incidents'] },
    3: { icon:'📦', title:'Déploiement GLPI', duration:'2 mois', status:'Production',
        context:'Gestion de parc et ticketing pour améliorer le support utilisateur.',
        objectives:['Inventaire centralisé','Système ticketing','Collecte auto','Formation équipes','Rapports mensuels'],
        tasks:['Installation GLPI 10','Config MariaDB','Agents FusionInventory','Workflows tickets','Intégration AD','Formation'],
        technologies:['GLPI 10','FusionInventory','MariaDB','Apache','PHP','LDAP'],
        results:['200+ équipements','-30% temps résolution','Traçabilité complète','Rapports auto'],
        skills:['Gérer le patrimoine','Répondre aux incidents','Mettre à disposition'] },
    4: { icon:'🏢', title:'Active Directory', duration:'4 mois', status:'Production',
        context:'Infrastructure AD DS complète avec GPO, WSUS et serveur d\'impression.',
        objectives:['Structure AD optimisée','GPO sécurité/déploiement','WSUS centralisé','Print Server','Permissions sécurisées'],
        tasks:['2 DC (DC1/DC2)','Structure OU par service','50+ GPO','WSUS + groupes','Serveur impression','Documentation'],
        technologies:['Windows Server 2022','AD DS','GPO','WSUS','Print Server','PowerShell'],
        results:['500+ users','Déploiement auto','Conformité sécurité','MAJ contrôlées'],
        skills:['Gérer le patrimoine','Mode projet','Mettre à disposition'] },
    5: { icon:'📊', title:'Monitoring Zabbix', duration:'3 mois', status:'Production',
        context:'Supervision infrastructure IT pour anticipation des incidents.',
        objectives:['Supervision complète','Alertes intelligentes','Dashboards Grafana','Historique 1 an','Formation équipe'],
        tasks:['Zabbix Server Debian','Agents 50+ serveurs','Templates SNMP','Intégration Grafana','Triggers alertes','Procédures escalade'],
        technologies:['Zabbix 6','Grafana','PostgreSQL','SNMP','Syslog','API'],
        results:['50+ équipements supervisés','15 dashboards','-70% temps résolution','Historique 1 an'],
        skills:['Gérer le patrimoine','Répondre aux incidents'] },
    6: { icon:'⚡', title:'Scripts Automatisation', duration:'4 mois', status:'Continu',
        context:'Bibliothèque de scripts pour automatiser l\'administration système.',
        objectives:['Automatiser tâches répétitives','Réduire erreurs','Gagner du temps','Standardiser','Bibliothèque documentée'],
        tasks:['Scripts PowerShell Windows/AD','Scripts Bash Linux','Playbooks Ansible','Sauvegarde/restauration','Versioning Git'],
        technologies:['PowerShell 7','Bash','Ansible','Python','Git','Cron'],
        results:['20+ scripts prod','Gain 15h/sem','-80% erreurs','Onboarding 5min'],
        skills:['Répondre aux incidents','Mettre à disposition','Développement pro'] }
};

// === MODAL ===
function initModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay?.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

window.openModal = function(id) {
    const p = projectsData[id];
    if (!p) return;
    document.getElementById('modal-content').innerHTML = `
        <div class="modal-header">
            <div class="modal-icon">${p.icon}</div>
            <h3 class="modal-title">${p.title}</h3>
            <div class="modal-meta"><span class="modal-badge">⏱️ ${p.duration}</span><span class="modal-badge">📦 ${p.status}</span></div>
        </div>
        <div class="modal-section"><h4>📋 Contexte</h4><p>${p.context}</p></div>
        <div class="modal-section"><h4>🎯 Objectifs</h4><ul class="modal-list">${p.objectives.map(o=>`<li>${o}</li>`).join('')}</ul></div>
        <div class="modal-section"><h4>✅ Tâches</h4><ul class="modal-list">${p.tasks.map(t=>`<li>${t}</li>`).join('')}</ul></div>
        <div class="modal-section"><h4>🛠️ Technologies</h4><div class="modal-tech-grid">${p.technologies.map(t=>`<span>${t}</span>`).join('')}</div></div>
        <div class="modal-section"><h4>📈 Résultats</h4><ul class="modal-list modal-results">${p.results.map(r=>`<li>${r}</li>`).join('')}</ul></div>
        <div class="modal-section"><h4>🎓 Compétences E5</h4><div class="modal-skills-badges">${p.skills.map(s=>`<span>${s}</span>`).join('')}</div></div>
    `;
    document.getElementById('modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
    unlockAchievement('explorer');
};

window.closeModal = function() {
    document.getElementById('modal-overlay')?.classList.remove('active');
    document.body.style.overflow = '';
};
// ============================================
// TERMINAL INTERACTIF
// ============================================
function initTerminal() {
    const btn = document.getElementById('terminal-btn');
    const overlay = document.getElementById('terminal-overlay');
    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');

    btn?.addEventListener('click', () => { overlay?.classList.add('active'); input?.focus(); unlockAchievement('terminal'); });
    overlay?.addEventListener('click', e => { if (e.target === overlay) closeTerminal(); });
    input?.addEventListener('keydown', e => { if (e.key === 'Enter' && input.value.trim()) { processCommand(input.value.trim().toLowerCase()); input.value = ''; } });

    const cmds = {
        help: () => `<span class="cmd-highlight">Commandes :</span>
• whoami, skills, projects, contact, experience
• education, certifications, hobbies
• sudo hire-me, matrix, clear, exit`,
        whoami: () => `<span class="cmd-highlight">Lou Fortin</span> | 19 ans | Toulouse
🎓 BTS SIO SISR | 💼 Diam Bouchage SAS
🎯 Recherche Bachelor Cybersécurité`,
        skills: () => `<span class="cmd-highlight">Compétences :</span>
🖥️ Windows Server, Linux, AD, GPO
🌐 VLAN, VPN, Firewall, Routing
☁️ Proxmox, Docker, VMware
🔒 pfSense, Zabbix, GLPI`,
        projects: () => `<span class="cmd-highlight">Projets :</span>
1. Proxmox VE  2. pfSense  3. GLPI
4. Active Directory  5. Zabbix  6. Scripts
→ Tape 1-6 pour détails`,
        contact: () => `📧 lou14fortinpro@gmail.com
📱 06 21 95 58 24
💼 linkedin.com/in/lou-fortin-831a0139b`,
        experience: () => `💼 <span class="cmd-highlight">Technicien IT</span> - Diam Bouchage (2024-présent)
• Support utilisateurs, maintenance, réseaux
📋 <span class="cmd-highlight">Stages</span> - Diam Bouchage (12 sem)`,
        education: () => `🎯 2026-27: Bachelor Cybersécurité (Ynov)
📚 2024-26: BTS SIO SISR (en cours)
🎓 2021-24: Bac Pro SN (Mention Bien)`,
        certifications: () => `⚡ Habilitation électrique B1V
🖥️ Certification PIX`,
        hobbies: () => `🏋️ Sport | 🌐 Tech & Cyber | 🚗 Mécanique | 🌍 Voyages`,
        'sudo hire-me': () => { unlockAchievement('hired'); return `<span style="color:#00d4aa">✨ Merci ! Contactez-moi pour un Bachelor Cybersécurité !</span>`; },
        matrix: () => { activateMatrix(); return '<span style="color:#0f0">Entering the Matrix...</span>'; },
        clear: () => { output.innerHTML = '<p>Tape <span class="cmd-highlight">help</span></p>'; return null; },
        exit: () => { closeTerminal(); return null; },
        '1': () => { closeTerminal(); setTimeout(() => openModal(1), 300); return 'Ouverture Proxmox...'; },
        '2': () => { closeTerminal(); setTimeout(() => openModal(2), 300); return 'Ouverture pfSense...'; },
        '3': () => { closeTerminal(); setTimeout(() => openModal(3), 300); return 'Ouverture GLPI...'; },
        '4': () => { closeTerminal(); setTimeout(() => openModal(4), 300); return 'Ouverture AD...'; },
        '5': () => { closeTerminal(); setTimeout(() => openModal(5), 300); return 'Ouverture Zabbix...'; },
        '6': () => { closeTerminal(); setTimeout(() => openModal(6), 300); return 'Ouverture Scripts...'; }
    };

    function processCommand(cmd) {
        const res = cmds[cmd] ? cmds[cmd]() : `<span style="color:#ff6b6b">Commande inconnue: ${cmd}</span>`;
        if (res) { output.innerHTML += `<p><span class="cmd-highlight">$ ${cmd}</span></p><p>${res}</p><p></p>`; output.scrollTop = output.scrollHeight; }
    }
}

window.closeTerminal = function() { document.getElementById('terminal-overlay')?.classList.remove('active'); };

// ============================================
// KONAMI CODE
// ============================================
function initKonamiCode() {
    const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let idx = 0;
    document.addEventListener('keydown', e => {
        if (e.key === seq[idx]) { idx++; if (idx === seq.length) { activateKonami(); idx = 0; } }
        else idx = 0;
    });
}

function activateKonami() {
    unlockAchievement('konami');
    for (let i = 0; i < 100; i++) setTimeout(createConfetti, i * 20);
    document.body.style.animation = 'rainbow 2s';
    setTimeout(() => document.body.style.animation = '', 2000);
    if (!document.getElementById('rainbow-style')) {
        const s = document.createElement('style');
        s.id = 'rainbow-style';
        s.textContent = '@keyframes rainbow{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}';
        document.head.appendChild(s);
    }
}

function createConfetti() {
    const c = document.createElement('div');
    const colors = ['#0066ff','#00d4aa','#ff6b6b','#ffd93d','#6c5ce7'];
    c.style.cssText = `position:fixed;width:${Math.random()*10+5}px;height:${Math.random()*10+5}px;background:${colors[Math.floor(Math.random()*colors.length)]};left:${Math.random()*100}vw;top:-20px;border-radius:${Math.random()>.5?'50%':'0'};pointer-events:none;z-index:10000;animation:confettiFall ${2+Math.random()*2}s linear forwards`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
    if (!document.getElementById('confetti-style')) {
        const s = document.createElement('style');
        s.id = 'confetti-style';
        s.textContent = '@keyframes confettiFall{to{transform:translateY(100vh) rotate(720deg);opacity:0}}';
        document.head.appendChild(s);
    }
}

// ============================================
// MATRIX EFFECT
// ============================================
function activateMatrix() {
    unlockAchievement('matrix');
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    canvas.classList.add('active');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const chars = 'アイウエオカキクケコ0123456789ABCDEF';
    const fontSize = 14, columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    
    function draw() {
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#0f0';
        ctx.font = fontSize + 'px monospace';
        for (let i = 0; i < drops.length; i++) {
            ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    const interval = setInterval(draw, 33);
    setTimeout(() => { clearInterval(interval); canvas.classList.remove('active'); ctx.clearRect(0, 0, canvas.width, canvas.height); }, 5000);
}

// ============================================
// ACHIEVEMENTS
// ============================================
const achievements = {
    konami: { name: '🎮 Gamer', unlocked: false },
    matrix: { name: '💊 Red Pill', unlocked: false },
    terminal: { name: '💻 Hacker', unlocked: false },
    darkmode: { name: '🌙 Night Owl', unlocked: false },
    explorer: { name: '🗺️ Explorateur', unlocked: false },
    hired: { name: '🎉 Recruté !', unlocked: false },
    snake: { name: '🐍 Snake Master', unlocked: false },
    typing: { name: '⌨️ Speed Demon', unlocked: false },
    quiz: { name: '🧠 Expert', unlocked: false },
    secret: { name: '🔮 Secret', unlocked: false }
};

function initAchievements() {
    const saved = localStorage.getItem('achievements');
    if (saved) Object.entries(JSON.parse(saved)).forEach(([k, v]) => { if (achievements[k]) achievements[k].unlocked = v; });
}

function unlockAchievement(id) {
    if (!achievements[id] || achievements[id].unlocked) return;
    achievements[id].unlocked = true;
    localStorage.setItem('achievements', JSON.stringify(Object.fromEntries(Object.entries(achievements).map(([k, v]) => [k, v.unlocked]))));
    const toast = document.getElementById('achievement-toast');
    const name = document.getElementById('achievement-name');
    if (toast && name) { name.textContent = achievements[id].name; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3000); }
}

// ============================================
// LOGO EASTER EGG
// ============================================
function initLogoEasterEgg() {
    const logo = document.getElementById('logo');
    let clicks = 0, timer = null;
    logo?.addEventListener('click', e => {
        e.preventDefault();
        clicks++;
        clearTimeout(timer);
        if (clicks >= 5) { unlockAchievement('secret'); alert('🎉 Easter egg trouvé !\n\nMerci de visiter mon portfolio.\n- Lou'); clicks = 0; }
        timer = setTimeout(() => clicks = 0, 500);
    });
}

// ============================================
// MINI GAMES
// ============================================
window.launchTypingGame = function() {
    const commands = ['ls -la /var/log','systemctl restart nginx','chmod 755 script.sh','netstat -tulpn','docker ps -a','ssh user@server','curl -I https://google.com'];
    const overlay = document.getElementById('game-overlay');
    const content = document.getElementById('game-content');
    document.getElementById('game-title').textContent = '⌨️ Speed Typing';
    
    let current = '', startTime = 0, totalChars = 0, correctChars = 0, round = 0;
    
    function newRound() {
        if (round >= 5) {
            const wpm = Math.round((correctChars / 5) / ((Date.now() - startTime) / 60000));
            if (wpm >= 60) unlockAchievement('typing');
            content.innerHTML = `<div style="text-align:center;padding:2rem"><h3 style="font-size:2rem">🎉 ${wpm} WPM</h3><p>Précision: ${Math.round((correctChars/totalChars)*100)}%</p><button onclick="launchTypingGame()" class="btn btn-primary" style="margin-top:1rem">Rejouer</button></div>`;
            return;
        }
        current = commands[Math.floor(Math.random() * commands.length)];
        content.innerHTML = `<div style="text-align:center;padding:1rem"><p>Round ${round+1}/5</p><div style="font-family:var(--font-mono);background:var(--bg-alt);padding:1.5rem;border-radius:8px;margin:1rem 0"><span id="typed"></span><span id="remaining">${current}</span></div><input id="typing-input" style="width:100%;padding:1rem;font-family:var(--font-mono);border:2px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text)" autofocus></div>`;
        if (round === 0) startTime = Date.now();
        const input = document.getElementById('typing-input');
        input.addEventListener('input', () => {
            totalChars++;
            if (current.startsWith(input.value)) {
                correctChars++;
                document.getElementById('typed').textContent = input.value;
                document.getElementById('typed').style.color = 'var(--accent)';
                document.getElementById('remaining').textContent = current.slice(input.value.length);
                if (input.value === current) { round++; setTimeout(newRound, 300); }
            } else document.getElementById('typed').style.color = '#ff6b6b';
        });
        input.focus();
    }
    overlay.classList.add('active');
    newRound();
};

window.launchQuiz = function() {
    const questions = [
        { q: 'Port SSH par défaut ?', o: ['21','22','23','25'], c: 1 },
        { q: 'Que signifie VLAN ?', o: ['Virtual Local Area Network','Very Large Area Network','Virtual LAN Access Node','Visual Local Access Network'], c: 0 },
        { q: 'Protocole HTTPS ?', o: ['SSH','TLS/SSL','FTP','SMTP'], c: 1 },
        { q: 'Commande connexions Linux ?', o: ['ifconfig','netstat','ping','traceroute'], c: 1 },
        { q: 'Attaque DDoS fait quoi ?', o: ['Vole données','Surcharge serveur','Chiffre fichiers','Usurpe identité'], c: 1 },
        { q: 'Rôle firewall ?', o: ['Accélérer réseau','Filtrer trafic','Stocker données','Compresser'], c: 1 },
        { q: 'AD DS signifie ?', o: ['Active Domain Service','Active Directory Domain Services','Advanced Directory System','Automated Domain Setup'], c: 1 },
        { q: 'Outil supervision ?', o: ['Word','Zabbix','Photoshop','VLC'], c: 1 }
    ];
    const overlay = document.getElementById('game-overlay');
    const content = document.getElementById('game-content');
    document.getElementById('game-title').textContent = '🧠 Quiz Cyber';
    let curr = 0, score = 0;

    function show() {
        if (curr >= questions.length) {
            if (score >= 6) unlockAchievement('quiz');
            content.innerHTML = `<div style="text-align:center;padding:2rem"><h3>${score >= 6 ? '🎉 Excellent !' : '📚 À réviser !'}</h3><p style="font-size:2rem;color:var(--primary)">${score}/${questions.length}</p><button onclick="launchQuiz()" class="btn btn-primary" style="margin-top:1rem">Rejouer</button></div>`;
            return;
        }
        const q = questions[curr];
        content.innerHTML = `<div style="padding:1rem"><p>Question ${curr+1}/${questions.length}</p><h4 style="margin:1rem 0">${q.q}</h4><div style="display:grid;gap:.5rem">${q.o.map((opt,i)=>`<button onclick="answer(${i},${q.c})" style="padding:1rem;text-align:left;background:var(--bg-alt);border:2px solid var(--border);border-radius:8px;cursor:pointer">${opt}</button>`).join('')}</div></div>`;
    }
    window.answer = (s, c) => { if (s === c) score++; curr++; setTimeout(show, 200); };
    overlay.classList.add('active');
    show();
};

window.launchSnake = function() {
    const overlay = document.getElementById('game-overlay');
    const content = document.getElementById('game-content');
    document.getElementById('game-title').textContent = '🐍 Snake';
    content.innerHTML = `<div style="text-align:center"><p>Score: <span id="snake-score">0</span></p><canvas id="snake-canvas" width="400" height="400" style="background:#1a1a24;border-radius:8px;display:block;margin:0 auto"></canvas><p style="margin-top:1rem;color:var(--text-muted);font-size:.875rem">Flèches pour jouer</p></div>`;
    overlay.classList.add('active');
    
    const canvas = document.getElementById('snake-canvas'), ctx = canvas.getContext('2d'), box = 20;
    let snake = [{x:10*box,y:10*box}], food = {x:Math.floor(Math.random()*19+1)*box,y:Math.floor(Math.random()*19+1)*box}, dir = 'RIGHT', score = 0, game;
    
    function keyHandler(e) {
        if (e.key === 'ArrowLeft' && dir !== 'RIGHT') dir = 'LEFT';
        else if (e.key === 'ArrowUp' && dir !== 'DOWN') dir = 'UP';
        else if (e.key === 'ArrowRight' && dir !== 'LEFT') dir = 'RIGHT';
        else if (e.key === 'ArrowDown' && dir !== 'UP') dir = 'DOWN';
    }
    document.addEventListener('keydown', keyHandler);
    
    function draw() {
        ctx.fillStyle = '#1a1a24';
        ctx.fillRect(0, 0, 400, 400);
        snake.forEach((s, i) => { ctx.fillStyle = i === 0 ? '#00d4aa' : '#0066ff'; ctx.fillRect(s.x, s.y, box-2, box-2); });
        ctx.fillStyle = '#ff6b6b';
        ctx.fillRect(food.x, food.y, box-2, box-2);
        
        let head = {x: snake[0].x, y: snake[0].y};
        if (dir === 'LEFT') head.x -= box;
        if (dir === 'UP') head.y -= box;
        if (dir === 'RIGHT') head.x += box;
        if (dir === 'DOWN') head.y += box;
        
        if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400 || snake.some(s => s.x === head.x && s.y === head.y)) {
            clearInterval(game);
            document.removeEventListener('keydown', keyHandler);
            if (score >= 50) unlockAchievement('snake');
            ctx.fillStyle = '#fff';
            ctx.font = '30px Outfit';
            ctx.textAlign = 'center';
            ctx.fillText('Game Over!', 200, 200);
            return;
        }
        
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
            score++;
            document.getElementById('snake-score').textContent = score;
            food = {x:Math.floor(Math.random()*19+1)*box,y:Math.floor(Math.random()*19+1)*box};
        } else snake.pop();
    }
    game = setInterval(draw, 100);
};

window.closeGame = function() { document.getElementById('game-overlay')?.classList.remove('active'); };
