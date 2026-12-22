# Minecraft UI

An implementation of accessible HTML and responsive CSS.

---

## Screenshots

![](doc/minecraft_ui_home_page_screenshot.png)

![](doc/minecraft_ui_about_page_screenshot.png)

---

## Links

[Demo](https://minecraft-ui-one.vercel.app/) · [GitHub](https://www.github.com/C-Local) · [LinkedIn](https://www.linkedin.com/in/christian-lanier/) · [Red Bull](https://www.redbull.com/us-en/history-of-minecraft)

---

## Vision

Minecraft is an interesting aesthetic to use for a practice website. I made this to test and grow my abilities in HTML and CSS, focusing on functionality and presentability through all sizes reasonably expected on device screens (phones, tablets, laptops, desktops, TVs, etc.), along with accessibility.

---

## Features

- **Article selection** with four articles to choose from on the home menu
- **About reader** providing easy overview of the Minecraft game history (full credit to Red Bull for the writing used to provide text in the About page - original article: https://www.redbull.com/us-en/history-of-minecraft)

## Tech stack

| Area      | Choice       |
| --------- | ------------ |
| Framework | None         |
| Language  | HTML and CSS |
| Styling   | CSS          |
| Fonts     | Arial        |

## Getting started

This project requires a hosting service or something like the "Live Server" extension available in the VS Code store.

## Project structure

```
minecraft-ui/
├── articles/
│   ├── Cow/
│   │   ├── cow.css
│   │   └── index.html
│   ├── Creeper/
│   │   ├── creeper.css
│   │   └── index.html
│   ├── Moolip/
│   │   ├── index.html
│   │   └── moolip.css
│   └── Mooshroom/
│       ├── index.html
│       └── mooshroom.css
├── assets/
│   ├── cow_300x366_px.webp
│   ├── creeper_256x523_px.webp
│   ├── creeper_icon_80x80_px.webp
│   ├── dirt_and_grass_blocks_background_[1280x...]
│   ├── enderman_icon_236x236_px.webp
│   ├── Minecraft_logo.svg
│   ├── moolip_300x400_px.webp
│   ├── mooshroom_300x394_px.webp
│   ├── spruce_blocks_background_1672x941_px.png
│   ├── stone_blocks_background_800x600_px.png
│   ├── stone_blocks_background_1448x1086_px.png
│   └── wool_blocks_background_1672x941_px.png
├── doc/
│   ├── minecraft_ui_about_page_screenshot.png
│   └── minecraft_ui_home_page_screenshot.png
├── about.css      # Styles specific to the About page
├── about.html     # About page
├── article.css    # Styles shared by all article pages
├── global.css     # Styles shared by the whole site
├── home.css       # Styles specific to the Home page
└── index.html     # Home page
```

## How it works

The site is built with plain HTML and CSS. Styles are layered from general to specific, so shared rules are written once and reused.

### HTML

- `index.html` is the Home page and `about.html` is the About page.
- Each mob has its own folder in `articles/`, containing an `index.html` page and a matching stylesheet.
- The header and footer markup is included directly in every page, so a change to either must be made in each HTML file.
- Pages are written with accessibility best practices in mind.

### CSS

There are three levels of styles:

1. **Site-wide:** `global.css` holds the styles every page shares.
2. **Article-wide:** `article.css` holds the styles the article pages share.
3. **Page-specific:** `home.css`, `about.css`, and each mob's stylesheet hold the rules unique to one page.

Each HTML page links to its own stylesheet, which imports the shared styles it needs:

```
index.html                ->  home.css   ->  global.css
about.html                ->  about.css  ->  global.css
articles/Cow/index.html   ->  cow.css    ->  article.css  ->  global.css
```

The Creeper, Moolip, and Mooshroom pages follow the same pattern as Cow.

Because the imports load first, a page's own rules override shared rules of equal specificity.

### Adding an article

1. Create a folder in `articles/` with an `index.html` and a stylesheet named after the mob.
2. Copy the header and footer from an existing article page.
3. Import the shared styles at the top of the new stylesheet.
4. Add the mob's image to `assets/`.

## Roadmap

- Build the Nether dark mode version of all pages by adding JS
