import { closeSync, openSync, readdirSync, readSync } from "node:fs";
import path from "node:path";

const numberedImagePattern = /^([1-9]\d*)\.(avif|gif|jpe?g|png|svg|webp)$/i;
const pngSignature = Buffer.from("89504e470d0a1a0a", "hex");

function getPngDimensions(directory, filename) {
  if (!filename.toLowerCase().endsWith(".png")) return null;

  const header = Buffer.alloc(24);
  const file = openSync(path.join(directory, filename), "r");
  try {
    if (readSync(file, header, 0, header.length, 0) !== header.length) return null;
  } finally {
    closeSync(file);
  }

  if (!header.subarray(0, 8).equals(pngSignature)) return null;
  const width = header.readUInt32BE(16);
  const height = header.readUInt32BE(20);
  return width && height ? { width, height } : null;
}

function getNumberedImages(folder) {
  const directory = path.join(process.cwd(), "public", "projects", folder);

  try {
    return readdirSync(directory)
      .filter((filename) => numberedImagePattern.test(filename))
      .sort((first, second) => Number.parseInt(first, 10) - Number.parseInt(second, 10))
      .map((filename) => ({ filename, dimensions: getPngDimensions(directory, filename) }));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export const projects = [
  {
    id: "fleetrf",
    description: "Designing a seamless mission planning experience for drone operations.",
    folder: "fleetrf",
    comingSoon: true,
    displayTitle: "FLEETRF’s GCS Mission creation Flow",
    caseStudy: {
      summary: "A mission creation flow for a ground control station, shown across desktop and mobile screens.",
      details: [
        { label: "Focus", text: "Make map based mission planning easier to follow." },
        { label: "Design", text: "Bring mission choices, drawing tools, and field controls into one flow." },
      ],
    },
    title: "FLEETRF’s GCS (Ground control station)",
    theme: "blue",
    cover: {
      kind: "fleetrf",
      aspectRatio: 1805 / 959,
      background: "/projects/karobuy/KAROBUYBG.svg",
      monitor: "/projects/fleetrf/fleetrf-center-monitor.svg",
      leftPhone: "/projects/fleetrf/fleetrf-left-mobile.svg",
      rightPhone: "/projects/fleetrf/fleetrf-right-mobile.svg",
    },
    panels: [
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
      { heading: "Result", items: ["20% Increase", "2cr Worth"] },
    ],
    video: null,
  },
  {
    id: "karobuy",
    folder: "karobuy",
    hidden: true,
    displayTitle: "Designing the Karobuy seller side MVP app",
    caseStudy: {
      summary: "A cart and checkout experience for Karobuy’s mobile shopping flow.",
      details: [
        { label: "Focus", text: "Keep selected products, quantities, and totals easy to review." },
        { label: "Design", text: "Connect the cart, order summary, and payment step clearly." },
      ],
    },
    title: "Karobuy",
    theme: "green",
    cover: {
      kind: "karobuy",
      aspectRatio: 887 / 499,
      background: "/projects/fleetrf/fleetrf-background.png",
      topScreen: "/projects/karobuy/TOP_SCREEN.svg",
      bottomScreen: "/projects/karobuy/BOTTOM_SCREEN.svg",
    },
    panels: [
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
    ],
    video: null,
  },
  {
    id: "fastinvoice",
    description: "A simple, trusted, and conversion-focused onboarding experience from the ground up.",
    folder: "FASTINVOICE",
    title: "Fastinvoice",
    displayTitle: "Designing the onboarding flow for an early stage startup.",
    caseStudyUrl: "https://quill-grip-eea.notion.site/Designing-the-onboarding-flow-for-an-early-stage-startup-7223cf3b22b84f4eb710ccdd37564b1d?source=copy_link",
    cover: {
      kind: "fastinvoice",
      aspectRatio: 1805 / 959,
      background: "/projects/FASTINVOICE/background/karobuy-background.png",
      leftImage: "/projects/FASTINVOICE/Left%20Image.svg",
      rightTop: "/projects/FASTINVOICE/Right_top.svg",
      rightBottom: "/projects/FASTINVOICE/right_bottom.svg",
    },
    panels: [],
    video: null,
  },
  {
    id: "tws",
    description: "Real-time, reliable, and easy-to-understand device status for better, faster decisions.",
    folder: "TWS",
    displayTitle: "Showing the accurate status of an electronic device to make critical decisions faster.",
    caseStudyUrl: "https://quill-grip-eea.notion.site/Showing-the-accurate-status-of-an-electronic-device-to-make-critical-decisions-faster-df613a41f49d4710b079945e462471ab?source=copy_link",
    caseStudy: {
      summary: "An IoT display concept that pairs device setup with a mobile monitoring view.",
      details: [
        { label: "Focus", text: "Make destination setup and live readings quick to scan." },
        { label: "Design", text: "Use a clear setup card alongside the detailed device dashboard." },
      ],
    },
    title: "TWS",
    theme: "maroon",
    cover: {
      kind: "tws",
      aspectRatio: 887 / 600,
      leftTop: "/projects/TWS/Lefttop.svg",
      leftMiddle: "/projects/TWS/Leftmiddle.svg",
      leftBottom: "/projects/TWS/Leftbottom.svg",
      rightMobile: "/projects/TWS/RightMobile.optimized.svg",
    },
    panels: [
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
      {
        heading: "Case Studies",
        items: [
          "Designing order acceptence app for Indian kirana shopkeeper",
          "Designing the Karobuy seller side MVP app",
        ],
      },
    ],
    video: null,
  },
  {
    id: "humana",
    description: "A cleaner, more focused experience that helps users understand, act, and get things done effortlessly.",
    folder: "Humana",
    title: "Humana",
    displayTitle: "Redesigning to increase Clarity and Simplicty",
    caseStudyUrl: "https://quill-grip-eea.notion.site/Redesigning-to-increase-Clarity-and-Simplicty-1642dcc920714915aa1767c43930fe1c?source=copy_link",
    cover: {
      kind: "humana",
      aspectRatio: 887 / 600,
      mainFrame: "/projects/Humana/MainFrame.svg",
      leftTop: "/projects/Humana/Lefttop.svg",
      leftBottom: "/projects/Humana/Leftbottom.svg",
      rightImage: "/projects/Humana/RightImage.svg",
      floatingMenu: "/projects/Humana/FloatingMenu.svg",
    },
    panels: [],
    video: null,
  },
];

export function getProjectsWithImages() {
  return projects.map((project) => ({
    ...project,
    images: getNumberedImages(project.folder),
  }));
}
