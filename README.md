# One Flame

**[Carry the candle](https://tringytrongy.github.io/one-flame/)**

![A candle moves under a mirrored dome full of sparks. The mirrors are flattened and the sparks go out](media/one-flame.gif)

A round hall with 8,097 small pieces of mirror, and one candle. Move the candle and the whole dome glitters.

Then flatten the glass. Same candle, same mirrors, same places. The sparks go out, and you see one flame if you are lucky.

A flat mirror shows you the flame only if it faces exactly halfway between you and the candle. A curved one faces many ways at once, so far more of them have a spot that faces the right way. The price is size: each flame in the curved glass is tiny.

## The sums

For every piece, `src/hall.js` looks for the spot where the glass faces halfway between eye and flame. If that spot is on the piece, you see a flame there. The tests bounce the light back to check it. In nearly flat glass it also tries the tip and the foot of the flame, since you may see only part of it.

Flames in the whole room, with the candle in one place, for pieces about 5 cm across:

| Bulge | Flames |
|---|---|
| Flat | 3 |
| 1 mm | 174 |
| 2 mm | 502 |
| 3 mm | 1,028 |
| 4 mm | 1,710 |
| 5 mm | 2,472 |
| 6 mm | 3,356 |

The page counts only the ones in view, so its number is smaller.

## What it leaves out

- Mirrors show the flame to you but not to each other. A real hall would have more.
- Every piece is cut from the same curve and set slightly crooked, by amounts I chose. I have not measured real ones.
- The sparks are drawn larger than they would be, so that a screen can show them, and some are brighter than others by a fixed random amount.
- The room and the pattern are mine. It is not a model of the Sheesh Mahal at Amer.
- Drawing the hall needs WebGL 2.

## Run it

```
node serve.js
npm test
```

No build step and no dependencies. `src/hall.js` is the room and the light, `src/scene.js` draws, `src/app.js` is the candle and the page. Seven tests.

## Read

- [Amber Fort](https://en.wikipedia.org/wiki/Amber_Fort), Wikipedia: the mirrors are convex, with coloured foil and paint, meant for candlelight
- [Curved mirror](https://en.wikipedia.org/wiki/Curved_mirror), Wikipedia

Fonts: Jaini and Laila, both SIL Open Font License. Code: MIT. Built with Claude Code.
