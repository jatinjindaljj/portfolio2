import { readdirSync } from "node:fs";
import path from "node:path";

const imageExtensions = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"]);

// Discover numbered variations on the server so adding 1.1, 1.2, etc. needs no JSON changes.
export function getProjectImages(projects, publicDirectory = path.join(process.cwd(), "public")) {
  return projects.map((project) => ({
    ...project,
    media: project.media.map((item) => {
      if (item.type !== "image" || !item.src.startsWith("/portfolio-projects/")) return item;
      const directory = path.posix.dirname(item.src);
      const stem = path.posix.basename(item.src, path.posix.extname(item.src));
      if (!/^[1-9]\d*$/.test(stem)) return item;

      const variations = readdirSync(path.join(publicDirectory, directory.slice(1)), { withFileTypes: true })
        .filter((entry) => {
          const extension = path.extname(entry.name).toLowerCase();
          const name = entry.name.slice(0, -extension.length);
          return entry.isFile() && imageExtensions.has(extension) &&
            new RegExp(`^${stem}\\.[1-9]\\d*$`).test(name);
        })
        .map((entry) => ({ src: `${directory}/${encodeURIComponent(entry.name)}`, alt: item.alt }))
        .sort((a, b) => a.src.localeCompare(b.src, undefined, { numeric: true }));

      return { ...item, images: variations.length ? [{ src: item.src, alt: item.alt }, ...variations] : item.images };
    }),
  }));
}
