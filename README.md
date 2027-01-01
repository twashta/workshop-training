# Workshop training

**Open the site: https://twashta.github.io/workshop-training/**

Picture guides for our machines. Every page has a search box that finds everything on the site.

| Machine | Folder |
| --- | --- |
| Cutmachine laser | `cutmachine` |
| Bambu Lab A1 with AMS | `bambu-a1` |
| Bambu Studio and MakerWorld | `bambu-studio` |
| Anycubic Photon Mono 4 | `photon-mono-4` |

## Change something

You need a GitHub account that has been added under **Settings**, **Collaborators**.

1. Open the file here on GitHub and press the pencil.
2. Change the words between the quotes. Leave the quotes, commas and brackets as they are.
3. Press **Commit changes** and say in a few words what you changed.

The site and its search update by themselves a few minutes later. Every version is kept under **History**, so nothing is ever lost.

| To change | Edit |
| --- | --- |
| Settings that worked for us | [`OUR-SETTINGS.md`](OUR-SETTINGS.md) |
| Any words, steps, problems, settings or videos | `content.js` in the machine's folder |
| Resin numbers | The `RESINS` list at the top of `photon-mono-4/content.js` |
| The home page | `content.js` at the top level |
| A small picture | `assets/pics.js` |
| Other words that people search with | The `SAME` list in `assets/search.js` |

One picture card in `content.js` looks like this:

```js
{ pic: 'warp', t: 'Corners lift off the plate', do: ['Wash the plate.', 'Add a brim.'], find: 'warping curl' },
```

`t` is the title, `s` a short line under it, `do` the numbered actions, `more` extra text in the pop-up, and `find` extra search words that nobody sees. Keep titles under six words.

## Add a machine

1. Copy the folder `photon-mono-4`, rename the copy and replace its words.
2. Add one line to the `COURSES` list at the top of `assets/app.js`. The top bar, the home page and the search update themselves.

## Use it without the internet

Press the green **Code** button, then **Download ZIP**. Unzip it and open `index.html`. Only the YouTube videos, the lettering and our settings list need the internet.

## Rules for this repository

- **Anyone can see this repository and the site.** Add nothing that you would not show a stranger: no customer names, prices, phone numbers or photos of customer work.
- Never add installers, passwords, supplier user codes or customer files.
- Write in your own words, and link to manuals instead of copying their text or pictures.
- Use only voices, music and pictures whose licence allows public use. The voice in the Cutmachine video is Kokoro, which is free to use (Apache 2.0). The voices built into a Mac are for personal use only.
- When you check a fact, update the date under **Sources and limits**.

## How far to trust it

The pages were written on 1 January 2027 from the makers' manuals and the sources listed at the end of each page. They were not tried on our own machines yet. If the machine says something else, follow the machine, then correct the page.
