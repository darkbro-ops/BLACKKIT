/* BLACKKIT v2: landing page, global search, type filters, inline guides, favorites.
   No overlays/popups: tool name click opens its website directly. */
(function () {
  const ORDER = [
    "Recon & Information Gathering","OSINT Tools","OSINT Modules & Transforms","Vulnerability Scanners",
    "Web App Exploitation","Web Fuzzers & Crawlers","Password Attacks — Offline","Password Attacks — Online",
    "Wordlists & Generators","Wireless Attacks","Network Sniffing & Spoofing","Network Scanners & Mapping",
    "Exploitation Frameworks","Post-Exploitation & C2","Privilege Escalation","Persistence & Backdoor Detection",
    "Social Engineering","Phishing Toolkits","Anonymity & OPSEC","VPN, Proxy & Tunneling",
    "Reverse Engineering","Binary Analysis & Debugging","Malware Analysis","Digital Forensics",
    "Incident Response & Logging","Mobile Security","Cloud Security","Container & Kubernetes Security",
    "IoT & Hardware Hacking","Reporting & Utilities","Android APK Releases"
  ];

  const DESC = {
    "Recon & Information Gathering": "Active and passive reconnaissance: subdomain discovery, port scanning, DNS, host fingerprinting.",
    "OSINT Tools": "Open-source intelligence platforms: people, domains, emails, breach data, geoint, social media.",
    "OSINT Modules & Transforms": "Individual modules, transforms and collectors that plug into OSINT platforms.",
    "Vulnerability Scanners": "Automated vulnerability assessment for networks, web apps and infrastructure.",
    "Web App Exploitation": "SQLi, XSS, LFI/RFI, deserialization and other web exploitation tooling.",
    "Web Fuzzers & Crawlers": "Content discovery, directory brute-force, parameter and endpoint fuzzing.",
    "Password Attacks — Offline": "Hash cracking, GPU rigs and offline credential recovery.",
    "Password Attacks — Online": "Brute-force, spraying and credential-stuffing against live services.",
    "Wordlists & Generators": "Dictionary files, rule sets and mask/pattern generators.",
    "Wireless Attacks": "Wi-Fi, Bluetooth, SDR and RFID attack tooling — monitor mode, capture, deauth, evil twin.",
    "Network Sniffing & Spoofing": "Traffic capture, MITM, ARP/DNS spoofing, credential extraction from the wire.",
    "Network Scanners & Mapping": "Host discovery, service enumeration and network mapping.",
    "Exploitation Frameworks": "Metasploit and friends: exploit databases, automation, payload generation.",
    "Post-Exploitation & C2": "Command-and-control frameworks, implant frameworks and lateral movement.",
    "Privilege Escalation": "Local enumeration and escalation scripts for Linux and Windows.",
    "Persistence & Backdoor Detection": "Persistence mechanisms, rootkit hunting and backdoor detection.",
    "Social Engineering": "Human-layer attack frameworks and awareness-testing tools.",
    "Phishing Toolkits": "Phishing simulation, page cloning, email spoofing and campaign frameworks (authorized testing only).",
    "Anonymity & OPSEC": "Tor, anonymity networks, metadata scrubbing and operational security.",
    "VPN, Proxy & Tunneling": "Tunneling, pivoting, SOCKS chains and covert channels.",
    "Reverse Engineering": "Disassemblers, decompilers and static analysis suites.",
    "Binary Analysis & Debugging": "Dynamic analysis: debuggers, tracers, instrumentation frameworks.",
    "Malware Analysis": "Sandboxing, unpacking, YARA, behavior analysis and triage tooling.",
    "Digital Forensics": "Disk, memory and mobile forensics suites and their plugin ecosystems.",
    "Incident Response & Logging": "IR collection, log analysis, timeline creation and detection engineering.",
    "Mobile Security": "Android/iOS pentesting: APK analysis, runtime manipulation, device assessment.",
    "Cloud Security": "AWS/Azure/GCP auditing, misconfiguration scanning and cloud pentesting.",
    "Container & Kubernetes Security": "Docker/K8s scanning, runtime security and escape testing.",
    "IoT & Hardware Hacking": "Firmware extraction, UART/JTAG, RFID/NFC and embedded analysis.",
    "Reporting & Utilities": "Documentation, screenshot, note-taking and pentest-report tooling.",
    "Android APK Releases": "Official APK sources for mobile security apps — Termux, NetHunter, Tor, firewalls and practice APKs. F-Droid/GitHub releases only."
  };

  const ICON = {
    "Recon & Information Gathering":"🔍","OSINT Tools":"🌐","OSINT Modules & Transforms":"🧩",
    "Vulnerability Scanners":"🛡️","Web App Exploitation":"💉","Web Fuzzers & Crawlers":"🕷️",
    "Password Attacks — Offline":"🔓","Password Attacks — Online":"🎯","Wordlists & Generators":"📜",
    "Wireless Attacks":"📡","Network Sniffing & Spoofing":"🐾","Network Scanners & Mapping":"🗺️",
    "Exploitation Frameworks":"💣","Post-Exploitation & C2":"👾","Privilege Escalation":"⬆️",
    "Persistence & Backdoor Detection":"🚪","Social Engineering":"🎭","Phishing Toolkits":"🎣",
    "Anonymity & OPSEC":"🕶️","VPN, Proxy & Tunneling":"🕳️","Reverse Engineering":"🔬",
    "Binary Analysis & Debugging":"🧪","Malware Analysis":"🦠","Digital Forensics":"🗄️",
    "Incident Response & Logging":"🚨","Mobile Security":"📱","Cloud Security":"☁️",
    "Container & Kubernetes Security":"🐳","IoT & Hardware Hacking":"🔌","Reporting & Utilities":"📊",
    "Android APK Releases":"🤖"
  };

  const RAW = window.BLACKKIT_DATA || {};
  const DATA = {};
  Object.keys(RAW).forEach(c => {
    DATA[c] = RAW[c]
      .map(e => e.length > 4 ? [e[0], e[1], e[2], e[4]] : e.slice(0, 4))
      .filter(e => e[0] && !/placeholder removed/.test(e[1]) && !/placeholder removed|n\/a|dup\?/.test(e[0]));
  });
  const cats = ORDER.filter(c => DATA[c] && DATA[c].length);

  function installType(cmd) {
    const s = (cmd || "").toLowerCase();
    if (s.startsWith("open ") || s.startsWith("register") || s.startsWith("sign up") || s.startsWith("purchase") || s.includes("download from")) return "web";
    if (s.startsWith("download")) return "binary";
    if (s.includes("docker")) return "docker";
    if (s.startsWith("go install") || s.startsWith("go get")) return "go";
    if (s.startsWith("pip") || s.includes("pip3 install")) return "pip";
    if (s.startsWith("npm")) return "npm";
    if (s.startsWith("cargo")) return "cargo";
    if (s.startsWith("gem")) return "gem";
    if (s.startsWith("brew")) return "brew";
    if (s.startsWith("sudo apt") || s.startsWith("apt")) return "apt";
    if (s.startsWith("git clone") || s.includes("git clone")) return "git";
    if (s.startsWith("pkg install")) return "apt";
    return "other";
  }

  function buildAutoGuide(name, cmd) {
    const t = installType(cmd);
    const G = window.BLACKKIT_GUIDES || {};
    if (G[name.toLowerCase()] || G[name]) return G[name.toLowerCase()] || G[name];
    const steps = [];
    switch (t) {
      case "apt":
        steps.push({ t: "1. Update package index", c: "sudo apt update" });
        steps.push({ t: "2. Install", c: cmd });
        steps.push({ t: "3. Verify", c: "Run the tool's --version or -h flag" });
        break;
      case "pip":
        steps.push({ t: "1. Ensure Python 3 + pip", c: "sudo apt install python3 python3-pip" });
        steps.push({ t: "2. Install (a venv is recommended)", c: "python3 -m pip install --user " + cmd.replace(/^pip3?\s+install\s+/, "") });
        steps.push({ t: "3. Verify", c: "Check that the entrypoint is on your PATH: ~/.local/bin" });
        break;
      case "go":
        steps.push({ t: "1. Install Go 1.20+", c: "sudo apt install golang-go  ||  download from go.dev/dl" });
        steps.push({ t: "2. Add Go binaries to PATH", c: "echo 'export PATH=$PATH:~/go/bin' >> ~/.bashrc && source ~/.bashrc" });
        steps.push({ t: "3. Install", c: cmd });
        break;
      case "npm":
        steps.push({ t: "1. Install Node.js", c: "sudo apt install nodejs npm" });
        steps.push({ t: "2. Install globally", c: cmd });
        break;
      case "cargo":
        steps.push({ t: "1. Install Rust", c: "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh" });
        steps.push({ t: "2. Install", c: cmd });
        break;
      case "gem":
        steps.push({ t: "1. Install Ruby", c: "sudo apt install ruby-full" });
        steps.push({ t: "2. Install the gem", c: cmd });
        break;
      case "brew":
        steps.push({ t: "1. Install Homebrew", c: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"' });
        steps.push({ t: "2. Install", c: cmd });
        break;
      case "git":
        steps.push({ t: "1. Ensure git + python", c: "sudo apt install git python3 python3-pip" });
        steps.push({ t: "2. Clone the repository", c: cmd.split("&&")[0].trim() });
        steps.push({ t: "3. Install dependencies", c: "cd <repo> && pip3 install -r requirements.txt" });
        break;
      case "docker":
        steps.push({ t: "1. Install Docker", c: "curl -fsSL https://get.docker.com | sh" });
        steps.push({ t: "2. Run it", c: cmd });
        break;
      case "web":
        steps.push({ t: "1. Open the official page", c: cmd, n: "Web service — no installation required." });
        break;
      case "binary":
        steps.push({ t: "1. Download the release", c: cmd });
        steps.push({ t: "2. Install / run", c: "chmod +x <binary> && ./<binary> --help" });
        break;
      default:
        steps.push({ t: "1. Follow the documented command", c: cmd, n: "Check the linked project page for prerequisites." });
    }
    return { prereq: [], steps: steps, verify: "Run the tool with --help / --version", extra: null };
  }

  /* ---------- state ---------- */
  let current = cats[0];
  let q = "";
  let typeFilter = "all";
  let favOnly = false;
  let sortCol = -1;
  let sortDir = 1;
  let favs = new Set(JSON.parse(localStorage.getItem("bk_favs") || "[]"));
  const saveFavs = () => localStorage.setItem("bk_favs", JSON.stringify([...favs]));
  const isFav = name => favs.has(name);

  const TYPES = ["all","apt","pip","go","docker","git","npm","cargo","gem","brew","web","binary","other"];
  const app = document.getElementById("app");
  const searchEl = document.getElementById("search");

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  }

  function copyText(t) {
    if (!t) return;
    if (navigator.clipboard) navigator.clipboard.writeText(t);
  }

  function totalTools() { return cats.reduce((a, c) => a + DATA[c].length, 0); }
  function typeCounts() {
    const t = {};
    cats.forEach(c => DATA[c].forEach(e => { const k = installType(e[2]); t[k] = (t[k] || 0) + 1; }));
    return t;
  }

  /* ---------- routing ---------- */
  function setHash(h) {
    if (location.hash !== h) history.replaceState(null, "", h);
  }
  function route() {
    const h = location.hash || "#home";
    if (h.startsWith("#cat/")) {
      const name = decodeURIComponent(h.slice(5));
      current = cats.includes(name) ? name : cats[0];
      renderCategory();
    } else if (h.startsWith("#q/")) {
      q = decodeURIComponent(h.slice(3));
      searchEl.value = q;
      renderResults();
    } else {
      q = "";
      renderHome();
    }
  }
  window.addEventListener("hashchange", route);

  /* ---------- home ---------- */
  function renderHome() {
    stopMatrix();
    startMatrix();
    const tc = typeCounts();
    app.innerHTML =
      '<section class="hero">' +
        '<h1>◢ BLACKKIT</h1>' +
        '<p class="sub">The security arsenal: ' + totalTools() + ' tools · ' + cats.length + ' categories · install guides for every tool</p>' +
        '<input id="bigSearch" class="bigsearch" type="search" placeholder="Search everything: nmap, burp, sqlmap, termux…" autocomplete="off">' +
        '<div class="statsbar">' +
          '<span class="stat"><b>' + totalTools() + '</b>tools</span>' +
          '<span class="stat"><b>' + cats.length + '</b>categories</span>' +
          '<span class="stat"><b>' + (tc.apt || 0) + '</b>apt/pkg</span>' +
          '<span class="stat"><b>' + (tc.pip || 0) + '</b>python/pip</span>' +
          '<span class="stat"><b>' + (tc.go || 0) + '</b>go</span>' +
          '<span class="stat"><b>' + (tc.docker || 0) + '</b>docker</span>' +
          '<span class="stat"><b>' + (tc.web || 0) + '</b>web/binary</span>' +
          '<span class="stat"><b>' + favs.size + '</b>favorites</span>' +
        '</div>' +
      '</section>' +
      '<section class="catgrid" id="catgrid"></section>';

    const grid = document.getElementById("catgrid");
    cats.forEach(c => {
      const d = document.createElement("div");
      d.className = "catcard";
      d.innerHTML =
        '<span class="ic">' + (ICON[c] || "🧰") + '</span>' +
        '<h3>' + esc(c) + '</h3>' +
        '<span class="cnt">' + DATA[c].length + ' tools</span>' +
        '<p>' + esc((DESC[c] || "").slice(0, 110)) + '…</p>';
      d.onclick = () => { location.hash = "#cat/" + encodeURIComponent(c); };
      grid.appendChild(d);
    });

    const big = document.getElementById("bigSearch");
    big.value = q;
    big.addEventListener("input", () => {
      const v = big.value.trim();
      if (v.length >= 2) { q = v; location.hash = "#q/" + encodeURIComponent(v); }
      else if (!v) { q = ""; route(); }
    });
  }

  /* ---------- category ---------- */
  function renderCategory() {
    stopMatrix();
    app.innerHTML =
      '<div class="layout">' +
        '<aside id="side"></aside>' +
        '<section class="catview" id="catview"></section>' +
      '</div>';
    renderSide();
    renderCatTable();
  }

  function renderSide() {
    const side = document.getElementById("side");
    side.innerHTML = "";
    cats.forEach(c => {
      const d = document.createElement("div");
      d.className = "sideitem" + (c === current ? " active" : "");
      d.innerHTML = '<span>' + (ICON[c] || "🧰") + '</span><span>' + esc(c.replace(/ & |— /g, " ")) + '</span><span class="n">' + DATA[c].length + '</span>';
      d.onclick = () => { typeFilter = "all"; sortCol = -1; location.hash = "#cat/" + encodeURIComponent(c); };
      side.appendChild(d);
    });
  }

  function renderCatTable() {
    const view = document.getElementById("catview");
    view.innerHTML =
      '<h2>' + (ICON[current] || "🧰") + ' ' + esc(current) + '</h2>' +
      '<p class="catdesc">' + esc(DESC[current] || "") + '</p>' +
      '<div class="chips" id="chips"></div>' +
      '<div id="tbl"></div>';
    renderChips();
    renderTable(document.getElementById("tbl"), filteredRows(DATA[current]), current, false);
  }

  function renderChips() {
    const box = document.getElementById("chips");
    if (!box) return;
    box.innerHTML = "";
    TYPES.forEach(t => {
      const s = document.createElement("span");
      s.className = "chip" + (typeFilter === t ? " on" : "");
      s.textContent = t.toUpperCase();
      s.onclick = () => { typeFilter = t; renderCatTable(); };
      box.appendChild(s);
    });
    const fs = document.createElement("span");
    fs.className = "chip" + (favOnly ? " on" : "");
    fs.textContent = (favOnly ? "★" : "☆") + " FAVORITES";
    fs.onclick = () => { favOnly = !favOnly; renderCatTable(); syncFavBtn(); };
    box.appendChild(fs);
  }

  function filteredRows(rows) {
    let r = rows.slice();
    if (q) r = r.filter(e => e.join(" ").toLowerCase().includes(q.toLowerCase()));
    if (typeFilter !== "all") r = r.filter(e => installType(e[2]) === typeFilter);
    if (favOnly) r = r.filter(e => isFav(e[0]));
    if (sortCol >= 0) {
      r.sort((a, b) => {
        const x = (a[sortCol] || "").toString().toLowerCase();
        const y = (b[sortCol] || "").toString().toLowerCase();
        return x < y ? -sortDir : x > y ? sortDir : 0;
      });
    }
    return r;
  }

  /* ---------- results (global search) ---------- */
  function renderResults() {
    stopMatrix();
    const groups = [];
    cats.forEach(c => {
      const r = DATA[c].filter(e => e.join(" ").toLowerCase().includes(q.toLowerCase()));
      if (r.length) groups.push([c, r]);
    });
    app.innerHTML = '<section class="catview" style="max-width:1400px;margin:0 auto;" id="resview"></section>';
    const view = document.getElementById("resview");
    const total = groups.reduce((a, g) => a + g[1].length, 0);
    view.innerHTML = '<h2>🔍 Search: "' + esc(q) + '"</h2><p class="catdesc">' + total + ' results across ' + groups.length + ' categories</p>';
    if (!groups.length) {
      view.innerHTML += '<p id="noRes">No tools matched. Try a shorter keyword.</p>';
      return;
    }
    groups.forEach(([c, r]) => {
      const h = document.createElement("div");
      h.className = "grouphead";
      h.innerHTML = (ICON[c] || "🧰") + " " + esc(c) + "<span>" + r.length + " tools — open category →</span>";
      h.onclick = () => { location.hash = "#cat/" + encodeURIComponent(c); };
      view.appendChild(h);
      const tbl = document.createElement("div");
      view.appendChild(tbl);
      renderTable(tbl, r, c, true);
    });
  }

  /* ---------- shared table ---------- */
  function renderTable(host, rows, catName, inSearch) {
    const openGuides = new Set();
    function draw() {
      host.innerHTML = "";
      if (!rows.length) {
        host.innerHTML = '<p id="noRes">Nothing here' + (favOnly ? " — no favorites yet (click ☆ on a tool)" : "") + '.</p>';
        return;
      }
      const table = document.createElement("table");
      table.innerHTML =
        "<thead><tr>" +
        "<th>#</th><th>★</th><th>Tool / Module</th><th>Description</th><th>Install / Usage</th><th>Type</th><th>Link</th><th>Guide</th>" +
        "</tr></thead>";
      const tbody = document.createElement("tbody");
      rows.forEach((e, i) => {
        const tr = document.createElement("tr");
        tr.className = "row";
        tr.innerHTML =
          '<td class="idx">' + (i + 1) + "</td>" +
          '<td><span class="row-star ' + (isFav(e[0]) ? "faved" : "") + '">' + (isFav(e[0]) ? "★" : "☆") + "</span></td>" +
          '<td><span class="tname" title="' + (e[3] ? "Click to open the tool's website" : "Click to copy install command") + '">' + esc(e[0]) + "</span></td>" +
          "<td>" + esc(e[1]) + "</td>" +
          '<td><span class="cmd" title="Click to copy">' + esc(e[2]) + "</span></td>" +
          '<td><span class="type-badge type-' + installType(e[2]) + '">' + installType(e[2]).toUpperCase() + "</span></td>" +
          "<td>" + (e[3] ? '<a href="' + esc(e[3]) + '" target="_blank" rel="noopener">open ↗</a>' : "") + "</td>" +
          '<td><span class="guidebtn">📖 guide</span></td>';
        tr.querySelector(".row-star").onclick = ev => {
          ev.stopPropagation();
          if (favs.has(e[0])) favs.delete(e[0]); else favs.add(e[0]);
          saveFavs(); syncFavBtn();
          ev.target.classList.toggle("faved", favs.has(e[0]));
          ev.target.textContent = favs.has(e[0]) ? "★" : "☆";
        };
        tr.querySelector(".tname").onclick = () => {
          if (e[3]) window.open(e[3], "_blank", "noopener");
          else copyText(e[2]);
        };
        tr.querySelector(".cmd").onclick = ev => { ev.stopPropagation(); copyText(e[2]); ev.target.title = "Copied ✓"; };
        tr.querySelector(".guidebtn").onclick = () => {
          const key = e[0];
          if (openGuides.has(key)) { openGuides.delete(key); draw(); return; }
          openGuides.clear();
          openGuides.add(key);
          draw();
          const gr = host.querySelector("tr.guiderow");
          if (gr && gr.scrollIntoView) gr.scrollIntoView({ block: "nearest", behavior: "smooth" });
        };
        tbody.appendChild(tr);
        if (openGuides.has(e[0])) tbody.appendChild(buildGuideRow(e));
      });
      table.appendChild(tbody);
      const ths = table.querySelectorAll("th");
      [0, 2, 5].forEach((col, k) => {
        ths[col].onclick = () => {
          const map = { 0: 0, 2: 0, 5: 2 };
          if (k === 0) { sortCol = -1; draw(); return; }
          sortCol = k === 2 ? 0 : 2;
          sortDir = -sortDir;
          const sorted = rows.slice().sort((a, b) => {
            const x = (a[sortCol] || "").toString().toLowerCase();
            const y = (b[sortCol] || "").toString().toLowerCase();
            return x < y ? -sortDir : x > y ? sortDir : 0;
          });
          rows.length = 0;
          rows.push(...sorted);
          draw();
        };
      });
      host.appendChild(table);
    }
    draw();
  }

  function buildGuideRow(e) {
    const tr = document.createElement("tr");
    tr.className = "guiderow";
    const td = document.createElement("td");
    td.colSpan = 8;
    const g = buildAutoGuide(e[0], e[2]);
    let html = "";
    if (g.prereq && g.prereq.length) {
      html += "<h3>⚡ Prerequisites</h3><p>" + esc(g.prereq.join(" · ")) + "</p>";
    }
    (g.steps || []).forEach(st => {
      html += "<h3>" + esc(st.t) + "</h3><pre title='Click to copy'>" + esc(st.c) + "</pre>" + (st.n ? "<p>" + esc(st.n) + "</p>" : "");
    });
    if (g.verify) html += "<h3>✔ Verify</h3><p>" + esc(g.verify) + "</p>";
    if (g.extra) html += "<h3>💡 Pro tip</h3><p>" + esc(g.extra) + "</p>";
    if (e[3]) html += "<h3>🔗 Official page</h3><p><a href='" + esc(e[3]) + "' target='_blank' rel='noopener'>" + esc(e[3]) + "</a></p>";
    td.innerHTML = html;
    td.querySelectorAll("pre").forEach(p => {
      p.onclick = () => { copyText(p.textContent); p.title = "Copied ✓"; };
    });
    tr.appendChild(td);
    return tr;
  }

  /* ---------- header controls ---------- */
  document.getElementById("brandBtn").onclick = () => { location.hash = "#home"; };
  const favBtn = document.getElementById("favBtn");
  function syncFavBtn() {
    favBtn.classList.toggle("on", favOnly);
    favBtn.textContent = (favOnly ? "★" : "☆") + " Favorites";
  }
  favBtn.onclick = () => {
    favOnly = !favOnly;
    syncFavBtn();
    if (location.hash.startsWith("#cat/")) renderCatTable();
    else if (location.hash.startsWith("#q/")) renderResults();
  };
  searchEl.addEventListener("input", () => {
    const v = searchEl.value.trim();
    if (v.length >= 2) { q = v; if (!location.hash.startsWith("#q/")) location.hash = "#q/" + encodeURIComponent(v); else renderResults(); }
    else if (!v && location.hash.startsWith("#q/")) location.hash = "#home";
  });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== searchEl) { e.preventDefault(); searchEl.focus(); }
    if (e.key === "Escape" && document.activeElement === searchEl) { searchEl.value = ""; q = ""; location.hash = "#home"; searchEl.blur(); }
  });

  /* ---------- matrix rain ---------- */
  let matrixTimer = null;
  function startMatrix() {
    const cv = document.getElementById("matrix");
    if (!cv || matrixTimer) return;
    const ctx = cv.getContext("2d");
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    const chars = "01ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿABCDEF$#@".split("");
    const cols = Math.floor(cv.width / 16);
    const drops = Array(cols).fill(0).map(() => Math.random() * -50);
    ctx.font = "13px monospace";
    matrixTimer = setInterval(() => {
      ctx.fillStyle = "rgba(5,7,11,.18)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#00ff9c";
      drops.forEach((y, i) => {
        const t = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(t, i * 16, y * 16);
        drops[i] = y * 16 > cv.height && Math.random() > .97 ? 0 : y + 1;
      });
    }, 90);
  }
  function stopMatrix() {
    if (matrixTimer) { clearInterval(matrixTimer); matrixTimer = null; }
    const cv = document.getElementById("matrix");
    if (cv) { const ctx = cv.getContext("2d"); ctx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- boot ---------- */
  syncFavBtn();
  route();
})();
