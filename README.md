# Doppio poster — make.fun entry (win $2)

Bounty `u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401`
(Growth, $2 USDC). The winner is the post with the most engagement on X —
likes + reposts + quotes. The post goes out from
[@flowjack94](https://x.com/flowjack94).

## The poster — `poster.png` (1600×900)

**Concept:** one concrete moment, told straight to the viewer. The headline
greets you the second your meeting ends — *"Hey — your meeting ended
4 minutes ago. Your notes are already done."* — and the right-hand panel
shows the proof: the finished "Team sync" summary on screen, 47 minutes,
3 speakers, action items ticked off, and Rafi switching from Bangla to
English mid-sentence and still being captured.

Facts used (only the ones the rules allow):

- AI note taker for meetings, classes, and calls.
- Transcribes + summarises in 60+ languages, even when someone switches
  language mid-sentence (Bangla → English in the poster).
- No bot joins your call.
- Audio is never stored: live audio is transcribed while streaming.
- Summary + action items right after the meeting, speaker labels, and
  Ask Doppio with timestamped answers.
- Free: 2 hours/month, no card.

The official Doppio logo is used exactly as supplied (verbatim geometry and
colours; on the dark background the dark purple is swapped to #F3EEE9 per
the rules). It was composited from the SVG, never redrawn by an image
generator. MCP access for Claude / ChatGPT / Gemini (Pro and up) is **not**
shown as free — it is not mentioned on the poster at all.

## How to post on X (Alza posts from his phone)

1. Upload `poster.png` as the post image.
2. Paste the caption below **exactly** — the required line must appear
   verbatim, plus one make.fun play code (`makefun-` + three words,
   supplied at submit time):

> Hey — your meeting ended 4 minutes ago. Your notes are already done. 📝
>
> AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio
>
> makefun-<three-words>

3. Post from the public @flowjack94 account, inside the competition window
   (28 Nov 2026 00:00 – 30 Nov 2026 00:00 WIB).
4. Copy the post URL and put it in `POST.json` (see below).

## The entry program — `main.ts`

Node 22, zero dependencies. It reads `POST.json` from the repo root and
writes a copy to `$MAKEFUN_OUTPUT_DIR/POST.json`. Test it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/POST.json
```

## `POST.json` — placeholder for now

`POST.json` currently holds a placeholder URL:

```json
{"url": "https://x.com/flowjack94/status/0"}
```

After posting on X, replace `0` with the real post ID. The entry program
(`main.ts`) simply copies this file into `$MAKEFUN_OUTPUT_DIR` so the
checker can read it.
