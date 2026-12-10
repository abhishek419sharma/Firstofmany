# Writing and editing lessons

Everything the app teaches lives in JSON files under `content/en/`. You can edit them in any text editor, or in GitHub's web editor, without touching code. Run the checker before you publish a change:

```
node tests/check-lessons.js      # lessons only, and lists every sentence with a number in it
npm run check                    # every content file, plus the app shell
```

## The files

| File | What it holds |
|---|---|
| `phases/phase-1.json` … `phase-6.json` | The 60 daily lessons, 10 per phase |
| `frameworks.json` | Research library entries, each with an evidence tag and caveats |
| `sources.json` | Every reference, cited by id (`lieberman-2007`) |
| `emotions.json` | Feeling words by family and intensity |
| `assessment.json` | The 4C check and the optional wellbeing questions |
| `helplines.json` | Helplines by country, with the date they were last checked |
| `safety.json` | Crisis phrases, support messages and the rules for suggesting professional help |
| `ui.json` | Interface text |

## The rules that matter most

1. **Don't invent anything.** No made-up studies, statistics, percentages, sample sizes or quotes. If you're not sure a claim is right, leave it out.
2. **Cite every research claim in the text**, as *(Lieberman et al., 2007)*, *(Gross & John, 2003)* or *(Bandura, 1977)*, and list the source's id in `learn.sourceIds`. The checker confirms that each cited author and year appears in the text, and that every year in the text belongs to a listed source.
3. **Be honest about the evidence.** Each framework carries a tag:
   - **Strong:** many controlled studies and meta-analyses agree.
   - **Moderate:** good studies exist, but fewer, mostly lab-based or correlational, or mixed.
   - **Emerging:** early, limited or mixed evidence. Worth trying, as an experiment.

   Say "linked with" for correlations, "in experiments" or "in a trial" for experiments, and never "proven" or "guaranteed".
4. **Stoic lines are paraphrases**, marked as such: *(Epictetus, Enchiridion 1, paraphrased)*.
5. **Every number gets checked.** The checker lists each sentence that contains a number, so a person can confirm it against the source.
6. **Mental strength isn't suppressing feelings or not caring.** It's feeling emotions fully without being controlled by them, not taking criticism or rejection personally, staying steady under pressure and recovering quickly, and acting on your values when it's uncomfortable. Every lesson's strength note connects back to this.

## Tone

- **Calm, warm and direct**, like a good coach who respects you. Second person ("you").
- **No toxic positivity** ("just think positive", "everything happens for a reason"), **no shaming** ("man up", "stop being weak", "no excuses") and no drill-sergeant language.
- **Plain language.** Short sentences and short paragraphs. Explain any technical term the first time ("the amygdala, part of the brain's alarm system").
- **Feelings are welcome.** Strength is choosing what you do with them, never pretending not to have them.
- **Inclusive, everyday examples**: work, family, friends, study, online life. Keep them clearly illustrative ("Say a colleague…"), never presented as research.
- **British spelling** (practise, behaviour, recognise), typographic apostrophes and quotes (’ “ ”), and an en dash for ranges (15–20 minutes). No exclamation marks.

## Safety

- "Hard" never means risky. Challenges are safe, legal and kind to others.
- No challenge asks anyone to deceive or pressure people, or to confront someone who has been abusive or threatening.
- Days with a physical element carry a `safety` note (for example, cold water and exercise).
- Writing about painful things includes permission to stop if it feels overwhelming.
- Never suggest the app replaces professional help.

## A phase file

```json
{
  "phase": 2,
  "title": "Emotional control",
  "goal": "Feel it fully, then choose your response.",
  "intro": "Shown on the first day of the phase: what it's for and what's coming (30–140 words).",
  "outro": "Shown when the phase is complete (20–120 words).",
  "days": [ … 10 days … ]
}
```

## A day

| Field | Rules |
|---|---|
| `day` | 1–60, in order |
| `id` | A stable lowercase slug. Progress is stored against it, so **never change an id once the lesson has shipped** |
| `title` | Up to 60 characters |
| `pillars` | Which of `control`, `commitment`, `challenge`, `confidence` the day trains (credited on the dashboard) |
| `topics` | 2–8 lowercase search words |
| `kind` | `"review"` on Days 10, 20, 40 and 50; `"retest"` on Days 30 and 60; otherwise leave it out |
| `learn.minutes` | 2, 3 or 4 |
| `learn.keyIdea` | One line, up to 120 characters |
| `learn.body` | 250–450 words of simple Markdown (see below) |
| `learn.strengthNote` | One or two sentences linking the idea back to what mental strength means |
| `learn.researchNote` | Optional caveat for this day, shown on the research card (up to 320 characters) |
| `learn.frameworkIds` | Ids from `frameworks.json`; each shows as a research card with its evidence tag |
| `learn.sourceIds` | Ids from `sources.json` for every source cited in the text |
| `reflect` | 1 or 2 journaling prompts. Answers are saved to the journal |
| `act.title`, `act.why` | The challenge, and one or two sentences on why it works |
| `act.levels` | `easy`, `medium` and `hard` versions. Each level should be doable today |
| `act.ifThenIdea` | Optional example plan, starting "If …, then I'll …" |
| `act.tool` | Optional link to a tool: `letter`, `journal`, `emotions`, `sos`, `thought-record`, `decoder`, `rejections`, `ladder`, `plan`, `values`, `courage`, `retest`, `review`, `results` |
| `act.planKind` | With `tool: "plan"`: `if-then`, `sos`, `pattern-profile`, `coping`, `woop`, `resilience`, `opinions`, `code`, `routine` or `promise` |
| `act.safety` | Optional note shown before the challenge |
| `checkinQuestion` | Optional extra question for the evening check-in |

## Markdown in lesson bodies

Keep it simple. The app supports:
- paragraphs, separated by a blank line
- `**bold**` and `*italic*`
- bulleted lists (`- item`) and numbered lists (`1. item`)

Headings, links, quotes, tables and HTML aren't supported. Use a bold lead-in instead of a heading: `**How to do it:**`.

## Adding a source

Add it to `sources.json` with an id made of the first author's surname and the year (`kross-2014`). Use an existing framework in `frameworks.json`, or add one with an honest evidence tag and caveat. Then cite it in the lesson text and list its id.
