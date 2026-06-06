# Notices and attributions

Galeharp bundles and adapts work from other open-source projects.

## Ambient sounds (Moodist)

The audio files under `public/sounds/` and the sound catalog they populate are
sourced from the **Moodist** project:

- Repository: https://github.com/remvze/moodist
- License: MIT, Copyright (c) 2023 MAZE
- Individual sound files are sourced from Pixabay and CC0 collections.

Galeharp reuses these assets and takes inspiration from Moodist's Howler.js-based
audio architecture (the looping/fading sound hook and the per-sound volume store).
The descriptive `tags` attached to each sound in `src/data/sounds.ts` are authored
for Galeharp.

### Moodist MIT License

```
MIT License

Copyright (c) 2023 MAZE

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Hex Flower Engine concept

The Hex Flower Engine is a tabletop generation mechanic originally designed by
**Goblin's Henchman**. Galeharp's engine model (a 19-cell hex navigated by dice
rolls) is an independent, clean-room reimplementation of that public mechanic and
does not include code from the GPL-licensed "Project Hex" web app
(https://github.com/DVDAGames/react-hex-flower-engine).
