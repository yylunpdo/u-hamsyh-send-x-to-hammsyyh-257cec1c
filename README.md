# Send X to @hammsyyh_

make.fun bounty entry — `u-hamsyh-send-x-to-hammsyyh-257cec1c`.

Post a native video on X about following [@hammsyyh_](https://x.com/hammsyyh_)
for AI agents, Web3 and crypto, from the public account `@EnjanLilu`, inside
the bounty window (1 Dec 15:11 UTC – 2 Dec 15:15 UTC). The post text must
mention `@hammsyyh_`, include one play code and the hashtags
`#AI #AIAgents #Web3 #Crypto`. Score = views (capped at 100, +100 per
like/reply). Prize: 2 USDC, 5 paid places (1 / 0.40 / 0.30 / 0.20 / 0.10).
Results: 16 Dec 2026.

## How this entry works

- `POST.json` — the repo-root file the harness reads. It holds exactly one
  field: `{"url": "https://x.com/<handle>/status/<id>"}` pointing at the
  published X post.
- `main.ts` — the Node 22 entrypoint (stdlib only). It reads `POST.json` from
  the repo root, validates that it is JSON with a `url` starting with
  `https://x.com/`, then copies it byte-identical to
  `$MAKEFUN_OUTPUT_DIR/POST.json` (fallback `/output`).
- `POST_DRAFT.md` — the final post text, ready to paste when posting.
- `POST.json.example` — the exact shape of `POST.json` (example only).

## The X post + video

- Video: `~/workspace/makefun/send-x-257cec1c-video.mp4` (kept outside this
  repo — the video is handed to Jujur to post, it is not a repo file).
  ~12 seconds, on-topic: follow @hammsyyh_ for AI agents, Web3 and crypto.
  Produced by the agent inside the recorded build session.
- Post text (see `POST_DRAFT.md`): mentions `@hammsyyh_`, play code
  `makefun-tower-camel-rattle`, hashtags `#AI #AIAgents #Web3 #Crypto`.

## Status

Build complete. **Not yet submittable**: `POST.json` is intentionally absent —
Jujur still needs to post the video from `@EnjanLilu` and share the post link.
Once the link exists, write it into `POST.json` (see `POST.json.example`),
re-run `main.ts`, and submit.

## Local test

```sh
mkdir -p /tmp/sendx-test /tmp/sendx-out
cp main.ts /tmp/sendx-test/main.ts
printf '%s' '{"url": "https://x.com/EnjanLilu/status/1234567890123456789"}' > /tmp/sendx-test/POST.json
MAKEFUN_OUTPUT_DIR=/tmp/sendx-out node /tmp/sendx-test/main.ts
cmp /tmp/sendx-test/POST.json /tmp/sendx-out/POST.json && echo BYTE-IDENTICAL
```

## License

MIT — see `LICENSE`.
