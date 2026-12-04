// ===== DevOps tools =====
// PDF ready ho to uska project-relative path tool ke "file" me likho.
// file khali ("") rahegi to "Coming Soon" dikhega.
const tools = [
  { id: "linux", name: "Linux", file: "Linux Commands for DevOps.pdf", about: "The operating system behind most servers. Command notes for daily work.", topics: ["File system", "Permissions", "Processes", "Text tools"] },
  { id: "networking", name: "Networking", file: "", about: "How machines talk to each other.", topics: ["OSI model", "IP and subnets", "DNS", "HTTP/HTTPS"] },
  { id: "git", name: "Git", file: "", about: "Distributed version control.", topics: ["Commits", "Branching", "Merge and rebase"] },
  { id: "github", name: "GitHub", file: "", about: "Code hosting and collaboration.", topics: ["Repositories", "Pull requests", "Code review"] },
  { id: "shell", name: "Shell Scripting", file: "", about: "Automate repetitive tasks with Bash.", topics: ["Variables", "Loops", "Functions", "Cron"] },
  { id: "python", name: "Python", file: "", about: "Scripting and automation language.", topics: ["Basics", "Files", "APIs"] },
  { id: "docker", name: "Docker", file: "", about: "Package applications into containers.", topics: ["Images", "Containers", "Dockerfile", "Compose"] },
  { id: "kubernetes", name: "Kubernetes", file: "", about: "Container orchestration.", topics: ["Pods", "Deployments", "Services"] },
  { id: "jenkins", name: "Jenkins", file: "", about: "Automation server for CI/CD.", topics: ["Jobs", "Pipelines", "Plugins"] },
  { id: "actions", name: "GitHub Actions", file: "", about: "CI/CD built into GitHub.", topics: ["Workflows", "Runners", "Secrets"] },
  { id: "terraform", name: "Terraform", file: "", about: "Infrastructure as Code.", topics: ["Providers", "State", "Modules"] },
  { id: "ansible", name: "Ansible", file: "", about: "Configuration management.", topics: ["Inventory", "Playbooks", "Roles"] },
  { id: "aws", name: "AWS", file: "", about: "Amazon's cloud platform.", topics: ["EC2", "S3", "IAM", "VPC"] },
  { id: "azure", name: "Azure", file: "", about: "Microsoft's cloud platform.", topics: ["Virtual machines", "Storage", "Azure DevOps"] },
  { id: "nginx", name: "Nginx", file: "", about: "Web server and reverse proxy.", topics: ["Server blocks", "Reverse proxy", "Load balancing"] },
  { id: "prometheus", name: "Prometheus", file: "", about: "Metrics monitoring and alerting.", topics: ["Metrics", "PromQL", "Alerts"] },
  { id: "grafana", name: "Grafana", file: "", about: "Dashboards for your metrics.", topics: ["Data sources", "Panels", "Alerts"] },
  { id: "elk", name: "ELK Stack", file: "", about: "Centralised logging.", topics: ["Elasticsearch", "Logstash", "Kibana"] }
];

const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function addElement(parent, tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  parent.appendChild(el);
  return el;
}

// Skills list and tool buttons
tools.forEach((tool, index) => {
  addElement($("skills"), "li", tool.name);

  const button = addElement($("toolGrid"), "button", "", "tool");
  button.type = "button";
  button.dataset.id = tool.id;
  button.style.animationDelay = index * 0.04 + "s";
  addElement(button, "strong", tool.name);
  addElement(button, "small", tool.file ? "PDF available" : "Coming Soon", tool.file ? "ready" : "");
  button.addEventListener("click", () => { location.hash = "documentation/" + tool.id; });
});

function showTool(tool) {
  const detail = $("detail");
  detail.hidden = !tool;
  document.querySelectorAll(".tool").forEach((b) => b.classList.toggle("selected", !!tool && b.dataset.id === tool.id));
  if (!tool) return;

  detail.textContent = "";
  addElement(detail, "h3", tool.name);
  addElement(detail, "p", tool.about);
  const list = addElement(detail, "ul", "", "chips");
  tool.topics.forEach((topic) => addElement(list, "li", topic));

  if (tool.file) {
    const link = addElement(detail, "a", "Download PDF", "btn btn-primary");
    link.href = tool.file;
    link.download = "";
  } else {
    addElement(detail, "span", "Coming Soon", "btn btn-soon");
  }
  detail.scrollIntoView({ block: "nearest" });
}

// Page switching: Home <-> Documentation
function route() {
  const [page, id] = location.hash.slice(1).split("/");
  const docs = page === "documentation";
  $("homeView").hidden = docs;
  $("docsView").hidden = !docs;

  if (docs) {
    if (!id) window.scrollTo(0, 0);
    showTool(tools.find((t) => t.id === id));
  } else if (page && $(page)) {
    $(page).scrollIntoView();
  }
}
window.addEventListener("hashchange", route);
route();

// Mobile menu
$("menuBtn").addEventListener("click", () => {
  const open = $("navLinks").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
});
$("navLinks").addEventListener("click", () => {
  $("navLinks").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded", false);
});

// Terminal typing animation
const script = "$ git push origin main\n> pipeline triggered\n$ docker build -t app:v1 .\n> image built\n$ kubectl apply -f deploy.yaml\n> deployment created\n$ kubectl get pods\n> app   1/1   Running\n";
let position = 0;

function type() {
  $("typing").textContent = script.slice(0, ++position);
  if (position < script.length) {
    setTimeout(type, script[position - 1] === "\n" ? 400 : 45);
  } else {
    setTimeout(() => { position = 0; type(); }, 3000);
  }
}
if (reduceMotion) $("typing").textContent = script;
else type();

// CI/CD pipeline animation
const stages = $("pipeline").children;
let stage = 0;
stages[0].classList.add("active");
if (!reduceMotion) {
  setInterval(() => {
    stages[stage].classList.remove("active");
    stage = (stage + 1) % stages.length;
    stages[stage].classList.add("active");
  }, 900);
}

// Background network animation (connected servers)
const canvas = $("network");
const ctx = canvas.getContext("2d");
let nodes = [];

function setup() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(70, Math.floor(canvas.width / 20));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5
  }));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  nodes.forEach((a, i) => {
    a.x += a.dx;
    a.y += a.dy;
    if (a.x < 0 || a.x > canvas.width) a.dx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.dy *= -1;

    ctx.fillStyle = "rgba(34, 211, 238, 0.5)";
    ctx.fillRect(a.x - 1.5, a.y - 1.5, 3, 3);

    nodes.slice(i + 1).forEach((b) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance < 120) {
        ctx.strokeStyle = "rgba(30, 144, 255, " + (1 - distance / 120) * 0.25 + ")";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    });
  });
  if (!reduceMotion) requestAnimationFrame(draw);
}

window.addEventListener("resize", () => { setup(); if (reduceMotion) draw(); });
setup();
draw();

$("year").textContent = new Date().getFullYear();