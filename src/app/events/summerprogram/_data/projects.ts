import type { StaticImageData } from "next/image";
import prashantBhattaPhoto from "@/assets/images/SummerCamp/PrashantBhatta.jpeg";
import samikshaKhadkaPhoto from "@/assets/images/SummerCamp/SamikshaKhadka.jpeg";
import sarojRegmiPhoto from "@/assets/images/SummerCamp/SarojRegmi.jpeg";
import ashishPandeyPhoto from "@/assets/images/SummerCamp/AshishPandey.jpg";
import kailashPanthaPhoto from "@/assets/images/SummerCamp/KailashPantha.jpeg";
import bhishmaBhandariPhoto from "@/assets/images/SummerCamp/BhismaBhandari.png";

export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectPerson = {
  name: string;
  role: string;
  photo: string | StaticImageData;
  linkedin?: string;
};

export type SummerProject = {
  slug: string;
  emoji: string;
  name: string;
  hook: string;
  about: string;
  problem: string;
  techStack: string[];
  blogUrl: string;
  presentationVideoId: string;
  mentor: ProjectPerson;
  coMentor: ProjectPerson;
  links: ProjectLink[];
};

export const PROJECTS_SECTION_TITLE = "Projects";

export const PROJECTS_SECTION_SUBTITLE =
  "Six teams spent 14 weeks building environmental tech — read their stories and watch their showcase presentations.";

export const summerProjects: SummerProject[] = [
  {
    slug: "deforestation-watch",
    emoji: "🌳",
    name: "Deforestation Watch",
    hook: "Explore Nepal’s forest-loss patterns in one interactive site",
    about:
      "The team processed open forest-change datasets (including Global Forest Watch–style sources), compared methodologies, and standardized on 2015–2025 coverage for consistency. They combined Python analysis, Matplotlib charts, QGIS map exports, and policy research into a single website where visitors can filter by province and district and explore loss trends — using existing published data, not live satellite feeds.",
    problem:
      "Forest cover shifts across years and regions, but tables of hectares lost are hard for communities and students to read. Without clear visualization, gradual loss stays invisible and accountability stays weak.",
    techStack: [
      "Python",
      "pandas",
      "Matplotlib",
      "QGIS",
      "Global Forest Watch data",
      "Interactive web platform",
      "Git & GitHub",
    ],
    blogUrl:
      "https://blog.cosognepal.org/building-deforestation-watch-turning-nepal-s-forest-data-into-an-interactive-platform",
    presentationVideoId: "VoAlXLOxmGc",
    mentor: { name: "Ashish Pandey", role: "Mentor", photo: ashishPandeyPhoto },
    coMentor: { name: "Binod Pandey", role: "Co-Mentor", photo: "" },
    links: [],
  },
  {
    slug: "urban-air-quality-alarm",
    emoji: "💨",
    name: "Urban Air-Quality Alarm",
    hook: "ESP32 sensors, live AQI, and warnings when air turns dangerous",
    about:
      "The team wired ESP32 boards to MQ-135, DHT11, and PM2.5 sensors, streamed readings through a Node.js/Express backend, trained a Python model to flag worsening trends, and built a React dashboard that updates as data arrives. The goal is an affordable, understandable alarm for Kathmandu-style pollution spikes — not just charts experts already see.",
    problem:
      "Kathmandu often ranks among the world’s most polluted capitals, yet most residents lack real-time, actionable AQI context tied to what they breathe day to day.",
    techStack: [
      "ESP32",
      "MQ-135 & PM2.5 sensors",
      "DHT11",
      "Node.js & Express",
      "Python (predictive model)",
      "React dashboard",
      "IoT data pipeline",
    ],
    blogUrl:
      "https://blog.cosognepal.org/real-time-urban-air-quality-alarm-for-nepal",
    presentationVideoId: "gpGR7ulnQVU",
    mentor: { name: "Prashant Bhatta", role: "Mentor", photo: prashantBhattaPhoto },
    coMentor: { name: "Pradeep Bhatta", role: "Co-Mentor", photo: "" },
    links: [],
  },
  {
    slug: "nepali-eco-chatbot",
    emoji: "💬",
    name: "Nepali Eco-Chatbot",
    hook: "Climate answers on WhatsApp — in Nepali and English",
    about:
      "To close the language gap in conservation education, the team built a WhatsApp assistant backed by a retrieval pipeline over curated Nepali environmental sources (IUCN, ICIMOD, DNPWC, WWF Nepal). Users get localized climate and AQI-style answers in Nepali; curated sources are at data.nepaliecochat.bot and the assistant is live at nepaliecochat.bot.",
    problem:
      "Most ecological knowledge in Nepal is in English or buried in government documents, while WhatsApp is how many communities already communicate — especially in Nepali.",
    techStack: [
      "WhatsApp Cloud API",
      "Cloudflare Workers",
      "Hono",
      "RAG pipeline",
      "Turso (SQLite) & Drizzle ORM",
      "Hugging Face embeddings",
      "HTML/CSS/JS",
      "GitHub Actions",
    ],
    blogUrl:
      "https://blog.cosognepal.org/increasing-environmental-literacy-through-whatsapp",
    presentationVideoId: "nObbEKqQ8Z0",
    mentor: { name: "Saroj Regmi", role: "Mentor", photo: sarojRegmiPhoto },
    coMentor: { name: "Shrijan Poudel", role: "Co-Mentor", photo: "" },
    links: [
      { label: "Try the chatbot", url: "https://www.nepaliecochat.bot" },
      { label: "Project data", url: "https://data.nepaliecochat.bot" },
    ],
  },
  {
    slug: "plant-disease-detector",
    emoji: "🌿",
    name: "Plant-Disease Detector",
    hook: "Three ML paths to healthier crops — env risk, leaf images, and spectra",
    about:
      "Rather than claiming a field-ready diagnosis app, the team built guided learning around three honest approaches: environmental conditions for disease risk, leaf-image classifiers, and visible/near-infrared spectral patterns. Fellows worked through incomplete notebooks, debated who the product is for, and focused on whether results can be trusted — with classroom datasets, not Nepal-wide field validation yet.",
    problem:
      "Roughly six in ten Nepali households depend on agriculture, yet crop disease still wipes out harvests and pushes farmers toward heavier pesticide use when they cannot identify problems early.",
    techStack: [
      "Python",
      "Jupyter notebooks",
      "Environmental sensor datasets",
      "Image classification (ML)",
      "Spectral / NIR analysis",
      "PlantVillage-style leaf data",
    ],
    blogUrl:
      "https://blog.cosognepal.org/what-plant-disease-detection-taught-us-about-building-for-nepal",
    presentationVideoId: "snxs4vD24x0",
    mentor: {
      name: "Bhishma Pd. Bhandari",
      role: "Mentor",
      photo: bhishmaBhandariPhoto,
    },
    coMentor: { name: "Satakshee Ghimire", role: "Co-Mentor", photo: "" },
    links: [],
  },
  {
    slug: "forest-fire-detection",
    emoji: "🌲",
    name: "Forest-Fire Detection",
    hook: "From satellite hotspots to a live fire map of Nepal",
    about:
      "After researching Nepal’s peak fire season and NASA FIRMS documentation, the team narrowed from fire-risk prediction to a visual prototype: MODIS/VIIRS active-fire detections on an interactive map with a heatmap, user-drawn focus areas, and a demo email-alert workflow. It is a proof of concept — not ground-truthed early warning — but a practical bridge between satellite data and something communities can interpret.",
    problem:
      "In early April 2024 alone, ICIMOD recorded twice as many forest fires as all of March. Ground observers cannot cover Nepal’s varied forests continuously; satellite thermal anomalies help, but each detection still needs careful interpretation on the ground.",
    techStack: [
      "Python",
      "NASA FIRMS API",
      "Firefly.js",
      "Interactive maps & heatmap",
      "Email alert workflow",
      "GitHub",
    ],
    blogUrl:
      "https://blog.cosognepal.org/from-temperature-readings-to-a-forest-fire-map-our-fourteen-week-journey",
    presentationVideoId: "gySkYHgeKtY",
    mentor: { name: "Kailash Pantha", role: "Mentor", photo: kailashPanthaPhoto },
    coMentor: { name: "Roshan Acharya", role: "Co-Mentor", photo: "" },
    links: [],
  },
  {
    slug: "endangered-species-tracker",
    emoji: "🦅",
    name: "Endangered-Species Tracker",
    hook: "IUCN-grounded species data, maps, and reporting in one app",
    about:
      "Fellows compiled endangered-species records from the IUCN Red List (with DNPWC and Wikipedia for context), stored them in Google Sheets, and shipped prototypes that search species, show conservation status and habitat, plot sightings on a Nepal map, let users report poaching, and connect to experts. Streamlit apps and a Next.js full-stack version explored the same problem with different skill levels on the team.",
    problem:
      "Many threatened mammals and birds beyond tigers and rhinos lack accessible, location-aware data in Nepal. Conservation decisions and public awareness both suffer when information sits in scattered PDFs and spreadsheets.",
    techStack: [
      "Python & Streamlit",
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Leaflet / Folium maps",
      "Google Sheets",
      "Gemini AI (ID & chatbot)",
      "Vercel",
    ],
    blogUrl: "https://blog.cosognepal.org/endangered-species-tracker",
    presentationVideoId: "NKnLqmtY47w",
    mentor: { name: "Samiksha Khadka", role: "Mentor", photo: samikshaKhadkaPhoto },
    coMentor: { name: "Raushan Pandit", role: "Co-Mentor", photo: "" },
    links: [],
  },
];

export function getProjectBySlug(slug: string): SummerProject | undefined {
  return summerProjects.find((project) => project.slug === slug);
}