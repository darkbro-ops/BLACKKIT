# ◢ BLACKKIT — Security Arsenal

A curated, educational index of **3,100+ publicly documented security tools** across **31 categories**, built with vanilla HTML/CSS/JS. No build step, no dependencies — open `index.html` and go.

## ✨ Features

- **31 category tabs** — Recon, OSINT (tools + 100+ modules), Vuln Scanning, Web Exploitation, Fuzzing, Password Attacks (offline/online), Wordlists, Wireless, MITM, Network Mapping, Exploitation Frameworks, C2, PrivEsc, Persistence, Social Engineering, Phishing, OPSEC, Tunneling, Reverse Engineering, Malware, Forensics, IR, Mobile, Cloud, K8s, IoT, Reporting and **Android APK Releases**
- **Full install guides** — click any tool name for a step-by-step installation modal (prerequisites → install → verify → pro tips), auto-generated per install type plus deep hand-written guides for flagship tools (Nmap, Burp, Metasploit, Hashcat, Ghidra, Nuclei, Volatility 3, MobSF, Termux, Docker)
- **Install-type badges & stats** — every tool is tagged APT / PIP / GO / NPM / CARGO / DOCKER / GIT / WEB, with a live stats bar
- **★ My Arsenal** — star tools as favorites (saved in your browser) and filter to them instantly
- **Global search** (`/`), column sorting, one-click copy of install commands
- **APK releases tab** — official APK sources only (F-Droid / GitHub releases): Termux, Kali NetHunter, Tor, Orbot, firewalls, plus vulnerable practice APKs (DIVA, UnCrackable, InsecureBankv2)

## 🚀 Run it

```bash
# no build needed — just open it
open index.html        # macOS
xdg-open index.html    # Linux
```

Or host it free:

```bash
# GitHub Pages: Settings → Pages → deploy from branch → main → /
```

## 📁 Structure

| File | Purpose |
|---|---|
| `index.html` | Site shell |
| `style.css` | Dark theme UI |
| `app.js` | Tabs, search, favorites, guide modals, stats |
| `data_a.js … data_u.js` | Tool datasets + curated guides |

## ⚠️ Disclaimer

BLACKKIT is for **authorized security testing and education only**. Every tool listed here is publicly documented. Never test systems you do not own or have explicit written permission to assess.
