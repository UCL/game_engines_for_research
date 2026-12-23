# Summary of Claude's paper reviews

Claude (model Opus 5.6) reviewed 8,452 of the 8,455 papers in
`data/game_engine_papers.db` on 22 December 2026. The other three were reviewed
by hand. The aim was to find research that uses game engines, following
`review_instructions.md`. The results are in commit `467f903` and earlier.

Claude's reviews have not been checked against a person's, so their error rate is
not known.

## Results

| Relevant | Papers | Share | Meaning |
|---|---:|---:|---|
| Yes | 1,473 | 17% | A named game engine is used for, or is the subject of, research |
| Unsure | 946 | 11% | A serious game or research software with no engine stated, or no abstract and a title that could be relevant |
| No | 6,033 | 71% | Anything else, including tutorials and entertainment games |

Shares are rounded, so they do not add up to exactly 100%.

| Source | Yes | Unsure | No |
|---|---:|---:|---:|
| Papers with an OpenAlex ID | 1,404 | 912 | 5,013 |
| Papers only in PubMed | 69 | 34 | 1,020 |

### Engines used most in relevant papers

A paper that uses several engines is counted once for each.

| Engine | Papers | Engine | Papers |
|---|---:|---|---:|
| Unity | 162 | Construct 2 | 60 |
| Unreal Engine | 103 | Scratch | 59 |
| Construct 3 | 92 | GameMaker | 56 |
| Godot | 88 | Blender Game Engine | 52 |
| Twine | 83 | Pygame | 46 |
| Ren'Py | 81 | Virtools, XNA | 41 each |

These counts depend on which papers the searches found, so they do not measure how
popular each engine is in research as a whole.

### What the engines were used for

| Use | Relevant papers |
|---|---:|
| Serious game | 652 |
| Study of game engines | 311 |
| Other, such as teaching programming | 212 |
| Simulation or virtual reality | 110 |
| AI or robotics | 99 |
| Visualisation | 89 |

The 652 serious games were for education (472), public awareness (104), health (40),
training (27), research tools (5) and other purposes (4).

### Why most papers are not relevant

Many engines have names that are also ordinary words, people or other products. For
example, none of the papers found by searching for "LÖVE", "EGO", "Zero[19]", "CORE",
"Taylor" or "Emerald" was judged relevant. Of the 225 engine names that found papers,
67 found no relevant ones.

## Time and tokens

These figures come from the Claude Code session logs. They cover the nine review
requests only, not writing the scripts, updating the engine list or committing.

| Papers | Yes | Unsure | No | Minutes | New input tokens | Input tokens re-read from cache | Output tokens |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 50 | 5 | 14 | 31 | 1.0 | 27,563 | 905,938 | 7,071 |
| 100 | 16 | 17 | 67 | 1.4 | 44,079 | 1,113,805 | 9,979 |
| 300 | 59 | 42 | 199 | 3.6 | 168,813 | 1,485,963 | 24,402 |
| 300 | 50 | 33 | 217 | 2.3 | 94,808 | 1,099,134 | 17,354 |
| 500 | 100 | 50 | 350 | 4.6 | 203,430 | 1,695,521 | 27,563 |
| 1,000 | 173 | 114 | 713 | 5.7 | 230,100 | 2,567,844 | 45,123 |
| 2,000 | 419 | 245 | 1,336 | 17.7 | 531,966 | 1,992,785 | 64,024 |
| 2,000 | 378 | 255 | 1,367 | 11.8 | 569,157 | 2,528,034 | 63,402 |
| 2,202 | 273 | 176 | 1,753 | 9.8 | 428,741 | 2,832,884 | 40,129 |
| **8,452** | **1,473** | **946** | **6,033** | **57.9** | **2,298,657** | **16,221,908** | **299,047** |

- **Total:** about 18.8 million tokens in 58 minutes. Of these, 86% were earlier
  parts of the conversation re-read from cache.
- **Per paper:** about 0.4 seconds, 272 new input tokens and 35 output tokens.
- **Time** is elapsed time from request to answer. It includes running scripts on the
  local computer. The computing time on Anthropic's servers is not reported.
- **Failed attempt:** the first batch of 2,000 includes 4.3 minutes and 154,959 tokens
  (excluding cache) from an attempt that lost its connection and was restarted.
- **Not counted:** the conversation was automatically summarised seven times because it
  became too long. The logs do not give the tokens used for this, so the true totals
  are higher.

## Limits

- **Titles and abstracts only.** No full papers were read. An engine named only in the
  full text is missed, so some Unsure and No papers will be relevant.
- **No abstract.** 1,191 papers were judged on the title alone: 940 No and 251 Unsure.
- **Shortened abstracts.** In the larger batches, Claude read titles and extracts of
  abstracts. Scripts then searched the full abstracts for engine names, to find any
  that had been missed.
- **Rules added by Claude** where the instructions did not settle a case:
  - Studies of Roblox players are Unsure, because Roblox is the setting and not a tool.
  - Studies of other existing commercial games, and of their players, are No.
  - Theses that evaluate an engine by making a game are Yes.
  - Board games and other physical games are No.

## Suggested next steps

1. Check a random sample of about 50 reviews by hand, without seeing Claude's answers,
   to measure the error rate.
2. Look up the full text of the 946 Unsure papers, starting with the 251 that have no
   abstract.
