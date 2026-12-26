/* ============================================================
   HOW TO EDIT
   Add a project:    copy one { ... } block in PROJECTS, paste it, edit.
   Delete a project: delete its block.
   Add a folder:     add a line in DOMAINS and use its id as "domain".
   Every field except domain, title, tag and summary is OPTIONAL:
   if you leave it out, that part simply doesn't show.

   Fields of a project:
     domain    folder id
     title     project name
     tag       short label shown on the card (e.g. "VR, Unity")
     summary   2 sentences max, shown on the card
     meta      { "Year": "2026", "Role": "...", "Team": "..." }  any labels you like
     built     ["what you did", "what you did", ...]  (bullet list)
     challenge "the problem or difficulty"
     result    "what came out of it"
     pipeline  ["step 1", "step 2", ...]  (flow shown as a diagram)
     tech      ["Unity", "C#"]
     links     { "Demo": "https://...", "Code": "https://...", "Video": "https://..." }

   Folder layouts (set in DOMAINS):
     "reel"    film strip of posters (good for VR, 3D, visual work)
     "lab"     lab-notebook sheets with numbered steps (good for AI, data)
     "system"  wired diagram of the system (good for IoT, hardware)
     "browser" browser windows (good for web and apps)
   ============================================================ */

const aiesecPoster = number => `assets/projects/aiesec/poster-${String(number).padStart(3, "0")}.webp`;
const AIESEC_CAROUSELS = [
  { title: "Egypt", images: [2, 3, 4, 5].map(aiesecPoster) },
  { title: "Quality Education", images: [12, 13].map(aiesecPoster) },
  { title: "Stand Campaign", images: [14, 15, 16, 17].map(aiesecPoster) },
  { title: "30 April 2024", images: [19, 20].map(aiesecPoster) },
  { title: "Türkiye · E", images: [21, 22].map(aiesecPoster) },
  { title: "Türkiye · S", images: [23, 24].map(aiesecPoster) },
  { title: "Türkiye · T", images: [25, 26].map(aiesecPoster) },
  { title: "Values Camp", images: [27, 28, 29, 30].map(aiesecPoster) },
  { title: "Volunteer", images: [31, 32].map(aiesecPoster) },
  { title: "What are the SDGs?", images: [34, 35, 36, 37].map(aiesecPoster) }
];
const AIESEC_SINGLES = [1, 6, 7, 8, 9, 10, 11, 18, 33].map(aiesecPoster);

const DOMAINS = [
  { id: "xr",  layout: "reel",    name: "VR, AR and 3D",              color: "#f0b6c6", intro: "Immersive scenes built in Unity, where you move, touch and react." },
  { id: "games", layout: "reel",  name: "Games and creative 3D",      color: "#c2b6dc", intro: "Game worlds, cinematic environments and interactive survival experiences." },
  { id: "ai",  layout: "lab",     name: "AI and vision",              color: "#c9d4a8", intro: "Models and tools that learn from data or read what a camera sees." },
  { id: "iot", layout: "system",  name: "IoT and embedded",           color: "#f6b48d", intro: "Sensors, microcontrollers and the dashboards that make sense of them." },
  { id: "web", layout: "browser", name: "Web, mobile and automation", color: "#e9dfc6", intro: "Platforms and apps that solve a concrete problem for a company or a driver." },
  { id: "design", layout: "browser", name: "Digital design and posters", color: "#f2d38b", intro: "Digital campaign materials and visual communication created during AIESEC experience." }
];

const PROJECTS = [
  /* ---------- VR, AR and 3D ---------- */
  { domain: "xr", title: "Entre les Mains", tag: "En cours · Binôme · VR, Unity",
    summary: "A 9-minute VR experience inside the workshop of a Tunisian herbalist.",
    duration: "2 months",
    meta: { "Engine": "Unity", "Duration": "9 minutes", "Setting": "Herbalist's workshop", "Status": "En cours" },
    built: ["Interactive workshop scene", "Handling rosemary and thyme", "Using the mortar and grinding the herbs by hand"],
    tech: ["Unity", "C#", "XR"] },

  { domain: "xr", title: "VR Monitoring Room", tag: "VR, Unity",
    summary: "A surveillance room where an incident triggers an alarm, then moves you into the scene.",
    meta: { "Engine": "Unity", "Interaction": "Controller haptics" },
    built: ["Surveillance room scene", "Incident trigger and alarm", "Haptic feedback in the controllers", "Transition into the incident scene"],
    tech: ["Unity", "C#", "Haptics"] },

  { domain: "xr", title: "Campus 2040: Les Sentinelles", tag: "Binôme · AR game",
    summary: "An augmented reality game about the environmental impacts of the ISAMM campus.",
    duration: "3 weeks",
    video: "assets/videos/campus-2040-demo.mp4",
    meta: { "Type": "Augmented reality game", "Team": "Pair project", "Context": "ISAMM, 3rd year" },
    tech: ["AR", "Unity"] },

  /* ---------- AI and vision ---------- */
  { domain: "ai", title: "TRAS", tag: "Binôme · Social impact",
    summary: "A platform that supports parents of children with Down syndrome.",
    duration: "2 months",
    video: "assets/videos/tras-demo.mp4",
    meta: { "Type": "Academic web platform" },
    built: ["Personalized resources for parents", "Facial-expression recognition", "Voice recognition for interactive pronunciation learning"],
    pipeline: ["Camera or microphone", "OpenCV, DeepFace, SpeechRecognition", "Django platform", "Personalized feedback"],
    tech: ["Python", "Django", "DeepFace", "OpenCV", "SpeechRecognition", "gTTS"],
    links: { "Code": "https://github.com/Doua03/Tras_Python" } },

  { domain: "ai", title: "SmartScan", tag: "En cours · AI",
    summary: "A proposal for AI-assisted 3D reconstruction from multiple views.",
    meta: { "Status": "En cours" },
    pipeline: ["Multi-view images", "AI-assisted vision pipeline", "3D model"],
    tech: ["Computer vision", "3D reconstruction"] },

  { domain: "ai", title: "ImageLab", tag: "MATLAB app",
    summary: "A MATLAB application for image processing with a guide to pick the right tool.",
    meta: { "Language": "MATLAB", "Duration": "Course project" },
    built: ["Transform module", "Filters module", "Spectrum module", "Extract module", "A guide for choosing between spectrum, transformation and filters"],
    pipeline: ["Image", "Transform, filters, spectrum or extract", "Processed image"],
    tech: ["MATLAB", "Image processing"],
    links: { "Code": "https://github.com/Doua03/ImageLab" } },

  /* ---------- IoT and embedded ---------- */
  { domain: "iot", title: "EcoBot", tag: "Binôme · Internship, AMAVI",
    summary: "A smart vacuum for waste collection, with a live web monitoring platform.",
    duration: "2 months",
    meta: { "Year": "2026", "Context": "AMAVI Association internship", "Team": "Pair project" },
    built: ["Selected the electronic components", "Built the system around an ESP32", "Developed the web monitoring platform"],
    pipeline: ["Sensors", "ESP32", "MQTT (Mosquitto)", "Node.js", "React dashboard, PostgreSQL"],
    tech: ["ESP32", "Arduino", "MQTT", "Mosquitto", "Node.js", "React", "PostgreSQL"] },

  { domain: "iot", title: "Smart Parking", tag: "Binôme · Internship, Treetronix",
    summary: "A mobile app that helps drivers find and manage free parking spaces.",
    duration: "4 months",
    meta: { "Year": "2024", "Context": "Final-year internship, Treetronix", "Team": "Pair project" },
    built: ["Mobile app to find and manage free spaces", "Real-time sensor data for availability"],
    pipeline: ["Parking sensors", "Apache Kafka", "Node.js, MongoDB", "Flutter app, Google Maps"],
    tech: ["Flutter", "Node.js", "MongoDB", "Kafka", "Google Maps API"],
    links: { "Code": "https://github.com/Doua03/Parkini_PFE" } },

  /* ---------- Web, mobile and automation ---------- */
  { domain: "web", title: "EcoDesign", tag: "Binôme · Article submitted",
    summary: "A platform that measures a product's environmental impact and suggests greener alternatives.",
    video: "assets/videos/ecodesign-demo.mp4",
    meta: { "Type": "Web platform", "Status": "Article submitted", "Team": "Pair project" },
    built: ["Life cycle assessment calculation", "Recommendations of more sustainable alternatives with k-NN", "Environmental data from Idemat 2026"],
    tech: ["React", "Django", "PostgreSQL", "Idemat 2026", "KNN"],
    links: { "Code": "https://github.com/Doua03/EcoDesign_PFA" } },

  { domain: "web", title: "Social Media Automation", tag: "Internship, GetWireless",
    summary: "A workflow that writes and publishes company content on its own.",
    meta: { "Year": "2025", "Context": "GetWireless internship", "Duration": "June to August 2025" },
    built: ["Company-tailored content with GPT-3.5", "Automatic publishing through the LinkedIn and Facebook APIs", "Google Sheets to manage and archive content"],
    pipeline: ["n8n workflow", "GPT-3.5 writes the post", "LinkedIn and Facebook", "Google Sheets archive"],
    tech: ["n8n", "GPT-3.5", "LangChain", "OpenAI API", "LinkedIn API", "Graph API"] },

  /* ---------- Games and creative 3D ---------- */
  { domain: "games", title: "Laughter's Curse", tag: "Solo · 3D horror game",
    summary: "A PC and mobile horror-survival game presented through a complete design dossier.",
    meta: { "Engine": "Unity", "Style": "Horror, survival", "Team": "Solo project" },
    built: ["Character design for Nathan", "Creature design", "Core survival mechanics", "Tunisian user persona"],
    challenge: "Designing a tense 3D horror experience inspired by Granny and Little Nightmares.",
    tech: ["Unity", "C#", "Character design", "Game design"] },

  { domain: "games", title: "The Last One", tag: "Solo · Zombie apocalypse",
    summary: "A cinematic Unity zombie-apocalypse environment built as a solo project.",
    video: "assets/videos/the-last-one-demo.mp4",
    meta: { "Engine": "Unity", "Context": "Second-year project", "Team": "Solo project" },
    built: ["A street environment with a modeled car and street lamp", "Mixamo and Sketchfab assets", "Directional, point and spot lighting", "C# scripts for zombie movement and flickering lamps", "A cinematic camera"],
    tech: ["Unity", "C#", "Blender", "Mixamo", "Sketchfab"] },

  { domain: "games", title: "Car Modeling in Blender", tag: "Blender · 3D modeling",
    summary: "A 3D car model created in Blender.",
    video: "assets/videos/blender-car-demo.mp4",
    meta: { "Software": "Blender", "Type": "3D modeling" },
    built: ["Modeled a car in Blender"],
    tech: ["Blender", "3D modeling"],
    links: { "Code": "https://github.com/Doua03/Car-Blender" } },

  /* ---------- Digital design and posters ---------- */
  { domain: "design", title: "AIESEC Manouba Campaign Posters", tag: "Marketing · Digital design",
    summary: "Digital posters and visual campaign materials created for AIESEC Manouba.",
    meta: { "Role": "Marketing Manager", "Period": "2022 to 2025", "Organization": "AIESEC Manouba" },
    gallery: "campaign-wall",
    carousels: AIESEC_CAROUSELS,
    images: AIESEC_SINGLES,
    built: ["Campaign posters and digital visuals", "Consistent visual communication for local marketing", "Coordinated presentation of events and initiatives"],
    tech: ["Digital design", "Posters", "Marketing", "Visual communication"] }
];
