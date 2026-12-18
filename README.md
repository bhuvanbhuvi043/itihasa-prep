# Itihasa Prep

Study Indian and Tamil Nadu history for TNPSC Group I–IV and UPSC Civil Services exams. Read a chapter, revise with flashcards, and test yourself on questions drawn from past papers.

**[Open Itihasa Prep](https://itihasa-prep-tnpsc-upsc-history-study-studio.ai.studio/)** · [Swipe deck](https://itihasa-prep-tnpsc-upsc-history-study-studio.ai.studio/?view=swipe) · [Practice quiz](https://itihasa-prep-tnpsc-upsc-history-study-studio.ai.studio/?view=quiz) · [Historical figures](https://itihasa-prep-tnpsc-upsc-history-study-studio.ai.studio/?view=figures)

![Ancient India and Archaeology chapter showing learning objectives, progress and links to revision cards and a practice quiz](docs/ancient-india.png)

## Study tools

- **Chapters** cover 41 lessons across 10 modules. Switch between full chapters and quick notes, with timelines, comparison tables and glossaries for revision.
- **Flashcards** include 404 past-question cards from 2011–2026 and 28 concept cards. Filter by exam or topic, bookmark a card, or flag it for another pass.
- **Practice quizzes** draw from 104 multiple-choice questions. Check the explanation after each answer and jump back to the relevant chapter.
- **The figures index** ranks 534 historical figures by how often they appear in the exam data. Look up a name to see which papers mentioned it.

The interface supports English, Tamil and Hindi. Bookmarks, lesson progress and quiz totals stay in the current browser's local storage.

## Run locally

Use Node.js 22.19 or later with npm.

```sh
git clone https://github.com/bhuvanbhuvi043/itihasa-prep.git
cd itihasa-prep
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The Express server runs the API and serves the React app through Vite.

### Optional translations

English study material and the translated interface work without an API key. To translate study content into Tamil or Hindi on demand, copy [`.env.example`](.env.example) to `.env`, set `GEMINI_API_KEY`, and restart the server. Keep the key on the server and leave `.env` out of version control.

## Development

| Command | Purpose |
| --- | --- |
| `npm test` | Test the exam data parser, lessons and translations |
| `npm run lint` | Check TypeScript types |
| `npm run build` | Build the web app into `dist/` |

The [exam data](public/assets/aistudio/Tnpsc-Upsc_History_08cdf825.txt) feeds the [parser](src/utils/corpusParser.ts), which groups records by question and builds the flashcards, quizzes and figures index. Chapter content lives in [`src/data`](src/data). The [Express server](server.ts) handles translation requests.
