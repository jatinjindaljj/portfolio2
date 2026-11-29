import { readdirSync } from "node:fs";
import path from "node:path";
import captions from "../../public/design-gallery/captions.json";

const galleryDirectory = path.join(process.cwd(), "public", "design-gallery");
const imageExtensions = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"]);
const videoExtensions = new Set([".m4v", ".mov", ".mp4", ".webm"]);
const accents = ["#8bdcc8", "#96a9ff", "#f6b071", "#d4a0f7", "#b9e88f", "#f58fa2"];
const surfaces = ["#112d2a", "#172042", "#402318", "#302044", "#24351b", "#3c1c28"];
// Both layouts use the numbered previews. Mobile also layers in the alternate versions.
const collageOrder = ["1.png", "2.png", "2 copy.png", "5.png", "4 copy.png", "4.png", "3 copy.png", "3.png"];

export function getGalleryThumbnails() {
  const availableFiles = new Set(
    readdirSync(path.join(galleryDirectory, "low"), { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name),
  );

  return collageOrder
    .filter((filename) => availableFiles.has(filename))
    .map((filename) => ({
      id: filename,
      src: `/design-gallery/low/${encodeURIComponent(filename)}`,
    }));
}

function getMedia(directoryName) {
  const directory = path.join(galleryDirectory, directoryName);
  return readdirSync(directory)
    .map((filename) => {
      const extension = path.extname(filename).toLowerCase();
      const stem = path.basename(filename, extension);
      const id = Number(stem);
      const type = imageExtensions.has(extension) ? "image" : videoExtensions.has(extension) ? "video" : null;
      return /^[1-9]\d*$/.test(stem) && Number.isSafeInteger(id) && type
        ? { id, type, src: `/design-gallery/${directoryName}/${encodeURIComponent(filename)}` }
        : null;
    })
    .filter(Boolean);
}

export function getGalleryItems() {
  const lowMedia = getMedia("low");
  const lowById = new Map(lowMedia.map((media) => [media.id, media]));
  const ids = [...lowById.keys()].sort((a, b) => a - b);

  if (ids.length) {
    return ids.map((id, index) => {
      const low = lowById.get(id);
      const metadata = captions[String(id)];
      const backgroundColor = typeof metadata?.backgroundColor === "string" && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(metadata.backgroundColor)
        ? metadata.backgroundColor
        : null;

      return {
        id,
        title: `Design ${String(id).padStart(2, "0")}`,
        src: low.src,
        type: low.type,
        videoSrc: typeof metadata?.videoSrc === "string" ? metadata.videoSrc.trim() || null : null,
        subtext: typeof metadata === "string" ? metadata : metadata?.subtext || "",
        backgroundColor: low.type === "image" ? backgroundColor : null,
        accent: accents[index % accents.length],
        surface: surfaces[index % surfaces.length],
      };
    });
  }

  return Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    title: `Design ${String(index + 1).padStart(2, "0")}`,
    src: null,
    type: "image",
    videoSrc: null,
    subtext: "",
    accent: accents[index % accents.length],
    surface: surfaces[index % surfaces.length],
  }));
}
