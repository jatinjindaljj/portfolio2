# Design Gallery projects

Each project has its own folder in `public/portfolio-projects/`, containing its `project.json` and any image or uploaded video files. Current folders: `fleetrf-gcs/` and `tws/`.

Keep the base image listed in `project.json` and put related still images, GIFs, and MP4s in the same project folder. Use the same number as the base image or add a numbered suffix such as `2.1` or `2.2`. The gallery discovers the variants at build time and sorts by number. For the same number, it shows still images first, then GIFs, then MP4s. For example, `2.png`, `2.1.png`, `2.1.gif`, `2.1.mp4`, and `2.2.png` appear in that order.

Base images load as you approach them in the open gallery. Each variation loads when selected, and MP4 slides loop inline without sound. Rebuild the deployed site after adding or renaming files.

Keep accompanying image videos in each project's `videos/` folder, named for the image number. FleetRF's first image uses `fleetrf-gcs/videos/1.mp4`; TWS has its own `tws/videos/` folder ready for uploads. Set `"videoSrc": "/portfolio-projects/fleetrf-gcs/videos/1.mp4"` on the corresponding image item in `project.json`. Every image has a top-right play button, enabled when `videoSrc` is present. Playback replaces that image and shows native video controls; View image returns to the artwork. Closing the gallery stops playback.

To add a project, create another folder there, add its files and `project.json`, then import the JSON in `projectItems.js` and add it to the array. The array controls project order. Each project has an `id`, `title`, `cover`, and a `media` array. The cover must be an image and appears in the closed gallery strip. Inside the popup, media items appear vertically in array order.

```json
{
  "id": "sticker",
  "title": "Sticker",
  "cover": "/portfolio-projects/sticker/cover.jpg",
  "media": [
    {
      "type": "image",
      "src": "/portfolio-projects/sticker/1.jpg",
      "alt": "Sticker project artwork",
      "heading": "The idea behind the design",
      "text": "A short note about this image."
    },
    {
      "type": "video",
      "src": "/portfolio-projects/sticker/demo.mp4",
      "heading": "Interaction demo",
      "text": "A short note about this video."
    },
    {
      "type": "youtube",
      "src": "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
      "heading": "Walkthrough",
      "text": "A short note about this walkthrough."
    }
  ]
}
```

Each item needs a `type`: `image`, `video` for a file placed in `public/portfolio-projects/`, or `youtube` for a YouTube URL. The `src` is the file path or URL. YouTube watch, share, Shorts, live, and embed links are supported. Images should have descriptive `alt` text. Any item can have optional `heading` and `text` fields. The heading appears above the description. Media and text appear side by side on desktop; media appears above the text on mobile.

On mobile, image zoom buttons remain visible and zoomed images can be dragged. Text blocks grow to show the full paragraph without an internal scrollbar.

On desktop, pinch over an image with a trackpad to zoom, or use its minus and plus buttons. Browsers report trackpad pinches as Ctrl+wheel events. Zoom is limited to 100–500%. Drag a zoomed image to pan. Ordinary wheel and two-finger scrolling continue through the projects, including when the pointer is over an image.

## Design rationale content

For structured descriptions, add a `designGoal` string and a `designPrinciples` array to any image or video item. The description appears directly below the item's main `heading`, without an extra heading. Each principle has a `title` (the bold lead sentence) and `text` (the explanation). The bullet list appears under **Design principles**; use optional `designPrinciplesHeading` to change this to **Design goals**. Existing `heading`/`text` entries continue to work.

```json
{
  "designGoal": "What this design helps the user achieve.",
  "designPrinciples": [
    {
      "title": "Make the main action clear.",
      "text": "Explain the design decision and how it supports the goal."
    }
  ]
}
```

FleetRF GCS uses images 1–7. Videos 1–4 accompany their matching images, including the swarm creation component in image 3.
