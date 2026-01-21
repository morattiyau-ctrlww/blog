# Developer's Notebook Blog

A single-page blog that reads from markdown files with a developer's notebook aesthetic and typewriter animation.

## Features

- **Typewriter animation** for the title
- **Developer-themed styling** with a notebook appearance
- **Automatic markdown parsing** from files in the `posts/` directory
- **Responsive design** that works on all devices
- **Smooth animations** for post loading

## Getting Started

1. Open `index.html` in your browser
2. Add your own markdown files to the `posts/` directory
3. Update the `postFiles` array in `script.js` to include your new files

## File Structure

```
├── index.html          # Main HTML file
├── styles.css          # Notebook-themed styles
├── script.js           # JavaScript for loading and parsing markdown
├── posts/              # Directory containing markdown files
│   ├── welcome.md
│   ├── javascript-tips.md
│   └── css-tricks.md
└── README.md
```

## Adding New Posts

1. Create a new `.md` file in the `posts/` directory
2. Add the filename to the `postFiles` array in `script.js`
3. Refresh the page to see your new post

## Markdown Support

The blog supports:
- Headers (# ## ###)
- Code blocks (```)
- Inline code (`code`)
- Bold (**text**)
- Italic (*text*)
- Links ([text](url))
- Lists (- or *)
- Blockquotes (>)

## Customization

- Modify colors in `styles.css` by changing the CSS custom properties
- Adjust the typewriter animation speed in the CSS keyframes
- Add more markdown parsing features in the `parseMarkdown()` function