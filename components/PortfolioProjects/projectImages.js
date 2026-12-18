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
      const baseName = path.posix.basename(item.src);
      const baseExtension = path.posix.extname(baseName);
      const stem = path.posix.basename(baseName, baseExtension);
      if (!/^[1-9]\d*$/.test(stem)) return item;

      const numberedVariation = new RegExp(`^${stem}\\.[1-9]\\d*$`);
      const companionExtension = { ".png": ".gif", ".gif": ".png" }[baseExtension.toLowerCase()];
      const variations = readdirSync(path.join(publicDirectory, directory.slice(1)), { withFileTypes: true })
        .filter((entry) => {
          const extension = path.extname(entry.name).toLowerCase();
          const name = entry.name.slice(0, -extension.length);
          return entry.isFile() && imageExtensions.has(extension) &&
            (numberedVariation.test(name) || (name === stem && extension === companionExtension));
        })
        .map((entry) => entry.name);
      if (!variations.length) return item;

      const images = [baseName, ...variations].sort((a, b) => {
        const extA = path.extname(a);
        const extB = path.extname(b);
        const byNumber = path.basename(a, extA).localeCompare(path.basename(b, extB), undefined, { numeric: true });
        const byGif = Number(extA.toLowerCase() === ".gif") - Number(extB.toLowerCase() === ".gif");
        return byNumber || byGif || a.localeCompare(b);
      }).map((name) => ({ src: `${directory}/${encodeURIComponent(name)}`, alt: item.alt }));

      return { ...item, images };
    }),
  }));
}
