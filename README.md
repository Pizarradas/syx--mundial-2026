# WC 2026 Story Explorer

An interactive site about the 2026 World Cup, with eight pages covering the tournament, the teams, the matches and the stadiums. I built it to test [SYX](https://github.com/Pizarradas/syx), my design system, on something with a lot of data and a lot of motion.

### [Open the site →](https://pizarradas.github.io/syx--mundial-2026/)

[![Home page: "The World's Greatest Stage", with "Greatest" changing language over a football video](readme/hero.jpg)](https://pizarradas.github.io/syx--mundial-2026/)

The published site runs on sample data. **The results and standings are made up**, so don't use it to look up scores.

## What you can do

- Follow the phases of the tournament as you scroll through the home page, where the word "Greatest" keeps changing language.
- Browse groups, standings and fixtures, and filter the calendar by phase.
- Compare two teams side by side.
- Explore the 16 venues on a map, with the capacity and time zone of each stadium.
- Read how the design system is applied, on the [architecture page](https://pizarradas.github.io/syx--mundial-2026/architecture.html).

![Team cards on the home page, with flag, group and points](readme/teams.jpg)

## How it's made

The styles are SCSS on SYX, organised in layers from tokens to page sections. GSAP handles the scroll and type animations, Three.js draws the particles in the statistics section and Leaflet draws the map. Vite builds it all. Animations respect the reduced motion setting.

## Run it

You need Node.js 18 or later. The repository is large, several hundred MB, because it includes the videos.

```bash
git clone --depth 1 https://github.com/Pizarradas/syx--mundial-2026.git
cd syx--mundial-2026/mundial-2026
npm install
npm run dev
```

Then open http://localhost:5173.

It works without an API key. To try live data, get a free key from [football-data.org](https://www.football-data.org/client/register), copy `.env.example` to `.env`, add the key as `VITE_FD_API_KEY` and set `VITE_DATA_MODE=api`. Keep that build on your machine: Vite puts the key inside the public JavaScript.

## What's in the repository

| Path | Contents |
|---|---|
| `mundial-2026/` | Source code, with a [detailed README](mundial-2026/README.md) in Spanish |
| `docs/` | The published site. `npm run build` empties and regenerates it, so don't edit it by hand |
| `project-docs/` | The brief: scope, architecture rules, data, motion and quality checklist |

## Licence

My code is [MIT](LICENSE). The libraries, flags, photos and videos keep their own licences, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

This is a personal project with no connection to FIFA.

© 2026 José Luis Pizarro Feo
