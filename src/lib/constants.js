// ─── WORTHINESS THRESHOLD PRESETS ────────────────────────────────────────────
export const PRESETS = [
  { key: 'strict',   label: 'Strict',   threshold: 72, icon: '🔒', color: '#ef4444', description: 'Only clearly complex, creative, or deeply personal queries pass. Aggressively filters routine tasks.' },
  { key: 'balanced', label: 'Balanced', threshold: 55, icon: '⚖️', color: '#7c6fff', description: 'Default mode. Passes queries with meaningful ambiguity or synthesis requirements.' },
  { key: 'relaxed',  label: 'Relaxed',  threshold: 38, icon: '🌊', color: '#22c55e', description: 'Permissive — most queries pass. Use when you prefer AI assistance even for borderline tasks.' },
]

// ─── SCORING DIMENSIONS ───────────────────────────────────────────────────────
export const DIMENSIONS = [
  { key: 'ambiguity',       label: 'Ambiguity',           aiPositive: true  },
  { key: 'creativity',      label: 'Creativity Required', aiPositive: true  },
  { key: 'personalContext', label: 'Personal Context',    aiPositive: true  },
  { key: 'verifiability',   label: 'Easy to Verify',      aiPositive: false },
  { key: 'diyEffort',       label: 'Low DIY Effort',      aiPositive: false },
]

// ─── DIY SUGGESTIONS BY TASK TYPE ────────────────────────────────────────────
export const DIY_SUGGESTIONS = {
  math:     { label: 'Use a Calculator',    icon: '🔢', tip: 'Wolfram Alpha or your phone calculator handles this instantly.' },
  lookup:   { label: 'Search the Web',      icon: '🔍', tip: 'Google, Wikipedia, or a quick search will give a reliable answer.' },
  format:   { label: 'Use a Template',      icon: '📋', tip: 'Most writing tools or office suites have templates for this.' },
  code:     { label: 'Check Documentation', icon: '📖', tip: 'Official docs, Stack Overflow, or MDN are more reliable than AI for specifics.' },
  decision: { label: 'Use a Framework',     icon: '🧠', tip: 'Try a pros/cons list, a decision matrix, or talk it through with a peer.' },
  data:     { label: 'Use a Spreadsheet',   icon: '📊', tip: 'Excel or Google Sheets can compute, sort, and analyse data without AI.' },
  default:  { label: 'Handle Yourself',     icon: '⚡', tip: 'This is straightforward enough to solve with existing tools or a quick search.' },
}

// ─── AI MODELS & PRICING (per 1M tokens) ─────────────────────────────────────
export const AI_MODELS = [
  { key: 'claude-sonnet', label: 'Claude Sonnet 4',  inputPer1M: 3.00,  outputPer1M: 15.00 },
  { key: 'claude-haiku',  label: 'Claude Haiku',     inputPer1M: 0.25,  outputPer1M: 1.25  },
  { key: 'gpt4o',         label: 'GPT-4o',           inputPer1M: 2.50,  outputPer1M: 10.00 },
  { key: 'gpt4o-mini',    label: 'GPT-4o mini',      inputPer1M: 0.15,  outputPer1M: 0.60  },
  { key: 'gemini15pro',   label: 'Gemini 1.5 Pro',   inputPer1M: 1.25,  outputPer1M: 5.00  },
]

export const EXPECTED_OUTPUT_TOKENS = {
  math: 60, lookup: 120, format: 350, code: 400, decision: 450, data: 300, default: 280,
}

// ─── ENVIRONMENTAL CONSTANTS ──────────────────────────────────────────────────
// Energy  — Patterson et al. 2021; Goldman Sachs AI Energy report 2024
// Water   — Microsoft Sustainability Report 2023
// CO₂     — US EPA eGrid 2023 average grid emission factor
export const ENV_PER_TOKEN = {
  energyKwh:  0.000005,
  waterMl:    0.0005,
  co2gPerKwh: 386,
}

// ─── SAMPLE QUERIES ───────────────────────────────────────────────────────────
export const SAMPLE_QUERIES = [
  "What is the capital of Australia?",
  "Help me think through whether to accept this job offer",
  "Write a debounce function in JavaScript",
  "Write a strategy for reducing churn in a B2B SaaS product",
  "How do I center a div in CSS?",
  "Help me draft a performance review for a senior engineer who struggles with communication",
]

// ─── SENIORITY LEVELS ─────────────────────────────────────────────────────────
// diyMod     — added to the diyEffort dimension score (positive = less AI-worthy)
// verifyMod  — added to the verifiability dimension score (positive = less AI-worthy)
export const SENIORITY_LEVELS = [
  { key: 'student', label: 'Student / Learning', icon: '🎓', diyMod: -0.35, verifyMod: -0.2,  desc: 'Still building fundamentals — AI explanations are genuinely valuable' },
  { key: 'junior',  label: 'Junior (0–2 yr)',    icon: '🌱', diyMod: -0.2,  verifyMod: -0.1,  desc: 'Growing fast — some queries need AI, many do not' },
  { key: 'mid',     label: 'Mid-level (2–5 yr)', icon: '⚡', diyMod:  0.0,  verifyMod:  0.0,  desc: 'Balanced baseline — default scoring applies' },
  { key: 'senior',  label: 'Senior (5–10 yr)',   icon: '🔥', diyMod:  0.25, verifyMod:  0.2,  desc: 'Deep experience — docs and search are usually faster' },
  { key: 'staff',   label: 'Staff / Principal',  icon: '🚀', diyMod:  0.4,  verifyMod:  0.35, desc: 'Expert — save AI for genuinely hard problems' },
  { key: 'lead',    label: 'Tech Lead / Manager',icon: '🧭', diyMod:  0.3,  verifyMod:  0.25, desc: 'Strategic thinker — AI most useful for synthesis and decisions' },
]

// ─── DOMAIN TAXONOMY ─────────────────────────────────────────────────────────
export const DOMAINS = [
  { key: 'frontend',  label: 'Frontend',         icon: '🖥️'  },
  { key: 'backend',   label: 'Backend',          icon: '⚙️'  },
  { key: 'fullstack', label: 'Full Stack',       icon: '🔄'  },
  { key: 'data',      label: 'Data / ML / AI',   icon: '📊'  },
  { key: 'devops',    label: 'DevOps / Infra',   icon: '🏗️'  },
  { key: 'mobile',    label: 'Mobile',           icon: '📱'  },
  { key: 'security',  label: 'Security',         icon: '🔐'  },
  { key: 'product',   label: 'Product / Design', icon: '🎨'  },
  { key: 'data-sci',  label: 'Data Science',     icon: '🔬'  },
  { key: 'general',   label: 'General / Other',  icon: '🌐'  },
]

// ─── KNOWN LANGUAGES ─────────────────────────────────────────────────────────
export const LANGUAGES = [
  'JavaScript','TypeScript','Python','Go','Rust','Java',
  'C#','C++','Ruby','PHP','Swift','Kotlin','SQL','Bash','R',
]

// ─── LANGUAGE-SPECIFIC REFERENCE DOCS ────────────────────────────────────────
// Keyed by language name (lowercase). Used when task type is code/lookup
// and the query mentions or implies a specific language.
export const LANGUAGE_DOCS = {
  javascript: [
    { label: 'MDN JS Reference',     url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference', icon: '📖' },
    { label: 'javascript.info',      url: 'https://javascript.info',                                          icon: '📗' },
    { label: 'Node.js Docs',         url: 'https://nodejs.org/en/docs',                                       icon: '🟢' },
  ],
  typescript: [
    { label: 'TS Handbook',          url: 'https://www.typescriptlang.org/docs/handbook',                     icon: '📘' },
    { label: 'TS Playground',        url: 'https://www.typescriptlang.org/play',                              icon: '🎮' },
    { label: 'TS Release Notes',     url: 'https://www.typescriptlang.org/docs/handbook/release-notes/overview.html', icon: '📋' },
  ],
  python: [
    { label: 'Python Docs',          url: 'https://docs.python.org/3',                                        icon: '🐍' },
    { label: 'Python Standard Lib',  url: 'https://docs.python.org/3/library',                                icon: '📚' },
    { label: 'Real Python',          url: 'https://realpython.com',                                           icon: '🎯' },
  ],
  go: [
    { label: 'Go Docs',              url: 'https://pkg.go.dev',                                               icon: '🐹' },
    { label: 'Go by Example',        url: 'https://gobyexample.com',                                          icon: '📖' },
    { label: 'Effective Go',         url: 'https://go.dev/doc/effective_go',                                  icon: '✅' },
  ],
  rust: [
    { label: 'The Rust Book',        url: 'https://doc.rust-lang.org/book',                                   icon: '🦀' },
    { label: 'Rust by Example',      url: 'https://doc.rust-lang.org/rust-by-example',                        icon: '📖' },
    { label: 'docs.rs',              url: 'https://docs.rs',                                                   icon: '📦' },
  ],
  java: [
    { label: 'Java SE Docs',         url: 'https://docs.oracle.com/en/java/javase',                           icon: '☕' },
    { label: 'Baeldung',             url: 'https://www.baeldung.com',                                         icon: '📗' },
    { label: 'Spring Docs',          url: 'https://docs.spring.io',                                           icon: '🍃' },
  ],
  'c#': [
    { label: 'C# Docs',              url: 'https://learn.microsoft.com/en-us/dotnet/csharp',                  icon: '💜' },
    { label: '.NET API Browser',     url: 'https://learn.microsoft.com/en-us/dotnet/api',                     icon: '📖' },
    { label: 'C# Reference',         url: 'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference', icon: '📋' },
  ],
  'c++': [
    { label: 'cppreference',         url: 'https://en.cppreference.com',                                      icon: '📖' },
    { label: 'cplusplus.com',        url: 'https://cplusplus.com/reference',                                  icon: '📗' },
    { label: 'C++ Core Guidelines',  url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines',    icon: '✅' },
  ],
  ruby: [
    { label: 'Ruby Docs',            url: 'https://ruby-doc.org',                                             icon: '💎' },
    { label: 'Rails Guides',         url: 'https://guides.rubyonrails.org',                                   icon: '🛤️' },
    { label: 'RubyGems',             url: 'https://rubygems.org',                                             icon: '📦' },
  ],
  php: [
    { label: 'PHP Docs',             url: 'https://www.php.net/manual/en',                                    icon: '🐘' },
    { label: 'Laravel Docs',         url: 'https://laravel.com/docs',                                         icon: '🔴' },
    { label: 'Packagist',            url: 'https://packagist.org',                                            icon: '📦' },
  ],
  swift: [
    { label: 'Swift Docs',           url: 'https://www.swift.org/documentation',                              icon: '🍎' },
    { label: 'Apple Developer',      url: 'https://developer.apple.com/documentation',                        icon: '📖' },
    { label: 'Swift by Example',     url: 'https://www.hackingwithswift.com',                                 icon: '🎯' },
  ],
  kotlin: [
    { label: 'Kotlin Docs',          url: 'https://kotlinlang.org/docs',                                      icon: '🟣' },
    { label: 'Android Kotlin Guide', url: 'https://developer.android.com/kotlin',                             icon: '🤖' },
    { label: 'Kotlin Stdlib',        url: 'https://kotlinlang.org/api/latest/jvm/stdlib',                     icon: '📦' },
  ],
  sql: [
    { label: 'PostgreSQL Docs',      url: 'https://www.postgresql.org/docs/current',                          icon: '🐘' },
    { label: 'MySQL Reference',      url: 'https://dev.mysql.com/doc/refman/8.0/en',                          icon: '🐬' },
    { label: 'SQLite Docs',          url: 'https://www.sqlite.org/docs.html',                                 icon: '📦' },
  ],
  bash: [
    { label: 'GNU Bash Manual',      url: 'https://www.gnu.org/software/bash/manual/bash.html',               icon: '📖' },
    { label: 'explainshell.com',     url: 'https://explainshell.com',                                         icon: '🔍' },
    { label: 'tldr pages',           url: 'https://tldr.sh',                                                  icon: '⚡' },
  ],
  r: [
    { label: 'R Documentation',      url: 'https://www.rdocumentation.org',                                   icon: '📊' },
    { label: 'CRAN',                 url: 'https://cran.r-project.org',                                       icon: '📦' },
    { label: 'R for Data Science',   url: 'https://r4ds.hadley.nz',                                           icon: '📗' },
  ],
}

// ─── TASK-TYPE × DOMAIN SPECIFIC ROUTES ──────────────────────────────────────
// Fine-grained resources when we know both what they're doing AND their domain.
export const TASK_DOMAIN_ROUTES = {
  // Code task overrides by domain
  code: {
    frontend: [
      { label: 'MDN JS Reference',   url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference', icon: '📖' },
      { label: 'Web APIs Index',     url: 'https://developer.mozilla.org/en-US/docs/Web/API',                  icon: '🌐' },
      { label: 'Can I Use',          url: 'https://caniuse.com',                                               icon: '✅' },
      { label: 'CSS Reference',      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference',        icon: '🎨' },
    ],
    backend: [
      { label: 'HTTP Status Codes',  url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',          icon: '🔢' },
      { label: 'REST API Guidelines',url: 'https://github.com/microsoft/api-guidelines',                       icon: '📋' },
      { label: 'OpenAPI Spec',       url: 'https://spec.openapis.org/oas/latest.html',                         icon: '📖' },
    ],
    devops: [
      { label: 'Kubernetes Docs',    url: 'https://kubernetes.io/docs/reference',                              icon: '🎡' },
      { label: 'Docker Reference',   url: 'https://docs.docker.com/reference',                                 icon: '🐳' },
      { label: 'GitHub Actions',     url: 'https://docs.github.com/en/actions/reference',                      icon: '⚙️' },
    ],
    data: [
      { label: 'Pandas API Ref',     url: 'https://pandas.pydata.org/docs/reference/index.html',               icon: '🐼' },
      { label: 'NumPy Reference',    url: 'https://numpy.org/doc/stable/reference',                            icon: '🔢' },
      { label: 'SQLAlchemy Docs',    url: 'https://docs.sqlalchemy.org',                                       icon: '🗄️' },
    ],
    'data-sci': [
      { label: 'scikit-learn API',   url: 'https://scikit-learn.org/stable/modules/classes.html',              icon: '🤖' },
      { label: 'PyTorch Docs',       url: 'https://pytorch.org/docs/stable/index.html',                        icon: '🔥' },
      { label: 'HuggingFace Docs',   url: 'https://huggingface.co/docs',                                       icon: '🤗' },
    ],
    mobile: [
      { label: 'Apple HIG',          url: 'https://developer.apple.com/design/human-interface-guidelines',     icon: '🍎' },
      { label: 'Android Dev Guides', url: 'https://developer.android.com/guide',                               icon: '🤖' },
      { label: 'Flutter Docs',       url: 'https://docs.flutter.dev',                                          icon: '💙' },
    ],
    security: [
      { label: 'OWASP Cheat Sheets', url: 'https://cheatsheetseries.owasp.org',                                icon: '🛡️' },
      { label: 'CVE Details',        url: 'https://www.cvedetails.com',                                        icon: '🔍' },
      { label: 'CWE List',           url: 'https://cwe.mitre.org/data/index.html',                             icon: '📋' },
    ],
  },

  // Lookup task overrides by domain
  lookup: {
    frontend: [
      { label: 'MDN Web Docs',       url: 'https://developer.mozilla.org',                                     icon: '📖' },
      { label: 'CSS-Tricks Almanac', url: 'https://css-tricks.com/almanac',                                    icon: '🎨' },
      { label: 'web.dev',            url: 'https://web.dev',                                                   icon: '🌐' },
    ],
    devops: [
      { label: 'DevDocs.io',         url: 'https://devdocs.io',                                                icon: '📖' },
      { label: 'Terraform Registry', url: 'https://registry.terraform.io',                                     icon: '🏗️' },
      { label: 'Helm Hub',           url: 'https://artifacthub.io',                                            icon: '⚓' },
    ],
    security: [
      { label: 'MITRE ATT&CK',       url: 'https://attack.mitre.org',                                          icon: '🛡️' },
      { label: 'OWASP Top 10',       url: 'https://owasp.org/Top10',                                           icon: '🔟' },
      { label: 'NIST NVD',           url: 'https://nvd.nist.gov',                                              icon: '🏛️' },
    ],
    'data-sci': [
      { label: 'Papers with Code',   url: 'https://paperswithcode.com',                                        icon: '📄' },
      { label: 'ArXiv ML',           url: 'https://arxiv.org/list/cs.LG/recent',                               icon: '🔬' },
      { label: 'Distill.pub',        url: 'https://distill.pub',                                               icon: '✨' },
    ],
  },

  // Decision task — senior engineers get architecture resources
  decision: {
    backend: [
      { label: 'AWS Architecture',   url: 'https://aws.amazon.com/architecture',                               icon: '☁️' },
      { label: 'Martin Fowler',      url: 'https://martinfowler.com',                                          icon: '📗' },
      { label: 'system-design-primer',url:'https://github.com/donnemartin/system-design-primer',               icon: '🏗️' },
    ],
    devops: [
      { label: 'DORA Metrics',       url: 'https://dora.dev/guides/dora-metrics-four-keys',                    icon: '📊' },
      { label: 'SRE Book (Google)',   url: 'https://sre.google/sre-book/table-of-contents',                    icon: '📖' },
      { label: 'Twelve-Factor App',  url: 'https://12factor.net',                                              icon: '✅' },
    ],
    frontend: [
      { label: 'web.dev Patterns',   url: 'https://web.dev/patterns',                                          icon: '🌐' },
      { label: 'Patterns.dev',       url: 'https://www.patterns.dev',                                          icon: '🔷' },
      { label: 'Component Gallery',  url: 'https://component.gallery',                                         icon: '🎨' },
    ],
    product: [
      { label: 'Nielsen Norman',     url: 'https://www.nngroup.com/articles',                                   icon: '🎨' },
      { label: 'Laws of UX',         url: 'https://lawsofux.com',                                              icon: '📐' },
      { label: 'Shape Up (Basecamp)',url: 'https://basecamp.com/shapeup',                                       icon: '📗' },
    ],
  },

  // Format/writing tasks
  format: {
    backend: [
      { label: 'RFC 2119 Keywords',  url: 'https://www.rfc-editor.org/rfc/rfc2119',                            icon: '📋' },
      { label: 'ADR Templates',      url: 'https://github.com/joelparkerhenderson/architecture-decision-record',icon: '📝' },
    ],
    devops: [
      { label: 'Runbook Template',   url: 'https://github.com/SkeltonThatcher/run-book-template',               icon: '📋' },
      { label: 'Incident Report',    url: 'https://response.pagerduty.com/after/post_mortem_template',          icon: '🚨' },
    ],
    product: [
      { label: 'PRD Templates',      url: 'https://www.notion.so/templates/product-requirements-document',     icon: '📝' },
      { label: 'Jobs to Be Done',    url: 'https://jobs-to-be-done.com',                                       icon: '🎯' },
    ],
  },

  // Math / data tasks
  math: {
    'data-sci': [
      { label: 'Wolfram Alpha',      url: 'https://www.wolframalpha.com',                                       icon: '🔢' },
      { label: 'Desmos Graphing',    url: 'https://www.desmos.com/calculator',                                  icon: '📈' },
      { label: 'Khan Academy',       url: 'https://www.khanacademy.org/math',                                   icon: '🎓' },
    ],
    data: [
      { label: 'Wolfram Alpha',      url: 'https://www.wolframalpha.com',                                       icon: '🔢' },
      { label: 'SQL Fiddle',         url: 'https://sqlfiddle.com',                                              icon: '🗄️' },
    ],
  },
}

// ─── FALLBACK ROUTES BY DOMAIN ────────────────────────────────────────────────
// Used when no task-type specific route exists for a domain.
export const DOMAIN_FALLBACK_ROUTES = {
  frontend: [
    { label: 'MDN Web Docs',         url: 'https://developer.mozilla.org',                                     icon: '📖' },
    { label: 'CSS-Tricks',           url: 'https://css-tricks.com',                                            icon: '🎨' },
    { label: 'web.dev',              url: 'https://web.dev',                                                   icon: '🌐' },
    { label: 'Can I Use',            url: 'https://caniuse.com',                                               icon: '✅' },
  ],
  backend: [
    { label: 'DevDocs.io',           url: 'https://devdocs.io',                                                icon: '📖' },
    { label: 'Stack Overflow',       url: 'https://stackoverflow.com',                                         icon: '💬' },
    { label: 'Martin Fowler',        url: 'https://martinfowler.com',                                          icon: '📗' },
  ],
  fullstack: [
    { label: 'MDN Web Docs',         url: 'https://developer.mozilla.org',                                     icon: '📖' },
    { label: 'DevDocs.io',           url: 'https://devdocs.io',                                                icon: '📚' },
    { label: 'Stack Overflow',       url: 'https://stackoverflow.com',                                         icon: '💬' },
  ],
  data: [
    { label: 'Pandas Docs',          url: 'https://pandas.pydata.org/docs',                                    icon: '🐼' },
    { label: 'dbt Docs',             url: 'https://docs.getdbt.com',                                           icon: '🔄' },
    { label: 'Mode Analytics',       url: 'https://mode.com/sql-tutorial',                                     icon: '📊' },
  ],
  devops: [
    { label: 'Kubernetes Docs',      url: 'https://kubernetes.io/docs',                                        icon: '🎡' },
    { label: 'Docker Docs',          url: 'https://docs.docker.com',                                           icon: '🐳' },
    { label: 'GitHub Actions',       url: 'https://docs.github.com/actions',                                   icon: '⚙️' },
  ],
  mobile: [
    { label: 'Apple Developer',      url: 'https://developer.apple.com/documentation',                         icon: '🍎' },
    { label: 'Android Developers',   url: 'https://developer.android.com',                                     icon: '🤖' },
    { label: 'Flutter Docs',         url: 'https://docs.flutter.dev',                                          icon: '💙' },
  ],
  security: [
    { label: 'OWASP',                url: 'https://owasp.org',                                                 icon: '🛡️' },
    { label: 'MITRE ATT&CK',         url: 'https://attack.mitre.org',                                          icon: '🔍' },
    { label: 'NIST NVD',             url: 'https://nvd.nist.gov',                                              icon: '🏛️' },
  ],
  'data-sci': [
    { label: 'scikit-learn',         url: 'https://scikit-learn.org',                                          icon: '🤖' },
    { label: 'Papers with Code',     url: 'https://paperswithcode.com',                                        icon: '📄' },
    { label: 'HuggingFace',          url: 'https://huggingface.co',                                            icon: '🤗' },
  ],
  product: [
    { label: 'Nielsen Norman Group', url: 'https://nngroup.com',                                               icon: '🎨' },
    { label: 'Laws of UX',           url: 'https://lawsofux.com',                                              icon: '📐' },
    { label: 'Figma Community',      url: 'https://figma.com/community',                                       icon: '🖼️' },
  ],
  general: [
    { label: 'Stack Overflow',       url: 'https://stackoverflow.com',                                         icon: '💬' },
    { label: 'GitHub',               url: 'https://github.com',                                                icon: '🐙' },
    { label: 'DevDocs.io',           url: 'https://devdocs.io',                                                icon: '📖' },
  ],
  default: [
    { label: 'Stack Overflow',       url: 'https://stackoverflow.com',                                         icon: '💬' },
    { label: 'GitHub',               url: 'https://github.com',                                                icon: '🐙' },
    { label: 'DevDocs.io',           url: 'https://devdocs.io',                                                icon: '📖' },
  ],
}
