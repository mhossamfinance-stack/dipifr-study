# مذاكرة DipIFR

Arabic study site for the ACCA DipIFR diploma. Plain HTML, CSS and JavaScript. Every push to `main` checks the content, builds `dist/` and updates the site on GitHub Pages.

Independent study material, not affiliated with ACCA.

## One-time setup

1. **GitHub Pages:** make the repository public (free plans need this), then repository Settings, Pages, Source: "GitHub Actions".
2. **Firebase project** (console.firebase.google.com, free Spark plan):
   - Add a web app and copy its config into `standalone/config.js`.
   - Authentication: enable "Email/Password". "Google" is optional: it shows your support email to people who sign in, and needs `GOOGLE_SIGNIN = true` in `standalone/config.js`. Under Settings, Authorized domains, add the site's domain (`<user>.github.io`).
   - Firestore Database: create it in production mode, then paste `standalone/firestore.rules` under Rules and publish.

Until `standalone/config.js` is filled in, the site works without accounts and keeps progress on the device. Progress moves between devices with the code on the account page.

## Phone app and marking

- The built site can be installed on a phone and works offline (`standalone/app.js`, `sw.js`, `manifest.webmanifest`). It fetches the newest version each time it is opened online.
- Marking and translation use the learner's own Claude API key, typed on the account page and kept in that browser only (`standalone/ai.js`). Never commit a key: the build stops if it finds one.
- The same files also run as a claude.ai artifact, where marking uses the viewer's Claude account. Keep both copies in step.

## Files

- `content.js`, `syl1-3.js`: lessons, cards, multiple-choice questions, plan dates
- `write.js`, `mixed.js`, `write2.js`: written questions (append new ones at the end of `write2.js`). `exam.js`, `exam2.js`: mock exams. `exam.js` also lists the official ACCA exams (`SITTINGS`, `OFFICIAL`): links, topics and our practice only, never ACCA's text
- `write3.js`: Arabic walkthroughs of the questions in `write2.js`
- `words.js`: terms and exam phrases. `words2.js`: a plain explanation of each term and the Arabic of each phrase, in the same order
- `zero1.js`, `zero2.js`, `zero3.js`: from-zero explanation of every syllabus item
- `marker.js`: prompts and checks for marking written answers with Claude
- `para.js`, `para2-4.js`: short written cases. `cases.js`, `cases2.js`: case-style multiple choice (append only, at the end of `cases2.js`). `drill.js`: problems with new numbers each time
- `begin.js`, `begin2.js`: first-read walkthroughs. `mixup.js`: easily confused pairs. `road.js`: stages to 100%
- `tr.js`: Arabic terms and translation. `cat.js`: IFRS 18 categories
- `easy.js`: learning to write in four small steps at `#easy`, made from the short written cases
- Sentence bank at `#bank`: model sentences the learner got stuck on, trained with the rules (`BK` in `index.html`). `redoAt` in `coach.js` says when a weak paragraph comes back
- `million.js`: the game at `#play-million` and its questions (append only). A standard opens once it is taught
- `ar.js`: Arabic translation of every question, the short cases, the rules and the journal entries. Add one for each new question: `check.js` fails when it is missing
- `levels.js`: difficulty of every multiple-choice question, one digit per question. `check.js` fails when a new question has none
- `journal.js`: journal entry trainer
- `pdf/`: one-page summary of every standard and `all.pdf`, made from the lesson files. Served at `guide/pdf/`. Make them again when the lessons change
- `report.js`: numbers of the weekly report
- `spots.js`: short cases where the learner names the standards. Append only
- `sums.js`: finished calculations that the learner explains in one sentence, marked like the rules. Append only
- `pdf/questions.pdf`: the printable book of written questions and mock exams. Run `standalone/book/make.sh` after changing them
- `maps.js`: links between the standards, the ready mind maps and the ring picture. `pdf/maps.pdf` is made from it
- `rules.js`: rules to write from memory, with their free marker. Append only
- `plan.js`: the daily plan. It stores no dates: every visit it spreads what is left (lessons, writing days, revision, mock exams) over the days up to the exam, so a missed day moves the rest
- `target.js`: the daily target against what was done, and what is missing in lessons whose turn has passed. One small record a day is saved in `S.set['day-<date>']`; `S.set.ahead` keeps the plan of the last visit, so days the site was not opened still show their target
- `coach.js`: expected score and daily session. `live.js`: touch, keyboard and small effects
- `group.js`, `grouppl.js`: consolidation trainers
- `index.html`: styles and screens
- `standalone/pages.js`: makes `guide/` (one page per standard, three articles) during the build. It also makes `sitemap.xml`. `FIND` in that file turns search engines on or off. `standalone/og.png`: picture shown when the link is shared
- `standalone/`: accounts (`account.src.js`), database rules, phone app, marking key, build

Check content with `node check.js`. Build with `sh standalone/build.sh`.

`standalone/screens.js` opens every page of the built site on a 375px wide phone and tries the main buttons. It runs on every push, and a broken page stops the update of the site. To run it by hand: `npm install --no-save playwright-core` inside `standalone/`, build, then `node standalone/screens.js`.

## Lesson videos

`video.js` holds the scenes (`VID`), the start time of every scene (`VAUD`) and the player. The voice is one file per lesson, `audio/<id>.mp3`, computer generated. A lesson that has both shows its video at the top of its first step (a lesson page has three: `#lesson-<id>` explanation, `#lesson-<id>-s2` questions and writing, `#lesson-<id>-s3` summary and terms). Lessons without a voice yet play silently, timed by the length of the text. `audio/` is copied after `sw.js` is written, so sound is not saved for offline use.

## Weekly challenge

`#challenge` gives one timed set a week (weeks start on Saturday) from standards already taught. `chPick()` in `index.html` chooses it; results are kept in `S.set['ch-<saturday>']`, answers move to `S.essays` once marked.

## Competition

`#race` ranks learners by points, for the week (from Saturday) and since the start. `race.js` counts the points from saved progress. Joining is optional and needs an account: the learner picks a public name (`S.set.race`), and one record per learner is kept in the `race` collection: name, points and finished lessons. Signed-in learners can read it; before joining, the screen shows them the first five of the week. Points are counted on the learner's device, so they rest on trust. It needs the current `standalone/firestore.rules` published in the Firebase console; until then the screen says it is being prepared. To remove a bad name, delete its record in the console.

`#awards` shows the level (`RANKS`), shields for each part of the syllabus (`SHIELD`) and awards (`awardsOf`), all counted in `race.js` from saved progress. What was earned is kept in `S.set.aw`, so never change the id of an award. A shield on the board comes from the total points in the public record.

## Automatic marking

`auto.js` marks written answers inside the page, free and offline: it looks for each point's figures and key words. `check.js` fails if it gives the model paragraphs less than 80% or a copied question more than 2%. Marking with Claude stays optional and needs the learner's own paid key.
