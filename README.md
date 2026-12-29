# 🏡 The Village That Remembers You — AI NPCs With Memory

**ModelNexa GameLab** · Ultimate AI Game Hackathon (Starfield Labs)
Team: **Muhammad Yasir Khan** (leader and builder, @yasir_star_ai) · **Sajid Khan** (team project demo support, @sk_ai_learner)
Deadline: 31 January 2027, 23:59 GMT+1

![Cover](cover-16x9.png)

## The game
Five AI villagers — Elder Noor, Zara the Merchant, Captain Rayan, Bilal the Blacksmith and Amina the Healer — remember
everything you do. Each is an **AI agent** with a personality, goals, a trust
score, a mood and **persistent memory**. Tell them your name, help them, be
kind or rude: they remember, trust changes, and word spreads through the
village. Complete the five-stage quest, unlock secrets at 50 trust, earn 12
achievements, choose one of three endings, and become Friend of the Village.

## ▶️ How to run
Open `index.html` in any browser — or play the live demo link.
**No install. No API key required.** The game is fully playable free with the
built-in local agent brain.

**Backend (recommended, for judges):** deployed on Vercel, `api/chat.js`
(Gemini) and `api/voice.js` (ElevenLabs) run server-side with keys in
Environment Variables — judges play free and need no key. See
`DEPLOY-GITHUB-VERCEL.md`. Browser keys in AI Settings are only for local
testing. Never commit real keys to GitHub.

## 🤖 AI tools and models used — and what each one did
| Tool / model | What it did |
|---|---|
| **Gemini API (`gemini-2.5-flash`)** | Live LLM brain for every villager. Prompted with personality, trust, mood, memories, current quest and secret rules; returns JSON (reply + trust change + memory fact + mood) that the game applies in real time. |
| **ElevenLabs Text-to-Speech (`eleven_multilingual_v2`)** | Distinct character voices for the villagers (Elder Noor, Zara, Captain Rayan, Bilal, Amina), so AI dialogue is spoken aloud. Integrated via the ElevenLabs API; Creator code applied for through the hackathon. |
| **AI-assisted development** | Game design, code, cover art and presentation were created with AI coding/design tools, then tested and refined by the team. |
| **Local agent brain (our code)** | Intent detection + memory/trust engine that keeps the game playable free with no key, and as fallback if an API fails. |
| **Web Speech API** | Fallback browser voices when ElevenLabs is not configured. |

## Gameplay systems
- **Walkable open village:** move your character with on-screen arrows, WASD/arrow keys, or tap-to-walk; a ⭐ mission marker always shows the next objective.
- **Living world:** villagers follow daily schedules between places; morning/afternoon/evening, changing weather, daily events and overnight gossip propagation.
- **AI Director:** watches quest, trust and weather, then recommends where to go and who needs attention.
- **Side missions:** help Bilal at the forge, Amina at the clinic, Rayan on patrol and Zara at the market — refreshed every day.
- **Multi-agent Village Council:** all five villagers discuss your latest remembered deed and village trust together.
- **Inventory and consequences:** lantern, iron, gifts and the brass key; reputation stars, relationship levels, secrets and three endings.

## Architecture
Single-file HTML/CSS/JavaScript, zero dependencies.
`NPC agent = personality + trust + mood + memory[] + secret rules`.
Shared village memory with overnight gossip propagation, NPC schedules, weather/time,
AI Director, side missions, inventory, quest state machine, achievements, day/energy/
gold/reputation systems, live Agent Brain panel, persistent save in
`localStorage`. LLM and voice sit behind the same agent interface, so either
can be swapped without touching game logic.

## Originality
Original world, characters, story, art and code, built new for this hackathon.
No characters, art, maps, music or code from GTA or any other game.

## Roadmap
More villagers, locations and quests; ElevenLabs voice casting per character;
cloud saves and a larger walkable world.
