/* BLACKKIT app logic: tabs, search, sort, favorites, install guides, stats */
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

  const RAW = window.BLACKKIT_DATA || {};
  const DATA = {};
  Object.keys(RAW).forEach(c => {
    DATA[c] = RAW[c]
      .map(e => e.length > 4 ? [e[0], e[1], e[2], e[4]] : e.slice(0, 4))
      .filter(e => e[0] && !/placeholder removed/.test(e[1]) && !/placeholder removed|n\/a|dup\?/.test(e[0]));
  });

  const tabsEl = document.getElementById("tabs");
  const tbody = document.getElementById("tbody");
  const titleEl = document.getElementById("catTitle");
  const countEl = document.getElementById("catCount");
  const descEl = document.getElementById("catDesc");
  const searchEl = document.getElementById("search");
  const noRes = document.getElementById("noRes");
  const copyBtn = document.getElementById("copyBtn");
  const favBtn = document.getElementById("favBtn");
  const modal = document.getElementById("modal");

  let current = ORDER[0];
  let sortDir = 1;
  let sortCol = -1;
  let selectedRow = null;
  let favOnly = false;
  let favs = new Set(JSON.parse(localStorage.getItem("bk_favs") || "[]"));

  const saveFavs = () => localStorage.setItem("bk_favs", JSON.stringify([...favs]));
  const isFav = name => favs.has(name);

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
        steps.push({ t: "3. Verify", c: "Run the tool's --version or -h flag", n: "Most apt tools respond to --help." });
        break;
      case "pip":
        steps.push({ t: "1. Ensure Python 3 + pip", c: "sudo apt install python3 python3-pip" });
        steps.push({ t: "2. Install (a venv is recommended)", c: "python3 -m pip install --user " + cmd.replace(/^pip3?\s+install\s+/, "") });
        steps.push({ t: "3. Verify", c: "Check that the entrypoint is on your PATH: ~/.local/bin", n: "Add it: echo 'export PATH=$PATH:~/.local/bin' >> ~/.bashrc" });
        break;
      case "go":
        steps.push({ t: "1. Install Go 1.20+", c: "sudo apt install golang-go  ||  download from go.dev/dl" });
        steps.push({ t: "2. Add Go binaries to PATH", c: "echo 'export PATH=$PATH:~/go/bin' >> ~/.bashrc && source ~/.bashrc" });
        steps.push({ t: "3. Install", c: cmd });
        steps.push({ t: "4. Verify", c: "Run the binary name with --version" });
        break;
      case "npm":
        steps.push({ t: "1. Install Node.js", c: "sudo apt install nodejs npm" });
        steps.push({ t: "2. Install globally", c: cmd });
        steps.push({ t: "3. Verify", c: "node --version && npm --version" });
        break;
      case "cargo":
        steps.push({ t: "1. Install Rust", c: "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh" });
        steps.push({ t: "2. Install", c: cmd });
        steps.push({ t: "3. Verify", c: "cargo --version (binaries land in ~/.cargo/bin)" });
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
        steps.push({ t: "3. Install dependencies", c: "cd <repo> && pip3 install -r requirements.txt", n: "Check the repo README for its exact dependency step." });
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
        steps.push({ t: "2. Install / run", c: "chmod +x <binary> && ./<binary> --help", n: "Each project differs — check its README." });
        break;
      default:
        steps.push({ t: "1. Follow the documented command", c: cmd, n: "Check the linked project page for prerequisites." });
    }
    return { prereq: [], steps: steps, verify: "Run the tool with --help / --version", extra: null };
  }

  const cats = ORDER.filter(c => DATA[c] && DATA[c].length);

  function buildTabs() {
    tabsEl.innerHTML = "";
    cats.forEach((c, i) => {
      const t = document.createElement("div");
      t.className = "tab" + (c === current ? " active" : "");
      t.innerHTML = (i + 1) + ". " + c.replace(/ & |— /g, " ") + ' <span class="n">' + DATA[c].length + "</span>";
      t.title = c;
      t.onclick = () => { current = c; buildTabs(); render(); window.scrollTo(0, 0); };
      tabsEl.appendChild(t);
    });
  }

  function rows() {
    let r = DATA[current].slice();
    const q = searchEl.value.trim().toLowerCase();
    if (q) r = r.filter(e => e.join(" ").toLowerCase().includes(q));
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

  function toggleFav(name, el) {
    if (favs.has(name)) favs.delete(name); else favs.add(name);
    saveFavs();
    if (el) el.classList.toggle("faved", favs.has(name));
    if (el) el.textContent = favs.has(name) ? "★" : "☆";
    renderStats();
  }

  function render() {
    const r = rows();
    titleEl.textContent = current;
    descEl.textContent = DESC[current] || "";
    countEl.textContent = r.length + (favOnly ? " favorites" : " entries");
    tbody.innerHTML = "";
    r.forEach((e, i) => {
      const tr = document.createElement("tr");
      const star = isFav(e[0]) ? "faved" : "";
      tr.innerHTML =
        '<td class="idx">' + (i + 1) + "</td>" +
        '<td><span class="row-star ' + star + '" data-fav="' + esc(e[0]) + '">' + (isFav(e[0]) ? "★" : "☆") + "</span></td>" +
        '<td class="tname" title="Click to open the tool\'s website">' + esc(e[0]) + "</td>" +
        "<td>" + esc(e[1]) + "</td>" +
        '<td><span class="cmd" title="Click to copy">' + esc(e[2]) + "</span></td>" +
        '<td><span class="type-badge type-' + installType(e[2]) + '">' + installType(e[2]).toUpperCase() + "</span></td>" +
        '<td>' + (e[3] ? '<a href="' + esc(e[3]) + '" target="_blank" rel="noopener">open ↗</a>' : "") + "</td>";
      tr.querySelector(".row-star").onclick = ev => { ev.stopPropagation(); toggleFav(e[0], ev.target); };
      tr.querySelector(".tname").onclick = () => {
        if (e[3]) window.open(e[3], "_blank", "noopener");
        else openModal(e);
      };
      tr.querySelector(".cmd").onclick = ev => { ev.stopPropagation(); copyText(e[2]); };
      tr.onclick = () => {
        if (selectedRow) selectedRow.classList.remove("selected");
        selectedRow = tr; tr.classList.add("selected");
      };
      tr.ondblclick = () => copyText(e[2]);
      tbody.appendChild(tr);
    });
    noRes.classList.toggle("hidden", r.length > 0);
    renderStats();
  }

  function renderStats() {
    let total = 0, types = {};
    cats.forEach(c => DATA[c].forEach(e => { total++; const t = installType(e[2]); types[t] = (types[t] || 0) + 1; }));
    document.querySelector(".tag").textContent = "Security Arsenal — " + cats.length + " Categories · " + total.toLocaleString() + "+ Tools";
    const s = (id, label, val) => { const el = document.getElementById(id); if (el) el.innerHTML = "<b>" + val + "</b> " + label; };
    s("statTools", "tools", total.toLocaleString());
    s("statCats", "categories", cats.length);
    s("statApt", "apt/pkg", types.apt || 0);
    s("statPip", "python/pip", types.pip || 0);
    s("statGo", "go", types.go || 0);
    s("statDocker", "docker", types.docker || 0);
    s("statWeb", "web/binary", (types.web || 0) + (types.binary || 0));
    s("statFav", "favorites", favs.size);
  }

  function openModal(e) {
    const g = buildAutoGuide(e[0], e[2]);
    document.getElementById("mTitle").textContent = e[0];
    document.getElementById("mType").textContent = installType(e[2]).toUpperCase() + " install";
    document.getElementById("mDesc").textContent = e[1];
    const steps = document.getElementById("mSteps");
    steps.innerHTML = "";
    if (g.prereq && g.prereq.length) {
      const pre = document.createElement("div");
      pre.className = "guide-step";
      pre.innerHTML = "<h3>⚡ Prerequisites</h3><p>" + esc(g.prereq.join(" · ")) + "</p>";
      steps.appendChild(pre);
    }
    (g.steps || []).forEach(st => {
      const d = document.createElement("div");
      d.className = "guide-step";
      d.innerHTML = "<h3>" + esc(st.t) + "</h3><pre title='Click to copy'>" + esc(st.c) + "</pre>" + (st.n ? "<p>" + esc(st.n) + "</p>" : "");
      d.querySelector("pre").onclick = ev => copyText(ev.target.textContent);
      steps.appendChild(d);
    });
    if (g.verify) {
      const v = document.createElement("div");
      v.className = "guide-step";
      v.innerHTML = "<h3>✔ Verify</h3><p>" + esc(g.verify) + "</p>";
      steps.appendChild(v);
    }
    if (g.extra) {
      const x = document.createElement("div");
      x.className = "guide-step";
      x.innerHTML = "<h3>💡 Pro tip</h3><p>" + esc(g.extra) + "</p>";
      steps.appendChild(x);
    }
    modal.classList.remove("hidden");
  }

  document.getElementById("mClose").onclick = () => modal.classList.add("hidden");
  modal.onclick = ev => { if (ev.target === modal) modal.classList.add("hidden"); };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  }

  function copyText(t) {
    if (!t) return;
    if (navigator.clipboard) navigator.clipboard.writeText(t);
    copyBtn.textContent = "✓ Copied";
    setTimeout(() => (copyBtn.textContent = "⧉ Copy CMD"), 1200);
  }

  copyBtn.onclick = () => {
    if (selectedRow) copyText(selectedRow.querySelector(".cmd").textContent);
    else copyText(rows()[0] && rows()[0][2]);
  };

  favBtn.onclick = () => {
    favOnly = !favOnly;
    favBtn.classList.toggle("on", favOnly);
    favBtn.textContent = (favOnly ? "★" : "☆") + " Favorites";
    render();
  };

  document.getElementById("favToggleCat").onclick = () => {
    if (selectedRow) {
      const name = selectedRow.querySelector(".tname").textContent;
      toggleFav(name, selectedRow.querySelector(".row-star"));
    }
  };

  document.querySelectorAll("thead th").forEach((th, i) => {
    if (i === 0 || i === 1 || i === 5 || i === 6) return;
    th.onclick = () => {
      const col = i - 2;
      sortDir = sortCol === col ? -sortDir : 1;
      sortCol = col;
      render();
    };
  });

  searchEl.addEventListener("input", render);
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== searchEl) { e.preventDefault(); searchEl.focus(); }
    if (e.key === "Escape") {
      if (!modal.classList.contains("hidden")) modal.classList.add("hidden");
      else if (document.activeElement === searchEl) { searchEl.value = ""; render(); searchEl.blur(); }
    }
  });

  buildTabs();
  render();
})();
