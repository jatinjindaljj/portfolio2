# Design Gallery media

Add each design using the same number in both folders:

- `low/1.png` — small PNG used for gallery tiles and thumbnails.
- `high/1.svg` — full resolution artwork loaded only when the design is opened.

The gallery scans the folders and orders designs by their number. Use matching numeric names in `low` and `high`; numbering can have gaps. PNG is recommended in `low`. SVG is recommended in `high`. If one version is missing, the available version is used for both preview and full view. Supported image formats: AVIF, GIF, JPEG, PNG, SVG, WebP. Videos can be added to either folder (MP4 or WebM recommended).

When the full image is loading, the viewer shows a skeleton until the browser finishes loading it. Only the selected design's full image is requested.

Edit `captions.json` to add subtext for each number:

```json
{
  "1": {
    "subtext": "A short note about the first design."
  },
  "2": {
    "subtext": "A short note about the second design."
  }
}
```

Subtext is read by assistive technology in the fullscreen viewer. New media and caption changes are included when the site is rebuilt. If the development server is already running, restart it after adding files.

Each image has a top-right play button in the gallery and fullscreen viewer. To enable it, add a `videoSrc` to that design's entry in `captions.json`:

```json
{
  "1": {
    "subtext": "A short note about the first design.",
    "videoSrc": "/design-gallery/videos/1.mp4"
  }
}
```

Use a local public path or a direct HTTPS video file URL (MP4 or WebM recommended). Video hosting page links require a separate embed integration. Buttons stay disabled until a video source is supplied. Clicking play opens the video with playback controls; View image returns to the artwork. Closing the viewer or selecting another design stops the video.

