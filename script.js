const projects = [
  {
    id: "matrix-clock",
    title: "LED Matrix Clock",
    summary: "Build a digital clock that displays the time on a bright 8×8 LED matrix.",
    board: "Arduino",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#d9f6ad",
    components: ["Arduino", "8×8 LED matrix", "Clock module", "Jumper wires"],
    learning: ["Display information with an LED matrix", "Work with real-time clock data", "Explore Arduino libraries"],
    resources: [
      { label: "Arduino sketch", url: "projects/matrix-clock/code.ino" },
      { label: "Circuit diagram", url: "projects/matrix-clock/circuit.jpg" },
      { label: "Build photo", url: "projects/matrix-clock/build.jpg" }
    ],
    videoId: ""
  },
  {
    id: "bluetooth-led-matrix",
    title: "Bluetooth LED Matrix",
    summary: "Send messages to a scrolling LED display using a Bluetooth connection.",
    board: "Arduino",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#ffe0a6",
    components: ["Arduino", "LED matrix", "Bluetooth module", "Jumper wires"],
    learning: ["Send data wirelessly over Bluetooth", "Control a matrix display", "Combine hardware and an app"],
    resources: [
      { label: "Arduino sketch", url: "projects/bluetooth-led-matrix/code.ino" },
      { label: "Circuit diagram", url: "projects/bluetooth-led-matrix/circuit.jpg" },
      { label: "Bluetooth wiring", url: "projects/bluetooth-led-matrix/bluetooth-connection.png" }
    ],
    videoId: ""
  },
  {
    id: "bluetooth-car",
    title: "Bluetooth-Controlled Car",
    summary: "Drive a small robot car with a joystick remote, using separate sketches for the car and controller.",
    board: "Arduino",
    classes: [8, 9, 10],
    difficulty: "Builder",
    color: "#c5e8ff",
    components: ["Arduino", "Bluetooth module", "Motor driver", "Robot chassis"],
    learning: ["Control motors with a microcontroller", "Send movement commands wirelessly", "Test a robot safely"],
    resources: [
      { label: "Car sketch", url: "projects/bluetooth-car/car-code.ino" },
      { label: "Remote sketch", url: "projects/bluetooth-car/remote-code.ino" },
      { label: "Build photo", url: "projects/bluetooth-car/build.png" },
      { label: "Joystick module", url: "projects/bluetooth-car/joystick.png" }
    ],
    videoId: ""
  },
  {
    id: "obstacle-avoider",
    title: "Obstacle-Avoiding Robot",
    summary: "Make a robot car detect obstacles and steer around them on its own.",
    board: "Arduino",
    classes: [8, 9, 10],
    difficulty: "Builder",
    color: "#ffd6e5",
    components: ["Arduino", "Ultrasonic sensor", "Motor driver", "Robot chassis"],
    learning: ["Measure distance with a sensor", "Make decisions from sensor readings", "Control a moving robot"],
    resources: [
      { label: "Arduino sketch", url: "projects/obstacle-avoider/code.ino" },
      { label: "Circuit diagram", url: "projects/obstacle-avoider/circuit.jpg" },
      { label: "Build photo", url: "projects/obstacle-avoider/build.jpg" }
    ],
    videoId: ""
  },
  {
    id: "smart-dustbin",
    title: "Smart Dustbin",
    summary: "Use a sensor and servo motor to make a dustbin that responds automatically.",
    board: "Arduino",
    classes: [8, 9, 10],
    difficulty: "Builder",
    color: "#d8d1ff",
    components: ["Arduino", "Load-cell sensor", "Servo motor", "Ultrasonic sensor"],
    learning: ["Read sensor measurements", "Move a servo from code", "Build an everyday automation project"],
    resources: [
      { label: "Arduino sketch", url: "projects/smart-dustbin/code.ino" },
      { label: "Circuit diagram", url: "projects/smart-dustbin/circuit.jpg" }
    ],
    videoId: ""
  },
  {
    id: "rfid-door-lock",
    title: "RFID Door Lock",
    summary: "Create a simple access-control demo that recognizes an RFID card or tag.",
    board: "Arduino",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#c8f2e7",
    components: ["Arduino", "RFID reader", "RFID tag", "Output actuator"],
    learning: ["Read RFID tags", "Use conditions to check access", "Explore basic access-control systems"],
    resources: [
      { label: "Arduino sketch", url: "projects/rfid-door-lock/code.ino" },
      { label: "Circuit diagram", url: "projects/rfid-door-lock/circuit.png" }
    ],
    videoId: ""
  },
  {
    id: "esp8266-brightness",
    title: "Wi-Fi LED Brightness",
    summary: "Use a web page slider to adjust an LED's brightness from a device on your network.",
    board: "ESP8266",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#d0f4eb",
    components: ["ESP8266 NodeMCU", "LED", "Resistor", "Wi-Fi"],
    learning: ["Host a small web control page", "Control LED brightness with PWM", "Connect a microcontroller to Wi-Fi"],
    resources: [
      { label: "ESP8266 sketch", url: "projects/esp8266-brightness/code.ino" },
      { label: "Build image", url: "projects/esp8266-brightness/build.png" }
    ],
    videoId: ""
  },
  {
    id: "esp8266-rgb-controller",
    title: "Wi-Fi RGB LED Controller",
    summary: "Build a tiny ESP8266 web server for choosing colors on an RGB LED.",
    board: "ESP8266",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#ffe0e8",
    components: ["ESP8266 NodeMCU", "RGB LED", "Resistors", "Wi-Fi"],
    learning: ["Serve a simple control page", "Mix red, green, and blue light", "Explore local-network IoT projects"],
    resources: [
      { label: "ESP8266 sketch", url: "projects/esp8266-rgb-controller/code.ino" }
    ],
    videoId: ""
  },
  {
    id: "pico-bluetooth-car",
    title: "Pico Bluetooth Robot",
    summary: "Program a Raspberry Pi Pico robot to respond to wireless movement commands.",
    board: "Raspberry Pi",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#e5dcff",
    components: ["Raspberry Pi Pico", "Bluetooth module", "Motor driver", "Robot chassis"],
    learning: ["Write MicroPython for a physical project", "Control motors from code", "Connect a wireless module"],
    resources: [
      { label: "MicroPython code", url: "projects/pico-bluetooth-car/code.py" },
      { label: "Wiring diagram", url: "projects/pico-bluetooth-car/circuit.png" }
    ],
    videoId: ""
  },
  {
    id: "pico-line-follower",
    title: "Pico Line-Following Robot",
    summary: "Build a small robot that follows a track by sensing the line below it.",
    board: "Raspberry Pi",
    classes: [8, 9, 10],
    difficulty: "Builder",
    color: "#d9f6ad",
    components: ["Raspberry Pi Pico", "Line sensors", "Motor driver", "Robot chassis"],
    learning: ["Read line-sensor values", "Use sensor input to steer", "Write MicroPython for a robot"],
    resources: [
      { label: "MicroPython code", url: "projects/pico-line-follower/code.py" },
      { label: "Wiring diagram", url: "projects/pico-line-follower/circuit.png" }
    ],
    videoId: ""
  },
  {
    id: "pico-obstacle-avoider",
    title: "Pico Obstacle-Avoiding Robot",
    summary: "Use a distance sensor and Raspberry Pi Pico to steer a robot around objects.",
    board: "Raspberry Pi",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#c5e8ff",
    components: ["Raspberry Pi Pico", "Ultrasonic sensor", "Motor driver", "Robot chassis"],
    learning: ["Measure distance", "Make decisions from sensor input", "Control a robot with MicroPython"],
    resources: [
      { label: "MicroPython code", url: "projects/pico-obstacle-avoider/code.py" },
      { label: "Circuit diagram", url: "projects/pico-obstacle-avoider/circuit.png" }
    ],
    videoId: ""
  },
  {
    id: "smart-car-parking",
    title: "Smart Car Parking Demo",
    summary: "Make a model parking system detect a car and respond automatically.",
    board: "Arduino",
    classes: [8, 9, 10],
    difficulty: "Builder",
    color: "#ffe0a6",
    components: ["Arduino", "Distance sensor", "Servo motor", "Model parking space"],
    learning: ["Detect a vehicle in a model setup", "Automate a mechanical response", "Explore smart-city ideas"],
    resources: [
      { label: "Arduino sketch", url: "projects/smart-car-parking/code.ino" },
      { label: "Project image", url: "projects/smart-car-parking/build.png" }
    ],
    videoId: ""
  },
  {
    id: "train-safety-alert",
    title: "Train Safety Alert",
    summary: "Build a model railway warning system that demonstrates sensor-based alerts.",
    board: "Arduino",
    classes: [10, 11, 12],
    difficulty: "Explorer",
    color: "#ffd6e5",
    components: ["Arduino", "IR sensor", "Buzzer", "LEDs"],
    learning: ["Detect a model train with a sensor", "Trigger an audible or visual alert", "Discuss real-world safety systems"],
    resources: [
      { label: "Arduino sketch", url: "projects/train-safety-alert/code.ino" },
      { label: "Circuit diagram", url: "projects/train-safety-alert/circuit.png" }
    ],
    videoId: ""
  }
];

const projectImages = {
  "matrix-clock": "projects/matrix-clock/build.jpg",
  "bluetooth-led-matrix": "project-images/bluetooth-led-matrix.svg",
  "bluetooth-car": "projects/bluetooth-car/build.png",
  "obstacle-avoider": "projects/obstacle-avoider/build.jpg",
  "smart-dustbin": "project-images/smart-dustbin.svg",
  "rfid-door-lock": "project-images/rfid-door-lock.svg",
  "esp8266-brightness": "project-images/esp8266-brightness.svg",
  "esp8266-rgb-controller": "project-images/esp8266-rgb-controller.svg",
  "pico-bluetooth-car": "project-images/pico-bluetooth-car.svg",
  "pico-line-follower": "project-images/pico-line-follower.svg",
  "pico-obstacle-avoider": "project-images/pico-obstacle-avoider.svg",
  "smart-car-parking": "project-images/smart-car-parking.svg",
  "train-safety-alert": "project-images/train-safety-alert.svg"
};

const state = { classFilter: "all", boardFilter: "all", search: "" };
const grid = document.querySelector("#project-grid");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#project-count");
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");

function classLabel(classes) {
  const first = Math.min(...classes);
  const last = Math.max(...classes);
  return first === last ? `Class ${first}` : `Classes ${first}–${last}`;
}

function cardTemplate(project, index) {
  return `
    <article class="project-card">
      <div class="card-art" style="background:${project.color}">
        <button class="card-art-trigger" type="button" data-project-id="${project.id}" aria-label="View ${project.title} details">
          <img class="project-art-image" src="${projectImages[project.id]}" alt="" aria-hidden="true" loading="lazy" decoding="async">
        </button>
        <span class="card-number">PROJECT / ${String(index + 1).padStart(2, "0")}</span>
        <span class="card-board">${project.board}</span>
      </div>
      <div class="card-content">
        <div class="card-meta"><span class="class-tag">${classLabel(project.classes)}</span><span class="difficulty"><i></i>${project.difficulty}</span></div>
        <h3><button class="project-title-button" type="button" data-project-id="${project.id}">${project.title}</button></h3>
        <p>${project.summary}</p>
        <div class="card-footer">
          <span class="component-preview">${project.components.slice(0, 2).join(" • ")} + more</span>
          <button class="details-button" type="button" data-project-id="${project.id}" aria-label="View ${project.title} details">Explore <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>`;
}

function matchesClass(project) {
  if (state.classFilter === "all") return true;
  const lower = Number(state.classFilter);
  const upper = lower === 8 ? 9 : 12;
  return project.classes.some((level) => level >= lower && level <= upper);
}

function renderProjects() {
  const visible = projects.filter((project) => {
    const searchable = `${project.title} ${project.summary} ${project.board} ${project.components.join(" ")}`.toLowerCase();
    return matchesClass(project)
      && (state.boardFilter === "all" || project.board === state.boardFilter)
      && searchable.includes(state.search);
  });
  grid.innerHTML = visible.map(cardTemplate).join("");
  count.textContent = visible.length;
  emptyState.hidden = visible.length > 0;
}

function openProject(projectId) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) return;
  const resources = (project.resources || []).filter((resource) =>
    resource && typeof resource.label === "string" && typeof resource.url === "string"
  );
  const resourceContent = resources.length
    ? `<div class="resource-links">${resources.map((resource) => {
      const safeUrl = resource.url.startsWith("https://") || /^[a-zA-Z0-9._/-]+$/.test(resource.url)
        ? resource.url
        : "";
      return safeUrl
        ? `<a class="resource-link" href="${safeUrl}" target="_blank" rel="noopener noreferrer">${resource.label}<span aria-hidden="true">↗</span></a>`
        : "";
    }).join("")}</div>`
    : `<p class="resource-note">Add code, circuit diagrams, and other files to a project folder, then list their relative paths in that project's <code>resources</code> array in <code>script.js</code>.</p>`;
  const video = /^[a-zA-Z0-9_-]{11}$/.test(project.videoId)
    ? `<iframe class="dialog-video" src="https://www.youtube-nocookie.com/embed/${project.videoId}" title="${project.title} video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
    : "";
  dialogContent.innerHTML = `
    <div class="dialog-art" style="background:${project.color}"><img class="project-art-image" src="${projectImages[project.id]}" alt="" aria-hidden="true"></div>
    <div class="dialog-body">
      <p class="eyebrow"><span class="eyebrow-dot"></span> ${project.board} · ${classLabel(project.classes)} · ${project.difficulty}</p>
      <h2 id="dialog-title">${project.title}</h2>
      <p class="dialog-summary">${project.summary}</p>
      <h3>What you’ll need</h3>
      <div class="component-list">${project.components.map((part) => `<span class="component-chip">${part}</span>`).join("")}</div>
      <h3>What you’ll learn</h3>
      <ul class="learning-list">${project.learning.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h3>Project files</h3>
      ${resourceContent}
      ${video}
    </div>`;
  dialog.showModal();
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.filterType;
    document.querySelectorAll(`.filter-button[data-filter-type="${type}"]`).forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    if (type === "class") state.classFilter = button.dataset.filter;
    if (type === "board") state.boardFilter = button.dataset.filter;
    renderProjects();
  });
});

document.querySelector("#project-search").addEventListener("input", (event) => {
  state.search = event.target.value.trim().toLowerCase();
  renderProjects();
});

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-project-id]");
  if (trigger) openProject(trigger.dataset.projectId);
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

renderProjects();
