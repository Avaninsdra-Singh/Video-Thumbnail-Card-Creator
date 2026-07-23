# Video Thumbnail Card Creator

**A polished, interactive web demo that turns simple form input into YouTube-style thumbnail cards.** This project is built to showcase modern DOM manipulation, image preview handling, and responsive UI patterns using vanilla JavaScript, HTML, and CSS.

## Why this project stands out

- **Instant visual feedback:** upload a thumbnail and see the preview rendered immediately.
- **Real-world card behavior:** title, channel name, views, upload age, and video duration are displayed just like a video listing.
- **Smart formatting:** large view counts are compacted automatically, and duration values are converted into a clean `MM:SS` or `HH:MM:SS` format.
- **Reusable card creation:** each submission appends a new card, making this a great demo for dynamic DOM generation.

## Key features

- ✅ Live thumbnail preview from file input
- ✅ Automatic duration parsing and formatting
- ✅ Compact view count formatting (e.g. `1.2M`)
- ✅ Upload date converted to `months ago`
- ✅ Multiple cards can be created and displayed without page reload
- ✅ Clean modern card layout with a YouTube-style visual structure

## Project files

- `index.html` — form, preview container, and page structure
- `style.css` — polished UI styling for form, card preview, and thumbnail layout
- `script.js` — core logic for input handling, preview rendering, data formatting, and card generation

## How to use it

1. Open `index.html` in your browser.
2. Enter the video title, channel name, views count, upload date, and duration.
3. Select a thumbnail image from your device.
4. Click `Submit` to render a fully styled card.
5. Submit again to add more cards and build a playlist-style list.

## Technical highlights

- Uses `FileReader` and `URL.createObjectURL()` for fast client-side image rendering.
- Includes robust input handling for both numeric and formatted duration values.
- Demonstrates best practices for DOM updates, event handling, and progressive UI enhancement.
- Great portfolio piece for showing JavaScript interactivity and frontend UI composition.

## Ideal for

- Frontend learners who want a hands-on JavaScript project
- Portfolio demos that highlight DOM API skills
- Anyone looking to build a simple YouTube card generator with clean styling

## Suggested next upgrades

- Add inline validation and error messages
- Save cards to `localStorage` for persistence
- Improve mobile-first responsive layout
- Add drag-and-drop thumbnail upload support

## License

This project is free to use, modify, and share for learning and portfolio development.
