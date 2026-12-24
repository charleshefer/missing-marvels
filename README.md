# The Bureau of Missing Marvels

A reading adventure for the web, made to be played on an iPad. Ondine Farthing steals the world's treasures and leaves very well-written notes. The reader joins the Bureau, opens a case, and gets to the next city by working out what a text really says.

Every question has two parts: choose an answer, then tap the sentence that proves it. There is no countdown and no penalty for reading slowly. A wrong city sends the reader back to the text with a hint.

All names, characters and texts are original.

## Playing on an iPad

Open the site in Safari, tap Share, then Add to Home Screen, and play from that icon. It works without internet after the first visit. The browser and the Home Screen icon keep separate progress.

Progress stays on the device. Nothing is sent anywhere, and there are no accounts. The Grown-ups section has the progress report, a list of skills to repeat, and a way to save a copy and bring it back.

## What it teaches

Eight reading skills from the Reading strand of *The New Zealand Curriculum: English, Years 0–10* (November 2026). The official wording and page numbers are in `curriculum/reading-skills.json`. Each skill has a Year 5 to 6 level and a Year 7 level. Case questions are practice. A level goes up only after a three-question test with at least two right.

Tapping answers can show that a reader found the right evidence. It cannot judge an explanation in the reader's own words, so it does not replace a teacher's judgement.

## Changing it

There is no framework and nothing to install. Node is needed only for the two tools.

| Folder | What is in it |
| --- | --- |
| `content/` | The opening check, the training and its tests, one file for each case, and the story |
| `app/` | The screens, drawings, saved game and report |
| `shared/` | Fonts, icons and colours |
| `curriculum/` | The official wording behind each skill |

After any change, run:

```
node tools/check.mjs
node tools/build.mjs
```

The first checks that every question has a right answer, evidence that exists in its text, and a skill. The second updates the offline file list, so that devices pick up the new version.

To try it on a computer, run `python3 -m http.server` in this folder and open the address it prints.

To add a case, copy the shape of `content/case2.js`, load the new file in `index.html`, and add its cities to `PLACES` in `app/art.js`. Saved games must keep working, so never change the id or the number of steps in a case that has been published.

## Credits

The map outlines are from [Natural Earth](https://www.naturalearthdata.com/), which is in the public domain. The fonts are under the SIL Open Font License; the licences are in `shared/`.
