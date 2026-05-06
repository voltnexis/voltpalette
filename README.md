# VoltPalette 🎨

**The Universal Code Color Standard.**

A production-ready syntax highlighting theme inspired by Visual Studio Code Dark+ theme, optimized for web readability and consistency across multiple programming languages.

## 🚀 Features

- **VS Code Dark+ & Light Modern**: Closely matches the world's most popular editor.
- **Prism.js Ready**: Designed as a drop-in replacement for Prism themes.
- **Zero Dependencies**: Pure CSS + Optional vanilla JS.
- **Accessible**: WCAG AA compliant contrast ratios.
- **System Aware**: Auto-switches between light and dark modes.

## 📦 Installation

### CDN
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@voltnexis/voltpalette/dist/palette.css">
<script src="https://cdn.jsdelivr.net/npm/@voltnexis/voltpalette/dist/apply.js" defer></script>
```

### NPM
```bash
npm install @voltnexis/voltpalette
```

## 🛠 Project Structure

```
VoltPalette/
 ├── dist/          # Production-ready bundles
 │    ├── palette.css
 │    ├── apply.js
 ├── src/           # Modular source files
 │    ├── colors.css
 │    ├── tokens.css
 │    ├── dark.css
 │    ├── light.css
 │    ├── apply.js
 ├── package.json
 ├── README.md
```

## 🎨 Color System

| Token | Dark Mode | Light Mode |
| :--- | :--- | :--- |
| Background | `#1e1e1e` | `#ffffff` |
| Keyword | `#569cd6` | `#0000ff` |
| String | `#ce9178` | `#a31515` |
| Function | `#dcdcaa` | `#795e26` |
| Variable | `#9cdcfe` | `#001080` |
| Comment | `#6a9955` | `#008000` |
| Number | `#b5cea8` | `#098658` |

---

Built with 💜 by [VoltNexis](https://voltnexis.com)
