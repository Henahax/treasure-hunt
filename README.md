# Treasure Hunt

## Images in treasure hunts

Put images that belong to a hunt in `static/treasure-hunts/<hunt-id>/`. Reference them from the hunt JSON with a root-relative URL, for example:

```json
"picture": "/treasure-hunts/forterro-buero-muenchen/buero.webp"
```

The same URL format works for image content blocks. Keep the image files in the repository alongside the hunt JSON. External HTTPS image URLs are also supported.

## Project Planning

### Technology Stack

- Svelte
- SvelteKit
- PostgreSQL

### Core Features

- Available treasure hunts
- Load or unlock a hunt via code
- QR code reader
- Share treasure hunts

### Dialogs

- **Start Menu**
- **Treasure Hunt Browser**
- **Treasure Hunt**
  - Description
  - Steps
  - Finished

#### Navigation Flow

```mermaid
flowchart TD
    start[Start menu]
    browser[Treasure hunt browser]

    intro[Treasure hunt description]
    steps[Treasure hunt steps]
    finish[Treasure hunt finished]

    start --> browser
    start -->|enter code| intro
    browser -->|select treasure hunt| intro
    intro -->|start / continue| steps
    steps -->|continue / password / location| steps
    steps -->finish
    finish -->|back| start
```

### Modals

- QR code scanner
- Step menu

## Ideas

- Generate a hunt from a JSON file
- Store Markdown step text in separate files or inside the JSON file
- Step solutions
  - continue
  - password
  - location
  - countdown
