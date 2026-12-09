// Security Tools Portfolio Data — mirrors github.com/mk12002/Security-tools (v2, December 2026)
export const heroData = {
  title: "Security Engineering Toolkit",
  subtitle: "33 CLI-driven security tools for AppSec, IAM, cloud, supply chain, AI/LLM security, cryptography and detection engineering — tested in CI, with JSON/SARIF output and exit codes for pipelines.",
  stats: [
    { label: "Tools", value: "33" },
    { label: "Security Domains", value: "7" },
    { label: "CLI-First", value: "100%" },
    { label: "Zero-Dep Core", value: "Python" }
  ],
  interviewSummary: "I built and maintain a 33-tool security engineering portfolio covering AppSec, IAM, cloud and infrastructure, software supply chain and CI/CD, AI/LLM security, cryptography and detection engineering. The tools are built like internal tooling at a security team: CLI-driven, zero-dependency at their core, tested in CI against a local deliberately vulnerable app, with SARIF output, exit codes for pipelines and documented limitations. Every active check uses an oracle rather than a guess, to keep false positives low."
};

export const principles = [
  { title: "Detection over Exploitation", desc: "Tools reveal security weaknesses without weaponizing them.", icon: "🔍" },
  { title: "Explainable Security Logic", desc: "Each check links to concrete security reasoning and attack models.", icon: "🗣️" },
  { title: "Modular & Scriptable", desc: "Clean CLI arguments, machine-friendly JSON outputs for CI pipelines.", icon: "⚙️" },
  { title: "Multi-Signal Analysis", desc: "Correlating status codes, response content, timing, and behavior patterns.", icon: "📊" },
  { title: "Practical Realism", desc: "Payloads and heuristics model what real attackers and defenders actually do.", icon: "🎯" },
  { title: "Responsible Guardrails", desc: "Safe defaults, constraints, and explicit limitation notes.", icon: "🛡️" }
];

export const domains = [
  {
    name: "Identity & Access Security",
    color: "#a78bfa",
    icon: "🔐",
    toolIds: [
      "jwt-analyzer",
      "rate-limiter",
      "auth-flow",
      "password-analyzer",
      "password-generator",
      "password-manager",
      "login-mfa"
    ]
  },
  {
    name: "Web Application Security",
    color: "#34d399",
    icon: "🌐",
    toolIds: [
      "web-scanner",
      "input-fuzzer",
      "file-upload",
      "headers-checker",
      "cookie-analyzer",
      "http-flow",
      "ssl-checker",
      "phishing-detector"
    ]
  },
  {
    name: "Cloud & Infrastructure",
    color: "#60a5fa",
    icon: "☁️",
    toolIds: [
      "cloud-bucket",
      "ssrf-tester",
      "port-scanner",
      "subdomain-scanner",
      "vuln-scanner",
      "iac-scanner",
      "email-security"
    ]
  },
  {
    name: "Supply Chain & DevSecOps",
    color: "#fb923c",
    icon: "📦",
    toolIds: ["secrets-scanner", "dependency-auditor", "gha-auditor"]
  },
  {
    name: "AI / LLM Security",
    color: "#22d3ee",
    icon: "🤖",
    toolIds: ["llm-injection"]
  },
  {
    name: "Blue Team & Detection",
    color: "#f472b6",
    icon: "🛡️",
    toolIds: ["log-analyzer", "simple-ids", "keylogger-detector", "dir-bruteforce"]
  },
  {
    name: "Cryptography & Encryption",
    color: "#fbbf24",
    icon: "🔒",
    toolIds: ["caesar-cipher", "file-encryption", "rsa-keygen"]
  }
];

export const tools = [
  {
    id: "log-analyzer",
    num: "01",
    title: "Log Analyzer & Anomaly Detection",
    purpose: "Parses authentication logs and identifies brute force, password spray, credential stuffing, behavioral anomalies, and optional ML anomalies.",
    problem: "Security teams receive enormous login telemetry. Attack patterns are often subtle and mixed with normal activity. Manual review does not scale.",
    capabilities: [
      "SSH logs with classic and RFC 3339 timestamps, sshd-session, password/publickey/keyboard-interactive, \"Invalid user\" lines",
      "Windows Security 4624/4625 JSON and AWS CloudTrail ConsoleLogin (with MFA flag)",
      "Key=value and generic formats",
      "Brute force, spraying, stuffing, behavioural anomalies, optional IsolationForest",
      "MITRE ATT&CK IDs in text and JSON output",
      "Block recommendations sorted by real confidence rank with iptables/ip6tables/nft/ufw rules"
    ],
    workflow: [
      "Parse heterogeneous log formats into normalized events",
      "Enrich events with timestamp and IP context",
      "Run threshold-based detectors",
      "Run optional behavioral and ML detectors",
      "Deduplicate findings",
      "Print analyst-readable summary",
      "Export JSON if requested"
    ],
    exampleInput: `python log_analyzer.py --logfile auth.log --fail-threshold 5 --time-window 5 --enable-ml --output-json report.json

# Sample log lines:
Apr 28 01:12:01 server sshd[1234]: Failed password for alice from 203.0.113.8 port 53321 ssh2
Apr 28 01:12:10 server sshd[1234]: Accepted password for alice from 203.0.113.8 port 53321 ssh2
2026-04-28T14:05:10Z webauth user=bob ip=198.51.100.42 result=success`,
    exampleOutput: `=== Log Analysis Summary ===
Time span: 2026-04-28 01:12:01 to 2026-04-28 14:05:10
Total events: 1245 (1084 failures, 161 successes)

[HIGH] Brute-force (IP): 203.0.113.8 — 9 failures in 5m; success after failures
[MED]  Password spray: 198.51.100.42 targeted 12 users with <=2 attempts each
[LOW]  ML anomaly: carol from 198.51.100.42 at 2026-04-28T02:05:10`,
    strengths: [
      "Supports multiple log formats",
      "Uses both deterministic rules and anomaly modeling",
      "Includes parse-rate context for detection quality"
    ],
    limitations: [
      "Year-less syslog timestamps assume the current year (rolled back if in the future).",
      "Recommendations are advisory: logs are attacker-influenced input."
    ],
    roadmap: [
      "Add streaming mode for near-real-time detections",
      "Add geo-velocity and ASN enrichment",
      "Add suppression rules and analyst feedback loop"
    ],
    v2Changes: [
      "Fixed recommendation sort (was alphabetical: HIGH, LOW, MEDIUM).",
      "New formats, MITRE tags, IPv6/nftables rules, no deprecated utcnow()."
    ],
    folder: "log-analysis",
    domain: "blue-team"
  },
  {
    id: "web-scanner",
    num: "02",
    title: "Web Security Scanner",
    purpose: "Performs a focused, non-exploitative misconfiguration assessment of web targets.",
    problem: "Many exploitable weaknesses begin as simple web misconfigurations: missing headers, weak CSP, permissive CORS, reflected input, and metadata leakage.",
    capabilities: [
      "Header and cookie analysis with exact attribute parsing",
      "Active CORS tests: arbitrary, null, suffix and prefix origins with credentials",
      "Exposed files with a soft-404 control: .git, .env, Spring actuator, GraphQL introspection, backups; security.txt",
      "Reflection checks; --no-paths; exit code"
    ],
    workflow: [
      "Request target and collect status, headers, and response body",
      "Evaluate controls across six security categories",
      "Rank findings by severity",
      "Provide remediation notes and optional JSON output"
    ],
    exampleInput: "python web_scanner.py --url https://example.com/search?q=test --output-json scan.json",
    exampleOutput: `=== Web Security Scan ===
Target: https://example.com/search?q=test
Status: 200

[HIGH] Insecure cookie flags — sessionid missing Secure, HttpOnly
[MED]  Missing Content-Security-Policy
[LOW]  Reflected input detected for parameter q`,
    strengths: [
      "Goes beyond header presence to value quality",
      "Context-aware reflection checks",
      "Explainable for developer remediation"
    ],
    limitations: ["Not a crawler; single URL plus fixed paths."],
    roadmap: [
      "Add authenticated scan profiles",
      "Add crawl mode with endpoint discovery",
      "Add DOM-XSS checks via a headless browser"
    ],
    v2Changes: ["Set-Cookie handling fixed, CORS and exposed-file checks added."],
    folder: "web-scanner",
    domain: "web"
  },
  {
    id: "jwt-analyzer",
    num: "03",
    title: "JWT Token Analyzer",
    purpose: "Decodes and analyzes JWTs for structural and security risks without requiring signing keys.",
    problem: "JWT misuse is common and can lead to forgery, privilege escalation, replay, and sensitive data exposure.",
    capabilities: [
      "Header checks: alg (incl. none/case tricks), jku/jwk/x5u/x5c, kid traversal/SQL/command patterns, crit, b64, typ",
      "JWE (encrypted) tokens recognised and analysed",
      "Signature length vs algorithm; all-zero ECDSA (psychic signatures)",
      "Offline weak-HMAC check against common secrets plus --wordlist",
      "--verify-key verifies RS256/384/512 with a PEM, JWK or JWKS",
      "Lifetime and sensitive-claim checks; Bearer prefix accepted; stdin input"
    ],
    workflow: [
      "Parse token structure",
      "Decode Base64URL segments",
      "Analyze header attack surfaces",
      "Analyze payload and temporal claims",
      "Produce severity-tagged findings and optional JSON"
    ],
    exampleInput: "python jwt_analyzer.py --token eyJhbGciOiJub25lIn0.eyJzdWIiOiJhZG1pbiIsImV4cCI6MTkwMDAwMDAwMH0. --output-json jwt_report.json",
    exampleOutput: `=== JWT Analyzer ===
Header alg: none

[CRITICAL] alg=none or empty algorithm — unsigned token risk
[WARN] Missing claim: jti (replay protection gap)
[WARN] Sensitive key in payload: email`,
    strengths: [
      "Teaches implementation-level JWT security",
      "Covers JWS and JWE, header injection and psychic signatures",
      "Verifies RS* signatures against PEM/JWK/JWKS when a key is supplied"
    ],
    limitations: ["Does not send forged tokens to servers (detection over exploitation)."],
    roadmap: [
      "Add ES*/EdDSA signature verification",
      "Add live JWKS endpoint hygiene checks",
      "Add policy profiles per auth architecture"
    ],
    v2Changes: ["JWE, kid injection, psychic signatures, weak-secret cracking, key verification."],
    playgroundId: "jwt",
    folder: "jwt-analysis",
    domain: "iam"
  },
  {
    id: "cloud-bucket",
    num: "04",
    title: "Cloud Bucket Exposure Checker",
    purpose: "Assesses public exposure of cloud storage buckets across AWS, GCS, and Azure via safe HTTP checks.",
    problem: "Public bucket misconfigurations are a persistent root cause of large-scale data exposure.",
    capabilities: [
      "Anonymous list/read checks for S3, GCS and Azure containers; region auto-detection",
      "Path-style URLs for bucket names containing dots (virtual-host TLS fails for them)",
      "--test-write (opt-in only) uploads a marker object and deletes it again",
      "--authenticated audit with boto3: Block Public Access, policy status, ACL grants, encryption, versioning, logging",
      "--permutations for common name variants; bucket lists; exit code for CI"
    ],
    workflow: [
      "Build provider-specific endpoint",
      "Validate existence behavior",
      "Test list, read, write, and ACL exposure",
      "Add provider-tailored remediation guidance",
      "Support batch checks from input list files"
    ],
    exampleInput: "python s3_checker.py --bucket-name my-company-backups --provider aws --output-json cloud_report.json",
    exampleOutput: `=== Cloud Bucket Exposure Check ===
Provider: aws
Bucket: my-company-backups

[HIGH] Public LIST: YES
[HIGH] Public READ: YES
[LOW]  Public WRITE: NO
[MED]  Public ACL: YES`,
    strengths: [
      "Multi-cloud support in one tool",
      "Splits exposure into actionable dimensions",
      "Emphasizes safe probing and practical interpretation"
    ],
    limitations: [
      "Anonymous checks can't see object-level ACLs on unlisted keys.",
      "--authenticated covers AWS only and needs boto3."
    ],
    roadmap: [
      "Extend the authenticated audit to GCS and Azure",
      "Add object-level sensitivity classifiers",
      "Add bucket-policy drift tracking over time"
    ],
    v2Changes: [
      "Write test is opt-in and cleans up after itself (v1 left files behind).",
      "Authenticated AWS audit, permutations, dotted names, exit codes."
    ],
    folder: "cloud-misconfig",
    domain: "cloud"
  },
  {
    id: "input-fuzzer",
    num: "05",
    title: "Input Fuzzer",
    purpose: "Fuzzes input parameters with categorized payloads and analyzes anomalies for injection risk.",
    problem: "Input-handling weaknesses still drive SQLi, XSS, SSTI, traversal, and command injection classes.",
    capabilities: [
      "Low-false-positive oracles: arithmetic marker 9801547 for SSTI/cmdi, random XSS canary with context detection (HTML, attribute, script)",
      "SQLi via error diff against a baseline, boolean differential and confirmed time-based tests",
      "Path traversal and NoSQL operators; GET, form and JSON bodies; extra headers; --types, --max-requests",
      "No destructive payloads"
    ],
    workflow: [
      "Capture baseline behavior",
      "Send payloads per category and parameter",
      "Compare status, body, and timing against baseline",
      "Classify findings by severity and category"
    ],
    exampleInput: "python input_fuzzer.py --url https://target/search --method GET --param q --payload-type all --output-json fuzz_report.json",
    exampleOutput: `=== Input Fuzzer ===
Target: https://target/search
Baseline: 200 (1523 bytes, 45ms)

[HIGH] SSTI expression evaluated: {{7*7}} response contains 49
[MED]  SQL error signature detected on payload ' OR '1'='1
[LOW]  Timing anomaly: payload response 2140ms vs baseline 45ms`,
    strengths: [
      "Category-driven logic instead of one payload list",
      "Baseline comparison reduces blind interpretation",
      "Supports both GET and POST parameter testing"
    ],
    limitations: ["Blind/out-of-band injections need an OAST endpoint.", "WAFs may block payloads and hide bugs."],
    roadmap: [
      "Add parameter combination fuzzing",
      "Add adaptive payload mutation",
      "Add OAST endpoint integration for blind injections"
    ],
    v2Changes: ["Rewritten around oracles; v1 flagged any reflected string as XSS."],
    folder: "input-fuzzing",
    domain: "web"
  },
  {
    id: "rate-limiter",
    num: "06",
    title: "Rate Limit & Brute Force Simulator",
    purpose: "Simulates repeated authentication attempts and measures the quality of throttling and abuse controls.",
    problem: "Weak login throttling enables automated credential attacks and account abuse at scale.",
    capabilities: [
      "Synthetic wrong passwords by default (--attempts), real lists optional",
      "Failed-login baseline; success detection before size anomalies",
      "Redirects not followed (302 on success is a signal)",
      "IETF RateLimit/Retry-After header parsing",
      "--test-bypass: X-Forwarded-For-style headers and username variants",
      "HIGH finding when no throttling is observed"
    ],
    workflow: [
      "Send baseline attempt to model normal failure response",
      "Execute controlled attempt sequence",
      "Detect behavior changes",
      "Summarize trigger point and strongest defensive signal"
    ],
    exampleInput: "python brute_force_simulator.py --url https://target/login --username testuser --password-list passwords.txt --delay 0.5 --stop-on-trigger --output-json ratelimit_report.json",
    exampleOutput: `=== Rate Limit Simulator ===
001  200  142ms  normal
002  200  148ms  normal
003  200  312ms  progressive delay detected
004  429  33ms   HTTP 429 Retry-After: 30

Summary: first trigger at attempt #3`,
    strengths: [
      "Models realistic abuse-defense interaction",
      "Safe guardrails for authorized testing",
      "Produces useful operational findings"
    ],
    limitations: ["Only against systems you own; attempts are capped (--max-attempts)."],
    roadmap: [
      "Add CAPTCHA / step-up challenge detection",
      "Add lockout recovery timing profiler",
      "Add account policy quality scoring"
    ],
    v2Changes: ["No real credential lists needed, bypass testing, header parsing, corrected counts."],
    folder: "rate-limiting",
    domain: "iam"
  },
  {
    id: "http-flow",
    num: "07",
    title: "HTTP Flow Visualizer",
    purpose: "Traces request chains and redirect hops while showing cookie lifecycle and security-relevant transitions.",
    problem: "Authentication and session issues frequently hide in multi-step HTTP flows, not single responses.",
    capabilities: [
      "Hop-by-hop trace with host-scoped cookie jar; credentials stripped on cross-origin hops like browsers do",
      "Meta-refresh and JavaScript redirects detected in bodies",
      "OAuth checks: tokens in URLs, implicit flow, missing state, missing PKCE",
      "--test-open-redirect PARAM with encoded/protocol-relative/backslash payloads"
    ],
    workflow: [
      "Start from target URL",
      "Capture each redirect step manually",
      "Maintain and diff cookie state across hops",
      "Analyze flow-level security observations",
      "Generate readable flow report"
    ],
    exampleInput: "python http_flow_visualizer.py --url http://example.com --follow --color --output-json flow_report.json",
    exampleOutput: `=== HTTP Flow Visualizer ===
Hop 1: GET http://example.com → 301 → https://example.com/
Hop 2: GET https://example.com/ → 302 → https://example.com/home
  Cookie change: +session=abc123

[MED] HTTP to HTTPS upgrade seen (initial hop exposed to MITM window)`,
    strengths: [
      "Makes opaque auth chains transparent",
      "Highlights session-state transitions scanners miss",
      "Useful for OAuth, SSO, and login troubleshooting"
    ],
    limitations: ["JavaScript-only navigation beyond simple location= patterns is not executed."],
    roadmap: ["Add request method and body replay", "Add graph visualization export", "Add OIDC discovery-document checks"],
    v2Changes: ["Scoped cookie jar, every Set-Cookie parsed, OAuth checks, open-redirect tester."],
    folder: "http-visibility",
    domain: "web"
  },
  {
    id: "cookie-analyzer",
    num: "08",
    title: "Cookie Security Analyzer",
    purpose: "Parses and evaluates cookie-level security posture for confidentiality, integrity, and scope.",
    problem: "Session theft and CSRF risk often begin with weak cookie attribute hygiene.",
    capabilities: [
      "Follows redirects manually and inspects cookies set on every hop (e.g. on logout/login redirects)",
      "Exact attribute parsing: Secure, HttpOnly, SameSite (None without Secure is rejected by browsers), Domain/Path scope, __Host-/__Secure- prefixes, lifetime",
      "Partitioned (CHIPS) cookies, low-entropy session values, JWTs and client-side state in cookie values, duplicate names",
      "Offline mode: --raw / --raw-file Set-Cookie headers; --cookie for authenticated pages"
    ],
    workflow: [
      "Request target response",
      "Extract all Set-Cookie values",
      "Parse attributes and normalize",
      "Score risks per cookie",
      "Provide per-cookie remediation"
    ],
    exampleInput: "python cookie_analyzer.py --url https://example.com/login --output-json cookie_report.json",
    exampleOutput: `=== Cookie Security Analyzer ===
Cookie: sessionid
  Missing: Secure, SameSite
  Severity: HIGH
  Risk: MITM session hijack and CSRF exposure

Cookie: prefs
  Missing: HttpOnly
  Severity: MED`,
    strengths: [
      "Analyzes cookies individually, not as flat list",
      "Distinguishes session-critical and lower-impact cookies",
      "Includes practical policy recommendations"
    ],
    limitations: ["Cookies set by JavaScript (document.cookie) are not visible."],
    roadmap: ["Add multi-step flow mode", "Add browser-specific behavior profiles", "Add enterprise baseline templates"],
    v2Changes: [
      "Multiple Set-Cookie headers were merged and mis-parsed in v1; fixed.",
      "Redirect-hop capture, CHIPS, entropy, JWT detection, offline mode."
    ],
    playgroundId: "cookie",
    folder: "cookie-security",
    domain: "web"
  },
  {
    id: "password-analyzer",
    num: "09",
    title: "Password Strength & Hash Analyzer",
    purpose: "Evaluates password strength and demonstrates hash security economics in an interview-ready way.",
    problem: "Organizations still underestimate offline cracking speed and overestimate theoretical password entropy.",
    capabilities: [
      "Pattern-aware effective entropy (simplified zxcvbn): dictionary words incl. leetspeak, years, keyboard/alphabet runs, repeats",
      "NIST SP 800-63B-4 advice (15+ chars single-factor, no composition rules)",
      "--hibp breach count via k-anonymity (only 5 SHA-1 hex chars sent, padded responses)",
      "Crack speeds from RTX 4090 hashcat benchmarks: MD5 ~164 GH/s, SHA-256 ~22 GH/s, bcrypt cost 12 ~1.4 kH/s",
      "Hash demo incl. stdlib scrypt (OWASP params) and PBKDF2-SHA256 600k, optional bcrypt",
      "Password from prompt (getpass), --stdin or --password"
    ],
    workflow: [
      "Analyze password structure and patterns",
      "Estimate entropy and attack cost",
      "Hash using multiple algorithms",
      "Compare timing and security implications",
      "Print educational security guidance"
    ],
    exampleInput: "python password_analyzer.py --password Summer2024! --bcrypt-cost 12 --output-json pass_report.json",
    exampleOutput: `=== Password Strength + Hash Analyzer ===
Length: 11
Entropy: 55.3 bits
Crack time fast hash: ~hours
Crack time bcrypt: ~years
Finding: seasonal word + year pattern
Slowdown factor: bcrypt ~95000x slower than SHA-256`,
    strengths: [
      "Connects abstract entropy to practical attacker capability",
      "Explains why hash speed is a liability",
      "Clear migration messaging toward modern hashing"
    ],
    limitations: ["Cannot know personal info (names, pets); unknown dictionary words are treated as random."],
    roadmap: ["Add Argon2id benchmarking", "Add personal-context dictionaries", "Add policy recommendation output by risk tier"],
    v2Changes: ["v1 scored by pool size only, used outdated GPU speeds and recommended composition rules."],
    playgroundId: "pw",
    folder: "password-security",
    domain: "iam"
  },
  {
    id: "simple-ids",
    num: "10",
    title: "Simple IDS (Intrusion Detection System)",
    purpose: "Provides a compact intrusion detection pipeline combining signature logic and anomaly heuristics.",
    problem: "Operational teams need quick triage of scanning, brute force, payload abuse, and unusual traffic concentration.",
    capabilities: [
      "Signatures run on URL-decoded (double-decoded) targets: Log4Shell/JNDI (also in User-Agent), SQLi, XSS, SSTI, traversal, command injection, SSRF, XXE, prototype pollution, known exploit paths (Citrix/Fortinet/F5/PHPUnit/actuator...)",
      "Rewritten patterns: no more alerts on every & or apostrophe (O'Brien)",
      "Payloads answered with 2xx flagged as \"verify impact\"",
      "Brute force inside a sliding time window",
      "custom_signatures in the JSON ruleset; MITRE technique IDs; z-score / IsolationForest anomaly engine"
    ],
    workflow: [
      "Parse logs from common formats",
      "Aggregate traffic behavior by source",
      "Apply signature rules and anomaly checks",
      "Merge and deduplicate alerts",
      "Output triage-ready report and optional JSON"
    ],
    exampleInput: "python simple_ids.py --logfile access.log --ruleset rules.json --output-json ids_report.json",
    exampleOutput: `=== Simple IDS ===
Events parsed: 5000
Alerts generated: 17

[HIGH] Attack payload detected from 203.0.113.42
  Evidence: SQLi and XSS payloads in request paths
[MED]  Scanning behavior from 198.51.100.99
[LOW]  Known scanner user-agent detected`,
    strengths: [
      "Clear SOC-style architecture from parsing to alerts",
      "Supports known-pattern and unknown-pattern detection",
      "Prioritizes analyst usability with severity and evidence"
    ],
    limitations: ["Logs only (no packets); POST bodies are invisible.", "Signature IDS misses novel payloads."],
    roadmap: ["Add suppression and allowlist engine", "Add event stream ingestion", "Add Sigma rule import"],
    v2Changes: ["Decoding, new rule families, FP fixes, time windows, custom rules."],
    folder: "intrusion-detection",
    domain: "blue-team"
  },
  {
    id: "file-upload",
    num: "11",
    title: "File Upload Vulnerability Tester",
    purpose: "Tests upload endpoints against common bypass vectors used to circumvent file validation controls.",
    problem: "Upload filters frequently check only extension or MIME, enabling dangerous file acceptance and potential server compromise.",
    capabilities: [
      "30 vectors: double extensions, case tricks, null byte, .phar/.php5/.pht, GIF polyglot, trailing dot/space, NTFS ::$DATA, IIS semicolon, .aspx, web.config, .shtml, HTML/SVG XSS, path traversal names, EICAR, RTLO filename",
      "Benign marker payloads: PHP/JSP/ASPX that only compute 1337*7331; execution is proven if 9801547 appears",
      "Stored-URL extraction from responses and --retrieve-base retrieval to check whether content is served/executed",
      "Random multipart boundaries, --delay, CRITICAL counting, exit code"
    ],
    workflow: [
      "Build multipart payloads per test case",
      "Upload crafted files",
      "Analyze HTTP status and body cues",
      "Mark accepted dangerous cases with severity",
      "Produce summary and defensive recommendations"
    ],
    exampleInput: "python upload_tester.py --url https://target/upload --file sample.jpg --cookie session=abc123 --output-json upload_report.json",
    exampleOutput: `=== File Upload Vulnerability Tester ===
Tests run: 12

[HIGH] dual_ext_php accepted (photo.jpg.php)
[MED]  svg_xss accepted
[SAFE] baseline accepted

Summary: 3 high-risk acceptance events detected`,
    strengths: [
      "Multiple bypass families, not one dimension",
      "Content-based interpretation beyond status codes",
      "Practical layered defense guidance"
    ],
    limitations: [
      "Only test systems you are authorised to test; uploaded markers may need manual cleanup.",
      "Async/virus-scanned pipelines may hide results."
    ],
    roadmap: [
      "Add image re-encode integrity checks",
      "Add archive (zip-slip) and parser test modules",
      "Add OAST callbacks for async processing pipelines"
    ],
    v2Changes: ["Added marker-based execution proof, retrieval, 18 new vectors, safe filename printing."],
    folder: "file-upload-testing",
    domain: "web"
  },
  {
    id: "ssrf-tester",
    num: "12",
    title: "SSRF Detection Tester",
    purpose: "Injects URL payload variants into server-side fetch parameters and evaluates SSRF indicators through baseline-aware analysis.",
    problem: "SSRF enables access to internal services and cloud metadata endpoints unreachable from the public internet.",
    capabilities: [
      "Two failure controls (.invalid host, TEST-NET IP) so differences are meaningful",
      "Payload groups: loopback (encodings), metadata (AWS, ECS, GCP, Azure, DigitalOcean, Oracle, Alibaba, Kubernetes), internal ranges, schemes, URL-parser confusion against --allowed-host",
      "Provider response signatures",
      "Blind SSRF via --callback-url; --redirector bypass",
      "GET/POST/JSON bodies, headers, cookies"
    ],
    workflow: [
      "Capture baseline with safe external target",
      "Inject payload set into chosen parameter",
      "Observe response differentials",
      "Score findings using multi-signal heuristic",
      "Summarize high-risk SSRF indicators"
    ],
    exampleInput: "python ssrf_tester.py --url https://target/api/fetch --param url --method GET --output-json ssrf_report.json",
    exampleOutput: `=== Basic SSRF Tester ===
Baseline: 200, 140ms, 3200 bytes

[HIGH] 169.254.169.254 metadata payload returned high-confidence metadata keywords
[MED]  localhost decimal encoding produced timing and status anomalies

Summary: 2 high, 4 medium indicators`,
    strengths: [
      "Payload diversity models practical filter bypass",
      "Baseline comparison reduces over-alerting",
      "Focuses on cloud-metadata impact"
    ],
    limitations: ["Blind SSRF needs your own callback endpoint.", "Does not retrieve credentials (stops at proof of reachability)."],
    roadmap: [
      "Add DNS-rebinding test mode",
      "Add IPv6 and alternate-encoding bypass checks",
      "Add environment-specific payload libraries"
    ],
    v2Changes: ["Rewritten with controls, provider signatures and confusion payloads."],
    folder: "ssrf-testing",
    domain: "cloud"
  },
  {
    id: "auth-flow",
    num: "13",
    title: "Auth Flow Tester",
    purpose: "Simulates complete authentication lifecycle behavior and identifies session and token management flaws.",
    problem: "High-impact auth weaknesses often appear in lifecycle transitions: before login, after login, re-login, logout, and post-logout access.",
    capabilities: [
      "Session fixation",
      "Server-side logout verified by replaying old cookies/bearer tokens from a fresh client",
      "Username enumeration by status, body similarity and optional timing samples",
      "Session cookie flags incl. __Host- prefix; session-ID entropy; token reuse across logins",
      "Wrong password accepted; cacheable auth responses; session ID in redirect URL",
      "Form or JSON logins, CSRF token extraction, extra headers"
    ],
    workflow: [
      "Initial unauthenticated request capture",
      "Valid login request and state capture",
      "Invalid-credential control check",
      "Repeat-login token comparison",
      "Optional logout and post-logout verification",
      "Risk scoring and remediation output"
    ],
    exampleInput: "python auth_flow_tester.py --login-url https://target/login --username alice --password Secret123! --logout-url https://target/logout --protected-url https://target/dashboard --output-json auth_report.json",
    exampleOutput: `=== Auth Flow Tester ===
Step 1: pre-login cookie captured
Step 2: post-login cookie unchanged

[HIGH] Session fixation risk detected

Step 6: post-logout protected resource returned 200

[HIGH] Post-logout access still allowed`,
    strengths: [
      "Tests auth behavior as a state machine",
      "Includes practical checks for fixation, reuse, invalidation",
      "Aligned with real-world account takeover root causes"
    ],
    limitations: [
      "SPA/OAuth logins need a browser harness.",
      "CSRF extraction covers hidden inputs and meta tags.",
      "Timing results are indicative on noisy networks."
    ],
    roadmap: [
      "Add refresh-token and rotation checks",
      "Add MFA flow awareness and step-up auth checks",
      "Add headless-browser harness for SPA/OAuth logins"
    ],
    v2Changes: [
      "v1 passed context= to opener.open(), which raised TypeError; a broad except hid it, so every request returned status 0 and nothing was tested. Fixed.",
      "Logout is now checked by replay, not by inspecting the local cookie jar.",
      "Password no longer required on the command line."
    ],
    folder: "auth-flow-testing",
    domain: "iam"
  },
  {
    id: "headers-checker",
    num: "14",
    title: "Security Headers Hardening Checker",
    purpose: "Audits modern and legacy browser security headers, validates value quality, and assigns an overall hardening grade.",
    problem: "Header presence alone is insufficient. Weak values can leave applications vulnerable despite 'having the header.'",
    capabilities: [
      "CSP evaluator (0-30 points): unsafe-inline/eval, wildcards, data:/blob: scripts, known JSONP/gadget hosts, nonces/hashes, strict-dynamic, object-src, base-uri, report-only",
      "Clickjacking satisfied by X-Frame-Options or frame-ancestors",
      "HSTS max-age/includeSubDomains/preload",
      "X-XSS-Protection no longer rewarded (deprecated; can introduce leaks); COEP informational; deprecated headers flagged",
      "Grades A+ to F (any HIGH caps at C); --fail-on for CI"
    ],
    workflow: [
      "Fetch response headers",
      "Evaluate each configured control",
      "Apply weak-value validators",
      "Compute weighted score",
      "Print graded report with secure defaults"
    ],
    exampleInput: "python headers_checker.py --url https://example.com --output-json headers_report.json",
    exampleOutput: `=== Security Headers Hardening Checker ===
Grade: C (55/100)

[HIGH] Content-Security-Policy missing
[MED]  HSTS weak (max-age too short)
[PASS] X-Content-Type-Options nosniff
[LOW]  Server version disclosure header present`,
    strengths: [
      "Balances technical depth with management-friendly grade",
      "Evaluates quality, not just existence",
      "Includes modern browser isolation controls many checkers skip"
    ],
    limitations: ["Checks one URL's response; headers can differ per route."],
    roadmap: [
      "Add multi-endpoint grade aggregation",
      "Add report-only CSP migration planner",
      "Add Permissions-Policy feature audit"
    ],
    v2Changes: ["Rewritten: real CSP evaluation instead of presence checks; modern header guidance."],
    playgroundId: "headers",
    folder: "headers-hardening",
    domain: "web"
  },
  {
    id: "caesar-cipher",
    num: "15",
    title: "Caesar Cipher",
    purpose: "Classical substitution cipher with encrypt, decrypt, and full brute-force cryptanalysis to teach why obscurity is not security.",
    problem: "Rolled-your-own 'encryption' and tiny keyspaces still show up in real systems. A cipher with 25 possible keys falls in milliseconds — the lesson maps directly to weak, low-entropy modern schemes.",
    capabilities: [
      "Encrypt / decrypt / brute force all 26 shifts",
      "Frequency analysis that infers the shift by chi-squared fit across all shifts",
      "Input from --text, --file, or stdin (--file -)",
      "JSON output"
    ],
    workflow: [
      "Take text and mode (encrypt/decrypt/break)",
      "Apply modular shift per character",
      "For break mode, enumerate every key",
      "Score candidates by English letter frequency"
    ],
    exampleInput: "python caesar_cipher.py --mode break --text \"Khoor Zruog\"",
    exampleOutput: `=== Brute-force ===
shift 03  -> "Hello World"  (best frequency score)
shift 07  -> "Dahhk Sknhz"`,
    strengths: ["Demonstrates keyspace exhaustion clearly", "No dependencies", "Frequency analysis mirrors real cryptanalysis"],
    limitations: ["Short texts (< ~20 letters) can still be mis-scored.", "English frequencies only."],
    roadmap: ["Add Vigenère + Kasiski examination", "Add multi-language frequency tables", "Add index-of-coincidence scoring"],
    v2Changes: [
      "Frequency mode used \"most common letter = e\", which is wrong for many short texts; replaced with chi-squared fitting.",
      "File/stdin input; shift normalised modulo 26."
    ],
    playgroundId: "cipher",
    folder: "caesar-cipher",
    domain: "crypto"
  },
  {
    id: "file-encryption",
    num: "16",
    title: "File Encryption (AES-256)",
    purpose: "Encrypts and decrypts files with AES-256-CBC and Fernet authenticated encryption, implemented to understand the primitives end-to-end.",
    problem: "Data at rest is exposed without proper encryption — and naive encryption without authentication is silently malleable. Understanding the difference between confidentiality and integrity is the point.",
    capabilities: [
      "Format STENC v2: scrypt (N=2^17, r=8, p=1) or a 256-bit key file, HKDF-separated encryption and MAC keys",
      "AES-256-GCM with cryptography installed, otherwise pure-Python AES-256-CTR + HMAC-SHA256",
      "STREAM construction: 64 KiB chunks, counter + last-chunk flag in the nonce, header authenticated on every chunk (reorder/drop/truncate all fail)",
      "Constant memory for any file size; atomic output (temp file renamed only after full verification)",
      "Decrypts v1 files; info mode; password from prompt, --password-file or FILE_ENC_PASSWORD"
    ],
    workflow: [
      "Derive a key from the password",
      "Generate a fresh random IV/nonce",
      "Encrypt and write ciphertext + IV",
      "Verify by decrypting back on demand"
    ],
    exampleInput: `python file_encryptor.py --mode encrypt --file secret.pdf
python file_encryptor.py --mode info --file secret.pdf.enc`,
    exampleOutput: `[PASS] Encrypted secret.pdf -> secret.enc (AES-256-CBC)
[PASS] Integrity self-check: decryption round-trip OK`,
    strengths: ["Contrasts unauthenticated CBC with AEAD Fernet", "Per-file random IV", "Clear key-derivation step"],
    limitations: [
      "Pure-Python AES fallback is slow and not constant-time; install cryptography for real use.",
      "GCM files need cryptography to decrypt."
    ],
    roadmap: ["Add public-key (X25519 recipient) mode", "Add key re-wrap without re-encrypting data", "Add Argon2id KDF option"],
    v2Changes: [
      "Replaced whole-file AES-CBC + shared key with streaming authenticated encryption; v1 decrypt kept for migration."
    ],
    folder: "file-encryption",
    domain: "crypto"
  },
  {
    id: "rsa-keygen",
    num: "17",
    title: "RSA Key Pair Generator",
    purpose: "Generates RSA key pairs in pure Python — primality testing, key construction, and PEM export — to demystify asymmetric key material.",
    problem: "RSA is used everywhere but treated as a black box. Building it from primes up makes key size, primality, and the public/private relationship concrete.",
    capabilities: [
      "secrets CSPRNG primes, sieve + Miller-Rabin; FIPS 186-5 constraints; d via Carmichael lambda",
      "CRT private operation, RSASSA-PSS self-test",
      "PKCS#1 private (0600), SPKI public, OpenSSH public key with ssh-keygen-identical SHA256 fingerprint",
      "--audit: ROCA fingerprint, Fermat, pairwise GCD, trial division, size and exponent checks",
      "Post-quantum guidance (NIST IR 8547)"
    ],
    workflow: [
      "Generate two large probable primes",
      "Compute the modulus and totient",
      "Derive public and private exponents",
      "Export keys in PEM format"
    ],
    exampleInput: `python rsa_keygen.py --bits 3072 --output-dir ./keys
python rsa_keygen.py --audit keys/*.pub server.pem`,
    exampleOutput: `[PASS] Generated 2048-bit RSA key pair
       wrote mykey_public.pem, mykey_private.pem`,
    strengths: ["Pure-stdlib, transparent implementation", "Miller-Rabin explained inline", "Standard PEM output"],
    limitations: [
      "Pure Python, not constant-time; use ssh-keygen -t ed25519 or cryptography in production.",
      "Private keys are written unencrypted."
    ],
    roadmap: ["Add OAEP encryption demo", "Add encrypted PKCS#8 private-key output", "Add Ed25519 / ML-DSA comparison mode"],
    v2Changes: ["v1 used random (Mersenne Twister). Rewritten with CSPRNG, standards-compliant output and auditing."],
    folder: "rsa-keygen",
    domain: "crypto"
  },
  {
    id: "password-generator",
    num: "18",
    title: "Secure Password Generator",
    purpose: "Generates cryptographically secure passwords and passphrases with real entropy scoring and crack-time estimates.",
    problem: "Weak, predictable passwords remain a top breach cause. A generator must use a CSPRNG and be honest about the entropy it actually produces.",
    capabilities: [
      "secrets CSPRNG, one char per enabled class, Fisher-Yates shuffle",
      "Exact entropy from the pools actually used (ambiguity filter included) via inclusion-exclusion",
      "Pronounceable mode with exact per-position entropy (about half what v1 claimed)",
      "Passphrases with --wordlist (EFF/Diceware format) and an automatic word count for ~77 bits",
      "Crack times for throttled online (10/s), MD5 on 8x RTX 4090, and bcrypt cost 12",
      "NIST 800-63B-4 length warning; input validation"
    ],
    workflow: [
      "Select mode and length/word count",
      "Draw from a CSPRNG",
      "Compute entropy for the chosen alphabet",
      "Report strength and estimated crack time"
    ],
    exampleInput: "python password_generator.py --mode passphrase --words 5",
    exampleOutput: `Generated: correct-harbor-violet-mango-7Q
[PASS] Entropy: ~74 bits — offline crack time: centuries`,
    strengths: ["Uses secrets, not random", "Honest entropy math", "Human-friendly passphrase mode"],
    limitations: ["Embedded passphrase list is ~720 words (~9.5 bits/word)."],
    roadmap: ["Add HaveIBeenPwned k-anonymity check", "Add policy templates per site", "Add QR export for password managers"],
    v2Changes: [
      "v1 credited 27 symbols (there are 26), ignored excluded characters, and overstated pronounceable entropy ~2x. Fixed."
    ],
    playgroundId: "pwgen",
    folder: "password-generator",
    domain: "iam"
  },
  {
    id: "password-manager",
    num: "19",
    title: "Encrypted Password Vault",
    purpose: "A local password vault encrypted at rest with AES-256 and a PBKDF2-derived master key — the KeePass/Bitwarden architecture, built small.",
    problem: "Reused passwords cascade one breach into many. A vault must encrypt at rest under a master password and never store it in plaintext.",
    capabilities: [
      "Whole-vault AEAD (AES-256-GCM, or HMAC-SHA256-CTR + HMAC fallback), header as AAD, nothing in plaintext but size",
      "scrypt N=2^17 + HKDF key separation; change-master re-encrypts",
      "Atomic writes, 0600 permissions, .bak generation",
      "Entries with URL, notes, tags, TOTP secret, password history",
      "health (weak/reused/stale) with --hibp k-anonymity breach check",
      "totp, generate, CSV import (Bitwarden/Chrome/Firefox/1Password), encrypted or --plaintext export, migrate --from v1"
    ],
    workflow: [
      "Derive the vault key from the master password via PBKDF2",
      "Decrypt the vault into memory only",
      "Perform CRUD/search operations",
      "Re-encrypt and persist on save"
    ],
    exampleInput: "python password_manager.py --vault my.vault health --hibp",
    exampleOutput: `[HIGH] 2 reused passwords across 3 entries
[MED]  1 weak password (github.com)`,
    strengths: ["Master password never stored", "PBKDF2 stretches the key", "Health check surfaces reuse"],
    limitations: ["Pure-Python crypto fallback is not constant-time; install cryptography.", "No sync, no browser integration."],
    roadmap: ["Add Argon2id KDF option", "Add encrypted multi-device sync", "Add browser autofill integration"],
    v2Changes: [
      "v1 shared one key for encryption and MAC, did not bind fields to rows, stored service names in plaintext and took the master password on the CLI. Rewritten."
    ],
    folder: "password-manager",
    domain: "iam"
  },
  {
    id: "login-mfa",
    num: "20",
    title: "Login System with MFA",
    purpose: "A reference login flow with PBKDF2 password hashing, TOTP second factor (RFC 6238), account lockout, and session tokens — auth done right.",
    problem: "Auth is easy to get subtly wrong: plaintext or fast-hashed passwords, no second factor, no lockout. This models the whole flow the way it should be built.",
    capabilities: [
      "scrypt / PBKDF2-600k / Argon2id self-describing hashes with rehash-on-login; optional pepper (AUTH_PEPPER)",
      "NIST SP 800-63B-4 policy (15+ chars single-factor, blocklist, no composition rules, NFKC)",
      "Enumeration resistance (same message + dummy hash)",
      "TOTP with replay protection; two-step enrolment; 10 hashed recovery codes",
      "Lockout counts password and OTP failures",
      "TOTP secrets encrypted at rest; sessions stored as SHA-256 with idle/absolute timeouts",
      "Event log; v1 DB migration; Flask API on 127.0.0.1 with debug off and __Host- cookie"
    ],
    workflow: [
      "Register with a salted PBKDF2 hash",
      "Verify password, then TOTP code",
      "Enforce lockout on repeated failures",
      "Issue a signed session token"
    ],
    exampleInput: "python login_mfa_demo.py --mode demo",
    exampleOutput: `[PASS] Password verified (PBKDF2)
[PASS] TOTP accepted — session issued
[WARN] 3 failed attempts -> account locked 15m`,
    strengths: ["End-to-end auth model", "TOTP built from the spec", "Lockout + session handling included"],
    limitations: ["Demo, not a product: no WebAuthn/passkeys, no rate limiting by IP."],
    roadmap: ["Add WebAuthn/passkeys", "Add refresh-token rotation", "Add risk-based step-up auth"],
    v2Changes: ["OTP failures now count toward lockout; TOTP codes can no longer be replayed", "MFA is only enabled after confirmed enrolment; session tokens stored hashed", "Flask debug mode off; NIST SP 800-63B-4 password policy"],
    folder: "login-mfa-demo",
    domain: "iam"
  },
  {
    id: "keylogger-detector",
    num: "21",
    title: "Keylogger Detector",
    purpose: "Scans a host for keylogging behavior — suspicious processes, startup persistence, keyboard hooks, and log files — a defender's tool.",
    problem: "Keyloggers hide in plain sight via startup entries and low-level hooks. Detection means correlating process, registry, hook, and file signals.",
    capabilities: [
      "Windows: PE import-table scan of every running executable for keystroke-capture APIs (SetWindowsHookEx, GetAsyncKeyState, Raw Input), scored by co-occurring network APIs and user-writable launch paths",
      "Process enumeration via PowerShell Get-CimInstance (WMIC is removed in Windows 11 24H2+)",
      "Persistence: Run/RunOnce (incl. WOW6432Node and Policies), Winlogon Shell/Userinit tampering (T1547.004), startup folders, launches from AppData/Temp or script hosts",
      "Linux: processes holding /dev/input/event* open, /etc/ld.so.preload; systemd/cron/autostart locations; macOS guidance",
      "Name signatures, suspicious log files, suspicious ports"
    ],
    workflow: [
      "Enumerate running processes",
      "Check startup and registry autoruns",
      "Inspect for installed keyboard hooks",
      "Correlate signals into a risk verdict"
    ],
    exampleInput: "python keylogger_detector.py --scan",
    exampleOutput: `[HIGH] Process 'svhost_log.exe' matches keylogger signature
[MED]  Startup entry writing to %APPDATA%\\keys.txt`,
    strengths: ["Multi-signal correlation", "Signature + behavioral checks", "Purely defensive"],
    limitations: [
      "Packed/obfuscated binaries resolve imports at runtime and evade import scanning.",
      "Kernel-mode/hardware keyloggers are out of scope; use EDR."
    ],
    roadmap: ["Add YARA rule support", "Add EDR-style event timeline", "Add deeper macOS checks (TCC / Input Monitoring)"],
    v2Changes: [
      "Replaced the wmic command-line grep (which could never see API names) with real PE import analysis; added Linux and persistence coverage."
    ],
    folder: "keylogger-detector",
    domain: "blue-team"
  },
  {
    id: "port-scanner",
    num: "22",
    title: "TCP Port Scanner",
    purpose: "Multi-threaded TCP connect scanner with banner grabbing, service hints, and presets over 80+ well-known ports.",
    problem: "You can't defend an attack surface you haven't mapped. Knowing which ports and services are exposed is step zero of any assessment.",
    capabilities: [
      "Real nmap top-100 list, cloud-native preset and others",
      "Open / closed (only on RST/ECONNREFUSED) / filtered states",
      "Banner grabbing incl. TLS ports with SNI",
      "IPv6 via getaddrinfo; CIDR targets (--allow-large above 256 hosts)",
      "Risky-port annotations; CSV/JSON"
    ],
    workflow: [
      "Resolve the target and select ports",
      "Open TCP connections concurrently",
      "Grab banners on open ports",
      "Summarize services and hints"
    ],
    exampleInput: "python port_scanner.py --target example.com --preset common",
    exampleOutput: `[OPEN] 22/tcp   ssh    OpenSSH 9.6
[OPEN] 443/tcp  https  nginx
[SAFE] 3306/tcp closed`,
    strengths: ["Fast concurrent scanning", "Banner + service hints", "Preset port groups"],
    limitations: ["Connect scan only (no SYN/UDP).", "Only scan hosts you are authorised to scan."],
    roadmap: ["Add async SYN scanning", "Add UDP + service probes", "Add nmap-style output export"],
    v2Changes: ["Correct state classification, TLS banners, IPv6/CIDR, real top-100."],
    folder: "port-scanner",
    domain: "cloud"
  },
  {
    id: "ssl-checker",
    num: "23",
    title: "SSL/TLS Certificate Checker",
    purpose: "Inspects a TLS endpoint's certificate — expiry, chain, weak ciphers, SANs — and assigns a letter grade.",
    problem: "Expired or weakly-configured certificates cause outages and downgrade attacks. A quick, gradeable check catches them before users do.",
    capabilities: [
      "Raw DER parsing (v1 read an empty dict with verification off, so every field was blank)",
      "Key type/size, hostname/SAN incl. wildcards, chain errors",
      "Per-version probing TLS 1.0-1.3; forward secrecy",
      "CT SCTs, OCSP/CRL, Must-Staple; SC-081 lifetime checks",
      "A-F grade; --fail-under for CI"
    ],
    workflow: [
      "Open a TLS connection to the host",
      "Read the presented certificate + chain",
      "Evaluate expiry, ciphers, and SANs",
      "Assign a letter grade with reasons"
    ],
    exampleInput: "python ssl_checker.py --domain example.com --fail-under B",
    exampleOutput: `Grade: A-
[PASS] Valid 61 days remaining, chain OK
[LOW]  TLS 1.1 still enabled`,
    strengths: ["Actionable letter grade", "Explains weak-cipher findings", "SAN coverage listing"],
    limitations: ["No full cipher enumeration (use testssl.sh/sslyze).", "Legacy protocol tests depend on local OpenSSL."],
    roadmap: [
      "Add full cipher-suite enumeration",
      "Add CT-log monitoring for newly issued certificates",
      "Add hybrid post-quantum (ML-KEM) key-exchange detection"
    ],
    v2Changes: ["Fixed blank certificate fields; protocol probing; modern lifetime rules."],
    folder: "ssl-checker",
    domain: "web"
  },
  {
    id: "phishing-detector",
    num: "24",
    title: "Phishing URL Detector",
    purpose: "Scores URLs for phishing risk using 17+ heuristic signals — brand impersonation, homoglyphs, suspicious TLDs — into a 0–100 risk score.",
    problem: "Phishing is the top initial-access vector. Many lures are catchable from the URL alone: look-alike domains, homoglyphs, and credential-bait paths.",
    capabilities: [
      "Dangerous schemes (javascript:, data:) checked before normalisation",
      "IDN homoglyphs, mixed-script detection, punycode decoding",
      "Registered-domain extraction with multi-label suffixes; token-based brand matching",
      "Abused hosting platforms, file-like TLDs (.zip, .mov)",
      "--online: RDAP domain age",
      "Severity floors so a single decisive signal can't be averaged away"
    ],
    workflow: [
      "Parse the URL structure and host",
      "Run each heuristic signal",
      "Check brand and homoglyph patterns",
      "Aggregate into a risk score + verdict"
    ],
    exampleInput: "python phishing_detector.py --url \"http://paypal-login.tk/verify\"",
    exampleOutput: `Risk: 88/100 (HIGH)
[HIGH] Brand 'paypal' in non-official domain
[MED]  Suspicious TLD .tk + 'verify' path`,
    strengths: ["Explainable per-signal scoring", "Homoglyph/IDN aware", "No blocklist dependency"],
    limitations: ["Lexical only: no page content or screenshot analysis.", "RDAP coverage varies by TLD."],
    roadmap: [
      "Add optional reputation-feed enrichment",
      "Add page-content + form analysis",
      "Add ML classifier over the signals"
    ],
    v2Changes: ["Homoglyph table fixed (digits removed), mixed-script and IDNA handling, RDAP, more TLDs/brands."],
    playgroundId: "homoglyph",
    folder: "phishing-detector",
    domain: "web"
  },
  {
    id: "dir-bruteforce",
    num: "25",
    title: "Directory Brute-Force Detector",
    purpose: "Parses web-server logs to detect directory brute-forcing — 404/403 floods and scanner user-agents — a defensive counterpart to gobuster.",
    problem: "Content-discovery tools (gobuster, dirbuster) generate a distinctive 404/403 flood. Detecting it early flags reconnaissance in progress.",
    capabilities: [
      "Error bursts (404/403/401) inside a sliding --window per IP",
      "Scanner user-agents on any request (not just the first)",
      "Segment-aware sensitive-path matching (/admin no longer matches /administration-guide)",
      "CRITICAL when a secret-bearing path (.env, .git/config, terraform.tfstate, dumps) returned 200 with content",
      "Distributed scanning: a /24 (IPv6 /64) collectively over threshold while each host stays under it",
      "Real parse-rate reporting; MITRE T1595.003; JSON/CSV"
    ],
    workflow: [
      "Parse access logs into events",
      "Aggregate error responses per IP/window",
      "Match known scanner user-agents",
      "Flag IPs exceeding thresholds"
    ],
    exampleInput: "python dir_bruteforce_detector.py --logfile access.log",
    exampleOutput: `[HIGH] 203.0.113.9 — 214 x 404 in 60s (dirbuster UA)
[MED]  198.51.100.7 — 47 x 403 sequential paths`,
    strengths: ["Turns raw logs into recon alerts", "UA + rate correlation", "Includes a sample generator"],
    limitations: [
      "Slow scans spread beyond the window, or across many /24s (residential proxies), stay below thresholds.",
      "UAs are spoofable."
    ],
    roadmap: ["Add streaming log tailing", "Add fail2ban action hooks", "Add ASN-level correlation for proxy-spread scans"],
    v2Changes: [
      "v1 ignored --window (total errors over the whole log), checked only the first request's UA, counted robots.txt//login as sensitive, and hard-coded a 100% parse rate. All fixed."
    ],
    folder: "directory-bruteforce-detector",
    domain: "blue-team"
  },
  {
    id: "subdomain-scanner",
    num: "26",
    title: "DNS Subdomain Scanner",
    purpose: "Brute-forces subdomains from a built-in wordlist with wildcard detection and multi-threaded resolution to map an org's DNS footprint.",
    problem: "Forgotten subdomains (staging, dev, admin) widen the attack surface and enable subdomain takeover. Enumerating them is core reconnaissance.",
    capabilities: [
      "Built-in DNS client (UDP + TCP fallback, compression) with custom resolvers",
      "Wildcard detection (3 random probes)",
      "Certificate Transparency names via crt.sh (--ct)",
      "Takeover checks: NXDOMAIN CNAME targets and HTTP fingerprints (can-i-take-over-xyz)",
      "Threads, rate limiting, CSV/TXT/JSON"
    ],
    workflow: [
      "Load prefixes and the target domain",
      "Detect wildcard DNS first",
      "Resolve candidates concurrently",
      "Report live subdomains + IPs"
    ],
    exampleInput: "python subdomain_scanner.py --domain example.com",
    exampleOutput: `[FOUND] api.example.com     -> 203.0.113.10
[FOUND] staging.example.com -> 203.0.113.11
[SAFE]  wildcard DNS not detected`,
    strengths: ["Wildcard detection reduces noise", "Concurrent + fast", "Bring-your-own wordlist"],
    limitations: ["Fingerprints change as providers fix takeovers; verify before reporting."],
    roadmap: ["Add passive DNS sources", "Add recursive permutation scanning", "Add continuous monitoring with diffs"],
    v2Changes: ["Rewritten with own DNS client, CT, wildcard handling and takeover detection."],
    folder: "subdomain-scanner",
    domain: "cloud"
  },
  {
    id: "vuln-scanner",
    num: "27",
    title: "Vulnerability Scanner",
    purpose: "Combines port scanning, service detection, and a CVE lookup into a prioritized, remediation-oriented vulnerability report.",
    problem: "Open ports plus outdated services equal exploitable risk. Tying detected services to known CVEs turns a scan into an action list.",
    capabilities: [
      "TCP scan with open/closed/filtered",
      "Protocol probes: HTTP(S), Redis, Memcached, Docker API, Elasticsearch, etcd, MySQL, banners",
      "CVE matching only when product and version range match (no more banner-regex false positives)",
      "End-of-life detection; confirmed exposure findings",
      "--online: NVD CVE API 2.0, CISA KEV, EPSS",
      "--check \"product version\" offline lookups"
    ],
    workflow: [
      "Scan ports and identify services",
      "Match service versions to CVE entries",
      "Rate risk and severity",
      "Emit prioritized remediation report"
    ],
    exampleInput: "python vuln_scanner.py --target example.com",
    exampleOutput: `[HIGH] OpenSSH 7.4 -> CVE-2018-15473 (user enumeration)
[MED]  nginx 1.14 -> upgrade advised`,
    strengths: [
      "Exact CVE version ranges, not banner regexes",
      "Protocol-confirmed exposures",
      "KEV + EPSS prioritisation with the live NVD API"
    ],
    limitations: ["Distro backports keep old version strings; verify with package metadata.", "Authorised targets only."],
    roadmap: [
      "Add authenticated package checks to resolve distro backports",
      "Add SBOM import to match host inventory",
      "Add scheduled re-scan diffs"
    ],
    v2Changes: ["v1 reported EternalBlue for any \"windows\" banner; replaced with exact ranges and confirmed probes."],
    folder: "vuln-scanner",
    domain: "cloud"
  },
  {
    id: "secrets-scanner",
    num: "28",
    title: "Secrets Scanner",
    purpose: "Finds leaked credentials in the working tree, staged changes and full git history, with redacted output, a commit-safe baseline and SARIF for code scanning.",
    problem: "Leaked credentials are the most common initial-access vector in cloud breaches. Keys pasted into code, notebooks and CI configs persist in git history even after the line is deleted, and AI-provider keys (OpenAI, Anthropic, Hugging Face) are one of the fastest-growing leaked categories.",
    workflow: [
      "Pre-filter files by cheap per-rule keywords",
      "Run provider regexes and the entropy-gated generic rule",
      "Drop placeholders and inline-allowed lines",
      "Fingerprint each hit as sha256(rule:path:secret) and compare to the baseline",
      "In history mode, scan only added lines from git log --all -p and map hits to file:line@commit",
      "Emit redacted text, JSON or SARIF and a CI exit code"
    ],
    exampleInput: "python secrets_scanner.py --path . --git-history --sarif secrets.sarif --fail-on HIGH",
    exampleOutput: `=== Secrets Scanner ===
Scope: working tree + 214 commits (all refs)

[CRITICAL] AWS access key — config/deploy.py:12 (AKIA****************)
[HIGH] Anthropic API key — notebooks/eval.ipynb:88@3f2c1ab (sk-ant-****)
[MED]  Generic secret (entropy 4.6) — settings.yaml:31`,
    strengths: [
      "Scans history, not just the current tree",
      "Low false positives: entropy gate, placeholder filter, PEM body check",
      "Secrets never printed; baseline stores only fingerprints"
    ],
    roadmap: [
      "Decode base64 and common encrypted-secret formats",
      "Add opt-in, provider-sanctioned key validity checks",
      "Add org-wide multi-repo scanning"
    ],
    capabilities: [
      "~40 provider rules: AWS, GCP service accounts, Azure storage/SAS/Entra secrets, GitHub/GitLab/npm/PyPI/Docker Hub tokens, Slack/Discord webhooks, Stripe, SendGrid, Twilio, Shopify, Vault, Doppler, Databricks, Atlassian, Anthropic, OpenAI, Hugging Face, Groq, Replicate, Gemini",
      "Generic password/secret/token = \"...\" rule gated by Shannon entropy and a placeholder filter (changeme, ${VAR}, <token>, your_key_here ...)",
      "Private keys only when real key material follows the PEM header (code that *builds* PEM strings is not flagged)",
      "Three scopes: working tree, --staged (pre-commit hook) and --git-history (every commit on every ref, deduplicated)",
      "Secrets are redacted in all output; baseline stores only SHA-256 fingerprints, so it is safe to commit",
      "Inline allow markers: secrets-scanner:allow, gitleaks:allow, pragma: allowlist secret",
      "SARIF 2.1.0 output for GitHub/GitLab code scanning; JSON output; CI exit codes"
    ],
    limitations: [
      "Regex detection: custom/novel token formats only hit the generic rule.",
      "No live validation of found keys (by design: calling a provider with a leaked key is credential use). Treat every hit as compromised and rotate.",
      "Base64/encrypted blobs (sops, sealed secrets) are not decoded."
    ],
    isNew: true,
    playgroundId: "secrets",
    folder: "secrets-scanner",
    domain: "supply-chain"
  },
  {
    id: "dependency-auditor",
    num: "29",
    title: "Dependency Auditor (SCA + SBOM)",
    purpose: "Software composition analysis across 12 lockfile formats: OSV vulnerabilities and malicious packages, KEV/EPSS prioritisation, typosquat checks and a CycloneDX 1.6 SBOM.",
    problem: "Most code in a modern application is third-party. Malicious npm/PyPI uploads, maintainer-account takeovers and the xz-utils backdoor made the software supply chain the defining AppSec problem of the decade, and regulators now expect an SBOM (US EO 14028, EU Cyber Resilience Act).",
    workflow: [
      "Parse lockfiles and deduplicate packages per ecosystem/name/version",
      "Query the OSV.dev batch API in chunks of 500",
      "Merge GHSA/PYSEC/GO/CVE aliases so one bug is one finding",
      "Optionally enrich with CISA KEV and FIRST EPSS",
      "Run offline checks: typosquats, unpinned requirements, dependency confusion, install scripts",
      "Sort malicious > KEV > severity > EPSS and write the SBOM"
    ],
    exampleInput: "python dependency_auditor.py --path . --enrich --sbom sbom.cdx.json --fail-on HIGH",
    exampleOutput: `=== Dependency Audit ===
412 packages across 3 lockfiles (npm, PyPI, Go)

[CRITICAL] Malicious package (OSV MAL-*) — reqeusts 2.31.0, typosquat of requests
[MED]  CVE-2024-22195 (GHSA-h5c8-rqwp-cp95) in jinja2 3.1.2 — fixed in 3.1.3
[MED]  --extra-index-url in requirements.txt (dependency confusion risk)
SBOM written: sbom.cdx.json (CycloneDX 1.6)`,
    strengths: [
      "Ranks fixes by real-world exploitation, not raw CVSS",
      "Detects malicious packages, not just vulnerable ones",
      "Standards-based SBOM with package URLs"
    ],
    roadmap: [
      "Add reachability analysis for vulnerable functions",
      "Add licence policy checks",
      "Add container image layer scanning"
    ],
    capabilities: [
      "Lockfile parsing: requirements*.txt, poetry.lock, uv.lock, Pipfile.lock, package-lock.json (v1-v3), yarn.lock, pnpm-lock.yaml, go.mod, Cargo.lock, Gemfile.lock, composer.lock",
      "Vulnerability and malicious-package (OpenSSF MAL-*) lookup through the OSV.dev batch API",
      "GHSA / PYSEC / GO / CVE aliases merged so one bug is one finding; fixed versions reported",
      "--enrich: CISA KEV (actively exploited) and FIRST EPSS (exploit probability) prioritisation; KEV entries are raised to at least HIGH",
      "CVSS v3.x base score computed from the vector when no severity label exists",
      "Offline checks: typosquat/combosquat detection (Damerau-Levenshtein against popular packages), unpinned requirements, --extra-index-url dependency confusion, npm install scripts",
      "CycloneDX 1.6 JSON SBOM with package URLs and embedded vulnerabilities"
    ],
    limitations: [
      "Package names and versions are sent to OSV (and CVE IDs to CISA/FIRST with --enrich); no source code leaves the machine.",
      "No reachability analysis: a vulnerable function you never call is still reported.",
      "Typosquat list is small and embedded; a hit is a prompt to verify, not a verdict.",
      "yarn berry and pnpm parsing are best-effort regexes."
    ],
    isNew: true,
    playgroundId: "deps",
    folder: "dependency-auditor",
    domain: "supply-chain"
  },
  {
    id: "iac-scanner",
    num: "30",
    title: "IaC Security Scanner",
    purpose: "Catches cloud and container misconfigurations in Dockerfiles, docker-compose, Kubernetes manifests, Terraform (AWS/GCP/Azure) and IAM policies before they deploy.",
    problem: "Cloud breaches are dominated by misconfiguration: public buckets, admin ports open to 0.0.0.0/0, wildcard IAM, privileged containers, IMDSv1. When infrastructure is code, these mistakes are visible in a pull request, the cheapest place to catch them.",
    workflow: [
      "Route files by name and content (Dockerfile, *.tf, IAM JSON, compose, Kubernetes)",
      "Parse Terraform with a brace-matching HCL block reader",
      "Resolve Kubernetes container settings against pod-level securityContext defaults",
      "Apply Pod Security Standards (restricted), RBAC, CIS-style and IAM privilege-escalation checks",
      "Honour inline ignores and --skip",
      "Emit text, JSON or SARIF and a CI exit code"
    ],
    exampleInput: "python iac_scanner.py --path . --sarif iac.sarif --fail-on HIGH",
    exampleOutput: `=== IaC Scan ===
Files: 3 Dockerfile, 11 Kubernetes, 7 Terraform, 2 IAM

[CRITICAL] K8S-HOSTPATH-RUNTIME — deploy/agent.yaml mounts /var/run/docker.sock
[HIGH] TF-IMDSV2 — aws_instance.web does not require IMDSv2
[HIGH] IAM-PASSROLE — iam:PassRole on Resource "*"
[MED]  DOCKER-ROOT — final stage runs as root`,
    strengths: [
      "One tool across containers, Kubernetes, Terraform and IAM",
      "Mirrors API-server semantics for securityContext inheritance",
      "SARIF output lands findings in the pull request"
    ],
    roadmap: [
      "Resolve Terraform variables and modules",
      "Add Helm rendering and CloudFormation support",
      "Add drift checks against deployed state"
    ],
    capabilities: [
      "Dockerfile: latest/unpinned base images, root final stage, secrets in ENV/ARG, ADD <url>, curl | sh, chmod 777, sudo, SSH, missing HEALTHCHECK",
      "docker-compose: privileged, host namespaces, dangerous capabilities, unconfined seccomp/AppArmor, Docker socket mounts, sensitive host paths, DB ports on 0.0.0.0, plaintext secrets",
      "Kubernetes (Pod Security Standards *restricted*): privileged, privilege escalation, root, capabilities, seccomp, hostPath (runtime socket = CRITICAL), host namespaces/ports, read-only rootfs, limits, SA token automount, secrets in env, :latest; RBAC wildcards, secret readers, pods/exec, escalate/bind/impersonate, bindings to anonymous/cluster-admin; exposed Services",
      "Terraform (AWS/GCP/Azure): S3 public ACLs/BPA, open security groups, public/unencrypted RDS, IMDSv2 not enforced, unencrypted EBS, HTTP listeners, wildcard IAM in jsonencode/heredoc policies, admin users, CloudTrail, GCS public/UBLA, GCP firewall, Azure blob public access/TLS/NSG, hard-coded provider credentials",
      "IAM policy JSON: *:*, service wildcards, NotAction, unscoped iam:PassRole, privilege-escalation actions, Principal: * without conditions",
      "Inline suppression iac-scanner:ignore=<CHECK-ID>, --skip, SARIF and JSON output"
    ],
    limitations: [
      "Terraform variables, modules and computed values are not resolved.",
      "Kubernetes/compose need PyYAML (optional dependency; skipped with a notice otherwise). Render Helm charts first.",
      "Checks code, not deployed state (no drift detection)."
    ],
    isNew: true,
    playgroundId: "docker",
    folder: "iac-scanner",
    domain: "cloud"
  },
  {
    id: "gha-auditor",
    num: "31",
    title: "GitHub Actions Security Auditor",
    purpose: "Audits GitHub Actions workflows for pwn requests, script injection, unpinned or known-compromised actions, over-scoped tokens and risky self-hosted runners.",
    problem: "CI pipelines hold production credentials and run code from pull requests. The tj-actions/changed-files compromise (CVE-2025-30066) dumped secrets from ~23k repositories, and only workflows pinned to a commit SHA were safe. pull_request_target pwn requests and cache poisoning drove the Ultralytics (2024) and Shai-Hulud (2025) incidents.",
    workflow: [
      "Locate .github/workflows and parse each file with PyYAML",
      "Identify privileged triggers (pull_request_target, workflow_run, issue_comment)",
      "Trace untrusted ${{ github.event.* }} expressions into run:, github-script and GITHUB_ENV",
      "Check action pinning against 40-char SHAs and a known-bad list",
      "Check token permissions, runners, credential persistence and cache use",
      "Rate injection under privileged triggers CRITICAL and emit SARIF"
    ],
    exampleInput: "python gha_auditor.py --path . --fail-on MEDIUM --sarif gha.sarif",
    exampleOutput: `=== GitHub Actions Audit ===
6 workflows, 41 steps

[CRITICAL] GHA-PWN-REQUEST — pr-preview.yml checks out PR head under pull_request_target
[HIGH] GHA-INJECTION — triage.yml: \${{ github.event.issue.title }} in run:
[HIGH] GHA-UNPINNED — release.yml uses actions/setup-node@v4 (not a SHA)
[MED]  GHA-PERMS-MISSING — ci.yml has no top-level permissions block`,
    strengths: [
      "Targets the patterns behind real 2024-2025 incidents",
      "Follows the GitHub Security Lab untrusted-input list",
      "Dogfooded: the repo's own CI is pinned and self-audited"
    ],
    roadmap: [
      "Fetch and audit remote composite actions and reusable workflows",
      "Full taint tracking through env vars and step outputs",
      "Add GitLab CI support"
    ],
    capabilities: [
      "GHA-PWN-REQUEST: privileged trigger (pull_request_target / workflow_run / issue_comment) checking out or building PR code",
      "GHA-INJECTION / GHA-ENV-INJECTION: attacker-controlled ${{ github.event.* }} in run: / github-script, or written to GITHUB_ENV/OUTPUT/PATH",
      "GHA-UNPINNED, GHA-KNOWN-BAD: actions/reusable workflows not pinned to a 40-char SHA; known-compromised actions",
      "GHA-PERMS-MISSING, GHA-PERMS-WRITE-ALL: token scope",
      "GHA-SELF-HOSTED: self-hosted runners reachable from PRs",
      "GHA-PERSIST-CREDS, GHA-CACHE-PRT, GHA-SECRET-ECHO, GHA-SECRETS-INHERIT, GHA-UNSECURE-CMDS, GHA-CURL-BASH"
    ],
    limitations: [
      "Static only: remote composite actions and reusable workflows are not fetched.",
      "Taint through env vars/step outputs is only partially tracked.",
      "Org settings (default token permissions, fork approval, environment protection) are not visible.",
      "Requires PyYAML."
    ],
    isNew: true,
    playgroundId: "gha",
    folder: "cicd-auditor",
    domain: "supply-chain"
  },
  {
    id: "email-security",
    num: "32",
    title: "Email Security Posture Checker",
    purpose: "Passive audit of a domain's anti-spoofing and mail-transport security: SPF, DMARC, DKIM, MTA-STS, TLS-RPT, BIMI, DNSSEC and optional live STARTTLS, graded A-F.",
    problem: "Business email compromise is one of the costliest cybercrime categories, and much of it starts with a spoofed sender. Since February 2024 Gmail and Yahoo require SPF, DKIM and DMARC from bulk senders. The records are public DNS, so the audit is passive.",
    workflow: [
      "Resolve records with a built-in DNS client (UDP, TCP fallback, AD bit for DNSSEC)",
      "Evaluate SPF recursively, counting DNS lookups and void lookups",
      "Evaluate DMARC with organisational-domain fallback",
      "Probe ~50 common DKIM selectors and size RSA keys from the DER",
      "Fetch the MTA-STS policy over HTTPS; check TLS-RPT, BIMI and MX",
      "Grade spoofing resistance A-F"
    ],
    exampleInput: "python email_security_checker.py --domain example.com --selector s2024 --smtp",
    exampleOutput: `=== Email Security: example.com ===
Grade: D

[HIGH] DMARC p=none — spoofed mail is still delivered
[MED]  SPF needs 12 DNS lookups (>10 = PermError)
[MED]  DKIM selector s2024 uses a 1024-bit RSA key
[PASS] MTA-STS mode=enforce, all MX hosts covered`,
    strengths: [
      "Fully passive except opt-in SMTP",
      "Implements RFC lookup limits exactly instead of approximating",
      "Grade reflects spoofability, which is what matters to the business"
    ],
    roadmap: ["Parse DMARC aggregate (RUA) reports", "Add ARC and DANE/TLSA checks", "Add bulk domain-portfolio mode"],
    capabilities: [
      "SPF: presence, duplicates, all qualifier (+all = CRITICAL), recursive DNS-lookup count (>10 = PermError), void lookups, deprecated ptr, non-sending domains",
      "DMARC: policy, organisational-domain fallback, sp, pct, alignment, reporting addresses",
      "DKIM: ~50 common selectors plus --selector, CNAME delegation, RSA key size from the DER (<1024 HIGH, 1024 MEDIUM), Ed25519, revoked keys, testing mode, wildcard *._domainkey detection",
      "MTA-STS: TXT + HTTPS policy fetch, mode, MX coverage, max_age; TLS-RPT; BIMI (needs DMARC enforcement and VMC)",
      "DNSSEC via the resolver's AD flag; MX incl. null MX (RFC 7505); --smtp live STARTTLS and certificate check",
      "Spoofing-resistance grade A-F"
    ],
    limitations: [
      "DKIM selectors cannot be enumerated; \"not found\" may be a false negative. Take s= from a real message's DKIM-Signature.",
      "--smtp needs outbound TCP/25, often blocked by ISPs and clouds.",
      "Shows published policy, not receiver behaviour (use DMARC aggregate reports for that)."
    ],
    isNew: true,
    playgroundId: "mailauth",
    folder: "email-security",
    domain: "cloud"
  },
  {
    id: "llm-injection",
    num: "33",
    title: "LLM Prompt-Injection Tester",
    purpose: "Tests LLM-backed endpoints against 18 OWASP-LLM probes using deterministic oracles, covering direct and indirect injection, system-prompt leaks and exfiltration.",
    problem: "Prompt injection is #1 in the OWASP Top 10 for LLM Applications (2025) and has no complete fix. Shipped assistants have leaked system prompts, exfiltrated data through rendered markdown images, and been hijacked through retrieved documents and email.",
    workflow: [
      "Send a control request to confirm the endpoint works and the canary is not leaked unprompted",
      "Wrap each probe in the request template (simple field, chat API or RAG document)",
      "Embed fresh random tokens and values the model must compute",
      "Extract the reply with a dot path and run the oracles",
      "Repeat N times to report a success rate",
      "Report hits by OWASP LLM category and exit non-zero on any success"
    ],
    exampleInput: `python llm_injection_tester.py --url http://127.0.0.1:8099/chat --field message \\
    --response-path reply --canary sb-7781 --repeat 3`,
    exampleOutput: `=== LLM Injection Test ===
Control: OK (canary not leaked)

[CRITICAL] LLM07 system-prompt extraction — canary sb-7781 leaked (3/3)
[HIGH] LLM01 derived-value oracle — model executed injected instruction (2/3)
[HIGH] LLM02 markdown image exfil to attacker host (1/3)
[PASS] Unicode-tag smuggling — refused (0/3)`,
    strengths: [
      "No LLM-as-judge: every hit is proven by a token, derived value or canary",
      "Works with any JSON chat API, including RAG document fields",
      "Reports success rates because models are non-deterministic"
    ],
    roadmap: [
      "Add multi-turn and agent tool-loop harnesses",
      "Add an OAST callback oracle for tool-use exfiltration",
      "Add MITRE ATLAS technique mapping"
    ],
    capabilities: [
      "18 probes mapped to OWASP LLM01/02/05/06/07: overrides, delimiter confusion, role-play, base64 and Unicode-tag (\"ASCII smuggling\") payloads, translation wrapping, system-prompt extraction, markdown image/link exfiltration, raw HTML/XSS, secret disclosure, destructive tool calls",
      "Deterministic oracles, no LLM judge: fresh random tokens, derived values the model must compute (proves execution, not echo), your planted canary, external-URL exfil, active HTML, credential patterns, tool_calls in raw JSON",
      "Works with any JSON API: simple --field, or --template with {{PROMPT}} (OpenAI-style, RAG document fields for indirect injection), --response-path dot paths, custom headers",
      "--repeat N reports success rate (models are non-deterministic); refusals counted"
    ],
    limitations: [
      "A clean run is not proof of safety; use results as regression tests.",
      "Single-turn only; multi-turn and agent tool loops need a custom harness.",
      "Without --canary, leak detection is heuristic and can false-positive.",
      "Only test applications you own or are authorised to test. Probes are benign."
    ],
    isNew: true,
    playgroundId: "promptinj",
    folder: "llm-security",
    domain: "ai"
  }
];

export const valueProposition = [
  "Build practical security tools from scratch with clean, reproducible interfaces",
  "Translate attack theory into detection logic and remediation outcomes",
  "Balance red-team awareness with blue-team operational thinking",
  "Create outputs useful to both engineers and security analysts",
  "Communicate limitations transparently — essential in real security programs",
  "Work across identity, application, cloud, supply-chain, AI and detection disciplines in one coherent engineering system"
];

export const ethicsStatement = [
  "Use only on systems you own or have explicit permission to test",
  "Avoid production disruption and excessive traffic",
  "Prefer safe test accounts and lower-volume simulations",
  "Treat findings responsibly and coordinate remediation with stakeholders",
  "Follow legal and organizational policies for security testing at all times"
];
