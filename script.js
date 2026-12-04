/* =========================================================
   Portfolio content: edit the data below to update the site
   ========================================================= */

const CONTACT_ANCHOR = "#get-chatbot";

/* Projects, ordered by priority for an AI Engineer role.
   filter: rag | agent | automation | cv
   status: live | confidential | (empty)  */
const PROJECTS = [
  {
    title: "SiteSense AI: Turn Any Website into an AI Assistant",
    sub: "My own RAG product. Paste a URL, and minutes later you have a chatbot that answers only from that website's content, with every claim linked to its source page. It is also running in production as \"Agent SIS\" on a US digital agency's website.",
    filter: "rag",
    cats: ["RAG", "LLM", "SaaS Product", "Production"],
    status: "live",
    featured: true,
    mock: "sitesense",
    problem:
      "Business websites already contain the answers visitors want, buried across dozens of pages. Generic chatbots make things up, and custom ones are slow and expensive to build.",
    built: [
      "Smart crawler that discovers pages via sitemaps and internal links, skips logins and files, renders JavaScript-heavy pages, and respects robots.txt",
      "Pipeline from crawling to chunking to embedding, building a searchable knowledge base of up to 500 pages per site",
      "Grounded answer generation with citations for each sentence, so every claim links back to its source page",
      "Conversation memory for follow-up questions, plus voice input and read-aloud answers",
      "Live progress through Discover, Crawl, Index and Ready, with counters for pages and chunks",
      "Deployed as \"Agent SIS\" on systematicitsolutions.com, answering visitor questions around the clock and capturing leads in the chat",
    ],
    metrics: [
      { v: "500", l: "pages indexed per website" },
      { v: "100%", l: "answers grounded in site content" },
      { v: "24/7", l: "live on a client website" },
    ],
    stack: ["LLM", "RAG", "Embeddings", "Vector Search", "Web Crawling", "Speech I/O", "Lead Capture", "Vercel"],
    links: [
      { label: "Try live demo ↗", href: "https://chat-bot-for-websites-five.vercel.app/", primary: true, ext: true },
      { label: "See it in production ↗", href: "https://systematicitsolutions.com/", ext: true },
      { label: "Get one for your website", href: CONTACT_ANCHOR },
    ],
    note: "To try the production version, open systematicitsolutions.com and click the chat bubble.",
  },
  {
    title: "Multilingual AI Sales Agent",
    sub: "A RAG-powered sales agent that talks to prospects in 40+ languages, answers from company knowledge, and scores leads automatically.",
    filter: "agent",
    cats: ["AI Agent", "RAG", "Multilingual"],
    status: "confidential",
    mock: "sales",
    problem:
      "The sales team spent hours qualifying international leads by hand, and language barriers slowed every first conversation.",
    built: [
      "RAG pipeline over product and sales knowledge, so answers are accurate and specific to the company",
      "Language detection and responses in 40+ languages from a single agent",
      "Automated lead scoring from the conversation, delivered to sales with context",
      "FastAPI backend with SQLite for conversation and lead storage",
    ],
    metrics: [
      { v: "40+", l: "languages supported" },
      { v: "−80%", l: "lead-scoring time" },
    ],
    stack: ["Python", "FastAPI", "OpenAI API", "RAG", "SQLite", "Prompt Engineering"],
  },
  {
    title: "Talk to Your Data: Text-to-SQL & AI Analytics",
    sub: "Ask a business question in plain English and get the answer and a live chart straight from SQL Server, with no SQL knowledge needed.",
    filter: "agent",
    cats: ["LLM", "Text-to-SQL", "Analytics"],
    status: "confidential",
    mock: "data",
    problem:
      "Non-technical staff and leadership depended on developers and analysts for every data question, so simple reports took days.",
    built: [
      "Schema-aware prompts that turn natural-language questions into valid T-SQL",
      "Query validation and safe, read-only execution against SQL Server",
      "Few-shot examples and prompt iteration to push accuracy to 90%",
      "Analytics dashboard that picks the right chart for each answer and updates in real time",
      "Results shown as clean tables and charts with a plain-language explanation",
    ],
    metrics: [
      { v: "90%", l: "query accuracy" },
      { v: "+40%", l: "data-retrieval efficiency" },
      { v: "0", l: "SQL needed by users" },
    ],
    stack: ["Python", "OpenAI API", "SQL Server", "Prompt Engineering", "Text-to-SQL", "Data Visualization"],
  },
  {
    title: "AI Task Assignment Engine",
    sub: "Matches every new task to the best employee using semantic similarity across skills, current workload and past performance.",
    filter: "agent",
    cats: ["NLP", "Semantic Similarity", "Decision AI"],
    status: "confidential",
    mock: "match",
    problem:
      "Managers assigned tasks by gut feeling, which overloaded some people, left others idle, and created constant bottlenecks.",
    built: [
      "NLP embeddings of task descriptions and employee skill profiles",
      "Semantic-similarity scoring combined with live workload and performance signals",
      "Ranked recommendations with a clear reason for every match",
      "Integrated into the team's existing workflow tools",
    ],
    metrics: [
      { v: "−65%", l: "workflow bottlenecks" },
      { v: "3", l: "signals: skills, workload, performance" },
    ],
    stack: ["Python", "NLP", "Embeddings", "Semantic Similarity", "FastAPI"],
  },
  {
    title: "Multi-Platform Social Media Publishing Automation",
    sub: "An n8n automation that takes content the team has prepared in Google Drive and Google Sheets and publishes it for 50+ clients to Instagram, Facebook, Threads and LinkedIn in a single run.",
    filter: "automation",
    cats: ["n8n", "Automation", "API Integrations"],
    status: "",
    mock: "social",
    problem:
      "The content team created posts for 50+ clients, but publishing them by hand across four networks every weekday was slow, error-prone and impossible to scale.",
    built: [
      "The team uploads each post's creative to Google Drive and adds the link, caption and posting flag to a Google Sheet, which works as the control panel",
      "Weekday schedule trigger that reads the sheet and picks up every client marked for posting",
      "Media pipeline: Google Drive download, then Cloudinary hosting for public URLs, processed in batches",
      "Instagram via the Meta Graph API: create container, poll status until FINISHED, then publish; Facebook Page photo posts",
      "Threads two-step publish, and the LinkedIn REST image-upload flow (initialize, PUT binary, create post)",
      "Error branches, automatic sheet reset after posting, and a Google Chat summary when the run completes",
    ],
    metrics: [
      { v: "50+", l: "clients automated" },
      { v: "4", l: "platforms in one run" },
      { v: "0", l: "manual posting needed" },
    ],
    stack: ["n8n", "Meta Graph API", "Threads API", "LinkedIn API", "Google Sheets", "Google Drive", "Cloudinary", "Google Chat"],
  },
  {
    title: "Automated B2B Lead Generation Pipeline",
    sub: "Finds companies that fit the ideal customer profile (ICP), enriches their decision-maker contacts, verifies LinkedIn profiles and removes duplicates, so sales gets a clean list.",
    filter: "automation",
    cats: ["n8n", "Apify", "Lead Gen"],
    status: "confidential",
    mock: "leads",
    problem: "Sales spent days building prospect lists by hand, and half the contacts were outdated or duplicated.",
    built: [
      "Company discovery based on the ideal customer profile (ICP) using Apify scrapers",
      "Contact enrichment for key decision makers",
      "LinkedIn profile verification to keep only real, current contacts",
      "Deduplication and a clean export, ready for outreach",
    ],
    metrics: [
      { v: "ICP", l: "targeted discovery" },
      { v: "Verified", l: "LinkedIn contacts" },
    ],
    stack: ["n8n", "Apify", "Google Sheets API", "Data Enrichment"],
  },
  {
    title: "OCR-Based Fleet Logistics Platform",
    sub: "Reads vehicle registration documents with OCR, optimizes routes and tracks the fleet in real time to support better refueling decisions.",
    filter: "cv",
    cats: ["OCR", "Logistics", "Architecture"],
    status: "confidential",
    mock: "ocr",
    problem: "Fleet managers had no reliable view of vehicles, routes or fuel stops, and vehicle onboarding was manual paperwork.",
    built: [
      "OCR pipeline that pulls registration details straight from documents and plates",
      "Route optimization for planned trips",
      "Real-time tracking for fleet visibility",
      "Data-driven recommendations for refueling stops",
    ],
    metrics: [
      { v: "OCR", l: "automated onboarding" },
      { v: "Live", l: "fleet visibility" },
    ],
    stack: ["Python", "OCR", "FastAPI", "Route Optimization", "Real-time Tracking"],
  },
];

const SERVICES = [
  { ico: "💬", t: "AI Chatbots for Websites", d: "A RAG chatbot trained on your website and documents. It answers with sources, captures leads and works around the clock.", p: "Proof: <b>SiteSense AI</b>, live and running on a client website" },
  { ico: "🤖", t: "AI Agents & Assistants", d: "Agents that reason, call tools and act on your systems, such as a sales agent, a support agent or an internal copilot, in 40+ languages.", p: "Proof: <b>Multilingual Sales Agent</b>, −80% lead-scoring time" },
  { ico: "📚", t: "RAG & Knowledge Systems", d: "Search and Q&A over your private documents and data with grounded, cited answers. No hallucinated facts.", p: "Proof: <b>500-page</b> website knowledge bases" },
  { ico: "🗄️", t: "Talk-to-Your-Data (Text-to-SQL)", d: "Your team asks questions in plain English and gets answers and charts straight from your database.", p: "Proof: <b>90%</b> query accuracy on SQL Server" },
  { ico: "⚡", t: "Workflow Automation (n8n)", d: "End-to-end automation of social publishing, lead generation, email triage and reporting, connected to the tools you already use.", p: "Proof: <b>50+ clients</b> auto-published on 4 platforms" },
  { ico: "🔌", t: "LLM Integration & APIs", d: "Production FastAPI backends, prompt engineering and API integrations with OpenAI, Google, Meta, LinkedIn and others.", p: "Proof: <b>OAuth 2.0</b>, Google, Meta & Buffer APIs" },
];

const SKILLS = [
  { ico: "🧠", t: "AI & Machine Learning", s: ["Large Language Models", "RAG", "Prompt Engineering", "NLP", "Semantic Similarity", "Embeddings", "OCR", "AI Agents"] },
  { ico: "🐍", t: "Programming & Backend", s: ["Python", "FastAPI", "REST APIs", "JavaScript (n8n)"] },
  { ico: "⚡", t: "LLM Tools & Automation", s: ["OpenAI API", "LangChain", "n8n", "Apify", "Workflow Automation", "Cloudinary"] },
  { ico: "🗄️", t: "Databases", s: ["SQL Server", "SQLite", "SQL", "Text-to-SQL", "Vector Databases"] },
  { ico: "🔌", t: "API Integrations", s: ["Google Sheets API", "Google Calendar API", "Google Drive API", "OAuth 2.0", "Buffer API", "Meta Graph API", "LinkedIn API", "WhatsApp API"] },
  { ico: "☁️", t: "Cloud & Delivery", s: ["Docker", "Azure", "AWS (ML & Cloud Foundations)", "Vercel", "Git & GitHub", "Production Deployment"] },
];

/* =========================================================
   Mock UI renderers (illustrative)
   ========================================================= */
const bar = (url) =>
  `<div class="mock-bar"><span class="tl r"></span><span class="tl y"></span><span class="tl g"></span><span class="url">${url}</span></div>`;

const MOCKS = {
  sitesense: () => `
    <div class="mock">${bar("chat-bot-for-websites-five.vercel.app")}
      <div class="mock-body">
        <div class="url-input"><div class="field">https://yourcompany.com</div><div class="go">Build My AI ✨</div></div>
        <div class="stages">
          <div class="stage">Discover<small>48 pages</small></div>
          <div class="stage">Crawl<small>48 / 48</small></div>
          <div class="stage">Index<small>612 chunks</small></div>
          <div class="stage on">Ready<small>ask away</small></div>
        </div>
        <div class="msg user">Do you offer weekend support?</div>
        <div class="msg bot">Yes. Support is available Saturdays 10am–4pm<span class="cite">1</span>, and urgent tickets get a reply within 2 hours<span class="cite">2</span>.</div>
        <div class="src-row"><span class="src">① /support</span><span class="src">② /pricing#sla</span></div>
      </div>
    </div>`,

  sales: () => `
    <div class="mock">${bar("sales-agent · internal")}
      <div class="mock-body">
        <div class="lang-row"><span class="lang">EN</span><span class="lang">AR</span><span class="lang">ES</span><span class="lang">DE</span><span class="lang">FR</span><span class="lang">中文</span><span class="lang">+35</span></div>
        <div class="msg user">¿Tienen integración con CRM para equipos de 50 personas?</div>
        <div class="msg bot">¡Sí! Nuestro plan Business incluye integración CRM nativa para equipos de hasta 100 usuarios<span class="cite">KB</span>. ¿Le agendo una demo?</div>
        <div class="score"><span class="ring"><span>86</span></span><div>Lead score: Hot 🔥<br><small style="font-weight:500">Team size · budget fit · intent: demo</small></div></div>
      </div>
    </div>`,

  data: () => `
    <div class="mock">${bar("ask-your-data · internal")}
      <div class="mock-body">
        <div class="nlq">💬 Revenue by region last quarter?</div>
        <div class="code"><span class="k">SELECT</span> region, <span class="f">SUM</span>(amount) <span class="k">AS</span> revenue<br><span class="k">FROM</span> sales <span class="k">WHERE</span> quarter = <span class="s">'Q3'</span><br><span class="k">GROUP BY</span> region <span class="k">ORDER BY</span> revenue <span class="k">DESC</span>;</div>
        <div class="kpis">
          <div class="kpi"><small>North</small><b>$1.24M</b></div>
          <div class="kpi"><small>Central</small><b>$0.98M</b></div>
          <div class="kpi"><small>South</small><b>$0.71M</b></div>
        </div>
        <div class="chart" style="height:80px"><i style="height:92%"></i><i style="height:74%"></i><i style="height:54%"></i><i style="height:41%"></i><i style="height:33%"></i></div>
        <div class="ok-row"><span>✓ Validated · read-only</span><b>0.8s</b></div>
      </div>
    </div>`,

  match: () => `
    <div class="mock">${bar("task-allocator · internal")}
      <div class="mock-body">
        <div class="task"><b>🆕 Build REST endpoint for invoice export</b><small>Python · FastAPI · Priority: High</small></div>
        <div class="cand best"><span class="av" style="background:#10b981">AK</span><div><div class="nm">Ali K. · Backend</div><div class="bar"><i style="width:92%"></i></div></div><span class="pct">92%</span></div>
        <div class="cand"><span class="av" style="background:#52525b">SR</span><div><div class="nm">Sara R. · Full-stack</div><div class="bar"><i style="width:74%"></i></div></div><span class="pct">74%</span></div>
        <div class="cand"><span class="av" style="background:#f59e0b">HM</span><div><div class="nm">Hamza M. · Data</div><div class="bar"><i style="width:51%"></i></div></div><span class="pct">51%</span></div>
        <div class="ok-row"><span>skills · workload · performance</span><b>Assigned ✓</b></div>
      </div>
    </div>`,

  social: () => `
    <div class="flow">
      <div class="flow-row">
        <div class="node"><span class="ni n-db">✎</span>Team creates content</div><span class="arrow">→</span>
        <div class="node"><span class="ni n-dr">▲</span>Drive + Sheet</div>
      </div>
      <div class="flow-row">
        <div class="node"><span class="ni n-pp">⏰</span>Weekday 4:09 AM</div><span class="arrow">→</span>
        <div class="node"><span class="ni n-sh">▦</span>Sheets: 50+ clients</div>
      </div>
      <div class="flow-row">
        <div class="node"><span class="ni n-dr">▲</span>Drive</div><span class="arrow">→</span>
        <div class="node"><span class="ni n-cl">☁</span>Cloudinary</div><span class="arrow">→</span>
        <div class="node"><span class="ni n-db">⟳</span>Batch ×5</div>
      </div>
      <div class="flow-split">┌──────── fan-out to 4 platforms ────────┐</div>
      <div class="fan">
        <div class="node"><span class="ni n-ig">◎</span>Instagram</div>
        <div class="node"><span class="ni n-fb">f</span>Facebook</div>
        <div class="node"><span class="ni n-th">@</span>Threads</div>
        <div class="node"><span class="ni n-li">in</span>LinkedIn</div>
      </div>
      <div class="flow-split">└──────────── merge ────────────┘</div>
      <div class="flow-row">
        <div class="node"><span class="ni n-sh">✓</span>Reset sheet</div><span class="arrow">→</span>
        <div class="node"><span class="ni n-ch">💬</span>Google Chat alert</div>
      </div>
    </div>`,

  leads: () => `
    <div class="mock">${bar("lead-pipeline · n8n + apify")}
      <div class="mock-body">
        <div class="nlq">🎯 ICP: SaaS · 50–200 staff · US/UK</div>
        <div class="lead"><span class="lg" style="background:#059669">N</span><div><b>Nimbus Cloud</b><small>Head of Ops · LinkedIn ✓</small></div><span class="chk">Verified</span></div>
        <div class="lead"><span class="lg" style="background:#52525b">B</span><div><b>BrightLedger</b><small>VP Sales · LinkedIn ✓</small></div><span class="chk">Verified</span></div>
        <div class="lead"><span class="lg" style="background:#f59e0b">O</span><div><b>Orbit HR</b><small>CEO · LinkedIn ✓</small></div><span class="chk">Verified</span></div>
        <div class="lead"><span class="lg" style="background:#a1a1aa">N</span><div><b>Nimbus Cloud</b><small>Duplicate removed</small></div><span class="chk dup">Dup</span></div>
      </div>
    </div>`,

  ocr: () => `
    <div class="mock">${bar("fleet-ops · internal")}
      <div class="mock-body">
        <div class="ocr-wrap">
          <div class="plate-box"><div class="plate">LEB 4821</div><div class="scanline"></div></div>
          <div class="map">
            <svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 30 H200 M0 80 H200 M60 0 V120 M140 0 V120" stroke="#e4e4e7" stroke-width="6"/>
              <path d="M18 100 C 50 90, 60 60, 95 58 S 150 30, 182 18" fill="none" stroke="#047857" stroke-width="3" stroke-dasharray="6 4"/>
              <circle cx="18" cy="100" r="6" fill="#10b981"/><circle cx="182" cy="18" r="6" fill="#f43f5e"/>
              <circle cx="110" cy="52" r="5" fill="#f59e0b"/><text x="118" y="48" font-size="10" fill="#92400e">⛽</text>
            </svg>
          </div>
        </div>
        <div class="fields">
          <div class="fld"><span>Registration</span><b>LEB-4821 ✓</b></div>
          <div class="fld"><span>Optimized route</span><b>−18 km</b></div>
          <div class="fld"><span>Next refuel</span><b>Stop #2 · 42 km</b></div>
        </div>
      </div>
    </div>`,
};

/* =========================================================
   Render
   ========================================================= */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderProjects() {
  const list = document.getElementById("projectList");
  list.innerHTML = PROJECTS.map((p, i) => {
    const rank = String(i + 1).padStart(2, "0");
    const badges = [
      p.featured ? `<span class="badge star">★ Featured</span>` : "",
      p.status === "live" ? `<span class="badge live">Live</span>` : "",
      p.status === "confidential" ? `<span class="badge conf">Client · Confidential</span>` : "",
      ...p.cats.map((c) => `<span class="badge cat">${esc(c)}</span>`),
    ].join("");

    const metrics = p.metrics.map((m) => `<div class="metric"><b>${esc(m.v)}</b><span>${esc(m.l)}</span></div>`).join("");
    const built = p.built.map((b) => `<li>${esc(b)}</li>`).join("");
    const stack = p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("");
    const links = (p.links || [])
      .map((l) => `<a class="btn btn-sm ${l.primary ? "btn-primary" : "btn-ghost"}" href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)}</a>`)
      .join("");

    const caption = p.status === "confidential" ? `<span class="mock-caption">Illustrative UI · client data kept private</span>` : "";
    const note =
      p.status === "confidential"
        ? `<p class="p-note">Built for a client on their private data. Screens are recreated for illustration, and the source code and data stay with the client under NDA.</p>`
        : p.note
        ? `<p class="p-note tip">${esc(p.note)}</p>`
        : "";

    return `
      <article class="project reveal${p.featured ? " featured" : ""}" data-filter="${p.filter}">
        <div class="p-visual">${MOCKS[p.mock] ? MOCKS[p.mock]() : ""}${caption}</div>
        <div class="p-body">
          <div class="p-top"><span class="p-rank">${rank}</span>${badges}</div>
          <h3>${esc(p.title)}</h3>
          <p class="p-sub">${esc(p.sub)}</p>
          <div class="p-metrics">${metrics}</div>
          <div class="p-more">
            <div><div class="p-label">The challenge</div><p class="p-sub">${esc(p.problem)}</p></div>
            <div><div class="p-label">What I built</div><ul class="p-list">${built}</ul></div>
          </div>
          <button class="details-toggle" aria-expanded="false">How I built it ↓</button>
          <div><div class="p-label">Tech stack</div><div class="tags">${stack}</div></div>
          ${note}
          ${links ? `<div class="p-links">${links}</div>` : ""}
        </div>
      </article>`;
  }).join("");

  // Open the featured live projects by default so visitors see the full story
  list.querySelectorAll(".project").forEach((el, i) => {
    if (PROJECTS[i].status === "live") toggleDetails(el, true);
  });

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".details-toggle");
    if (btn) toggleDetails(btn.closest(".project"));
  });
}

function toggleDetails(card, force) {
  const open = force ?? !card.classList.contains("open");
  card.classList.toggle("open", open);
  const btn = card.querySelector(".details-toggle");
  btn.textContent = open ? "Hide details ↑" : "How I built it ↓";
  btn.setAttribute("aria-expanded", open);
}

function renderServices() {
  document.getElementById("serviceList").innerHTML = SERVICES.map(
    (s) => `<div class="service reveal"><span class="svc-ico">${s.ico}</span><h3>${s.t}</h3><p>${s.d}</p><p class="proof">${s.p}</p></div>`
  ).join("");
}

function renderSkills() {
  document.getElementById("skillList").innerHTML = SKILLS.map(
    (g) => `<div class="skill-group reveal"><h3><span>${g.ico}</span>${g.t}</h3><div class="tags">${g.s.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div></div>`
  ).join("");
}

/* =========================================================
   Interactions
   ========================================================= */
function initFilters() {
  const btns = document.querySelectorAll(".chip-btn");
  btns.forEach((b) =>
    b.addEventListener("click", () => {
      btns.forEach((x) => x.classList.toggle("active", x === b));
      const f = b.dataset.filter;
      document.querySelectorAll(".project").forEach((p) => {
        p.classList.toggle("hidden", f !== "all" && p.dataset.filter !== f);
      });
    })
  );
}

function initNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((e) => io.observe(e));
  // Safety net: never leave content hidden if the observer doesn't fire
  setTimeout(() => els.forEach((e) => e.classList.add("in")), 2500);
}

function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  const run = (el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1200;
    const tick = (t) => {
      const k = Math.max(0, Math.min(1, (t - t0) / dur));
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver((entries) =>
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } })
  );
  els.forEach((e) => io.observe(e));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderServices();
  renderSkills();
  initFilters();
  initNav();
  initReveal();
  initCounters();
  document.getElementById("year").textContent = new Date().getFullYear();
});
