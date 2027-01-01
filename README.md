# Workshop training

**Open the site: https://twashta.github.io/workshop-training/**

Short courses for our machines. Each one is a web page with pictures you can try, safety rules, settings and fixes.

| Course | Folder | What you can do there |
| --- | --- | --- |
| Cutmachine laser | `cutmachine` | Watch the video, practise on a simulator, look up 81 settings |
| Bambu Lab A1 with AMS | `bambu-a1` | Set up the printer, load filament, fix problems |
| MakerWorld and Bambu Studio | `bambu-studio` | Live slicer, 26-lesson mini course, best tutorials |
| Anycubic Photon Mono 4 | `photon-mono-4` | Resin safety, levelling trainer, resin settings, tool library |

## Use it without the internet

1. Press the green **Code** button, then **Download ZIP**.
2. Unzip it. Do not open it from inside the ZIP.
3. Open `index.html`.

There is nothing to install. Only the YouTube videos and the lettering need the internet.

## Change something

You need a GitHub account that has been added under **Settings**, **Collaborators**.

1. Open the file here on GitHub and press the pencil.
2. Change the words. Leave everything between `<` and `>` as it is.
3. Press **Commit changes** and say in a few words what you changed.

The site updates by itself a few minutes later. Every version is kept under **History**, so nothing is ever lost.

| To change | Edit |
| --- | --- |
| Settings that worked for us | [`OUR-SETTINGS.md`](OUR-SETTINGS.md) |
| Text, steps and fix tables | `index.html` in the course folder |
| Videos | The `videos(` list at the end of that `index.html` |
| Mini course lessons | The `LESSONS` list in `bambu-studio/index.html` |
| Resin settings | The `RESINS` list in `photon-mono-4/photon.js` |
| Cutmachine settings | `cutmachine/data.js` |
| Colours and layout | `assets/site.css` |

## Add a machine

1. Copy the folder `photon-mono-4`, rename the copy and replace its text.
2. Add one line to the `COURSES` list at the top of `assets/site.js`. The top bar and the home page update themselves.
3. If you like, add a drawing to `assets/machines.js`.

## Rules for this repository

- **Anyone can see this repository and the site.** Add nothing that you would not show a stranger: no customer names, prices, phone numbers or photos of customer work.
- Never add installers, passwords, supplier user codes or customer files.
- Write in your own words, and link to manuals instead of copying their text or pictures.
- Use only voices, music and pictures whose licence allows public use. The voice in the Cutmachine video is Kokoro, which is free to use (Apache 2.0). The voices built into a Mac are for personal use only.
- When you check a fact, update the date beside it.

## How far to trust it

The pages were written on 1 January 2027 from the makers' manuals and the sources listed at the end of each page. They were not tried on our own machines yet. If the machine says something else, follow the machine, then correct the page.
