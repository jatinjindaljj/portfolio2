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
    folder: "fleetrf",
    title: "FLEETRF’s GCS (Ground control station)",
    theme: "blue",
    cover: {
      kind: "fleetrf",
      aspectRatio: 1805 / 959,
      background: "/projects/fleetrf/fleetrf-background.png",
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
    title: "Karobuy",
    theme: "green",
    cover: {
      kind: "karobuy",
      aspectRatio: 887 / 499,
      background: "/projects/karobuy/KAROBUYBG.svg",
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
    id: "tws",
    folder: "TWS",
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
];

export function getProjectsWithImages() {
  return projects.map((project) => ({
    ...project,
    images: getNumberedImages(project.folder),
  }));
}
