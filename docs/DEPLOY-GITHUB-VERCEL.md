# 🚀 GitHub + Vercel — backend, auto-update, same link forever

## The simple answer
- **GitHub** = your files live here (public repo for judges).
- **Vercel** = free hosting + backend. It connects to GitHub.
- **Every time you update GitHub, Vercel updates the game automatically.**
- **The link never changes.** Submit that one link once — later updates appear on the same link.
- **No problem** with updating after submission, as long as it is before the
  deadline (31 Jan 2027, 23:59 GMT+1) and the game stays playable.
- Do **not** submit the final form until the link is tested. Deploy early, test, then submit.

## Why not GitHub Pages?
GitHub Pages is static only — no backend, so API keys would be exposed.
Vercel runs our `api/chat.js` (Gemini) and `api/voice.js` (ElevenLabs)
server-side. Keys stay hidden in Vercel Environment Variables.
Judges play free and need **no key at all**.

## Step 1 — Put files in your GitHub repo (repo already made ✅)
Upload the contents of this folder to the repo root:
```
index.html          <- the game
api/chat.js         <- Gemini backend
api/voice.js        <- ElevenLabs backend
README.md
cover-16x9.png
presentation.pdf
vercel.json
.env.example        <- names only, NO real keys
.gitignore
```
⚠️ Never upload a real `.env` file or paste keys into any file.

## Step 2 — Connect Vercel (one time, ~3 minutes)
1. Go to vercel.com → sign in with GitHub.
2. **Add New → Project** → import your game repo.
3. Framework preset: **Other**. Root directory: `./`. Deploy.

## Step 3 — Add secret keys in Vercel (one time)
Project → **Settings → Environment Variables**, add:
```
GEMINI_API_KEY        = your Gemini key
GEMINI_MODEL          = gemini-2.5-flash
ELEVENLABS_API_KEY    = your ElevenLabs key (when code arrives)
VOICE_NOOR / VOICE_ZARA / VOICE_RAYAN / VOICE_BILAL / VOICE_AMINA = voice IDs
VOICE_DEFAULT         = one voice ID as backup
```
Then **Deployments → Redeploy** once so the keys load.

## Step 4 — Test like a judge
1. Open your `https://your-game.vercel.app` link in a private/incognito window.
2. Press PLAY, talk to Elder Noor. No key asked = backend works. ✅
3. Turn Voice ON and talk — ElevenLabs voice should speak.

## Step 5 — Update anytime (this is the easy part)
Change a file on GitHub → commit → Vercel auto-deploys in ~1 minute →
same link, new version. No new submission link needed.

## If something breaks
- Game plays but AI replies are local: check `GEMINI_API_KEY` in Vercel, then redeploy.
- Voice is browser voice: check `ELEVENLABS_API_KEY` + voice IDs, then redeploy.
- Old version showing: hard-refresh (Ctrl+Shift+R) and check Vercel Deployments.
