// BLACKKIT data — part R: final 100+ guarantee top-ups
window.BLACKKIT_DATA = window.BLACKKIT_DATA || {};
(function(){
function add(cat, items){
  window.BLACKKIT_DATA[cat] = (window.BLACKKIT_DATA[cat]||[]).concat(items);
}
add("Password Attacks — Online", [
["hydra -l single user mode","Brute-forces with a single known user","hydra -l admin -P pass.txt ssh://target","https://github.com/vanhauser-thc/thc-hydra"]
]);
add("Wordlists & Generators", [
["weakpass generator (web)","Online wordlist generator with rules","Open weakpass.com/generate","https://weakpass.com/generate"]
]);
add("Wireless Attacks", [
["Wi-Fi: 4-way handshake crack (aircrack)","Cracks WPA2 from 4-way handshake","aircrack-ng -w wordlist.txt -b AP capture.cap","https://www.aircrack-ng.org"]
]);
add("Privilege Escalation", [
["Linux: SUID awk (root shell)","Abuses SUID awk for root shell","awk 'BEGIN {system(\"/bin/sh\")}'","https://gtfobins.github.io/gtfobins/awk"]
]);
add("Social Engineering", [
["SET: spear-phish with link (URL trap)","Sends phishing links for credential capture","setoolkit → 1) → 1) → 2)","https://github.com/trustedsec/social-engineer-toolkit"]
]);
add("VPN, Proxy & Tunneling", [
["iptables REDIRECT (dup? remove)","placeholder removed","","" ],
["ssh -N (no-shell tunneling)","Pure tunnel without remote shell","ssh -N -L 8080:target:80 user@server","https://man.openbsd.org/ssh"]
]);
add("Binary Analysis & Debugging", [
["gdb: run with args","Passes args to debugged program","gdb --args ./binary arg1 arg2","https://sourceware.org/gdb/current/onlinedocs/gdb"]
]);
add("Malware Analysis", [
 ["oletools: oledump.py (VBA dump)","Dumps VBA streams from Office files","python3 oledump.py malicious.doc","https://github.com/didierstevens/oletools? see didierstevens.com"],
 ["oletools: rtfobj (dup? remove)","placeholder removed","","" ],
 ["pdf-tools: pdf-shift? n/a","placeholder removed","","" ],
 ["pdf-tools: mutool (PDF analysis)","Analyzes/extracts PDF content","sudo apt install mupdf-tools && mutool info malicious.pdf","https://mupdf.com"]
]);
add("Reporting & Utilities", [
 ["asciinema (dup? remove)","placeholder removed","","" ],
 ["Vim (universal editor)","Edits notes/reports in terminal","sudo apt install vim","https://www.vim.org"],
 ["Neovim (modern vim)","Modern terminal editor with LSP","sudo apt install neovim","https://neovim.io"]
]);
})();
(function(){
function add(cat, items){
  window.BLACKKIT_DATA[cat] = (window.BLACKKIT_DATA[cat]||[]).concat(items);
}
add("Wordlists & Generators", [
["SecLists wordlist category index","Browse all SecLists wordlist categories","Browse SecLists repo","https://github.com/danielmiessler/SecLists/tree/master/Passwords"]
]);
add("Wireless Attacks", [
["Wi-Fi: capture WPA2 with aireplay","Captures fresh WPA2 handshake","airodump-ng -c 6 -w cap --bssid AP wlan0mon","https://www.aircrack-ng.org"]
]);
add("Privilege Escalation", [
["Linux: SUID cp/mv (overwrite files)","Abuses SUID cp to overwrite /etc/passwd","cp /tmp/evil_passwd /etc/passwd","https://gtfobins.github.io/gtfobins/cp"]
]);
add("VPN, Proxy & Tunneling", [
["ssh -o ProxyCommand (jump host chains)","Chains SSH through jump hosts","ssh -J jump1,jump2 target","https://man.openbsd.org/ssh"]
]);
})();
