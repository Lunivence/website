# lunivence.com

The Lunivence studio page. Plain HTML, CSS and JavaScript with no build step: open `index.html` in a browser.

- `projects.js`: the covers on the front page, with their English and Chinese text. Covers are 900 × 1125 pictures in `img/`.
- `follow.js`: the email form address and the list of places to follow.
- `index.html` holds the rest of the English text, `main.js` the Chinese.
- `feed.xml`: the RSS feed. Add an `<item>` at the top for each release.
- `img/share.jpg`: the picture shown when the link is shared.

After changing a script or the styles, raise the `?v=` number in `index.html` so browsers fetch the new file.

`fonts/xiaowei.woff2` holds only the Chinese characters used in headings. A heading with a new character falls back to the visitor's own font until the file is rebuilt.

Fonts: ZCOOL XiaoWei and Figtree, SIL Open Font License (`LICENSES.txt`).
