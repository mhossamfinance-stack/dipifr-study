# مذاكرة DipIFR

Arabic study site for the ACCA DipIFR diploma. Plain HTML, CSS and JavaScript. Every push to `main` checks the content, builds `dist/` and updates the site on GitHub Pages.

Independent study material, not affiliated with ACCA.

## One-time setup

1. **GitHub Pages:** make the repository public (free plans need this), then repository Settings, Pages, Source: "GitHub Actions".
2. **Firebase project** (console.firebase.google.com, free Spark plan):
   - Add a web app and copy its config into `standalone/config.js`.
   - Authentication: enable "Email/Password" and "Google". Under Settings, Authorized domains, add the site's domain (`<user>.github.io`).
   - Firestore Database: create it in production mode, then paste `standalone/firestore.rules` under Rules and publish.

Until `standalone/config.js` is filled in, the site works without accounts and keeps progress on the device.

## Files

- `content.js`, `syl1-3.js`: lessons, cards, multiple-choice questions, plan dates
- `write.js`, `mixed.js`: written questions. `exam.js`, `exam2.js`: mock exams
- `words.js`: terms and exam phrases
- `marker.js`: prompt and checks for marking written answers with Claude (works only inside claude.ai)
- `journal.js`: journal entry trainer
- `coach.js`: expected score and daily session. `live.js`: touch, keyboard and small effects
- `group.js`, `grouppl.js`: consolidation trainers
- `index.html`: styles and screens
- `standalone/`: accounts (`account.src.js`), database rules, build

Check content with `node check.js`. Build with `sh standalone/build.sh`.
