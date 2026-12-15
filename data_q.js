// BLACKKIT data — part Q: final top-ups to reach 100+ per category
window.BLACKKIT_DATA = window.BLACKKIT_DATA || {};
(function(){
function add(cat, items){
  window.BLACKKIT_DATA[cat] = (window.BLACKKIT_DATA[cat]||[]).concat(items);
}
add("OSINT Tools", [
 ["OpenSanctions","Sanctions/watchlist entity search (web/API)","Open opensanctions.org","https://www.opensanctions.org"],
 ["Aleph (OCCRP — see OSINT list)","Investigative data platform","Open aleph.occrp.org","https://aleph.occrp.org"]
]);
add("Vulnerability Scanners", [
 ["Nessus Essentials CLI (nessuscli)","Manages Nessus from command line","/opt/nessus/sbin/nessuscli","https://docs.tenable.com"],
 ["OpenVAS CLI: omp / gvm-cli","Automates OpenVAS scans","gvm-cli --xml '<get_targets/>'","https://github.com/greenbone/gvm-tools"],
 ["Burp Pro: Burp Scanner (dup? remove)","placeholder removed","","" ],
 ["Nuclei: workflow mode","Runs template chains/workflows","nuclei -w workflows/ -u target","https://docs.projectdiscovery.io/tools/nuclei"],
 ["Nuclei: -retries / -rla","Rate limiting and retries","nuclei -rl 100 -rla 10 -u target","https://docs.projectdiscovery.io/tools/nuclei"],
 ["Nuclei: -proxy","Routes nuclei through proxy","nuclei -proxy http://127.0.0.1:8080 -u target","https://docs.projectdiscovery.io/tools/nuclei"],
 ["Nuclei: - interactsh integration","OOB detection built-in","nuclei -iserver oast.fun -u target","https://docs.projectdiscovery.io/tools/nuclei"]
]);
add("Password Attacks — Offline", [
 ["hashcat: -w workload profiles","Tunes GPU workload vs latency","hashcat -w 4 -m 1000 hash.txt w.txt","https://hashcat.net/wiki/doku.php?id=frequently_asked_questions"],
 ["hashcat: -S status/pace","Shows crack pace/ETA","hashcat --status --runtime 300","https://hashcat.net/wiki"]
]);
add("Wireless Attacks", [
 ["Wi-Fi: capture handshake (airodump -w)","Captures handshakes for offline crack","airodump-ng -c 6 --bssid AP -w cap wlan0mon","https://www.aircrack-ng.org"],
 ["Wi-Fi: deauth client (aireplay -0)","Forces handshake via deauth","aireplay-ng -0 5 -a AP -c CLIENT wlan0mon","https://www.aircrack-ng.org"],
 ["Wi-Fi: evil twin (airbase-ng)","Creates fake AP for phishing","airbase-ng -e Corp-WiFi -c 6 wlan0mon","https://www.aircrack-ng.org"],
 ["Wi-Fi: client deauth all (aireplay --deauth 0)","Deauth flood on AP","aireplay-ng --deauth 0 -a AP wlan0mon","https://www.aircrack-ng.org"],
 ["Wi-Fi: beacon flood (mdk4)","Floods fake APs (labs)","mdk4 wlan0mon b -n fake1","https://github.com/aircrack-ng/mdk4"],
 ["Wi-Fi: deauth (mdk4 d)","Advanced deauth modes","mdk4 wlan0mon d -B AP","https://github.com/aircrack-ng/mdk4"],
 ["Wi-Fi: EAPOL flood (mdk4 x)","EAPOL-start flooding (labs)","mdk4 wlan0mon x -t AP","https://github.com/aircrack-ng/mdk4"],
 ["Wi-Fi: fragmentation attack (aireplay -5)","WEP fragmentation attack","aireplay-ng -5 -b AP wlan0mon","https://www.aircrack-ng.org"],
 ["Wi-Fi: ARP replay (aireplay -3)","Accelerates IV collection for WEP","aireplay-ng -3 -b AP -h CLIENT wlan0mon","https://www.aircrack-ng.org"],
 ["Wi-Fi: fake auth (aireplay -1)","Fakes client auth to AP","aireplay-ng -1 0 -e ESSID -a AP -h CLIENT wlan0mon","https://www.aircrack-ng.org"],
 ["Wi-Fi: capture WPS (reaver -vv)","Verbose WPS PIN brute-force","reaver -i wlan0mon -b AP -vv","https://github.com/t6x/reaver-wps-fork-t6x"],
 ["Wi-Fi: WPS Pixie Dust (reaver -K)","Pixie Dust one-shot attack","reaver -i wlan0mon -b AP -K 1","https://github.com/wiire/pixiewps"],
 ["Wi-Fi: handshake conversion (cap2hccapx)","Converts pcap to hashcat format","cap2hccapx cap.pcap out.hccapx","https://github.com/hashcat/hashcat-utils"],
 ["Wi-Fi: PMKID hash extraction (hcxpcapngtool)","Extracts PMKID hash 16800","hcxpcapngtool -o pmkid.16800 capture.pcapng","https://github.com/ZerBea/hcxtools"],
 ["Wi-Fi: PSK candidate gen (hcxhashtool)","Generates PSK candidates from SSID","hcxhashtool -i hash.22000 -P","https://github.com/ZerBea/hcxtools"],
 ["Wi-Fi: wordlist per SSID (hcxpsktool dup? no)","SSID-based password candidate generator","hcxpsktool -c SSID > candidates.txt","https://github.com/ZerBea/hcxtools"],
 ["Wi-Fi: monitor mode (iw dev)","Configures interface modes with iw","iw dev wlan0 interface add mon type monitor","https://wireless.wiki.kernel.org"],
 ["Wi-Fi: rfkill (unblock wireless)","Unblocks wireless interfaces","rfkill unblock all","https://wireless.wiki.kernel.org"]
]);
add("Network Sniffing & Spoofing", [
 ["tcpdump: -s0 (full packet capture)","Captures full packets","tcpdump -i eth0 -s0 -w cap.pcap","https://www.tcpdump.org"]
]);
add("Exploitation Frameworks", [
 ["msf: db workspace (scan tracking)","Manages workspaces/scan results","msf6 > workspace -a pentest1","https://docs.metasploit.com/docs/using-metasploit/intermediate/msf-database"],
 ["msf: services/hosts/vulns","Query stored scan data","msf6 > vulns / services / hosts","https://docs.metasploit.com"],
 ["msf: resource scripts","Automates msf sessions","msf6 > resource script.rc","https://docs.metasploit.com"],
 ["searchsploit --nmap","Searches exploits from nmap XML","searchsploit --nmap scan.xml","https://www.exploit-db.com/searchsploit"]
]);
add("Post-Exploitation & C2", [
 ["msf: post/windows/gather/*","Windows post-exploitation module family","msf6 > run post/windows/gather/enum_applications","https://docs.metasploit.com"],
 ["msf: post/linux/gather/*","Linux post-exploitation module family","msf6 > run post/linux/gather/enum_configs","https://docs.metasploit.com"]
]);
add("Privilege Escalation", [
 ["Linux: /etc/sudoers.d wildcard abuse","Abuses wildcard sudo rules","sudo -l (look for ALL=(ALL) NOPASSWD: /usr/bin/*)","https://gtfobins.github.io"],
 ["Linux: SUID nmap (interactive shell)","Abuses SUID nmap for root shell","nmap --interactive → !sh","https://gtfobins.github.io/gtfobins/nmap"],
 ["Linux: SUID vim (root shell)","Abuses SUID vim","vim -c ':!sh'","https://gtfobins.github.io/gtfobins/vim"],
 ["Linux: SUID find (root shell)","Abuses SUID find exec","find . -exec /bin/sh -p \\;","https://gtfobins.github.io/gtfobins/find"],
 ["Linux: SUID env (root shell)","Abuses SUID env","env /bin/sh -p","https://gtfobins.github.io/gtfobins/env"],
 ["Linux: SUID perl/python (root shell)","Abuses SUID interpreters","perl -e 'exec \"/bin/sh\"'","https://gtfobins.github.io"],
 ["Linux: SUID tar (checkpoint abuse)","Abuses SUID tar checkpoints","tar -cf /dev/null file --checkpoint=1 --checkpoint-action=exec=/bin/sh","https://gtfobins.github.io/gtfobins/tar"],
 ["Linux: SUID zip (root shell)","Abuses SUID zip via UNZIP mode","zip /tmp/x.zip /tmp/x -T -unzip-command='sh -p -c id'","https://gtfobins.github.io/gtfobins/zip"]
]);
add("Social Engineering", [
 ["Pretexting playbook (phone/email scripts)","Call/email scripts for SE tests (reference)","Reference","https://www.social-engineer.org/framework/general-discussion/pretexting"],
 ["OSINT for pretexts (LinkedIn/Google)","Builds realistic pretexts from OSINT","Reference","https://www.social-engineer.org/framework/social-engineering-information-gathering"],
 ["Phishing email templates (gotcha/responsive)","Responsive HTML email templates","git clone https://github.com/alphasender/alpha-responsive-email-template? see repo","https://github.com/topics/email-templates"],
 ["Evilginx2: custom phishlet writing","Writes phishlets for target sites","Edit phishlet YAML files","https://github.com/kgretzky/evilginx2/wiki"],
 ["GoPhish: landing page redirect","Post-submit redirect configuration","gophish → Landing Pages → Redirect To","https://docs.getgophish.com/user-guidedocumentation/landing-pages"],
 ["GoPhish: sending throttling","Controls sending rate to avoid blocks","gophish → Sending Profiles","https://docs.getgophish.com/user-guidedocumentation/sending-profiles"],
 ["SE awareness: phishing red flags (defense)","Training on phishing indicators (defense)","Reference","https://www.sans.org/security-awareness-training/resources/phishing"],
 ["SE awareness: smishing red flags (defense)","Training on SMS phishing (defense)","Reference","https://www.sans.org/security-awareness-training"],
 ["SE awareness: vishing red flags (defense)","Training on voice phishing (defense)","Reference","https://www.sans.org/security-awareness-training"],
 ["SE awareness: USB drops (defense)","USB drop testing methodology (defense)","Reference","https://www.sans.org/white-papers/usb-drop-attacks"],
 ["SE awareness: MFA fatigue (defense)","Training on MFA push-bombing (defense)","Reference","https://www.microsoft.com/security/blog"],
 ["SE awareness: BEC (business email compromise)","Training on BEC attacks (defense)","Reference","https://learn.microsoft.com/microsoft-365/security/office-365-security"],
 ["SET: PowerShell + Empire stager","Uses SET to deliver Empire stagers","setoolkit → 1) → 9)","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Metasploit browser_autopwn2 integration","Uses SET with browser autopwn","setoolkit → 1) → 2) → 99)","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Fake airline/booking templates","Social-engineer template library","setoolkit templates folder","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Twitter/Messenger templates","Fake social media login templates","setoolkit → 1) → 2) → 3)","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Bank/Netflix templates","Fake bank/subscription login pages","setoolkit → 1) → 2) → 3)","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Credential harvester + SMTP","Sends harvested creds via email","setoolkit → config → SENDMAIL","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: WebJack + tabnabbing combo","Combines webjacking/tabnabbing","setoolkit → 1) → 2) → 5)","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Spear-phish with attachment","Sends weaponized attachments","setoolkit → 1) → 1)","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Malicious PDF generator","Generates PDFs with embedded exploits","setoolkit → 1) → 2) → 12)","https://github.com/trustedsec/social-engineer-toolkit"],
 ["SET: Malicious Excel/Word macros","Generates macro-based documents","setoolkit → 1) → 2) → 13)","https://github.com/trustedsec/social-engineer-toolkit"]
]);
add("Phishing Toolkits", [
 ["GoPhish: click/submit tracking pixels","Tracks opens/clicks via 1px images","gophish → Campaigns → Results","https://docs.getgophish.com/user-guidedocumentation/campaigns"],
 ["GoPhish: multiple sending profiles","A/B tests sending infrastructure","gophish → Sending Profiles","https://docs.getgophish.com/user-guidedocumentation/sending-profiles"],
 ["GoPhish: scheduled campaigns","Schedules campaigns over time","gophish → Campaigns → Launch Date","https://docs.getgophish.com/user-guidedocumentation/campaigns"],
 ["GoPhish: IMAP monitoring (replies)","Monitors victim replies via IMAP","gophish → Sending Profiles → IMAP","https://docs.getgophish.com/user-guidedocumentation/imap-monitor"],
 ["GoPhish: custom attachment","Attaches weaponized docs","gophish → Email Templates → Add Attachment","https://docs.getgophish.com/user-guidedocumentation/email-templates"],
 ["GoPhish: multi-URL tracking","Tracks per-recipient URLs","gophish → Landing Pages → URLs","https://docs.getgophish.com/user-guidedocumentation/landing-pages"],
 ["GoPhish: 2FA/MFA phishing pages","Phishing pages with OTP fields","gophish → Landing Pages (custom HTML)","https://docs.getgophish.com/user-guidedocumentation/landing-pages"],
 ["GoPhish: HTTP headers in template","Spoofs Reply-To/Return-Path","gophish → Email Templates → Headers","https://docs.getgophish.com/user-guidedocumentation/email-templates"],
 ["GoPhish: email formats (first.last)","Uses OSINT-derived email formats","gophish → Users & Groups","https://docs.getgophish.com/user-guidedocumentation/users-groups"],
 ["GoPhish: proxy-aware sending","Sends via proxies for geo-diversity","Sending Profiles → Host with proxy","https://docs.getgophish.com/user-guidedocumentation/sending-profiles"],
 ["GoPhish: webhook (SOAR integration)","Sends events to SOAR (Cortex/IRIS)","gophish → Settings → Webhooks","https://docs.getgophish.com/user-guidedocumentation/webhooks"],
 ["GoPhish: API (bulk campaigns)","Automates campaigns via API","POST /api/campaigns/","https://docs.getgophish.com/api-documentation"],
 ["GoPhish: TLS (Let's Encrypt)","Configures TLS for landing pages","certbot + nginx/caddy","https://certbot.eff.org"],
 ["GoPhish: subdomain rotation","Rotates phishing domains","DNS + caddy/nginx","https://docs.getgophish.com/user-guidedocumentation/sending-profiles"],
 ["GoPhish: DNS reputation check","Checks sending domain reputation","Use mxtoolbox","https://mxtoolbox.com/blacklists.aspx"],
 ["GoPhish: SPF/DKIM/DMARC setup","Configures spoofing protection (defense)","Configure DNS TXT records","https://dmarcian.com"],
 ["GoPhish: sender reputation warmup","Warms up new sending domains","Gradual send increases","https://www.mailgun.com/blog"],
 ["GoPhish: click-only campaigns (no creds)","Tests clicks without credential capture","gophish → Landing Pages (redirect)","https://docs.getgophish.com/user-guidedocumentation/campaigns"],
 ["GoPhish: realistic phishing pages (mirror)","Uses httrack-mirrored pages","httrack + gophish landing page","https://docs.getgophish.com/user-guidedocumentation/landing-pages"],
 ["GoPhish: cookie capture (evilginx style)","Captures session cookies","evilginx2 or custom phishlets","https://github.com/kgretzky/evilginx2"],
 ["GoPhish: mass-mail throttling","Controls send rate per hour","gophish → Sending Profiles","https://docs.getgophish.com/user-guidedocumentation/sending-profiles"],
 ["GoPhish: per-user landing pages","Dynamic pages per recipient","gophish → Landing Pages (URL template)","https://docs.getgophish.com/user-guidedocumentation/landing-pages"],
 ["GoPhish: QR-code phishing (quishing)","Embeds QR codes in emails","gophish → Email Templates (QR image)","https://docs.getgophish.com/user-guidedocumentation/email-templates"],
 ["GoPhish: HTML brand cloning","Clones corporate branding","httrack + singlefile + gophish","https://docs.getgophish.com/user-guidedocumentation/landing-pages"],
 ["GoPhish: SMS/smishing via Twilio","Sends SMS phishing via Twilio (authorized)","pip3 install twilio","https://www.twilio.com/docs/sms"],
 ["GoPhish: voice/vishing via Twilio","Runs voice phishing tests (authorized)","pip3 install twilio","https://www.twilio.com/docs/voice"],
 ["GoPhish: MFA-fatigue campaigns","Simulates MFA push-bombing (authorized)","Use evilginx2 + custom pages","https://github.com/kgretzky/evilginx2"],
 ["GoPhish: OAuth-app phishing","Simulates malicious OAuth consent","Use custom landing pages","https://docs.getgophish.com/user-guidedocumentation/landing-pages"]
]);
add("Anonymity & OPSEC", [
 ["Tails: MAC spoofing (built-in)","MAC randomization in Tails boot menu","Tails → Additional Settings → MAC Spoofing","https://tails.net/doc/advanced_topics/mac_changer"]
]);
add("VPN, Proxy & Tunneling", [
 ["WireGuard: wg-quick (config tool)","Brings up WireGuard tunnels","wg-quick up /etc/wireguard/wg0.conf","https://www.wireguard.com/quickstart"]
]);
add("Binary Analysis & Debugging", [
 ["x64dbg: xAnalyzer (plugin)","Adds auto-analysis to x64dbg","Install plugin from github","https://github.com/mrfearless/xAnalyzer"],
 ["x64dbg: SharpOD (anti-anti-debug)","Hides debugger from detection","Install from github","https://github.com/x64dbg? see repo","https://github.com/mrexodia/x64dbg"],
 ["x64dbg: capstone-based view (disasm)","Enhanced disassembly view","Built into x64dbg","https://x64dbg.com"],
 ["x64dbg: TraceRecord (execution trace)","Records executed instructions","Built into x64dbg","https://x64dbg.com"],
 ["x64dbg: conditional breakpoints","Breaks on specific conditions","bp addr /j cond","https://help.x64dbg.com/en/latest/commands"],
 ["x64dbg: scripted automation (x64dbgpy)","Automates x64dbg via Python","Install x64dbgpy plugin","https://github.com/x64dbg/x64dbgpy"],
 ["WinDbg: SOS extension (.NET)","Debugs managed (.NET) code","!sos.help / load sos.dll","https://learn.microsoft.com/dotnet/framework/tools"],
 ["WinDbg: scripts (JavaScript)","Automates WinDbg via JS","scriptrun / .scriptload","https://learn.microsoft.com/windows-hardware/drivers/debugger/debugger-scripting"],
 ["WinDbg: time-travel debugging (TTD)","Records and rewinds execution","tttd -record","https://learn.microsoft.com/windows-hardware/drivers/debugger/time-travel-debugging-overview"],
 ["WinDbg: kernel debugging (KD)","Debugs Windows kernel","windbg -k -k net:port=50000","https://learn.microsoft.com/windows-hardware/drivers/debugger"],
 ["WinDbg: dump analysis (minidump)","Analyzes crash dumps","windbg -z dump.dmp","https://learn.microsoft.com/windows-hardware/drivers/debugger"],
 ["GEF: GefPlugin (dup? remove)","placeholder removed","","" ],
 ["pwndbg: heap analysis (heapfind)","Analyzes glibc heap structures","pwn > heap","https://github.com/pwndbg/pwndbg"],
 ["pwndbg: GOT/PLT inspection","Inspects GOT/PLT entries","pwn > got / plt","https://github.com/pwndbg/pwndbg"],
 ["pwndbg: context display","Rich context at breakpoints","pwn > context","https://github.com/pwndbg/pwndbg"],
 ["pwndbg: vmmap (memory map)","Shows process memory map","pwn > vmmap","https://github.com/pwndbg/pwndbg"],
 ["pwndbg: search -s (string search)","Searches memory for strings","pwn > search -s '/bin/sh'","https://github.com/pwndbg/pwndbg"],
 ["GDB: heap analysis (heaptrack)","Profiles heap allocations","heaptrack ./binary","https://github.com/KDE/heaptrack"],
 ["GDB: /proc-based analysis (cat maps)","Analyzes process memory via /proc","cat /proc/PID/maps","https://man7.org/linux/man-pages/man5/proc.5.html"],
 ["LLDB: lldbinit (custom init)","Customizes LLDB startup","~/.lldbinit","https://lldb.llvm.org/man/lldb.html"]
]);
add("Malware Analysis", [
 ["MalwareBazaar (dup? remove)","placeholder removed","","" ],
 ["VirusTotal: VT Intelligence hunting","Hunts malware with YARA/queries (paid)","Commercial license","https://www.virustotal.com/gui/intelligence-overview"],
 ["VirusTotal: retrohunt","Retro-hunts samples against YARA rules","VT Intelligence → Retrohunt","https://docs.virustotal.com/docs/retrohunt"],
 ["VirusTotal: collections","Curated IOC collections","VT → Collections","https://docs.virustotal.com/docs/collections"],
 ["MalwareBazaar: tag search","Searches samples by family/tag","Open bazaar.abuse.ch/browse","https://bazaar.abuse.ch/browse"],
 ["MalwareBazaar: YARA rules","Community malware YARA rules","Open bazaar.abuse.ch/yara","https://bazaar.abuse.ch/yara"],
 ["MalwareBazaar: daily feeds","Downloads daily sample feeds","Download from bazaar.abuse.ch","https://bazaar.abuse.ch/export"],
 ["ThreatFox: IOC search","Searches IOCs by malware/actor","Open threatfox.abuse.ch/search","https://threatfox.abuse.ch/search"],
 ["URLhaus: malware URL feeds","Downloads malware URL feeds","Open urlhaus.abuse.ch/api","https://urlhaus.abuse.ch/api"],
 ["Malpedia: family library","Malware family documentation","Open malpedia.caad.fkie.fraunhofer.de","https://malpedia.caad.fkie.fraunhofer.de/library"],
 ["Malpedia: references","Malware analysis paper index","Open malpedia references","https://malpedia.caad.fkie.fraunhofer.de/references"],
 ["YARA: yara-python","Python bindings for YARA","pip3 install yara-python","https://github.com/VirusTotal/yara-python"],
 ["YARA: yarGen (rule generator)","Generates YARA rules from samples","git clone https://github.com/Neo23x0/yarGen","https://github.com/Neo23x0/yarGen"],
 ["YARA: yarAnalyzer (rule analyzer)","Analyzes YARA rule performance","git clone https://github.com/Neo23x0/yarAnalyzer","https://github.com/Neo23x0/yarAnalyzer"],
 ["YARA: LOKI (IOC scanner)","Host IOC scanner with YARA","git clone https://github.com/Neo23x0/Loki","https://github.com/Neo23x0/Loki"],
 ["YARA: THOR (commercial scanner)","Commercial IOC scanner (Nextron)","Commercial license","https://www.nextron-systems.com/thor"],
 ["oletools: oleid (office triage)","Quick Office file triage","oleid malicious.doc","https://github.com/decalage2/oletools/wiki/oleid"],
 ["oletools: olevba (dup? remove)","placeholder removed","","" ],
 ["oletools: olevba -c (VBA analysis)","Extracts and analyzes VBA code","olevba -c malicious.doc","https://github.com/decalage2/oletools/wiki/olevba"],
 ["oletools: olevba --decode (encoded macros)","Decodes encoded VBA payloads","olevba --decode malicious.doc","https://github.com/decalage2/oletools/wiki/olevba"],
 ["oletools: msodde (DDE analysis)","Detects DDE exploitation","msodde malicious.doc","https://github.com/decalage2/oletools/wiki/msodde"],
 ["oletools: ooxml (OOXML triage)","Analyzes modern Office files","ooxml malicious.docx","https://github.com/decalage2/oletools/wiki/ooxml"],
 ["peepdf (dup? remove)","placeholder removed","","" ],
 ["pdfid (PDF triage)","Quick PDF malicious-object triage","pdfid malicious.pdf","https://blog.didierstevens.com/programs/pdf-tools"],
 ["pdf-parser (PDF object dump)","Extracts PDF objects/streams","pdf-parser -o malicious.pdf","https://blog.didierstevens.com/programs/pdf-tools"],
 ["clamav: sigtool (signature tools)","Builds custom ClamAV signatures","sigtool --md5 file.exe","https://docs.clamav.net/manual/Signatures.html"]
]);
add("Mobile Security", [
 ["MobSF: static analysis (APK/IPA)","Static scan for Android/iOS apps","Upload to MobSF UI","https://mobsf.github.io/docs/#/static_analysis"],
 ["MobSF: API scanning","Tests mobile API backends","MobSF → API Scanner","https://mobsf.github.io/docs/#/api_scanner"],
 ["MobSF: Malware analysis","Identifies malware behaviors","MobSF → Malware Analysis","https://mobsf.github.io/docs/#/malware_analysis"],
 ["MobSF: DB scan (insecure storage)","Scans app databases for secrets","MobSF → Static → Data","https://mobsf.github.io/docs/#/static_analysis"],
 ["MobSF: manifest analysis (permissions)","Analyzes AndroidManifest permissions","MobSF → Static → Manifest","https://mobsf.github.io/docs/#/static_analysis"],
 ["MobSF: code analysis (insecure code)","Flags insecure code patterns","MobSF → Static → Code","https://mobsf.github.io/docs/#/static_analysis"],
 ["MobSF: binary analysis (ELF/Mach-O)","Analyzes native binaries","MobSF → Static → Binary","https://mobsf.github.io/docs/#/static_analysis"],
 ["MobSF: IPA analysis (iOS static)","Static analysis of iOS apps","Upload IPA to MobSF","https://mobsf.github.io/docs/#/static_analysis_ios"],
 ["MobSF: SwiftUI/Swift code analysis","Analyzes iOS Swift code","MobSF → Static → Code (iOS)","https://mobsf.github.io/docs/#/static_analysis_ios"],
 ["MobSF: Frida integration (dynamic)","Connects to Frida for dynamic analysis","MobSF → Dynamic Analyzer","https://mobsf.github.io/docs/#/dynamic_analysis"],
 ["MobSF: network analysis (proxy)","Captures app network traffic","MobSF → Dynamic → Network","https://mobsf.github.io/docs/#/dynamic_analysis"],
 ["MobSF: activity testing (exploitable components)","Tests exported activities/services","MobSF → Dynamic → Activity Tester","https://mobsf.github.io/docs/#/dynamic_analysis"],
 ["drozer: app.package.* modules","Enumerates packages/components","dz> run app.package.list","https://github.com/WithSecureLabs/drozer/wiki"],
 ["drozer: app.activity.* modules","Tests exported activities","dz> run app.activity.info -a com.app","https://github.com/WithSecureLabs/drozer/wiki"],
 ["drozer: app.provider.* modules","Tests content providers","dz> run app.provider.query content://...","https://github.com/WithSecureLabs/drozer/wiki"],
 ["drozer: app.broadcast.* modules","Tests broadcast receivers","dz> run app.broadcast.info -a com.app","https://github.com/WithSecureLabs/drozer/wiki"],
 ["drozer: app.service.* modules","Tests services","dz> run app.service.info -a com.app","https://github.com/WithSecureLabs/drozer/wiki"],
 ["drozer: scanner.* modules","Automated vulnerability scanning","dz> run scanner.provider.injection -a com.app","https://github.com/WithSecureLabs/drozer/wiki"]
]);
add("Cloud Security", [
 ["AWS: IAM user/policy enumeration","Enumerates IAM users/policies","aws iam list-users && aws iam list-policies","https://docs.aws.amazon.com/cli/latest/reference/iam"],
 ["AWS: S3 enumeration (list-buckets)","Lists S3 buckets for enumeration","aws s3api list-buckets","https://docs.aws.amazon.com/cli/latest/reference/s3api/list-buckets.html"],
 ["AWS: EC2 instance enumeration","Lists EC2 instances/metadata","aws ec2 describe-instances","https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html"],
 ["AWS: Lambda enumeration","Lists Lambda functions","aws lambda list-functions","https://docs.aws.amazon.com/cli/latest/reference/lambda/list-functions.html"],
 ["AWS: RDS enumeration","Lists RDS databases","aws rds describe-db-instances","https://docs.aws.amazon.com/cli/latest/reference/rds/describe-db-instances.html"],
 ["AWS: CloudTrail enumeration","Lists/enables CloudTrail","aws cloudtrail describe-trails","https://docs.aws.amazon.com/cli/latest/reference/cloudtrail/describe-trails.html"],
 ["AWS: Security groups enumeration","Lists security groups","aws ec2 describe-security-groups","https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-security-groups.html"],
 ["AWS: VPC enumeration","Lists VPCs/subnets","aws ec2 describe-vpcs","https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpcs.html"],
 ["AWS: Route53 enumeration","Lists DNS zones/records","aws route53 list-hosted-zones","https://docs.aws.amazon.com/cli/latest/reference/route53/list-hosted-zones.html"],
 ["AWS: CloudFront enumeration","Lists CDN distributions","aws cloudfront list-distributions","https://docs.aws.amazon.com/cli/latest/reference/cloudfront/list-distributions.html"],
 ["AWS: API Gateway enumeration","Lists API gateways","aws apigateway get-rest-apis","https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-rest-apis.html"],
 ["AWS: EKS/ECS enumeration","Lists container services","aws eks list-clusters && aws ecs list-clusters","https://docs.aws.amazon.com/cli/latest/reference/eks"],
 ["AWS: Secrets enumeration (secretsmanager)","Lists stored secrets","aws secretsmanager list-secrets","https://docs.aws.amazon.com/cli/latest/reference/secretsmanager/list-secrets.html"],
 ["AWS: KMS enumeration","Lists encryption keys","aws kms list-keys","https://docs.aws.amazon.com/cli/latest/reference/kms/list-keys.html"],
 ["AWS: STS get-caller-identity","Identifies current credentials","aws sts get-caller-identity","https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html"],
 ["Azure: az account list-locations","Enumerates Azure subscriptions/regions","az account list-locations -o table","https://learn.microsoft.com/cli/azure/account"],
 ["Azure: az resource list","Enumerates Azure resources","az resource list -o table","https://learn.microsoft.com/cli/azure/resource"],
 ["Azure: az ad user list (user enum)","Enumerates Azure AD users","az ad user list","https://learn.microsoft.com/cli/azure/ad/user"],
 ["Azure: az ad app list (app enum)","Enumerates Azure AD apps","az ad app list","https://learn.microsoft.com/cli/azure/ad/app"],
 ["Azure: az vm list (VM enum)","Lists Azure VMs","az vm list -o table","https://learn.microsoft.com/cli/azure/vm"],
 ["Azure: az storage account list","Lists storage accounts","az storage account list -o table","https://learn.microsoft.com/cli/azure/storage/account"],
 ["Azure: az keyvault list","Lists key vaults","az keyvault list -o table","https://learn.microsoft.com/cli/azure/keyvault"],
 ["GCP: gcloud projects list","Enumerates GCP projects","gcloud projects list","https://cloud.google.com/sdk/gcloud/reference/projects/list"],
 ["GCP: gcloud compute instances list","Enumerates GCP VMs","gcloud compute instances list","https://cloud.google.com/sdk/gcloud/reference/compute/instances/list"],
 ["GCP: gcloud storage ls (bucket enum)","Lists GCS buckets","gcloud storage ls","https://cloud.google.com/sdk/gcloud/reference/storage/ls"],
 ["GCP: gcloud iam roles list","Enumerates IAM roles","gcloud iam roles list","https://cloud.google.com/sdk/gcloud/reference/iam/roles/list"],
 ["GCP: gcloud kms keyrings list","Lists KMS keyrings","gcloud kms keyrings list","https://cloud.google.com/sdk/gcloud/reference/kms/keyrings/list"]
]);
add("Container & Kubernetes Security", [
 ["K8s: kubectl explain (resource schema)","Shows resource schemas","kubectl explain pod.spec","https://kubernetes.io/docs/reference/generated/kubectl/kubectl-commands"],
 ["K8s: kubectl auth reconcile (RBAC check)","Reconciles RBAC permissions","kubectl auth reconcile -f rbac.yaml","https://kubernetes.io/docs/reference/access-authn-authz/rbac"],
 ["K8s: kubectl create rolebinding","Creates RBAC bindings","kubectl create rolebinding x --role=y --user=z","https://kubernetes.io/docs/reference/generated/kubectl/kubectl-commands"],
 ["K8s: kubectl taint (node isolation)","Taints nodes for isolation","kubectl taint nodes node1 key=value:NoSchedule","https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration"]
]);
add("IoT & Hardware Hacking", [
 ["IoT: MQTT enumeration (nmap/mqtt)",
  "Scans/queries MQTT brokers",
  "nmap --script mqtt-subscribe -p 1883 target",
  "https://nmap.org/nsedoc/scripts/mqtt-subscribe.html"],
 ["IoT: CoAP enumeration (nmap)",
  "Scans CoAP endpoints",
  "nmap --script coap-discover -p 5683 target",
  "https://nmap.org/nsedoc/scripts/coap-discover.html"],
 ["IoT: Modbus enumeration (nmap)",
  "Scans Modbus/TCP devices",
  "nmap --script modbus-discover -p 502 target",
  "https://nmap.org/nsedoc/scripts/modbus-discover.html"],
 ["IoT: BACnet enumeration (nmap)",
  "Discovers BACnet devices",
  "nmap --script bacnet-discover -p 47808 target",
  "https://nmap.org/nsedoc/scripts/bacnet-discover.html"],
 ["IoT: S7comm enumeration (nmap)",
  "Scans Siemens S7comm devices",
  "nmap --script s7-info -p 102 target",
  "https://nmap.org/nsedoc/scripts/s7-info.html"]
]);
add("Reporting & Utilities", [
 ["Nikto reporter (html/csv)","Generates Nikto scan reports","nikto -h target -o report.html -Format htm","https://cirt.net/Nikto2"],
 ["Sublime Text (editing)","Versatile code/report editor","Download from sublimetext.com","https://www.sublimetext.com"],
 ["VS Code (editing)","Microsoft code editor with extensions","sudo snap install code --classic","https://code.visualstudio.com"]
]);
})();
