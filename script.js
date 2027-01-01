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

const projectIdeaSeeds = [
  // Arduino ideas
  ["arduino-led-traffic-light", "LED Traffic Light Trainer", "Build a timed traffic-light model and experiment with safe signal sequences.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Red, yellow, and green LEDs", "220-ohm resistors", "Breadboard"], ["Sequence outputs with timed code", "Use resistors to protect LEDs"]],
  ["arduino-pedestrian-signal", "Pedestrian Crossing Signal", "Add a walk button and countdown display to a miniature street crossing.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Push button", "LEDs", "Buzzer"], ["Read a button input", "Coordinate signals with a state sequence"]],
  ["arduino-reaction-timer", "Reaction-Time Challenge", "Test your reflexes by pressing a button as soon as the random signal appears.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "LED", "Push button", "Display"], ["Measure elapsed time", "Use random delays and button input"]],
  ["arduino-electronic-dice", "Electronic Dice", "Roll a virtual die and show the result on LEDs or a small display.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Six LEDs", "Push button", "Resistors"], ["Generate random numbers", "Map number values to output patterns"]],
  ["arduino-night-light", "Automatic Night-Light", "Use a light sensor to switch a gentle LED on when a model room gets dark.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Photoresistor", "LED", "Resistors"], ["Read changing analog values", "Set a threshold to control an output"]],
  ["arduino-soil-moisture-alert", "Soil Moisture Alert", "Measure a plant pot's soil moisture and show when it may need attention.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Soil-moisture sensor", "LEDs", "Jumper wires"], ["Read sensor measurements", "Turn readings into clear status indicators"]],
  ["arduino-plant-reminder", "Plant Care Reminder", "Create a tabletop plant monitor that gives a visual reminder when soil is dry.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Soil-moisture sensor", "RGB LED", "Breadboard"], ["Calibrate a simple sensor", "Use conditions to trigger a reminder"]],
  ["arduino-rain-alert", "Rain-Detection Alert", "Build a model that lights an indicator when a rain sensor detects water drops.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Rain sensor", "LED", "Buzzer"], ["Compare sensor readings to a threshold", "Create a visual and sound alert"]],
  ["arduino-room-temperature", "Room Temperature Display", "Show a room-temperature reading on a small screen and learn how sensors report data.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Temperature sensor", "LCD display", "Jumper wires"], ["Read digital sensor data", "Format measurements for a display"]],
  ["arduino-garden-humidity", "Garden Humidity Monitor", "Compare humidity readings and display a simple dry, comfortable, or humid status.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Temperature-humidity sensor", "LCD display", "Breadboard"], ["Read temperature and humidity", "Group data into useful ranges"]],
  ["arduino-distance-meter", "Ultrasonic Distance Meter", "Measure the distance to nearby objects and show the result on a display.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Ultrasonic sensor", "LCD display", "Jumper wires"], ["Measure echo timing", "Convert sensor timing into distance"]],
  ["arduino-parking-helper", "Model Parking Distance Helper", "Make a tabletop parking aid that changes its lights as a model car approaches.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Ultrasonic sensor", "LEDs", "Toy car"], ["Use distance ranges to choose outputs", "Prototype a helpful feedback system"]],
  ["arduino-tilt-alarm", "Tilt-Activated Alert", "Build a gentle classroom demo that detects when a small model is tilted.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Tilt switch", "LED", "Buzzer"], ["Read a digital sensor", "Trigger an alert when an object's state changes"]],
  ["arduino-sound-meter", "Sound-Level Light Meter", "Turn sound-sensor readings into a playful row of lights for comparing noise levels.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Sound sensor", "LED bar", "Resistors"], ["Sample analog sensor values", "Visualize relative measurements"]],
  ["arduino-clap-light", "Clap-Activated LED", "Explore sound detection by toggling a low-voltage LED with a clap sensor.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Sound sensor", "LED", "Resistor"], ["Detect changes in a sensor signal", "Use a simple input to toggle an output"]],
  ["arduino-rgb-mixer", "RGB Color-Mixing Lamp", "Mix red, green, and blue LED channels to create custom colors.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "RGB LED", "Three resistors", "Potentiometers"], ["Control outputs with PWM", "Explore additive color mixing"]],
  ["arduino-morse-trainer", "Morse Code Trainer", "Practice sending short messages with a button, LED, and optional buzzer.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Push button", "LED", "Buzzer"], ["Represent symbols as timed signals", "Write reusable timing patterns"]],
  ["arduino-binary-counter", "Binary Number Counter", "Count in binary with four LEDs and a button-driven counter.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Four LEDs", "Push button", "Resistors"], ["Represent numbers in binary", "Use bit patterns to control outputs"]],
  ["arduino-quiz-buzzer", "Classroom Quiz Buzzer", "Build a two-team quiz buzzer that indicates which button was pressed first.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Two push buttons", "Two LEDs", "Buzzer"], ["Read multiple button inputs", "Track and display the first response"]],
  ["arduino-simon-memory", "Simon-Style Memory Game", "Repeat an expanding sequence of lights and tones in a tabletop memory game.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Four buttons", "Four LEDs", "Piezo buzzer"], ["Store and replay a sequence", "Break a game into clear states"]],
  ["arduino-mini-piano", "Button Mini-Piano", "Play a handful of notes with buttons and a small piezo speaker.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Push buttons", "Piezo speaker", "Breadboard"], ["Map inputs to musical notes", "Generate tones with code"]],
  ["arduino-water-level", "Water-Level Indicator Model", "Use a low-voltage sensor module to show levels in a clear tabletop container.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Water-level sensor", "LEDs", "Plastic container"], ["Read changing sensor levels", "Display level ranges with LEDs"]],
  ["arduino-door-reminder", "Door-Open Reminder", "Use a magnetic switch to show when a model door has been left open.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Reed switch", "Small magnet", "LED"], ["Detect open and closed states", "Use a sensor to create a reminder"]],
  ["arduino-desk-occupancy", "Desk Occupancy Indicator", "Make a model desk show whether a small object is present using a simple sensor.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "IR sensor", "LEDs", "Cardboard model"], ["Detect object presence", "Communicate a state with visual outputs"]],
  ["arduino-model-railway", "Model Railway Warning Lights", "Add flashing warning lights to a miniature crossing when a model train is detected.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "IR sensors", "Red LEDs", "Toy train"], ["Detect a moving object", "Coordinate a timed sequence of outputs"]],
  ["arduino-barrier-gate", "Automatic Barrier Gate Model", "Raise a servo-powered model gate when a toy car is detected nearby.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Ultrasonic sensor", "Servo motor", "Cardboard gate"], ["Control a servo position", "Combine sensing with a mechanical response"]],
  ["arduino-keypad-puzzle", "Keypad Sequence Puzzle", "Enter a pattern on a keypad to unlock a light-and-sound puzzle.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "4×4 keypad", "LED", "Piezo buzzer"], ["Read a matrix keypad", "Compare input against a stored sequence"]],
  ["arduino-joystick-pointer", "Joystick Servo Pointer", "Use a joystick to move a lightweight pointer across a model display.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Joystick module", "Two servo motors", "Cardboard pointer"], ["Read two-axis analog input", "Map input ranges to servo positions"]],
  ["arduino-line-following-bot", "Line-Following Robot Upgrade", "Experiment with a two-sensor robot that follows a high-contrast paper track.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Two line sensors", "Motor driver", "Robot chassis"], ["Interpret left and right sensor readings", "Tune simple steering decisions"]],
  ["arduino-edge-rover", "Tabletop Edge-Avoiding Rover", "Program a slow model rover to detect a paper edge and stop or turn away.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Down-facing IR sensors", "Motor driver", "Robot chassis"], ["Use sensor feedback for safe movement", "Combine motor control with conditions"]],
  ["arduino-ir-rover", "Infrared Remote Rover", "Drive a small battery-powered rover with an infrared remote control.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "IR receiver", "IR remote", "Motor driver"], ["Decode remote-control commands", "Translate button presses into motor actions"]],
  ["arduino-color-sort-demo", "Color-Sorting Conveyor Model", "Use a color sensor and servo flap to sort colored paper tokens on a model belt.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Color sensor", "Servo motor", "Colored paper tokens"], ["Compare color sensor readings", "Automate a sorting decision"]],
  ["arduino-recycling-bin", "Smart Recycling Bin Model", "Create a model bin that uses a sensor to indicate when it is nearly full.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Ultrasonic sensor", "LEDs", "Cardboard bin"], ["Measure fill level without contact", "Represent status with clear indicators"]],
  ["arduino-queue-counter", "Queue Counter Display", "Count people or tokens passing a model checkpoint with a sensor and display.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "IR break-beam sensor", "LCD display", "Jumper wires"], ["Count sensor events", "Present a changing total on a display"]],
  ["arduino-stopwatch", "Button-Controlled Stopwatch", "Build a stopwatch with start, pause, and reset controls.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Three push buttons", "LCD display", "Breadboard"], ["Track time with a program loop", "Design clear button controls"]],
  ["arduino-countdown-timer", "Study Countdown Timer", "Set a short focus timer and signal gently when the countdown ends.", "Arduino", [8, 9, 10], "Builder", ["Arduino Uno", "Push buttons", "LCD display", "Buzzer"], ["Create a countdown from a set duration", "Give feedback when a timer completes"]],
  ["arduino-pomodoro-timer", "Pomodoro Focus Timer", "Make a customizable study timer with work and break intervals.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "LCD display", "Push buttons", "LED"], ["Manage timed program states", "Build a simple menu for interval selection"]],
  ["arduino-led-animation-lab", "LED Animation Lab", "Create reusable patterns and animations with a small LED matrix.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "8×8 LED matrix", "Jumper wires", "Breadboard"], ["Draw patterns with matrix coordinates", "Organize animations as reusable frames"]],
  ["arduino-greenhouse-vent", "Mini Greenhouse Vent Model", "Move a lightweight servo vent when a model greenhouse gets warm.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Temperature sensor", "Servo motor", "Cardboard greenhouse"], ["Read a temperature sensor", "Use a threshold to control a moving model"]],
  ["arduino-tilt-maze", "Tilt-Controlled Maze", "Guide a ball through a tabletop maze by tilting a small servo platform.", "Arduino", [10, 11, 12], "Explorer", ["Arduino Uno", "Two-axis tilt sensor", "Two servo motors", "Cardboard maze"], ["Read motion or tilt input", "Map sensor values to controlled movement"]],
  // ESP8266 ideas
  ["esp8266-temperature-dashboard", "Wi-Fi Temperature Dashboard", "Publish local temperature readings to a simple dashboard on your home network.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Temperature sensor", "Wi-Fi network", "USB power"], ["Connect a board to Wi-Fi", "Display sensor readings on a local web page"]],
  ["esp8266-plant-monitor", "Wi-Fi Plant Monitor", "View soil-moisture readings from a plant pot on a local browser page.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Soil-moisture sensor", "Wi-Fi network", "Jumper wires"], ["Send sensor data over a local network", "Design a readable status page"]],
  ["esp8266-web-rgb-lamp", "Browser-Controlled RGB Lamp", "Choose colors from a local web page and blend the channels of an RGB LED.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "RGB LED", "Current-limiting resistors", "Wi-Fi network"], ["Serve a simple control page", "Translate color choices into PWM outputs"]],
  ["esp8266-weather-station", "Local Mini Weather Station", "Collect temperature and humidity and present them together in a browser.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Temperature-humidity sensor", "Wi-Fi network", "USB power"], ["Read environmental sensor data", "Arrange multiple values in a dashboard"]],
  ["esp8266-web-servo-pointer", "Web-Controlled Servo Pointer", "Move a lightweight pointer by clicking controls on a local web page.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Small servo motor", "Cardboard pointer", "Wi-Fi network"], ["Receive browser controls over Wi-Fi", "Map web inputs to servo movement"]],
  ["esp8266-water-dashboard", "Wi-Fi Water-Level Viewer", "Show the level in a model tank on a local status page.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Water-level sensor", "Clear plastic container", "Wi-Fi network"], ["Read and serve sensor data", "Use levels to create a clear visual status"]],
  ["esp8266-light-meter", "Networked Room Light Meter", "Compare ambient light readings and see the latest value in a browser.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Photoresistor", "Resistors", "Wi-Fi network"], ["Sample an analog input", "Display live values on a local page"]],
  ["esp8266-message-board", "Local LED Message Board", "Send short messages from a browser to a scrolling LED matrix on your network.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "LED matrix", "Wi-Fi network", "Jumper wires"], ["Accept text from a web form", "Render characters on a matrix display"]],
  ["esp8266-scoreboard", "Wi-Fi Classroom Scoreboard", "Update two team scores from a phone or laptop on the same local network.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "LED matrix or web display", "Wi-Fi network", "Push buttons"], ["Build a simple browser interface", "Maintain and update a score state"]],
  ["esp8266-plant-reminder", "Plant Care Reminder Page", "Combine moisture readings and a friendly browser reminder for a model plant.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Soil-moisture sensor", "Wi-Fi network", "USB power"], ["Set meaningful sensor thresholds", "Present helpful status text in a web page"]],
  ["esp8266-web-buzzer-timer", "Web-Settable Buzzer Timer", "Choose a short timer in your browser and signal when it finishes.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Piezo buzzer", "Wi-Fi network", "USB power"], ["Send settings from a browser to a board", "Run a non-blocking countdown"]],
  ["esp8266-parking-display", "Networked Parking Display", "Show whether spaces in a toy parking lot are occupied using simple model sensors.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "IR sensors", "LED indicators", "Wi-Fi network"], ["Track several sensor states", "Present model availability on a local page"]],
  ["esp8266-door-status", "Wi-Fi Door-State Indicator", "Display whether a model door is open or closed on a local status page.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Reed switch", "Small magnet", "Wi-Fi network"], ["Read a digital input", "Share a simple state over a local network"]],
  ["esp8266-greenhouse-dashboard", "Mini Greenhouse Dashboard", "Monitor temperature, humidity, and soil moisture in a small model greenhouse.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Environmental sensor", "Soil-moisture sensor", "Wi-Fi network"], ["Combine readings from multiple sensors", "Group measurements in one dashboard"]],
  ["esp8266-aquarium-demo", "Model Aquarium Status Page", "Track temperature in a classroom aquarium model and show a low-voltage status indicator.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Temperature sensor", "Model tank", "Wi-Fi network"], ["Read and display temperature data", "Explain why a classroom model is not a real safety monitor"]],
  ["esp8266-sunrise-lamp", "Wi-Fi Sunrise Lamp", "Set a gradual LED color sequence from a local browser page.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "RGB LED", "Resistors", "Wi-Fi network"], ["Create gradual PWM changes", "Control a sequence from a local web interface"]],
  ["esp8266-web-reaction-game", "Networked Reaction Game", "Play a simple reaction challenge with a browser screen and physical button.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Push button", "LED", "Wi-Fi network"], ["Coordinate browser and board events", "Measure response time"]],
  ["esp8266-pixel-art", "Wi-Fi Pixel-Art Display", "Draw a tiny picture in a browser grid and send it to an LED matrix.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "LED matrix", "Wi-Fi network", "USB power"], ["Represent images as pixel data", "Send structured data to a display"]],
  ["esp8266-noise-meter", "Local Classroom Sound Viewer", "Show relative sound-sensor readings on a local page for a quiet classroom experiment.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Sound sensor", "Wi-Fi network", "USB power"], ["Sample and chart relative measurements", "Discuss the limits of simple sound sensors"]],
  ["esp8266-network-clock", "Wi-Fi Network Clock", "Show network time on a small display and learn how devices synchronize clocks.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Small display", "Wi-Fi network", "USB power"], ["Request time from a network time service", "Format and refresh clock data"]],
  ["esp8266-light-scenes", "Wireless Lighting Scenes", "Save and select a few RGB LED color scenes from a phone on the local network.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "RGB LED", "Resistors", "Wi-Fi network"], ["Store named output presets", "Build a simple local control interface"]],
  ["esp8266-fan-controller", "Low-Voltage Mini Fan Controller", "Adjust a small classroom DC fan model using a local browser control.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Small low-voltage DC fan", "Suitable driver module", "Wi-Fi network"], ["Control a low-voltage output safely", "Connect browser input to a hardware response"]],
  ["esp8266-handwash-timer", "Touch-Free Handwash Timer Model", "Use a distance sensor to start a short light-based timer in a tabletop demo.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Distance sensor", "LEDs", "Wi-Fi network"], ["Detect nearby objects", "Combine sensor events with timed output"]],
  ["esp8266-mailbox-indicator", "Model Mailbox Status Indicator", "Change a local dashboard when a magnetic switch on a model mailbox opens.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Reed switch", "Small magnet", "Wi-Fi network"], ["Detect a change in switch state", "Update a browser status indicator"]],
  ["esp8266-temperature-alert", "Wi-Fi Temperature Reminder", "Set a classroom demonstration threshold and show a browser notification when crossed.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Temperature sensor", "Wi-Fi network", "USB power"], ["Compare readings to a configurable threshold", "Explain that this prototype is not a safety alarm"]],
  ["esp8266-room-comfort", "Room Comfort Dashboard", "View temperature and humidity together with a simple comfort-range indicator.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Temperature-humidity sensor", "Wi-Fi network", "USB power"], ["Read paired environmental values", "Design an easy-to-read status display"]],
  ["esp8266-sensor-chart", "Live Sensor Chart", "Collect periodic readings and draw a simple changing chart in a local browser.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Analog sensor", "Wi-Fi network", "Browser"], ["Send periodic readings to a page", "Visualize data over time"]],
  ["esp8266-distance-dashboard", "Wi-Fi Distance Display", "View ultrasonic distance readings from a model parking bay in a browser.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Ultrasonic sensor", "Wi-Fi network", "USB power"], ["Measure and serve distance readings", "Refresh a live browser display"]],
  ["esp8266-window-blinds-model", "Web-Controlled Window Blinds Model", "Open and close lightweight cardboard blinds with a servo and local web controls.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Small servo motor", "Cardboard blinds", "Wi-Fi network"], ["Control a servo from a browser", "Build a simple connected automation model"]],
  ["esp8266-lab-status-panel", "Student Lab Status Panel", "Make a local page that displays a few clearly labeled sensor and project states.", "ESP8266", [10, 11, 12], "Explorer", ["ESP8266 NodeMCU", "Two simple sensors", "Wi-Fi network", "USB power"], ["Combine multiple status values", "Organize a small web dashboard"]],
  // Raspberry Pi Pico ideas
  ["pico-led-traffic-light", "Pico LED Traffic Light", "Program a Raspberry Pi Pico to run a miniature traffic-light sequence.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Three LEDs", "Resistors", "Breadboard"], ["Write timed MicroPython output patterns", "Use variables to control a sequence"]],
  ["pico-reaction-timer", "Pico Reaction Timer", "Measure how quickly a player presses a button after a random light appears.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "LED", "Push button", "Small display"], ["Measure elapsed time in MicroPython", "Use random delays and button input"]],
  ["pico-electronic-dice", "Pico Electronic Dice", "Show a random dice value with LEDs or a small display after a button press.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Push button", "Six LEDs", "Resistors"], ["Generate random values", "Display a number with a pattern"]],
  ["pico-simon-game", "Pico Memory Sequence Game", "Repeat a growing light sequence with buttons and tones.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Four buttons", "Four LEDs", "Piezo buzzer"], ["Store and compare sequences", "Organize a game loop into states"]],
  ["pico-morse-trainer", "Pico Morse Code Trainer", "Practice Morse code using a button input and LED or buzzer output.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Push button", "LED", "Piezo buzzer"], ["Represent messages as timed signals", "Write reusable MicroPython functions"]],
  ["pico-binary-counter", "Pico Binary Counter", "Count upward in binary on a row of LEDs and explore place values.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Four LEDs", "Push button", "Resistors"], ["Convert numbers into bit patterns", "Use loops to update outputs"]],
  ["pico-mini-piano", "Pico Mini-Piano", "Play a few simple notes using buttons and a piezo speaker.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Push buttons", "Piezo speaker", "Breadboard"], ["Map button inputs to note frequencies", "Generate tones with MicroPython"]],
  ["pico-temperature-logger", "Pico Temperature Logger", "Collect temperature samples and display them as a simple list or graph.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Temperature sensor", "OLED display", "Jumper wires"], ["Read sensor data at intervals", "Organize and present a small data set"]],
  ["pico-light-meter", "Pico Light Meter", "Measure ambient light with a photoresistor and show relative brightness.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Photoresistor", "Resistors", "OLED display"], ["Read analog sensor input", "Calibrate and display relative values"]],
  ["pico-soil-monitor", "Pico Soil-Moisture Monitor", "Check soil moisture and show a simple visual indicator for a model plant.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Soil-moisture sensor", "LED", "Breadboard"], ["Sample a sensor using MicroPython", "Choose a threshold for a visual reminder"]],
  ["pico-distance-meter", "Pico Distance Meter", "Measure nearby objects with an ultrasonic module and show the distance.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Ultrasonic sensor", "OLED display", "Jumper wires"], ["Measure echo timing", "Convert and format a distance reading"]],
  ["pico-parking-assistant", "Pico Model Parking Assistant", "Give a toy car increasingly urgent light feedback as it nears a model stop line.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Ultrasonic sensor", "LEDs", "Toy car"], ["Use ranges to classify distance", "Create feedback that changes with sensor input"]],
  ["pico-line-rover", "Pico Line-Following Rover", "Build a small Pico rover that follows a high-contrast paper track.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Line sensors", "Motor driver", "Robot chassis"], ["Read left and right line sensors", "Tune steering logic in MicroPython"]],
  ["pico-maze-rover", "Pico Tabletop Maze Rover", "Guide a slow robot through a paper maze using simple sensor-based decisions.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Distance sensor", "Motor driver", "Robot chassis"], ["Combine sensor readings with movement", "Test and improve a decision strategy"]],
  ["pico-edge-rover", "Pico Edge-Aware Rover", "Use downward-facing sensors to help a model rover stop before a paper tabletop edge.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "IR reflectance sensors", "Motor driver", "Robot chassis"], ["Detect a change in surface reflectance", "Use sensor checks to control safe movement"]],
  ["pico-ir-rover", "Pico Infrared Remote Rover", "Drive a small model rover by decoding commands from an infrared remote.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "IR receiver", "IR remote", "Motor driver"], ["Decode remote input", "Translate commands into motor control"]],
  ["pico-servo-gauge", "Pico Servo Gauge", "Turn sensor readings into a moving pointer on a homemade gauge.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Analog sensor", "Servo motor", "Cardboard gauge"], ["Map a sensor range to an angle", "Build a physical data display"]],
  ["pico-joystick-pan-tilt", "Pico Joystick Pan-and-Tilt", "Move a lightweight cardboard pointer in two directions with a joystick.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Joystick module", "Two servo motors", "Cardboard mount"], ["Read two analog axes", "Control two servo positions"]],
  ["pico-barrier-gate", "Pico Barrier Gate Model", "Raise a lightweight model barrier when a distance sensor detects a toy car.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Ultrasonic sensor", "Servo motor", "Model gate"], ["Control a servo with MicroPython", "Combine sensing and actuation"]],
  ["pico-robot-arm", "Pico Robot Arm Demo", "Build a simple cardboard arm and move it with low-voltage servos.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Two servo motors", "Cardboard arm", "Joystick"], ["Coordinate multiple servo angles", "Prototype movement with a physical model"]],
  ["pico-step-sequencer", "Pico Musical Step Sequencer", "Create a short repeating beat pattern with LEDs and a piezo speaker.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Piezo speaker", "LEDs", "Push buttons"], ["Represent a rhythm as a sequence", "Use timed events to synchronize outputs"]],
  ["pico-scoreboard", "Pico Pocket Scoreboard", "Track two team scores with buttons and display the result on a small screen.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Two push buttons", "OLED display", "Breadboard"], ["Update values from button events", "Format changing data for a display"]],
  ["pico-stopwatch", "Pico Stopwatch", "Build a small stopwatch with start, pause, and reset controls.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Three push buttons", "OLED display", "Jumper wires"], ["Track elapsed time in MicroPython", "Design clear input controls"]],
  ["pico-countdown", "Pico Countdown Timer", "Set a short classroom timer and give a gentle visual or sound signal at zero.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Push buttons", "OLED display", "Piezo buzzer"], ["Manage a timed countdown", "Trigger an output when a condition is met"]],
  ["pico-reaction-grid", "Pico Reaction Grid", "Light a random spot on a small LED grid and test how quickly a player responds.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "LED matrix", "Push buttons", "Jumper wires"], ["Choose a random display position", "Measure and compare reaction times"]],
  ["pico-color-mixer", "Pico RGB Color Mixer", "Adjust red, green, and blue channels to explore how colors combine.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "RGB LED", "Three resistors", "Potentiometers"], ["Control LED brightness with PWM", "Explore additive color mixing"]],
  ["pico-water-indicator", "Pico Water-Level Indicator", "Show low, medium, and high levels in a clear tabletop water container.", "Raspberry Pi", [8, 9, 10], "Builder", ["Raspberry Pi Pico", "Water-level sensor", "LEDs", "Plastic container"], ["Read changing sensor levels", "Display a measurement as simple categories"]],
  ["pico-tilt-maze", "Pico Tilt Maze", "Use tilt input to guide a tabletop maze game and show when the goal is reached.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Tilt sensor", "LED", "Cardboard maze"], ["Read changes in orientation", "Combine game conditions with output feedback"]],
  ["pico-greenhouse-monitor", "Pico Greenhouse Monitor", "Display temperature and humidity readings from a small model greenhouse.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Temperature-humidity sensor", "OLED display", "Jumper wires"], ["Read paired environmental values", "Present sensor data clearly"]],
  ["pico-quiz-console", "Pico Classroom Quiz Console", "Create a small quiz console with answer buttons, score tracking, and feedback.", "Raspberry Pi", [10, 11, 12], "Explorer", ["Raspberry Pi Pico", "Push buttons", "OLED display", "Piezo buzzer"], ["Read and evaluate user input", "Track score and communicate feedback"]]
];

const ideaColorPalettes = {
  Arduino: ["#d9f6ad", "#ffe0a6", "#c5e8ff", "#ffd6e5", "#c8f2e7"],
  ESP8266: ["#d0f4eb", "#ffe0e8", "#e5dcff", "#d9f6ad", "#c5e8ff"],
  "Raspberry Pi": ["#e5dcff", "#d9f6ad", "#c5e8ff", "#ffe0a6", "#ffd6e5"]
};

function buildStepsForIdea(board, components, learning) {
  const setupByBoard = {
    Arduino: "Open Arduino IDE, select the Uno and its port, then prototype the circuit on a breadboard using USB power.",
    ESP8266: "Connect the NodeMCU over USB, select the ESP8266 board in your editor, and use only its 3.3 V GPIO signals.",
    "Raspberry Pi": "Connect the Pico over USB, open its MicroPython environment in Thonny, and keep all GPIO signals at 3.3 V."
  };
  const inputParts = components.filter((part) =>
    /sensor|button|switch|keypad|joystick|remote|potentiometer|tilt|receiver|photoresistor|reed|break-beam/i.test(part)
  );
  const outputParts = components.filter((part) =>
    /led|display|buzzer|speaker|servo|motor|fan|pointer|matrix|gauge/i.test(part)
  );
  const wiring = [];
  if (inputParts.length) wiring.push(`connect ${inputParts.join(", ")} to suitable input pins`);
  if (outputParts.length) wiring.push(`connect ${outputParts.join(", ")} to suitable output pins`);
  if (!outputParts.length) wiring.push(`show results in ${board === "ESP8266" ? "the local web page" : "the Serial Monitor"}`);
  const safetyNote = /motor|fan/i.test(outputParts.join(" "))
    ? " Use a suitable motor driver; never power a motor directly from a GPIO pin."
    : " Add current-limiting resistors for bare LEDs.";

  return [
    setupByBoard[board],
    `Using the pin labels and module documentation, ${wiring.join(" and ")}. Connect grounds and check voltage compatibility before powering.${safetyNote}`,
    `Start with this learning goal: ${learning[0]}. Test one input or behavior at a time and confirm the result before adding more features.`,
    `Add the next goal: ${learning[1]}. Test one change at a time, adjust any thresholds or timing, and then secure the prototype on its model base.`
  ];
}

projects.push(...projectIdeaSeeds.map(([id, title, summary, board, classes, difficulty, components, learning], index) => ({
  id,
  title,
  summary,
  board,
  classes,
  difficulty,
  color: ideaColorPalettes[board][index % ideaColorPalettes[board].length],
  components,
  learning,
  buildSteps: buildStepsForIdea(board, components, learning),
  resources: [],
  videoId: ""
})));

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
  "train-safety-alert": "project-images/train-safety-alert.svg",
  default: "project-images/project-idea.svg"
};

const basicsLessons = [
  {
    title: "Make one LED glow",
    description: "Light a single red LED and learn why every LED needs a current-limiting resistor.",
    parts: ["Regulated 5V USB supply", "1 red LED", "1 × 220Ω resistor", "Breadboard + jumpers"],
    diagram: "+5V ── 220Ω ── LED ── GND",
    wiring: "Connect +5V to the resistor, then to the LED's long leg (anode). Connect the short leg or flat side (cathode) to GND.",
    concept: "LEDs have a direction. The resistor limits current and protects the LED.",
    youtubeUrl: ""
  },
  {
    title: "Connect LEDs in series",
    description: "Put two red LEDs in one path and see how a series connection shares the same current.",
    parts: ["Regulated 5V USB supply", "2 red LEDs", "1 × 220Ω resistor", "Breadboard + jumpers"],
    diagram: "+5V ── 220Ω ── LED 1 ── LED 2 ── GND",
    wiring: "Connect +5V through the resistor, then LED 1 anode-to-cathode into LED 2 anode-to-cathode, and finish at GND. Use red LEDs with this 5V example.",
    concept: "The same current flows through both LEDs. If the path breaks, both turn off.",
    youtubeUrl: ""
  },
  {
    title: "Connect LEDs in parallel",
    description: "Build two separate LED branches and compare their behavior with the series circuit.",
    parts: ["Regulated 5V USB supply", "2 red LEDs", "2 × 220Ω resistors", "Breadboard + jumpers"],
    diagram: "             ┌─ 220Ω ─ LED 1 ─┐\n+5V ──────────┤                 ├── GND\n             └─ 220Ω ─ LED 2 ─┘",
    wiring: "Split +5V into two branches. Put one resistor and one LED in each branch, with each LED's cathode returning to GND. Do not share one resistor between the branches.",
    concept: "Each branch gets its own resistor, helping each LED draw a safe, balanced current.",
    youtubeUrl: ""
  }
];

const state = { classFilter: "all", boardFilter: "all", search: "" };
const PROJECTS_PER_PAGE = 9;
let showAllProjects = false;
const grid = document.querySelector("#project-grid");
const basicsGrid = document.querySelector("#basics-grid");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#project-count");
const projectListActions = document.querySelector("#project-list-actions");
const moreProjectsButton = document.querySelector("#project-more-button");
const projectPage = document.querySelector("#project-page");

function renderBasicsLessons() {
  basicsGrid.innerHTML = basicsLessons.map((lesson, index) => {
    const youtubeUrl = lesson.youtubeUrl || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${lesson.title} beginner electronics`)}`;
    const youtubeLabel = lesson.youtubeUrl ? "Watch lesson on YouTube" : "Find a YouTube tutorial";
    return `
      <article class="basics-card">
        <div class="basics-card-top"><span>LESSON / ${String(index + 1).padStart(2, "0")}</span><span>5V · DC</span></div>
        <h3>${lesson.title}</h3>
        <p class="basics-card-description">${lesson.description}</p>
        <div class="basics-parts"><p class="basics-label">YOU'LL NEED</p><p>${lesson.parts.join(" · ")}</p></div>
        <pre class="basics-schematic" role="img" aria-label="${lesson.title} circuit diagram">${lesson.diagram}</pre>
        <div class="basics-wiring"><p class="basics-label">HOW TO CONNECT</p><p>${lesson.wiring}</p></div>
        <div class="basics-concept"><strong>Key idea</strong><span>${lesson.concept}</span></div>
        <a class="basics-youtube-link" href="${youtubeUrl}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span>${youtubeLabel}<span aria-hidden="true">↗</span></a>
      </article>`;
  }).join("");
}

function classLabel(classes) {
  const first = Math.min(...classes);
  const last = Math.max(...classes);
  return first === last ? `Class ${first}` : `Classes ${first}–${last}`;
}

function cardTemplate(project, index) {
  const projectUrl = `project.html?id=${encodeURIComponent(project.id)}`;
  return `
    <article class="project-card">
      <div class="card-art" style="background:${project.color}">
        <a class="card-art-trigger" href="${projectUrl}" target="_blank" rel="noopener noreferrer" aria-label="Open ${project.title} details in a new tab">
          <img class="project-art-image" src="${projectImages[project.id] || projectImages.default}" alt="" aria-hidden="true" loading="lazy" decoding="async">
        </a>
        <span class="card-number">PROJECT / ${String(index + 1).padStart(2, "0")}</span>
        <span class="card-board">${project.board}</span>
      </div>
      <div class="card-content">
        <div class="card-meta"><span class="class-tag">${classLabel(project.classes)}</span><span class="difficulty"><i></i>${project.difficulty}</span></div>
        <h3><a class="project-title-link" href="${projectUrl}" target="_blank" rel="noopener noreferrer">${project.title}</a></h3>
        <p>${project.summary}</p>
        <div class="card-footer">
          <span class="component-preview">${project.components.slice(0, 2).join(" • ")} + more</span>
          <a class="details-button" href="${projectUrl}" target="_blank" rel="noopener noreferrer" aria-label="Explore ${project.title} in a new tab">Explore <span aria-hidden="true">↗</span></a>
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
  const matching = projects.filter((project) => {
    const searchable = `${project.title} ${project.summary} ${project.board} ${project.components.join(" ")}`.toLowerCase();
    return matchesClass(project)
      && (state.boardFilter === "all" || project.board === state.boardFilter)
      && searchable.includes(state.search);
  });
  const displayed = showAllProjects ? matching : matching.slice(0, PROJECTS_PER_PAGE);
  grid.innerHTML = displayed.map(cardTemplate).join("");
  count.textContent = matching.length;
  emptyState.hidden = matching.length > 0;
  projectListActions.hidden = matching.length <= PROJECTS_PER_PAGE;
  moreProjectsButton.textContent = showAllProjects ? "Show fewer projects" : "Explore more projects";
  moreProjectsButton.setAttribute("aria-expanded", String(showAllProjects));
}

function getProjectContext(project) {
  const text = `${project.title} ${project.summary}`.toLowerCase();
  const contexts = [
    { match: /soil|plant|greenhouse|garden/, uses: "Plant and greenhouse monitoring can help growers track conditions and decide when plants need attention.", importance: "It demonstrates how sensor readings can support more informed care and resource use." },
    { match: /water|aquarium|tank/, uses: "Water-level and temperature sensing are used in tanks, reservoirs, and environmental monitoring prototypes.", importance: "It helps learners turn a changing physical measurement into a clear status or alert." },
    { match: /traffic|crossing|railway|train/, uses: "Traffic and railway models demonstrate signal timing and detection concepts used in transportation systems.", importance: "It provides a safe way to study how sensors and signals coordinate; this classroom model is not a real safety system." },
    { match: /parking|distance|ultrasonic|barrier/, uses: "Distance sensing appears in parking aids, robot navigation, and automated gates.", importance: "It teaches how a device can measure space and respond to changing distance." },
    { match: /robot|rover|line-follow|maze|motor|servo|arm/, uses: "Robotics uses sensors, control logic, and motors to move or position machines.", importance: "It introduces the sense-decide-act feedback loop used in automation." },
    { match: /temperature|humidity|weather|comfort|environment/, uses: "Environmental measurements are used in weather stations, greenhouses, and building-monitoring dashboards.", importance: "It shows how raw readings can be collected, interpreted, and communicated." },
    { match: /wifi|wi-fi|web|browser|network|dashboard|wireless/, uses: "Connected-device dashboards let people monitor sensors or control small devices over a local network.", importance: "It connects electronics, networking, and user-interface design in one prototype." },
    { match: /sound|noise|clap|piano|music|morse/, uses: "Sound sensing and audio outputs are used in interactive devices, learning tools, and notification systems.", importance: "It helps learners explore how physical input can be translated into signals and feedback." },
    { match: /timer|stopwatch|countdown|pomodoro|clock/, uses: "Timers and clocks are common in instruments, study tools, games, and automated processes.", importance: "It builds understanding of timing, state, and predictable feedback." },
    { match: /quiz|game|dice|memory|reaction|puzzle/, uses: "Interactive games and quiz systems use buttons, displays, timing, and stored state.", importance: "It makes programming concepts such as input, decisions, and scoring tangible." },
    { match: /recycl|bin|mailbox|door|occupancy|status|indicator/, uses: "Status indicators are used in connected buildings, mailboxes, storage, and waste-management prototypes.", importance: "It demonstrates how a simple sensor can make a physical state easier to notice." },
    { match: /color|rgb|light|led|display|pixel|binary/, uses: "LEDs and displays communicate status, numbers, and visual patterns in consumer devices and control panels.", importance: "It introduces electronic output, visual communication, and readable feedback." },
    { match: /counter|scoreboard|queue/, uses: "Counters and scoreboards are used in events, classrooms, and simple inventory or people-counting systems.", importance: "It helps learners track events and present changing information clearly." }
  ];
  return contexts.find((context) => context.match.test(text)) || {
    uses: "Microcontrollers like this are used in educational prototypes, interactive objects, and small automation experiments.",
    importance: "It builds practical skills in combining hardware, programming, testing, and clear feedback."
  };
}

function componentPurpose(component, project) {
  if (/arduino|pico|esp8266|nodemcu/i.test(component)) return "Runs the program and coordinates the project hardware.";
  if (/sensor|switch|button|keypad|joystick|remote|potentiometer|photoresistor|reed/i.test(component)) return "Provides an input for the program to measure or respond to.";
  if (/resistor/i.test(component)) return "Helps limit current and protect connected components.";
  if (/driver/i.test(component)) return "Interfaces the board with a motor or other higher-current load.";
  if (/led|display|buzzer|speaker|servo|motor|fan|matrix|pointer/i.test(component)) return "Provides visual, sound, or movement feedback.";
  if (/wifi|browser|network/i.test(component)) return "Provides the connection or interface for monitoring and control.";
  if (/breadboard|jumper|wire/i.test(component)) return "Supports temporary wiring while prototyping.";
  if (/cardboard|toy|model|container|chassis/i.test(component)) return "Forms the physical model used to demonstrate the idea.";
  return `A project part used to explore ${project.learning[0].toLowerCase()}.`;
}

function renderProjectPage() {
  const projectId = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === projectId);
  if (!project) {
    document.title = "Project not found — Little Innovators Lab";
    projectPage.innerHTML = `<section class="project-not-found"><p class="eyebrow"><span class="eyebrow-dot"></span> Project not found</p><h1>We couldn't find that project.</h1><p>It may have moved or the link may be incomplete.</p><a class="button button-primary" href="index.html#projects">Back to all projects <span aria-hidden="true">→</span></a></section>`;
    return;
  }

  const projectUrl = projectImages[project.id] || projectImages.default;
  const context = getProjectContext(project);
  const resources = (project.resources || []).filter((resource) =>
    resource && typeof resource.label === "string" && typeof resource.url === "string"
  );
  const safeResources = resources.filter((resource) =>
    resource.url.startsWith("https://") || /^[a-zA-Z0-9._/-]+$/.test(resource.url)
  );
  const codeResources = safeResources.filter((resource) => /\.(?:ino|py|c|cpp|h)$/i.test(resource.url));
  const imageResources = safeResources.filter((resource) => /\.(?:png|jpe?g|svg|webp)$/i.test(resource.url));
  const otherResources = safeResources.filter((resource) =>
    !codeResources.includes(resource) && !imageResources.includes(resource)
  );
  const buildGuide = Array.isArray(project.buildSteps) && project.buildSteps.length
    ? `<ol class="build-steps detail-build-steps">${project.buildSteps.map((step) => `<li>${step}</li>`).join("")}</ol>`
    : `<p class="detail-unavailable">A step-by-step guide isn't available for this project yet.</p>`;
  const codeSection = codeResources.length
    ? codeResources.map((resource) => `
        <article class="source-code-card" data-code-url="${resource.url}">
          <div class="source-code-header"><div><h3>${resource.label}</h3><span>${resource.url.split("/").pop()}</span></div><a class="source-file-link" href="${resource.url}" target="_blank" rel="noopener noreferrer">Open file ↗</a><button class="copy-code-button" type="button" disabled>Copy code</button></div>
          <pre><code>Loading source file…</code></pre>
          <p class="source-code-status" role="status">Loading source code…</p>
        </article>`).join("")
    : `<p class="detail-unavailable">No source-code file is available for this project yet.</p>`;
  const mediaSection = imageResources.length
    ? `<div class="project-media-grid">${imageResources.map((resource) => `
        <figure class="project-media-item">
          <a href="${resource.url}" target="_blank" rel="noopener noreferrer"><img src="${resource.url}" alt="${resource.label} for ${project.title}" loading="lazy" decoding="async"></a>
          <figcaption>${resource.label}</figcaption>
        </figure>`).join("")}</div>`
    : `<p class="detail-unavailable">No project-specific wiring diagram or build photo is available yet. The illustration above is a project preview, not a wiring schematic.</p>`;
  const resourceLinks = otherResources.length
    ? `<div class="resource-links">${otherResources.map((resource) => `<a class="resource-link" href="${resource.url}" target="_blank" rel="noopener noreferrer">${resource.label}<span aria-hidden="true">↗</span></a>`).join("")}</div>`
    : "";
  const videoId = /^[a-zA-Z0-9_-]{11}$/.test(project.videoId || "") ? project.videoId : "";
  const youtubeUrl = videoId
    ? `https://www.youtube.com/watch?v=${videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${project.title} electronics project`)}`;
  const video = `
    <section class="detail-section" id="youtube-video">
      <div class="detail-section-heading"><div><p class="detail-card-label">VIDEO RESOURCE</p><h2>${videoId ? "Project video" : "YouTube link"}</h2></div></div>
      ${videoId
        ? `<iframe class="detail-video" src="https://www.youtube-nocookie.com/embed/${videoId}" title="${project.title} video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
        : `<p class="youtube-note">No walkthrough is attached yet. This link searches YouTube for this project; add your video ID to the project's <code>videoId</code> field in <code>script.js</code> when it is ready.</p>`}
      <a class="button youtube-link" href="${youtubeUrl}" target="_blank" rel="noopener noreferrer">
        <span aria-hidden="true">▶</span>${videoId ? "Watch on YouTube" : "Search YouTube for this project"}<span aria-hidden="true">↗</span>
      </a>
    </section>`;

  document.title = `${project.title} — Little Innovators Lab`;
  projectPage.innerHTML = `
    <a class="detail-back-link" href="index.html#projects">← Back to all projects</a>
    <section class="project-detail-hero">
      <div class="project-detail-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> ${project.board} · ${classLabel(project.classes)} · ${project.difficulty}</p>
        <h1>${project.title}</h1>
        <p class="project-detail-summary">${project.summary}</p>
        <a class="button button-primary" href="#build-guide">Explore the build guide <span aria-hidden="true">↓</span></a>
      </div>
      <div class="project-detail-art" style="background:${project.color}">
        <img src="${projectUrl}" alt="${project.title} project illustration" decoding="async">
        <span>${project.board} PROJECT / ${project.id}</span>
      </div>
    </section>
    <section class="detail-context-grid" aria-label="Project context">
      <article class="detail-info-card"><p class="detail-card-label">REAL-WORLD USES</p><h2>Where this idea appears</h2><p>${context.uses}</p></article>
      <article class="detail-info-card detail-importance"><p class="detail-card-label">WHY IT MATTERS</p><h2>What you'll gain</h2><p>${context.importance}</p></article>
    </section>
    <section class="detail-section" id="parts">
      <div class="detail-section-heading"><div><p class="detail-card-label">PARTS & PURPOSE</p><h2>What you'll use</h2></div><span>${project.components.length} components</span></div>
      <div class="detail-parts-grid">${project.components.map((component, index) => `
        <article class="detail-part-card"><span class="detail-part-number">${String(index + 1).padStart(2, "0")}</span><div><h3>${component}</h3><p>${componentPurpose(component, project)}</p></div></article>`).join("")}</div>
      <p class="detail-unavailable">Individual component photos aren't available for every project yet. Available project photos and diagrams are shown below.</p>
    </section>
    <section class="detail-section" id="build-guide">
      <div class="detail-section-heading"><div><p class="detail-card-label">FROM IDEA TO PROTOTYPE</p><h2>Build guide</h2></div><span>${Array.isArray(project.buildSteps) ? `${project.buildSteps.length} steps` : "Guide coming soon"}</span></div>
      ${buildGuide}
      <aside class="detail-safety-note"><strong>Prototype note</strong><span>Follow the pin labels and voltage limits for your exact board and modules. Classroom models are for learning, not safety-critical or production use.</span></aside>
    </section>
    <section class="detail-section" id="code">
      <div class="detail-section-heading"><div><p class="detail-card-label">SOURCE FILES</p><h2>Code you can copy</h2></div></div>
      ${codeSection}
    </section>
    <section class="detail-section" id="project-media">
      <div class="detail-section-heading"><div><p class="detail-card-label">REFERENCE MATERIAL</p><h2>Photos & diagrams</h2></div></div>
      ${mediaSection}
      ${resourceLinks}
    </section>
    ${video}`;

  projectPage.querySelectorAll(".source-code-card").forEach(loadSourceCode);
}

function loadSourceCode(card) {
  const code = card.querySelector("code");
  const status = card.querySelector(".source-code-status");
  const copyButton = card.querySelector(".copy-code-button");
  fetch(card.dataset.codeUrl)
    .then((response) => {
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      return response.text();
    })
    .then((source) => {
      code.textContent = source;
      card.dataset.codeLoaded = "true";
      copyButton.disabled = false;
      status.textContent = "Source loaded. Copy it or select the code.";
    })
    .catch(() => {
      code.textContent = "The source preview could not be loaded in this browser.";
      status.textContent = "Use the Open file link above to view or download the code.";
    });

  copyButton.addEventListener("click", async () => {
    if (card.dataset.codeLoaded !== "true") return;
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Code copied to clipboard.";
    } catch {
      status.textContent = "Clipboard access was blocked. Select the code and copy it manually.";
    }
  });
}

function initializeProjectListing() {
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
      showAllProjects = false;
      renderProjects();
    });
  });

  document.querySelector("#project-search").addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    showAllProjects = false;
    renderProjects();
  });

  moreProjectsButton.addEventListener("click", () => {
    showAllProjects = !showAllProjects;
    renderProjects();
    if (!showAllProjects) {
      document.querySelector("#projects").scrollIntoView({ behavior: "auto", block: "start" });
    }
  });

  renderProjects();
}

if (grid) initializeProjectListing();
if (basicsGrid) renderBasicsLessons();
if (projectPage) renderProjectPage();
const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();
