const navbar = document.querySelector("#navbar");
const progress = document.querySelector("#scrollProgress");
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const themeToggle = document.querySelector("#themeToggle");

window.addEventListener("scroll", () => {
  const top = document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  progress.style.width = `${height ? (top / height) * 100 : 0}%`;
  navbar.classList.toggle("scrolled", top > 20);
});

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
  }),
);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light")
    ? "☾"
    : "☀";
});

const sections = [...document.querySelectorAll("main section[id]")];
const links = [...document.querySelectorAll(".nav-links a")];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) =>
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`,
          ),
        );
      }
    });
  },
  { rootMargin: "-35% 0px -55%" },
);
sections.forEach((section) => observer.observe(section));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

document.querySelectorAll(".filter-row button").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-row button")
      .forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.style.display =
        filter === "all" || card.dataset.category === filter ? "block" : "none";
    });
  });
});

document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(
    data.get("subject") || "Portfolio enquiry",
  );
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
  );
  window.location.href = `mailto:satheeshkanna888@gmail.com?subject=${subject}&body=${body}`;
});

const modal = document.querySelector("#detailModal");
const modalContent = document.querySelector("#modalContent");
let modalReturnFocus = null;
let modalProject = null;

function openModal(
  content,
  trigger = document.activeElement,
  project = null,
) {
  modalReturnFocus = trigger;
  modalProject = project;
  modalContent.innerHTML = content;
  modal.classList.add("open");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
  modalContent.querySelectorAll(".flow-node").forEach((node) => {
    node.addEventListener("click", () => {
      const stepIndex = Number(node.dataset.stageIndex);
      const [title, description] =
        modalProject?.steps[stepIndex] ?? modalProject?.steps[0] ?? [];
      modalContent.querySelectorAll(".flow-node").forEach((stage) => {
        const selected = stage === node;
        stage.classList.toggle("active", selected);
        stage.setAttribute("aria-pressed", String(selected));
      });
      const detail = modalContent.querySelector(".flow-stage-detail");
      detail.querySelector(".flow-stage-copy").innerHTML = `<span>STAGE ${String(stepIndex + 1).padStart(2, "0")}</span><h4>${title}</h4><p>${description}</p>`;
      const art = modalContent.querySelector(".flow-stage-art");
      if (art) {
        art.classList.remove("replay");
        void art.offsetWidth;
        art.classList.add("replay");
      }
    });
  });
}

function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  document.body.classList.remove("modal-open");
  modalProject = null;
  if (modalReturnFocus instanceof HTMLElement) modalReturnFocus.focus();
}

modal.querySelector(".modal-close").addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function detailModal(title, description, tags) {
  const tagMarkup = tags
    .split(",")
    .map((tag) => `<span>${tag.trim()}</span>`)
    .join("");
  return `<div class="detail-hero"><div class="detail-orbit"></div><div><p class="detail-kicker">Capability overview</p><h2 id="modalTitle">${title}</h2></div></div><p class="detail-description">${description}</p><div class="detail-tags">${tagMarkup}</div><div class="detail-flow"><div><b>01</b><span>Discover</span></div><i>→</i><div><b>02</b><span>Design</span></div><i>→</i><div><b>03</b><span>Build</span></div><i>→</i><div><b>04</b><span>Validate</span></div></div>`;
}

document.querySelectorAll("[data-detail]").forEach((card) => {
  const open = () =>
    openModal(
      detailModal(
        card.dataset.detail,
        card.dataset.description,
        card.dataset.tags,
      ),
      card,
    );
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
});

const projects = {
  voice: {
    title: "Voice Controlled Robot",
    image: "assets/project-images/engineer.jpg",
    imageAlt: "Representative electronics engineering workspace",
    eyebrow: "Embedded Systems · Robotics",
    summary:
      "A voice-command robotic system that receives spoken instructions, processes embedded commands, and controls motors in real time.",
    accent: "violet",
    stack: ["Microcontroller", "Embedded C", "Voice Module", "Motor Control"],
    steps: [
      ["Voice Input", "User speaks a movement command"],
      ["Signal Processing", "Command module receives and encodes the signal"],
      ["Microcontroller", "Embedded C logic identifies the instruction"],
      ["Motor Driver", "Driver outputs the required motor direction"],
      ["Robot Motion", "Robot moves forward, turns, or stops"],
    ],
    highlights: [
      "Real-time command processing",
      "Embedded hardware control",
      "Directional motor operation",
      "Practical 8051-style control concepts",
    ],
  },
  agriculture: {
    title: "Drone & Rover Smart Agriculture",
    image: "assets/project-images/farm.jpg",
    imageAlt: "Representative agricultural field",
    eyebrow: "IoT · Smart Agriculture",
    summary:
      "A connected agricultural monitoring concept using drone and rover platforms for crop visibility and real-time field data.",
    accent: "green",
    stack: ["Drone", "Rover", "Sensors", "Embedded Systems"],
    steps: [
      ["Field Sensors", "Collect environmental and crop information"],
      ["Drone / Rover", "Platforms move across the monitored field"],
      ["Data Capture", "Sensors and onboard modules capture readings"],
      ["Processing", "Embedded logic organizes the field information"],
      ["Crop Insights", "Monitoring helps identify required action"],
    ],
    highlights: [
      "Real-time field monitoring",
      "Drone and rover mobility",
      "Sensor-based crop analysis",
      "Scalable smart-farming workflow",
    ],
  },
  employee: {
    title: "Employee Management System",
    image: "assets/project-images/laptop.jpg",
    imageAlt: "Representative full-stack development workspace",
    url: "https://github.com/satheesh23258/attendance-management",
    eyebrow: "MERN · Full Stack",
    summary:
      "A full-stack application for organizing employee information and attendance with authenticated CRUD operations.",
    accent: "blue",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    steps: [
      ["Login", "User signs in securely"],
      ["React Interface", "Dashboard displays employee and attendance data"],
      ["REST API", "Express.js routes validate every request"],
      ["MongoDB", "Employee records are stored and updated"],
      ["Dashboard", "Users view, add, edit, or remove records"],
    ],
    highlights: [
      "Authentication workflow",
      "Employee record CRUD",
      "Attendance management",
      "Modern responsive interface",
    ],
  },
  spam: {
    title: "Spam Application Blocking System",
    image: "assets/project-images/office.jpg",
    imageAlt: "Representative software development workspace",
    eyebrow: "Mobile · Web · Security",
    summary:
      "A web and mobile-oriented monitoring concept that identifies suspicious applications and filters unwanted behavior.",
    accent: "pink",
    stack: ["Web", "Mobile", "Filtering", "Monitoring"],
    steps: [
      ["App Request", "Application or activity is submitted"],
      ["Filtering Rules", "Detection rules inspect application indicators"],
      ["Risk Analysis", "Suspicious patterns are grouped and evaluated"],
      ["Block Decision", "Unsafe applications are marked or blocked"],
      ["User Alert", "The result improves user awareness and safety"],
    ],
    highlights: [
      "Spam detection workflow",
      "Application monitoring",
      "Filtering mechanisms",
      "Cross-platform safety concept",
    ],
  },
  arcController: {
    title: "ARC-based F-Plate Controller — TX / RX",
    image: "assets/project-images/pcb.jpg",
    imageAlt: "Close-up reference photograph of a printed circuit board",
    imageCredit: "Representative PCB photo · Unsplash",
    eyebrow: "PCB Design · Altium · Embedded",
    summary:
      "A printed-circuit-board controller project for an F-plate system, designed with both transmitter (TX) and receiver (RX) sides. This page presents the project using the details you supplied; the specific ARC expansion and communication protocol were not provided.",
    accent: "blue",
    stack: ["Altium Designer", "PCB Design", "TX Board", "RX Board"],
    steps: [
      ["Requirements", "Define the controller role and the TX/RX split"],
      ["Schematic", "Organize the controller's circuit and connections"],
      ["TX Board", "Prepare the transmitter-side board"],
      ["RX Board", "Prepare the receiver-side board"],
      ["System Check", "Review the two board sides as one controller flow"],
    ],
    highlights: [
      "Includes both transmitter and receiver sides",
      "PCB design work in the Altium domain",
      "Controller created for an F-plate application",
      "Protocol and board-level specifications can be added when supplied",
    ],
  },
  foodFreshness: {
    title: "Food Freshness Detection",
    image: "assets/project-images/food.jpg",
    imageAlt: "Fresh produce, representative of the food freshness project",
    imageCredit: "Representative food photo · Unsplash",
    eyebrow: "Embedded Systems · Sensors · IoT",
    summary:
      "An embedded sensing project that checks food freshness and presents the result. The exact sensor model and freshness thresholds were not provided, so the workflow below is kept technology-neutral.",
    accent: "green",
    stack: ["Embedded Systems", "Sensor Input", "Freshness Check", "IoT"],
    steps: [
      ["Food Sample", "Place a sample in the checking environment"],
      ["Sensor Reading", "Collect the signal used for the freshness check"],
      ["Controller", "Read and process the sensor value"],
      ["Freshness Result", "Classify the result using the project's rule"],
      ["User Output", "Present the status for a quick decision"],
    ],
    highlights: [
      "Combines an embedded controller with sensor input",
      "Turns measurements into an understandable status",
      "Built around the food-freshness detection domain",
      "Specific sensing hardware can be added when confirmed",
    ],
  },
  smartEnergy: {
    title: "Smart Energy Meter",
    image: "assets/project-images/smart-meter.jpg",
    imageAlt: "Smart electricity meter reference image by EVB Energy Ltd",
    imageCredit:
      '<a href="https://commons.wikimedia.org/wiki/File:Intelligenter_zaehler-_Smart_meter.jpg" target="_blank" rel="noreferrer">Meter photo: EVB Energy Ltd</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a>',
    eyebrow: "Embedded Systems · Energy Monitoring · IoT",
    summary:
      "A smart energy-meter project focused on collecting and presenting electricity-usage readings. The exact metering module, communications method, and dashboard details were not specified, so this overview avoids assuming them.",
    accent: "violet",
    stack: ["Energy Metering", "Embedded Controller", "Usage Readings", "IoT"],
    steps: [
      ["Meter Input", "Capture the energy-reading signal"],
      ["Read & Process", "Collect and format the measurement"],
      ["Usage Value", "Calculate or prepare the consumption reading"],
      ["Display / Send", "Make the result available to the user"],
      ["Monitor", "Review energy usage over time"],
    ],
    highlights: [
      "Energy consumption as the core measured value",
      "Embedded processing of meter readings",
      "User-facing usage visibility",
      "Image is a reference smart meter, not a photo of your prototype",
    ],
  },
  railways: {
    title: "Smart Railways System — SIH 2025",
    image: "assets/project-images/railway.jpg",
    imageAlt: "Representative railway tracks and train infrastructure",
    imageCredit: "Representative railway image · Unsplash",
    eyebrow: "Smart India Hackathon · 2025",
    summary:
      "A Smart Railways System project selected as a best project at Smart India Hackathon 2025. Specific system functions and implementation details were not provided, so this overview keeps the project description focused on the confirmed achievement.",
    accent: "blue",
    stack: ["Smart Railways System", "SIH 2025", "Selected Project"],
    steps: [
      ["Railway Challenge", "Frame the railway problem addressed by the project"],
      ["Project Concept", "Develop the Smart Railways System concept"],
      ["System Design", "Plan the system approach and project flow"],
      ["Project Presentation", "Present the project for evaluation"],
      ["SIH 2025 Selection", "Selected as a best project at Smart India Hackathon 2025"],
    ],
    highlights: [
      "Smart Railways System project",
      "Selected as a best project at SIH 2025",
      "Recognized through the Smart India Hackathon",
      "Detailed functions can be added when you share them",
    ],
  },
};

function projectModal(project) {
  const flow = project.steps
    .map(
      (step, index) =>
        `<button class="flow-node ${index === 0 ? "active" : ""}" type="button" data-stage-index="${index}" aria-pressed="${index === 0}"><span>${String(index + 1).padStart(2, "0")}</span><b>${step[0]}</b><small>${step[1]}</small></button>${index < project.steps.length - 1 ? '<i class="flow-arrow" aria-hidden="true">→</i>' : ""}`,
    )
    .join("");
  const stack = project.stack.map((item) => `<span>${item}</span>`).join("");
  const highlights = project.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");
  const projectUrl = project.url || "https://github.com/satheesh23258";
  const projectLinkLabel = project.url
    ? "Open GitHub Repository"
    : "Explore GitHub Profile";
  const projectPhoto = project.image
    ? `<figure class="project-modal-photo"><img src="${project.image}" alt="${project.imageAlt || ""}" /><figcaption>${project.imageCredit || "Representative project-domain photograph · Unsplash"}</figcaption></figure>`
    : "";
  const firstStep = project.steps[0];
  const stagePhoto = project.image
    ? `<div class="flow-stage-art"><img src="${project.image}" alt="${project.imageAlt || ""}" loading="lazy" /></div>`
    : "";
  return `<div class="project-modal-header ${project.accent}"><p>${project.eyebrow}</p><h2 id="modalTitle">${project.title}</h2><div class="project-modal-stack">${stack}</div></div>${projectPhoto}<p class="project-modal-summary">${project.summary}</p><div class="project-visual-note">Workflow stages are interactive. Representative photos illustrate each project domain, not the physical prototype.</div><h3 class="flow-title">Explore the Workflow <span>Click a stage to inspect it</span></h3><div class="project-flow">${flow}</div><div class="flow-stage-detail" aria-live="polite">${stagePhoto}<div class="flow-stage-copy"><span>STAGE 01</span><h4>${firstStep[0]}</h4><p>${firstStep[1]}</p></div></div><div class="project-highlights"><h3>Project Highlights</h3><ul>${highlights}</ul></div><a class="btn primary project-modal-cta" href="${projectUrl}" target="_blank" rel="noreferrer">${projectLinkLabel} <span>↗</span></a>`;
}

document.querySelectorAll(".project-card").forEach((card) => {
  const open = () => {
    const project = projects[card.dataset.project];
    openModal(projectModal(project), card, project);
  };
  card.addEventListener("click", (event) => {
    if (!event.target.closest("a")) open();
  });
  card.addEventListener("keydown", (event) => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      !event.target.closest("a")
    ) {
      event.preventDefault();
      open();
    }
  });
});

const educationDetails = {
  bachelors: {
    title: "B.E. Electronics and Communication Engineering",
    college: "Kongu Engineering College",
    period: "2023 – 2027",
    status: "Currently pursuing",
    location: "Perundurai, Erode, Tamil Nadu",
    result: "In progress",
    website: "https://kongu.ac.in/",
    map: "https://www.google.com/maps/search/?api=1&query=Kongu+Engineering+College+Perundurai",
    narrative:
      "My current engineering degree gives context to my interest in electronics, embedded systems, PCB design, and connected devices. I pair that hardware focus with full-stack development using MERN and Java.",
    milestones: [
      ["Electronics", "Engineering foundations"],
      ["Embedded & PCB", "Hands-on hardware projects"],
      ["MERN + Java", "Full-stack application work"],
      ["IoT", "Connecting devices and software"],
    ],
  },
  diploma: {
    title: "Diploma in Electronics and Communication Engineering",
    college: "Kongu Polytechnic College",
    period: "2021 – 2023",
    status: "Completed",
    location: "Perundurai, Erode, Tamil Nadu",
    result: "83.42%",
    website: "https://kongupolytechnic.ac.in/",
    map: "https://www.google.com/maps/search/?api=1&query=Kongu+Polytechnic+College+Perundurai",
    narrative:
      "This diploma is my completed foundation in electronics and communication engineering. It informs my continuing interest in circuit design, embedded systems, and practical engineering projects.",
    milestones: [
      ["Electronics", "Technical foundation"],
      ["Communication", "Core study area"],
      ["Practical Work", "Applied learning"],
      ["B.E. ECE", "Continued to engineering degree"],
    ],
  },
  school: {
    title: "School Education",
    college: "Tnss Gandhi Vidhyalaya Matric Hr Sec School, Veerapandi",
    period: "School education",
    status: "Completed",
    location: "Tiruppur, Tamil Nadu",
    result: "Completed",
    map: "https://www.google.com/maps/search/?api=1&query=Tnss+Gandhi+Vidhyalaya+Matric+Hr+Sec+School+Veerapandi+Tiruppur+Tamil+Nadu",
    mapLabel: "Find the school on maps",
    narrative:
      "Completed school education at Tnss Gandhi Vidhyalaya Matric Hr Sec School in Veerapandi, Tiruppur, Tamil Nadu.",
    milestones: [
      ["School", "Tnss Gandhi Vidhyalaya Matric Hr Sec School"],
      ["Location", "Veerapandi, Tiruppur"],
      ["Next Step", "Diploma studies in Electronics and Communication Engineering"],
    ],
  },
  guvi: {
    title: "Full Stack Development Course",
    college: "GUVI · HCL",
    period: "November 2025 – April 2026",
    status: "Completed",
    location: "GUVI · HCL",
    result: "Course completed",
    website: "https://www.guvi.in/",
    websiteLabel: "GUVI website",
    narrative:
      "Completed a six-month full stack development course through GUVI and HCL, adding structured full-stack training alongside your engineering studies.",
    milestones: [
      ["Course", "Full Stack Development"],
      ["Program", "GUVI · HCL"],
      ["Duration", "6 months"],
      ["Status", "Completed"],
    ],
  },
};

function educationModal(education) {
  const milestones = education.milestones
    .map(
      ([title, description], index) =>
        `<div class="education-path-step"><span>${String(index + 1).padStart(2, "0")}</span><b>${title}</b><small>${description}</small></div>`,
    )
    .join("");
  const links = [
    education.website
      ? `<a class="btn primary" href="${education.website}" target="_blank" rel="noreferrer">${education.websiteLabel || "Official college website"} ↗</a>`
      : "",
    education.map
      ? `<a class="btn outline" href="${education.map}" target="_blank" rel="noreferrer">${education.mapLabel || "Open campus map"} ↗</a>`
      : "",
  ]
    .filter(Boolean)
    .join("");
  return `<div class="education-modal-hero"><span>ACADEMIC JOURNEY</span><h2 id="modalTitle">${education.title}</h2><p>${education.college}</p></div><div class="education-facts"><div><span>Program period</span><b>${education.period}</b></div><div><span>Status</span><b>${education.status}</b></div><div><span>Location</span><b>${education.location}</b></div><div><span>Result</span><b>${education.result}</b></div></div><p class="education-modal-story">${education.narrative}</p><h3 class="education-path-title">How it connects to my work</h3><div class="education-path">${milestones}</div>${links ? `<div class="education-modal-links">${links}</div>` : ""}`;
}

document.querySelectorAll("[data-education]").forEach((card) => {
  const open = () =>
    openModal(educationModal(educationDetails[card.dataset.education]), card);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
});

const githubProjectsData = [
  {
    repo: "IEEE802.11-wireless-network",
    title: "Adaptive Wi-Fi Rate Selection",
    category: "ai",
    visual: "📶",
    art: "wireless",
    eyebrow: "Machine Learning · Wireless Networks",
    accent: "blue",
    summary:
      "Machine-learning-based adaptive transmission-rate selection for IEEE 802.11. The repository describes using live wireless measurements to recommend a rate for current network conditions.",
    stack: ["Python", "Machine Learning", "Streamlit", "Wireless Metrics"],
    steps: [
      ["Network Metrics", "Read RSSI, SNR, packet loss, and latency"],
      ["Prepare Features", "Combine throughput and channel utilization"],
      ["Rate Prediction", "Model recommends a transmission rate"],
      ["Dashboard", "Review the recommendation and measurements"],
      ["Adapt Rate", "Use the result for current network conditions"],
    ],
    highlights: [
      "Adaptive Wi-Fi transmission-rate recommendation",
      "Wireless quality measurements as model inputs",
      "Python project with a Streamlit dashboard",
      "Dataset-backed model workflow",
    ],
  },
  {
    repo: "attendance-management",
    title: "Attendance & Employee Management",
    category: "web",
    visual: "🗓️",
    art: "attendance",
    eyebrow: "Full Stack · Attendance",
    accent: "blue",
    summary:
      "A full-stack employee attendance and management application. Its README identifies a React + Vite frontend and a Node.js, Express, and MongoDB backend.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    steps: [
      ["Sign In", "Authenticate a user"],
      ["Employee UI", "Open employee and attendance screens"],
      ["API Request", "Frontend sends a request to Express"],
      ["MongoDB", "Backend reads or updates records"],
      ["Attendance View", "Show the returned management data"],
    ],
    highlights: [
      "React + Vite frontend",
      "Node.js + Express backend",
      "MongoDB data persistence",
      "Employee attendance and management focus",
    ],
  },
  {
    repo: "Sent-AI",
    title: "Sent-AI",
    category: "ai",
    visual: "🧠",
    art: "sentai",
    eyebrow: "AI · Python",
    accent: "violet",
    summary:
      "An AI / machine-learning repository organized around API, data, model, service, and training components. Explore the source repository for implementation specifics.",
    stack: ["Python", "AI / ML", "API", "Model Training"],
    steps: [
      ["Input Data", "Provide data for the AI workflow"],
      ["Prepare Data", "Organize and transform model inputs"],
      ["Train Model", "Run the training component"],
      ["Serve Result", "Expose model functionality through services"],
      ["API Response", "Return the result to a client"],
    ],
    highlights: [
      "Separate API, service, model, and training folders",
      "Python project",
      "Training and inference-oriented structure",
      "Repository linked for full implementation details",
    ],
  },
  {
    repo: "Book-Store",
    title: "Book Store",
    category: "web",
    visual: "📚",
    art: "bookstore",
    eyebrow: "Web Application · Books",
    accent: "pink",
    summary:
      "A book-store web project with separate frontend and backend directories. The project is organized as a client-and-server application.",
    stack: ["JavaScript", "Frontend", "Backend", "Web"],
    steps: [
      ["Open Store", "Enter the book-store experience"],
      ["Browse Books", "Explore the available book content"],
      ["Frontend Action", "Choose a store interaction"],
      ["Backend Request", "Send the request to the server layer"],
      ["Store Response", "Render the returned result"],
    ],
    highlights: [
      "Separate frontend and backend project areas",
      "Book-store domain",
      "Client/server application structure",
      "Repository linked for full feature details",
    ],
  },
  {
    repo: "consultancy-project",
    title: "Consultancy Project",
    category: "web",
    visual: "💼",
    art: "consultancy",
    eyebrow: "React · Web",
    accent: "blue",
    summary:
      "A React web project in the consultancy domain. Its repository includes a React application structure and can be explored for its implemented pages and interface.",
    stack: ["React", "JavaScript", "CSS", "Web UI"],
    steps: [
      ["Visit Site", "Load the consultancy interface"],
      ["Explore Content", "Browse the displayed service information"],
      ["Choose Section", "Navigate to a relevant page or action"],
      ["React UI", "Render the selected view"],
      ["Contact / Next Step", "Continue from the available site flow"],
    ],
    highlights: [
      "React-based interface",
      "Consultancy domain",
      "Page-based navigation experience",
      "Source repository available",
    ],
  },
  {
    repo: "Book-Lists",
    title: "Book Lists",
    category: "web",
    visual: "📖",
    art: "booklist",
    eyebrow: "React · Reading",
    accent: "violet",
    summary:
      "A React project focused on book lists, presenting a reading-related interface. Explore the repository to see its complete screens and interactions.",
    stack: ["React", "JavaScript", "CSS", "Books"],
    steps: [
      ["Open Collection", "Load the book-list interface"],
      ["View Books", "Review the presented book entries"],
      ["Choose a List", "Navigate the available reading content"],
      ["Render Selection", "Update the interface for the selected view"],
      ["Continue Browsing", "Explore more books or lists"],
    ],
    highlights: [
      "Book-listing project",
      "React application structure",
      "Reading and discovery theme",
      "Source repository available",
    ],
  },
  {
    repo: "Movies-",
    title: "Movies",
    category: "web",
    visual: "🎬",
    art: "movies",
    eyebrow: "React · Movies",
    accent: "pink",
    summary:
      "A React web project centered on movies. Its repository contains a standard frontend app structure; explore it for the implemented movie screens and behavior.",
    stack: ["React", "JavaScript", "CSS", "Movies"],
    steps: [
      ["Open Movies", "Load the movie interface"],
      ["Explore Titles", "Browse the movie content shown"],
      ["Select a Movie", "Choose a title to explore"],
      ["Movie Details", "View the selected content"],
      ["Return to Browse", "Continue exploring the collection"],
    ],
    highlights: [
      "Movie discovery theme",
      "React application structure",
      "Interactive browsing flow",
      "Source repository available",
    ],
  },
  {
    repo: "Ecommerce-Layout",
    title: "E-commerce Layout",
    category: "web",
    visual: "🛍️",
    art: "commerce",
    eyebrow: "React · E-commerce UI",
    accent: "green",
    summary:
      "A React e-commerce layout project focused on the shopping interface. Explore the repository to see the actual product components and page layout.",
    stack: ["React", "JavaScript", "CSS", "E-commerce UI"],
    steps: [
      ["Open Storefront", "Load the shopping layout"],
      ["Browse Products", "Review the product presentation"],
      ["Choose Item", "Select a product to continue"],
      ["Shopping UI", "View the product-focused interface"],
      ["Continue Shopping", "Return to the product collection"],
    ],
    highlights: [
      "E-commerce layout focus",
      "React frontend structure",
      "Product browsing interface",
      "Source repository available",
    ],
  },
  {
    repo: "Todo-List",
    title: "Todo List",
    category: "web",
    visual: "✅",
    art: "todo",
    eyebrow: "React · Productivity",
    accent: "green",
    summary:
      "A React todo-list project for organizing tasks through a focused productivity interface. Explore its repository to inspect the implemented task interactions.",
    stack: ["React", "JavaScript", "CSS", "Task Management"],
    steps: [
      ["Open Tasks", "Load the task list"],
      ["Add Task", "Enter an item to track"],
      ["Update List", "Refresh the visible task state"],
      ["Manage Progress", "Work through the task items"],
      ["Review Tasks", "Return to the updated list"],
    ],
    highlights: [
      "Task-listing project",
      "React application structure",
      "Productivity-oriented UI",
      "Source repository available",
    ],
  },
  {
    repo: "weather-app",
    title: "Weather App",
    category: "web",
    visual: "🌦️",
    art: "weather",
    eyebrow: "React · Weather",
    accent: "blue",
    summary:
      "A React weather application with an app interface and weather icon assets. Explore the repository for the implemented data source and forecast screens.",
    stack: ["React", "JavaScript", "CSS", "Weather UI"],
    steps: [
      ["Choose Location", "Provide or select a place"],
      ["Request Weather", "Start the weather lookup"],
      ["Receive Data", "Get the available weather response"],
      ["Present Conditions", "Show the result in the interface"],
      ["Check Forecast", "Review the weather information"],
    ],
    highlights: [
      "Weather-focused application",
      "React frontend structure",
      "Dedicated weather icons",
      "Repository linked for data-source details",
    ],
  },
  {
    repo: "SK-Form",
    title: "SK Registration Form",
    category: "tools",
    visual: "📝",
    art: "form",
    eyebrow: "HTML · Form UI",
    accent: "violet",
    summary:
      "A standalone registration-form page built with HTML. Explore the source to see its full form fields and layout.",
    stack: ["HTML", "Registration Form", "Web UI"],
    steps: [
      ["Open Form", "Load the registration page"],
      ["Enter Details", "Fill in the visible form fields"],
      ["Review Input", "Check the entered information"],
      ["Submit Form", "Use the available form action"],
      ["Continue", "Complete the page flow"],
    ],
    highlights: [
      "Standalone HTML project",
      "Registration form interface",
      "Form-oriented interaction",
      "Source repository available",
    ],
  },
  {
    repo: "SK_News",
    title: "SK News",
    category: "web",
    visual: "📰",
    art: "news",
    eyebrow: "React · News",
    accent: "pink",
    summary:
      "A React news project with a standard frontend application structure. Explore the repository to see the news views and content implementation.",
    stack: ["React", "JavaScript", "CSS", "News UI"],
    steps: [
      ["Open News", "Load the news interface"],
      ["Browse Stories", "Explore the displayed news content"],
      ["Select a Story", "Choose an item to read"],
      ["Read Details", "View the selected story content"],
      ["Return to Feed", "Continue browsing the news"],
    ],
    highlights: [
      "News browsing theme",
      "React application structure",
      "Article discovery flow",
      "Source repository available",
    ],
  },
  {
    repo: "SK-Carts",
    title: "SK Carts",
    category: "tools",
    visual: "🛒",
    art: "carts",
    eyebrow: "CSS · Shopping UI",
    accent: "green",
    summary:
      "A shopping/cart interface project with HTML, CSS, and image assets. Explore the repository for the complete page layout.",
    stack: ["HTML", "CSS", "Images", "Shopping UI"],
    steps: [
      ["Open Cart UI", "Load the shopping interface"],
      ["Review Items", "Explore the available cart presentation"],
      ["Choose an Action", "Use the displayed shopping controls"],
      ["Update View", "Follow the interface response"],
      ["Continue Shopping", "Return to the shopping experience"],
    ],
    highlights: [
      "Shopping and cart interface theme",
      "CSS-based layout",
      "Image assets included",
      "Source repository available",
    ],
  },
  {
    repo: "SK-Fitness1",
    title: "SK Fitness",
    category: "tools",
    visual: "🏋️",
    art: "fitness",
    eyebrow: "CSS · Fitness UI",
    accent: "pink",
    summary:
      "A fitness-themed web interface project with CSS and image assets. Explore the repository for its complete page content and styling.",
    stack: ["HTML", "CSS", "Images", "Fitness UI"],
    steps: [
      ["Open Fitness Page", "Load the fitness interface"],
      ["Explore Sections", "Review the presented fitness content"],
      ["Choose a Focus", "Navigate to the relevant page section"],
      ["View Visuals", "See the related imagery and styles"],
      ["Continue Exploring", "Browse the full fitness experience"],
    ],
    highlights: [
      "Fitness-themed web page",
      "CSS styling project",
      "Image assets included",
      "Source repository available",
    ],
  },
];

const repositoryImageDetails = {
  "IEEE802.11-wireless-network": {
    image: "assets/project-images/pcb.jpg",
    imageAlt: "Circuit-board reference photo for the wireless systems project",
  },
  "attendance-management": {
    image: "assets/project-images/laptop.jpg",
    imageAlt: "Representative full-stack application workspace",
  },
  "Sent-AI": {
    image: "assets/project-images/engineer.jpg",
    imageAlt: "Representative technology and engineering workspace",
  },
  "Book-Store": {
    image: "assets/project-images/books.jpg",
    imageAlt: "Books in a library, representing the bookstore project",
  },
  "consultancy-project": {
    image: "assets/project-images/office.jpg",
    imageAlt: "Representative consultancy and office workspace",
  },
  "Book-Lists": {
    image: "assets/project-images/books.jpg",
    imageAlt: "Books in a library, representing book lists",
  },
  "Movies-": {
    image: "assets/project-images/movies.jpg",
    imageAlt: "Cinema seating, representing the movie project",
  },
  "Ecommerce-Layout": {
    image: "assets/project-images/office.jpg",
    imageAlt: "Representative web storefront design workspace",
  },
  "Todo-List": {
    image: "assets/project-images/laptop.jpg",
    imageAlt: "Representative productivity application workspace",
  },
  "weather-app": {
    image: "assets/project-images/weather.jpg",
    imageAlt: "Dramatic weather clouds",
  },
  "SK-Form": {
    image: "assets/project-images/laptop.jpg",
    imageAlt: "Representative form design workspace",
  },
  "SK_News": {
    image: "assets/project-images/news.jpg",
    imageAlt: "Newspapers, representing the news project",
  },
  "SK-Carts": {
    image: "assets/project-images/office.jpg",
    imageAlt: "Representative commerce interface workspace",
  },
  "SK-Fitness1": {
    image: "assets/project-images/fitness.jpg",
    imageAlt: "Fitness training, representing the fitness interface",
  },
};

const githubProjects = githubProjectsData.map((project) => ({
  ...project,
  ...repositoryImageDetails[project.repo],
  url: `https://github.com/satheesh23258/${project.repo}`,
  highlights: project.highlights || [],
}));

const githubProjectGrid = document.querySelector("#githubProjects");
githubProjects.forEach((project) => {
  const card = document.createElement("article");
  card.className = `github-project-card reveal art-${project.art}`;
  card.tabIndex = 0;
  card.dataset.repoCategory = project.category;
  card.dataset.repo = project.repo;
  card.innerHTML = `<div class="github-project-art"><img src="${project.image}" alt="${project.imageAlt}" loading="lazy" /><span>${project.eyebrow.split(" · ")[0]}</span><i class="art-orbit"></i></div><div class="github-project-body"><div class="github-project-meta"><span>${project.eyebrow}</span><span class="repo-mark">GH</span></div><h4>${project.title}</h4><p>${project.summary}</p><div class="project-tags">${project.stack
    .slice(0, 3)
    .map((tech) => `<span>${tech}</span>`)
    .join(
      "",
    )}</div><div class="repo-card-link"><span>Open project details</span><span>↗</span></div></div>`;
  githubProjectGrid.append(card);
  revealObserver.observe(card);
  const open = () => openModal(projectModal(project), card, project);
  card.addEventListener("click", (event) => {
    if (!event.target.closest("a")) open();
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
});

document.querySelectorAll("[data-repo-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll("[data-repo-filter]")
      .forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.repoFilter;
    document.querySelectorAll(".github-project-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.repoCategory !== filter;
    });
  });
});

const motionPreference = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);
const hero = document.querySelector(".hero");
const particles = document.createElement("div");
particles.className = "hero-particles";
particles.setAttribute("aria-hidden", "true");
for (let index = 0; index < 24; index += 1) {
  const particle = document.createElement("i");
  particle.style.setProperty("--x", `${(index * 37 + 13) % 100}%`);
  particle.style.setProperty("--y", `${(index * 53 + 7) % 100}%`);
  particle.style.setProperty("--delay", `${(index % 8) * -0.8}s`);
  particle.style.setProperty("--duration", `${6 + (index % 6)}s`);
  particles.append(particle);
}

const typeTarget = document.querySelector("#typeText");
const phrases = [
  "MERN + Java Full Stack Developer",
  "PCB Designer · Altium",
  "Embedded IoT Engineer",
];
let phraseIndex = 0;
let characterIndex = phrases[0].length;
let deleting = false;
let animationTimer;
typeTarget.textContent = phrases[0];

const typeNext = () => {
  if (motionPreference.matches) return;
  const phrase = phrases[phraseIndex];
  typeTarget.textContent = phrase.slice(0, characterIndex);
  if (!deleting && characterIndex === phrase.length) {
    deleting = true;
    animationTimer = window.setTimeout(typeNext, 1500);
    return;
  }
  if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }
  characterIndex += deleting ? -1 : 1;
  animationTimer = window.setTimeout(typeNext, deleting ? 38 : 72);
};

const stopMotionDecorations = () => {
  window.clearTimeout(animationTimer);
  particles.remove();
  typeTarget.textContent = phrases[0];
  phraseIndex = 0;
  characterIndex = phrases[0].length;
  deleting = false;
};

const startMotionDecorations = () => {
  if (motionPreference.matches) return;
  if (!particles.isConnected) hero.prepend(particles);
  animationTimer = window.setTimeout(typeNext, 1800);
};

motionPreference.addEventListener("change", (event) => {
  if (event.matches) stopMotionDecorations();
  else startMotionDecorations();
});
startMotionDecorations();
