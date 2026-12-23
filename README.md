# The Pensieve Project
<div align='center'>
    <a href="https://the-pensieve.netlify.app" target='_blank' rel="noopener noreferrer"> <img src="assets/img/pensieve.jpeg" width='800'></img></a>
</div>
<br>
Welcome to The Pensieve Project! This magical initiative transports you back to the nostalgic world of Hogwarts, capturing, storing, and reliving the most enchanting moments of your journey through the wizarding world. Just as the Pensieve allows wizards and witches to revisit their memories, this project empowers you to explore and relive your favorite moments from the Hogwarts universe.

## Features

- **Platform 9¾**: The landing page that announces the upcoming admission season, building anticipation for the magical journey ahead.
- **Restricted Section**: The library page where you can explore a curated list of books, games, and movies with preview clips available on hover.
- **Order of Merlin**: A hall of fame showcasing the top four performers of each house, celebrating their achievements and contributions.
- **Send an Owl**: A contact page to reach out to the "ministry" (developer) for any inquiries or assistance.

## Running locally

The site is plain HTML, CSS and JavaScript modules, with no framework and no build step. With [Node.js](https://nodejs.org) installed:

```bash
npm run dev        # serves the site at http://localhost:5173
```

### How it loads

- The starry background and a tiny blurred version of each page's hero image are inlined in the page, so they appear at once.
- The full hero image is preloaded first and fades in over the placeholder; everything else (covers, posters, videos, decorative fonts) loads lazily as you scroll.
- Film previews download only when you hover over (or tap) a film.
- Pages switch with a cross-fade (View Transitions) and are prefetched when you hover a link.

### Images and video

Originals live in `raw-assets/` and are not loaded by the site. `npm run optimize` (needs [ffmpeg](https://ffmpeg.org) on your PATH) turns them into the WebP images, short preview clips and placeholders in `assets/`. Run it again after adding or replacing an original, then commit the files it writes. The decorative fonts are converted to WOFF2 with Python's fontTools (`pip install fonttools brotli`, or set `PYTHON` to a Python that has them); without it the existing WOFF2 files are left alone.

### Send an Owl form

Letters are delivered by [Web3Forms](https://web3forms.com) (the free plan allows 250 a month). Enter the email address that should receive the letters at web3forms.com to get an access key, then replace `YOUR_ACCESS_KEY` in the `access_key` field of `send-an-owl.html` with it. The key is meant to be public, so it is fine in the page. Until then, the form shows a message saying the owlery is not set up. The page sends the letter in the background and then opens the owl-sent page.

### Character and book pages

The Order of Merlin portraits (`characters/*.html`) and the spell pages for each book (`books/*.html`) are generated from `data/characters.mjs` and `data/books.mjs`. `npm run pages` writes those pages and refreshes the house sections in `order-of-merlin.html` and the book grids in `restricted-section.html`. To change a character card, edit its entry in `data/characters.mjs` (for example `card.cover`), then run `npm run optimize && npm run pages`.

The Order of Merlin card covers for all four houses are made from those portraits by `npm run covers` (`scripts/make-covers.mjs`): sepia with the house colour, the common room behind and a handwritten tagline, so every house matches. It writes masters to `raw-assets/covers/`; then run `npm run optimize && npm run pages`. Taglines and crops are set at the top of the script. It needs ffmpeg and the Segoe Script font that comes with Windows (or set `COVER_FONT` to another script font).

The Sorting Hat (`sorting-hat.html`) runs four ceremonies: house, wand, Patronus and familiar. Each ceremony has a bank of 100 questions; a run draws 8 (5 for the familiar) at random, skipping any the tab has already seen that session, and the wand bank is drawn in groups so every run sets the core, length and flexibility. Each ceremony can be started 3 times a day: `api/attempt.js`, a Vercel function, counts tries per IP address in its memory (so counts can reset early when Vercel recycles it), and the page keeps its own count in the browser too. `npm run dev` runs that function locally. The questions, the points each answer carries and the lore shown on the page all live in `js/sorting-data.js`. An answer gives points to every house, animal or trait it genuinely fits, as many as that is: 3 for a defining fit, 2 for a clear one, 1 for a minor link. Points are never added just to even things out. Instead `js/sorting-score.js` weights each key by how many points its bank offers, so a house with fewer points on offer is not sorted less often, and treats scores within half a point as a tie, which the latest answers settle. It picks a house or familiar by highest score and a Patronus and wand wood by the closest trait profile; the wand core, length and flexibility come from their own questions. `js/sorting.js` runs the page and keeps results in the visitor's browser. Each ceremony plays as a full-screen scene drawn on a canvas, loaded when it is first opened: the Great Hall for the house (`js/great-hall.js`), a wandmaker's shop for the wand (`js/wand-shop.js`), a walk into the Forbidden Forest for the Patronus (`js/forest.js`) and the Owlery for the familiar (`js/owlery.js`). `js/experience.js` is the shell they share: narration, questions, the result and the finale gestures. Each scene has its own music, composed live in the browser by `js/sorting-music.js`, so there is no audio file. Results are kept in the visitor's browser and gathered into the Wizarding Profile card; its Share and Save image buttons draw a 1080×1350 picture of the card on demand (`js/profile-share.js`). The crests are cut from `raw-assets/img/Houses.png` by `npm run optimize`.

The portraits and common-room images in `raw-assets/web/` came from the Harry Potter Fandom wiki via `npm run fetch-images`. `raw-assets/web/sources.json` lists where each one came from. They are promotional film stills and are not covered by this project's licence.

```
index.html (home), restricted-section.html, order-of-merlin.html, sorting-hat.html, send-an-owl.html, owl-sent.html
characters/ one generated page per Order of Merlin character
books/     one generated spell page per book
data/      characters.mjs and books.mjs, the source for those pages
css/       shared styles (base.css) and one file per page
js/        main.js on every page, plus one module per page
assets/    optimized images, video, fonts, favicons (served)
raw-assets/ original images, video and fonts (not served)
scripts/   optimize-assets.mjs, build-pages.mjs, fetch-web-images.mjs, make-covers.mjs, serve.mjs
```

## Contributing

Contributions are welcome to enhance The Pensieve Project! To contribute, please follow these steps:

1. **Star the Repository**

2. **Fork the Repository**:
    Click on the 'Fork' button on the top right corner of this page to create a copy of the repository on your account.

3. **Clone the Forked Repository**:
    ```bash
    https://github.com/iABn0rma1/The.Pensieve-Project.git
    ```

4. **Create a Branch**:
    ```bash
    git checkout -b feature-branch
    ```

5. **Make Your Changes**:
    Make necessary changes and commit them with a descriptive message.

6. **Push to the Branch**:
    ```bash
    git push origin feature-branch
    ```

7. **Create a Pull Request**:
    Go to the original repository and create a pull request from your forked repository.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
