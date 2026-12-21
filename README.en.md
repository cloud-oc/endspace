<div>
    <a href="./README.md"><img src="https://img.shields.io/badge/中文-gray?style=flat-square" alt="Chinese"></a>
    <a href="./README.en.md"><img src="https://img.shields.io/badge/English-373A40?style=flat-square" alt="English"></a>
    <a href="./README.ja.md"><img src="https://img.shields.io/badge/日本語-gray?style=flat-square" alt="Japanese"></a>
</div>

---

# Endspace Theme For NotionNext

[![Awesome Arknights Endfield](https://github.com/palmcivet/awesome-arknights-endfield/blob/main/assets/badge.svg?raw=true)](https://github.com/palmcivet/awesome-arknights-endfield)

> A NotionNext theme inspired by the visual aesthetics of *Arknights: Endfield*.

**Endspace** is a highly stylized NotionNext theme designed to bring a unique futuristic and industrial sci-fi atmosphere to your personal blog. Its UI design pays deep homage to the visual style of the [official *Arknights: Endfield* website](https://endfield.hypergryph.com/).

## ✨ Features

- **Industrial Sci-Fi Design**: Rigorous layout, mono-spaced typography, and tech-inspired decorative elements.
- **Immersive Loading Experience**: Custom loading sequence including system initialization steps and scanning effects.
- **Integrated Media Playback**: Built-in music player component.
- **Responsive Layout**: Deeply optimized for both desktop and mobile reading experiences.

## 🚀 Installation & Usage

The source code for this theme is located in the `theme` branch.

**Interaction sounds** ship with the theme. Keep `themes/endspace/interface.wav` in place and rebuild your site. No files need to be copied to `public`. Click, open, close and menu sounds are enabled by default. Visitors can mute them using the speaker button in the bottom right. To disable them site-wide, set `ENDSPACE_INTERACTION_SOUNDS: false` in the theme’s `config.js`. This leaves the music player unchanged.

1.  **Download Theme**: Please download all files from the `theme` branch of this repository.
2.  **Install**: Place the downloaded files into the `themes` folder of your NotionNext project and rename the folder to `endspace` (so the path should be `themes/endspace`).
3.  **Install Dependencies**: The Endspace theme depends on the `@tabler/icons-react` and `remixicon-react` icon libraries. Make sure to include the following dependencies in your `package.json` at the root of your NotionNext project:
   ```json
   "@tabler/icons-react": "^3.36.1",
   "remixicon-react": "^1.0.0"
   ```
   Then run `npm install` or `yarn install` to install the dependencies.
4.  **Enable**: Modify the NotionNext environment variables or configuration file and set `THEME` to `endspace`.

## 💡 Frequently Asked Questions (Q&A)

### What is NotionNext?

NotionNext is a static blog generator based on the Notion API, allowing users to create and manage blog content directly through a Notion database.

👉 [NotionNext Official Documentation](https://notionnext.tangly1024.com/)

### How to configure the theme?

For information on how to configure and customize your theme, please refer to the official documentation:

👉 [Custom Theme Guide](https://docs.tangly1024.com/article/your-own-theme)

## 💖 Support & Appreciation

If you like Endspace, your support is welcome! Your encouragement is my motivation. (╹▽╹)

- [Afdian](https://afdian.com/a/cloud09)
- [Patreon](https://www.patreon.com/cloud09_official)
