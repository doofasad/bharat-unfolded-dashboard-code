# Bharat Unfolded dashboard code

The UI of the Bharat Unfolded status dashboard: one card per episode, six stages shown as a vertical stepper.

| File | What it is |
| --- | --- |
| `Stepper.js` | The card and its stepper: six stages, numbered markers, the tick for a completed stage, the filled rail that stops at the current stage, the blocked square and the reason line. |
| `view.js` | Renders the episode cards, the state buckets and their counts, the filter chips, and the sort applied inside each bucket. |
| `page.js` | The page shell: header, the summary line, and the order the buckets appear in. |
| `style.css` | The palette for light and dark, the rail colours, the marker rules and the layout. |

Taken from the private repository `doofasad/bharat-unfolded` at commit `de5312b`, unedited.

Two pieces are deliberately not included, because this repository is the UI only: `theme-toggle.js`, the light/dark button, and `public/status.json`, the episode data the page renders. Point the components at any file of that shape and they will render it.

These files are dashboard UI only. They contain no secrets, API keys, tokens, passwords or webhook URLs.
