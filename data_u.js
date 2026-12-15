// BLACKKIT data — part U: curated deep installation guides for flagship tools
window.BLACKKIT_GUIDES = {
"nmap": {
"prereq": ["Linux: any modern distro (Debian/Ubuntu/Kali/Arch/Fedora)", "Root not required for connect scans; root for SYN/UDP scans"],
"steps": [
{"t":"1. Update your package index","c":"sudo apt update","n":"Debian/Ubuntu/Kali. On Fedora use dnf, on Arch use pacman."},
{"t":"2. Install Nmap","c":"sudo apt install nmap","n":"Includes zenmap on some distros."},
{"t":"3. Verify the installation","c":"nmap --version","n":"Shows version 7.x. Scripting engine included."},
{"t":"4. First scan (fast TCP sweep)","c":"nmap -sV -T4 --top-ports 1000 192.168.1.0/24","n":"Runs as non-root using connect scan."},
{"t":"5. Deep scan with scripts","c":"sudo nmap -sS -sV -sC -O -p- -oN scan.txt target","n":"Full port scan + default scripts + OS detection."}
],
"verify":"nmap --version",
"extra":"Update NSE scripts regularly: sudo nmap --script-updatedb"
},
"burpsuite": {
"prereq":["Java (bundled in installer)","8 GB RAM recommended"],
"steps":[
{"t":"1. Download Burp Suite Community/Pro","c":"Download the Linux installer from portswigger.net","n":"Community is free; Pro needs a license."},
{"t":"2. Make it executable and run","c":"chmod +x burpsuite_*_linux.sh && ./burpsuite_*_linux.sh","n":"Follow the GUI installer."},
{"t":"3. Install the CA certificate (for HTTPS interception)","c":"Proxy → Options → Import / export CA certificate → save cert → import into browser","n":"Visit http://burp while proxying to download the cert."},
{"t":"4. Point your browser at the proxy","c":"Proxy: 127.0.0.1:8080","n":"Use FoxyProxy extension for quick switching."},
{"t":"5. Intercept your first request","c":"Proxy → Intercept is on → browse to http://example.com","n":"Requests pause here for manual inspection."}
],
"verify":"Launch Burp from applications menu or run: java -jar burpsuite*.jar",
"extra":"For headless servers, run Burp with --config-file to load project options."
},
"metasploit": {
"prereq":["2+ GB RAM","PostgreSQL (bundled or apt install postgresql)","Linux x64 recommended"],
"steps":[
{"t":"1. Download the Metasploit installer","c":"curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall","n":"Official rapid7 installer script."},
{"t":"2. Make it executable and install","c":"chmod +x msfinstall && sudo ./msfinstall","n":"Installs to /opt/metasploit-framework."},
{"t":"3. Initialize the database","c":"sudo systemctl start postgresql && msfdb init","n":"Enables workspace scanning and import."},
{"t":"4. Verify and launch","c":"msfconsole -q","n":"First launch may take a few minutes."},
{"t":"5. Test the framework","c":"msf6 > search type:exploit platform:linux rank:excellent","n":"Confirms exploits and database are loaded."}
],
"verify":"msfconsole --version",
"extra":"Keep updated with: sudo msfupdate (or apt upgrade metasploit-framework on Kali)."
},
"hashcat": {
"prereq":["GPU with OpenCL drivers (NVIDIA/AMD) strongly recommended","For NVIDIA: install drivers + opencl","For CPU-only: install pocl/opencl runtime"],
"steps":[
{"t":"1. Install OpenCL runtime","c":"sudo apt install ocl-icd-libopencl1 clinfo","n":"Verify GPU visibility with: clinfo | head -20"},
{"t":"2. Install hashcat","c":"sudo apt install hashcat","n":"Or build latest: git clone https://github.com/hashcat/hashcat && make"},
{"t":"3. Verify GPU detection","c":"hashcat -I","n":"Lists OpenCL platforms/devices."},
{"t":"4. Benchmark your hardware","c":"hashcat -b -m 1000","n":"NTLM benchmark shows expected speeds."},
{"t":"5. Crack a sample NTLM hash","c":"hashcat -m 1000 -a 0 hash.txt /usr/share/wordlists/rockyou.txt","n":"rockyou ships with Kali wordlists package."}
],
"verify":"hashcat --version",
"extra":"Use --status to monitor progress and --restore to resume interrupted runs."
},
"ghidra": {
"prereq":["JDK 17+","4+ GB RAM"],
"steps":[
{"t":"1. Install JDK 17","c":"sudo apt install openjdk-17-jdk","n":"Verify with: java --version"},
{"t":"2. Download Ghidra release","c":"Download the latest zip from github.com/NationalSecurityAgency/ghidra/releases","n":"Ghidra is free and open-source (NSA)."},
{"t":"3. Extract it","c":"unzip ghidra_*_PUBLIC_*.zip -d ~/tools/","n":"No build step needed — it runs from the zip."},
{"t":"4. Launch it","c":"~/tools/ghidra_*/ghidraRun","n":"Accept the license on first run."},
{"t":"5. Import and analyze a binary","c":"File → Import File → pick a binary → Analyze → Yes","n":"Analysis takes a moment; then browse functions in the Symbol Tree."}
],
"verify":"ghidraRun launches the UI; headless: analyzeHeadless --help",
"extra":"Headless batch analysis: analyzeHeadless /proj Proj -import bin -postScript DumpFuncs.java"
},
"nuclei": {
"prereq":["Go 1.20+ (or download binary release)"],
"steps":[
{"t":"1. Install Go (if missing)","c":"sudo apt install golang-go || download from go.dev/dl","n":"Nuclei needs Go 1.20+ if building from source."},
{"t":"2. Install nuclei","c":"go install -v github.com/projectdiscovery/nuclei/v2/cmd/nuclei@latest","n":"Binary lands in ~/go/bin (add to PATH)."},
{"t":"3. Add Go binaries to PATH","c":"echo 'export PATH=$PATH:~/go/bin' >> ~/.bashrc && source ~/.bashrc","n":"Required for all projectdiscovery tools."},
{"t":"4. Update templates","c":"nuclei -update-templates","n":"Downloads the 8000+ template community pack."},
{"t":"5. Run your first scan","c":"nuclei -u https://example.com -t cves/ -severity high,critical","n":"Scans for high/critical CVE-based issues."}
],
"verify":"nuclei -version",
"extra":"Pair with subfinder+httpx: subfinder -d example.com | httpx | nuclei -t cves/"
},
"volatility3": {
"prereq":["Python 3.8+"],
"steps":[
{"t":"1. Install via pip","c":"pip3 install volatility3","n":"Also needs symbol tables for Windows — auto-downloaded on demand."},
{"t":"2. Verify","c":"vol --help","n":"Command may be vol.py or vol depending on install."},
{"t":"3. List processes in a memory dump","c":"vol -f memory.dmp pslist","n":"Windows XP→11 supported with proper symbols."},
{"t":"4. Hunt injected code","c":"vol -f memory.dmp malfind","n":"Flags suspicious executable memory regions."},
{"t":"5. Extract network artifacts","c":"vol -f memory.dmp netscan","n":"Shows connections/sockets from the dump."}
],
"verify":"vol --version",
"extra":"For Linux dumps, build the matching symbol table ISF file for the kernel version."
},
"mobssf": {
"prereq":["Docker (easiest path)"],
"steps":[
{"t":"1. Install Docker","c":"curl -fsSL https://get.docker.com | sh && sudo usermod -aG docker $USER","n":"Log out/in after adding your user to the docker group."},
{"t":"2. Run MobSF","c":"docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf","n":"Static+dynamic analysis platform for APK/IPA."},
{"t":"3. Open the web UI","c":"http://localhost:8000","n":"Upload an APK to start static analysis."},
{"t":"4. Read the report","c":"Review Security Score, manifest permissions, code issues","n":"Export PDF report from the UI."},
{"t":"5. Enable dynamic analysis (Android emulator needed)","c":"Follow MobSF dynamic docs to connect an AVD","n":"Optional — static works out of the box."}
],
"verify":"curl -s localhost:8000 | grep -i mobsf",
"extra":"Persistent storage: add -v mobsf:/home/mobsf/.MobSF"
},
"termux": {
"prereq":["Android 7+","APK from F-Droid ONLY (Play Store build is deprecated)"],
"steps":[
{"t":"1. Download Termux from F-Droid","c":"https://f-droid.org/en/packages/com.termux/","n":"Never mix F-Droid and Play Store builds — they conflict."},
{"t":"2. Update packages","c":"pkg update && pkg upgrade","n":"Always do this first."},
{"t":"3. Install core pentest tools","c":"pkg install nmap hydra sqlmap python git","n":"Most recon tools are available via pkg."},
{"t":"4. Install metapackages for more","c":"pkg install root-repo x11-repo unstable-repo","n":"Unlocks more packages (incl. tshark)."},
{"t":"5. Verify tooling","c":"nmap --version && sqlmap --version","n":"You now have a mobile recon rig."}
],
"verify":"pkg list-installed | head",
"extra":"Install Termux:API for scripting phone sensors; Termux:Boot for persistence."
},
"docker": {
"prereq":["Linux x64 with kernel 3.10+ (or Docker Desktop on Win/Mac)"],
"steps":[
{"t":"1. Run the official install script","c":"curl -fsSL https://get.docker.com | sh","n":"Installs engine + CLI + compose plugin."},
{"t":"2. Add your user to the docker group","c":"sudo usermod -aG docker $USER","n":"Log out/in for group changes."},
{"t":"3. Verify the engine","c":"docker run --rm hello-world","n":"Confirms daemon + networking work."},
{"t":"4. Enable at boot","c":"sudo systemctl enable --now docker","n":"Starts Docker on every reboot."},
{"t":"5. Run a security tool container","c":"docker run -it --rm trivy image nginx:latest","n":"Example: Trivy container vulnerability scan."}
],
"verify":"docker --version && docker compose version",
"extra":"Keep images fresh: docker image prune -a cleans old layers."
}
};
