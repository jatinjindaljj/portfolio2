# Project assets

Keep each project's images and videos in its own folder, such as `fleetrf/`, `karobuy/`, or `TWS/`.

Each project renders its animated `cover`, its two text `panels`, one optional `video`, and then its numbered images. Add images named `1.png`, `2.jpg`, `3.webp`, and so on to the project's folder. The image array is discovered automatically and sorted by number. PNG, JPG, JPEG, WebP, AVIF, GIF, and SVG are supported; other files in the folder are ignored.

Numbered PNG cards use each image's actual aspect ratio, so portrait images get narrow, tall cards. Other formats remain fully visible without cropping.

To show a video, set the project's `video` in `components/Projects/projectData.js`:

```js
video: {
  src: "/projects/fleetrf/demo.mp4",
  poster: "/projects/fleetrf/demo-poster.jpg",
  alt: "FleetRF demo",
},
```

Leave `video: null` to skip it. `poster` and `alt` are optional. Rebuild the static site after adding files so the numbered image array is refreshed.

Use `cover: { kind: "image", src: "/projects/my-project/cover.jpg", alt: "..." }` for a new project with a single image. It gets the same on-screen entrance animation. FleetRF and Karobuy keep their existing animated screen compositions.
