# svg-favicons — Emoji Favicon Picker

A minimal web utility that lets you pick any emoji, preview it live as your browser tab icon, and copy the inline SVG `<link>` snippet.

Live demo: [raul.viigipuu.ee/apps/svg-favicons](https://raul.viigipuu.ee/apps/svg-favicons/)

## Features

- Live browser tab icon and preview card
- Category tabs for fast browsing (supports flags, ZWJ sequences, and any pasted emoji)
- Clean, XML-escaped `<link rel="icon" type="image/svg+xml" ...>` snippet
- One-click copy to clipboard with fallback
- Zero dependencies — plain HTML, CSS, and JavaScript

## Usage

Open `public/index.html` in a browser.

## Deployment

Before uploading a release, update local CSS and JavaScript URLs with a
new cache-busting version and regenerate `upload_map.json`:

```sh
jbang update.java
deploy_ftp
```

## License

MIT License — see [LICENSE](LICENSE) for details.
