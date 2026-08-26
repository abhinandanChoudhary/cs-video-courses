const courses = [
  {
    title: "CS50's Introduction to Programming with Python",
    provider: "Harvard University",
    description: "The recommended first course: Python, testing, files, and problem solving with challenging practice.",
    url: "https://cs50.harvard.edu/python/",
    topic: "Python · start here",
    tags: ["python", "start"],
    theme: "python",
    duration: "10 weeks",
    certificate: "Free CS50 certificate",
    reference: true,
  },
  {
    title: "GitHub Skills",
    provider: "GitHub",
    description: "Short interactive lessons for repositories, commits, pull requests, and collaborating without fear.",
    url: "https://skills.github.com/",
    topic: "Git + GitHub",
    tags: ["git", "start"],
    theme: "git",
    duration: "hands-on",
    certificate: "Practice badges",
    reference: false,
  },
  {
    title: "VS Code: Intro Videos",
    provider: "Visual Studio Code",
    description: "Official short videos for the editor, terminal, extensions, and Git source control—useful during your setup week.",
    url: "https://code.visualstudio.com/docs/getstarted/introvideos",
    topic: "VS Code · setup",
    tags: ["git", "start"],
    theme: "git",
    duration: "short videos",
    certificate: "Free official resource",
    reference: false,
  },
  {
    title: "CS50x: Introduction to Computer Science",
    provider: "Harvard University",
    description: "A strong bridge from beginner code to C, algorithms, memory, Python, SQL, and web basics.",
    url: "https://cs50.harvard.edu/x/",
    topic: "C · CS foundations",
    tags: ["c", "start"],
    theme: "c",
    duration: "12+ weeks",
    certificate: "Free CS50 certificate",
    reference: true,
  },
  {
    title: "Introduction to Programming in C",
    provider: "IIT Kanpur · NPTEL",
    description: "A university-level C course from the reference list. Use it after Python if you want more C practice.",
    url: "https://nptel.ac.in/courses/106104128/",
    topic: "C · deeper practice",
    tags: ["c", "systems"],
    theme: "c",
    duration: "self-paced",
    certificate: "Free lessons · proctored certificate may cost",
    reference: true,
  },
  {
    title: "CS50's Introduction to Databases with SQL",
    provider: "Harvard University",
    description: "Learn queries, tables, joins, and database design—the data skills useful in nearly every software path.",
    url: "https://cs50.harvard.edu/sql/",
    topic: "SQL · start here",
    tags: ["sql", "start"],
    theme: "sql",
    duration: "7 weeks",
    certificate: "Free CS50 certificate",
    reference: false,
  },
  {
    title: "SQLBolt",
    provider: "SQLBolt",
    description: "Tiny browser-based SQL lessons for immediate practice. Great before or alongside a bigger SQL course.",
    url: "https://sqlbolt.com/",
    topic: "SQL · practice",
    tags: ["sql"],
    theme: "sql",
    duration: "short lessons",
    certificate: "Free practice",
    reference: false,
  },
  {
    title: "Kaggle Learn",
    provider: "Kaggle",
    description: "Bite-sized Python, pandas, data visualization, and introductory machine-learning courses with notebooks.",
    url: "https://www.kaggle.com/learn",
    topic: "Python · AI / ML",
    tags: ["python", "ai"],
    theme: "ai",
    duration: "micro-courses",
    certificate: "Free completion certificates",
    reference: false,
  },
  {
    title: "CS50's Introduction to AI with Python",
    provider: "Harvard University",
    description: "Search, knowledge, uncertainty, optimization, machine learning, and neural networks—take it after Python.",
    url: "https://cs50.harvard.edu/ai/",
    topic: "AI · Python",
    tags: ["ai", "python"],
    theme: "ai",
    duration: "7 weeks",
    certificate: "Free CS50 certificate",
    reference: true,
  },
  {
    title: "fast.ai: Practical Deep Learning for Coders",
    provider: "fast.ai",
    description: "A project-first deep-learning course. Start it only once Python, data basics, and some ML feel comfortable.",
    url: "https://course.fast.ai/",
    topic: "AI / ML · deeper",
    tags: ["ai"],
    theme: "ai",
    duration: "self-paced",
    certificate: "Free course",
    reference: true,
  },
  {
    title: "Mathematics for Computer Science",
    provider: "MIT OpenCourseWare",
    description: "Discrete math for algorithms and computer science. Keep it nearby as your programming questions get bigger.",
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/video_galleries/video-lectures/",
    topic: "Math · CS foundations",
    tags: ["ai", "systems"],
    theme: "ai",
    duration: "go slowly",
    certificate: "Free course",
    reference: true,
  },
  {
    title: "The Rust Programming Language",
    provider: "Rust Project",
    description: "The official Rust Book: ownership, borrowing, error handling, and safe systems programming.",
    url: "https://doc.rust-lang.org/book/",
    topic: "Rust · systems",
    tags: ["systems", "languages"],
    theme: "systems",
    duration: "self-paced",
    certificate: "Free official resource",
    reference: false,
  },
  {
    title: "COMP6991: Rust Programming",
    provider: "UNSW",
    description: "A full university Rust course with lectures, labs, assignments, and a video playlist from the reference list.",
    url: "https://cgi.cse.unsw.edu.au/~cs6991/22T2/",
    topic: "Rust · university course",
    tags: ["systems", "languages"],
    theme: "systems",
    duration: "full course",
    certificate: "Free course materials",
    reference: true,
  },
  {
    title: "A Tour of Go",
    provider: "Go Project",
    description: "The official interactive introduction to Go. Learn its syntax after you understand basic programming concepts.",
    url: "https://go.dev/tour/",
    topic: "Go · systems",
    tags: ["systems", "languages"],
    theme: "systems",
    duration: "short course",
    certificate: "Free official resource",
    reference: false,
  },
  {
    title: "Go by Example",
    provider: "Go by Example",
    description: "Clear, runnable Go examples for language features, concurrency, files, HTTP, and command-line programs.",
    url: "https://gobyexample.com/",
    topic: "Go · practice",
    tags: ["systems", "languages"],
    theme: "systems",
    duration: "reference + practice",
    certificate: "Free resource",
    reference: false,
  },
  {
    title: "freeCodeCamp Learn",
    provider: "freeCodeCamp",
    description: "Project-based web certifications. Start with Responsive Web Design, then JavaScript Algorithms and Data Structures.",
    url: "https://www.freecodecamp.org/learn/",
    topic: "JavaScript · web",
    tags: ["web", "languages"],
    theme: "web",
    duration: "self-paced",
    certificate: "Free certifications after projects",
    reference: false,
  },
  {
    title: "The Odin Project: Foundations",
    provider: "The Odin Project",
    description: "A practical, free path through HTML, CSS, JavaScript, Git, and browser projects. Great for web builders.",
    url: "https://www.theodinproject.com/paths/foundations/courses/foundations",
    topic: "Web · foundations",
    tags: ["web", "git"],
    theme: "web",
    duration: "self-paced",
    certificate: "Free course",
    reference: false,
  },
  {
    title: "CS50's Web Programming with Python and JavaScript",
    provider: "Harvard University",
    description: "Build real web apps with Python, JavaScript, databases, and deployment after the CS50 foundations.",
    url: "https://cs50.harvard.edu/web/",
    topic: "Web · Python + JS",
    tags: ["web", "python", "sql"],
    theme: "web",
    duration: "12 weeks",
    certificate: "Free CS50 certificate",
    reference: true,
  },
  {
    title: "Java Programming MOOC",
    provider: "University of Helsinki",
    description: "A thorough, exercise-led Java course for when you want object-oriented programming or Android/backend foundations.",
    url: "https://java-programming.mooc.fi/",
    topic: "Java · popular language",
    tags: ["languages"],
    theme: "languages",
    duration: "2 parts",
    certificate: "Free course",
    reference: false,
  },
  {
    title: "Learn C++",
    provider: "learncpp.com",
    description: "A readable free C++ tutorial. Learn it after C, not before, if you want games, performance, or systems work.",
    url: "https://www.learncpp.com/",
    topic: "C++ · popular language",
    tags: ["languages", "systems"],
    theme: "languages",
    duration: "self-paced",
    certificate: "Free course",
    reference: true,
  },
  {
    title: "C# First Steps",
    provider: "Microsoft Learn",
    description: "Official beginner modules for C#. A good choice for Unity games, .NET apps, and desktop software.",
    url: "https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/",
    topic: "C# · popular language",
    tags: ["languages"],
    theme: "languages",
    duration: "guided modules",
    certificate: "Free learning badges",
    reference: false,
  },
  {
    title: "Introduction to Computer Science and Programming in Python",
    provider: "MIT OpenCourseWare",
    description: "A deeper university Python course from the reference repository. Save it for after your first Python course.",
    url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/video_galleries/lecture-videos/",
    topic: "Python · deeper theory",
    tags: ["python"],
    theme: "python",
    duration: "university course",
    certificate: "Free course materials",
    reference: true,
  },
  {
    title: "Introduction to Algorithms",
    provider: "MIT OpenCourseWare",
    description: "A respected algorithms course from the reference list. Take it after you can write programs and know basic data structures.",
    url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/video_galleries/lecture-videos/",
    topic: "Algorithms · deeper theory",
    tags: ["c", "systems"],
    theme: "c",
    duration: "university course",
    certificate: "Free course materials",
    reference: true,
  },
];

const filterButtons = document.querySelectorAll(".filter-button");
const searchInput = document.querySelector("#course-search");
const courseGrid = document.querySelector("#course-grid");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const clearSearchButton = document.querySelector("#clear-search");
const library = document.querySelector("#library");
let activeFilter = "all";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function courseMatches(course, filter) {
  if (filter === "all") return true;
  if (filter === "certificate") return course.certificate.toLowerCase().includes("free cs50") || course.certificate.toLowerCase().includes("free completion") || course.certificate.toLowerCase().includes("free certifications");
  return course.tags.includes(filter);
}

function courseCard(course) {
  const certificateIsFree = courseMatches(course, "certificate");
  return `
    <article class="course-card" data-theme="${escapeHtml(course.theme)}">
      <div class="course-card-top">
        <span class="course-topic">${escapeHtml(course.topic)}</span>
        <span class="card-source">${course.reference ? "REPO PICK" : "CURATED"}</span>
      </div>
      <h3>${escapeHtml(course.title)}</h3>
      <p class="course-provider">${escapeHtml(course.provider)}</p>
      <p class="course-description">${escapeHtml(course.description)}</p>
      <div class="course-meta">
        <span class="meta-pill cost">FREE TO LEARN</span>
        <span class="meta-pill${certificateIsFree ? " certificate" : ""}">${escapeHtml(course.certificate)}</span>
      </div>
      <div class="course-card-footer">
        <span>${escapeHtml(course.duration)}</span>
        <a class="course-link" href="${escapeHtml(course.url)}" target="_blank" rel="noopener noreferrer">Open course <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `;
}

function renderCourses() {
  const query = searchInput.value.trim().toLowerCase();
  const filteredCourses = courses.filter((course) => {
    const searchable = [course.title, course.provider, course.description, course.topic, course.certificate, ...course.tags]
      .join(" ")
      .toLowerCase();
    return courseMatches(course, activeFilter) && searchable.includes(query);
  });

  courseGrid.innerHTML = filteredCourses.map(courseCard).join("");
  resultCount.textContent = filteredCourses.length;
  emptyState.hidden = filteredCourses.length !== 0;
}

function setFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((button) => {
    const isSelected = button.dataset.filter === filter;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  renderCourses();
}

filterButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

searchInput.addEventListener("input", renderCourses);
clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  setFilter("all");
  searchInput.focus();
});

document.querySelectorAll("[data-filter-target]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = "";
    setFilter(button.dataset.filterTarget);
    library.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const progressChecks = document.querySelectorAll("[data-step]");
const progressCount = document.querySelector("#progress-count");
const progressFill = document.querySelector("#progress-fill");
const savedMessage = document.querySelector("#saved-message");
const progressStorageKey = "pathway-foundation-progress";
let saveMessageTimer;

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(progressStorageKey)) || {};
  } catch {
    return {};
  }
}

function updateProgress(save = false) {
  const checked = [...progressChecks].filter((checkbox) => checkbox.checked);
  const progress = Object.fromEntries([...progressChecks].map((checkbox) => [checkbox.dataset.step, checkbox.checked]));

  progressChecks.forEach((checkbox) => {
    checkbox.closest(".roadmap-step").classList.toggle("is-done", checkbox.checked);
  });

  progressCount.textContent = checked.length;
  progressFill.style.width = `${(checked.length / progressChecks.length) * 100}%`;

  if (save) {
    try {
      localStorage.setItem(progressStorageKey, JSON.stringify(progress));
      savedMessage.textContent = "Saved on this browser";
    } catch {
      savedMessage.textContent = "Progress saved for this visit";
    }
    clearTimeout(saveMessageTimer);
    saveMessageTimer = setTimeout(() => { savedMessage.textContent = ""; }, 2500);
  }
}

const storedProgress = readProgress();
progressChecks.forEach((checkbox) => {
  checkbox.checked = Boolean(storedProgress[checkbox.dataset.step]);
  checkbox.addEventListener("change", () => updateProgress(true));
});

renderCourses();
updateProgress();
