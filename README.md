# CS-415 Labs 04-06 — study site

Live site: **https://mustafa732004.github.io/cs415-labs-study/**

Study material built from the three CS-415 lab decks (Lab 04, Lab 05, Lab 06). The original `.pptx`
files are not part of this repo; everything here is derived study material.

## What is inside

| Page | What it gives you |
| --- | --- |
| `index.html` | Study map: study order, which idea each lab builds on, memorize vs understand, pre-quiz checklist |
| `lab-04.html` | Lab 04 summary: streaming, first tool call, multiple tools, the bounded agent loop, memory theory |
| `lab-05.html` | Lab 05 summary: Supabase layer, Pydantic-validated classification, customer-scoped tools, browser chat |
| `lab-06.html` | Lab 06 summary: conversations/messages tables, sliding window of 10 turns, conversation API, grounding |
| `quiz-04.html` | 17 questions: MCQ, complete, trace, graded easy to hard |
| `quiz-05.html` | 17 questions: MCQ, complete, trace, graded easy to hard |
| `quiz-06.html` | 16 questions: MCQ, complete, trace, graded easy to hard |

Answers sit behind a click (`Show answer`), one per question, plus a `Show all answers` toggle.
Questions and code are in English; short explanations are in Egyptian Arabic; each answer cites the
slide it comes from.

## Running it locally

Static files, no build step:

```
python3 -m http.server 8000
```

then open `http://localhost:8000/`.
