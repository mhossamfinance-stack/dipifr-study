# Working on this site

- Interface text is Egyptian Arabic with English accounting terms. Exam cases and answers are in English.
- Progress is saved under ids built from positions (`s-B4b-3`, `ias16-q0`, `v-ias16-2`, `w5`). Append new items at the end of their list. Never reorder or delete, or learners lose progress.
- ACCA's question text is copyrighted. Write original questions and link to ACCA's own pages.
- Run `node check.js` after changing content. Pages must fit a 375px wide phone: `standalone/screens.js` checks this on every push.
- `standalone/firestore.rules` changes only take effect once pasted into the Firebase console.
