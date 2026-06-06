# Galeharp

Roll a weather hex flower and hear the soundscape change to match.

Galeharp combines two ideas into one app:

- A **hex flower engine** (a tabletop generation mechanic): a 19-cell hexagon you
  walk across by rolling dice, where each cell is an "event" such as a weather
  condition. The bundled **Weather** table runs calm skies at the bottom up to a
  raging tempest at the top.
- **Automatic ambient sound mixing**: each event is tagged (rain, thunder, wind,
  birds, ...), and the app crossfades a layered mix of ambient sounds to match
  the current event, with per-sound and master volume control.

You can run the built-in Weather table or build your own tables in the visual
editor, tag each cell, preview its soundscape, and save or share it as JSON.

## How it works

```
roll dice ─▶ hex flower navigation ─▶ active cell (tags + intensity)
                                            │
                                            ▼
                              tag-match against sound catalog
                                            │
                                            ▼
                              crossfade the ambient mixer (Howler.js)
```

- `src/engine/hexflower.ts` — the radius-2 hex geometry and toroidal wraparound.
- `src/engine/navigate.ts` / `dice.ts` — rolling and movement.
- `src/engine/match.ts` — scores each catalog sound by tag overlap with the
  active cell and builds a target mix scaled by the cell's intensity.
- `src/audio/mixer.ts` — a Howler.js mixer that crossfades between target mixes.
- `src/data/sounds.ts` — the tagged sound catalog.
- `src/data/flowers/weather.ts` — the built-in Weather table.

## Development

This project ships a Nix flake and a `justfile`. Inside the dev shell
(`nix develop`, or automatically with direnv via `.envrc`):

```sh
just install   # install npm dependencies
just dev       # start the Vite dev server
just check     # biome lint + typecheck + tests
just test      # run the test suite
just build     # production build into dist/
```

Build a static bundle with Nix:

```sh
nix build      # output in ./result (static site)
```

### Hosting on NixOS

The flake exposes `nixosModules.default`, which publishes the built site to
`/var/www/galeharp`. It does not configure a web server: point the document
root of whatever HTTP(S) server already runs on the host at that folder.

```nix
{
  inputs.galeharp.url = "github:wjehee/galeharp";

  # in your NixOS configuration:
  imports = [ galeharp.nixosModules.default ];
  services.galeharp.enable = true;
  # services.galeharp.webRoot defaults to "/var/www/galeharp"

  # example: an nginx vhost already managed elsewhere
  services.nginx.virtualHosts."galeharp.example.com".root = "/var/www/galeharp";
}
```

## Usage

- **Roll** moves the token across the flower; the mix crossfades to the new event.
- Click any cell to jump straight to it.
- **Now playing** shows the live layers; adjust per-sound or master volume, mute,
  or pause.
- **New / Edit / Duplicate** open the editor. Tag each cell, set its color, icon,
  and intensity, and use **Preview soundscape** to hear it. **Save** stores the
  table in your browser; **Export JSON** / **Import** move tables between devices.

## Attribution and licensing

The bundled ambient sounds come from the [Moodist](https://github.com/remvze/moodist)
project (MIT, sounds under Pixabay / CC0), and Galeharp's audio mixing takes
inspiration from Moodist's Howler.js + Zustand approach. The hex flower mechanic
was designed by Goblin's Henchman; Galeharp's engine is an independent
reimplementation. See [NOTICE.md](./NOTICE.md) for details.
