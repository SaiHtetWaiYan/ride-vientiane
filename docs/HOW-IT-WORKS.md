# How Ride Vientiane works

A first-person bike ride through central Vientiane, from Patuxai to the Mekong. Three.js + Vite.

    npm install
    npm run dev      # play locally
    npm run build    # static site in dist/
    npm test         # check traffic and pedestrian behaviour
    npm run site     # website version in site/, the same one GitHub builds
    npm run phone    # play on a phone on the same Wi-Fi: open the Network address it prints

## Free ride

**Free ride** lets you explore without a timer and jump to streets or landmarks on the map. Press E (or tap the button) to get off the bike and walk, and to use a parked motorbike, car, pickup, van or tuk-tuk. The bike follows you when you jump on the map or go back to the road.

Use W to pedal, A and D to steer, S to brake or reverse, and Shift to sprint. Arrow keys work too. Drag to look, press Space to greet people, M for the map, R to return to the nearest road and T to cycle daylight, sunset and night. Press F or tap Weather to switch between Breeze, Wind and Rain. The opening screen has the same choices. On phones, steer with the left thumb and tap the minimap for the full map.

`.github/workflows/publish.yml` runs the tests and a build on every pull request, and publishes the game when `main` changes.

`src/junctions.js` infers crossings and traffic signals from the street geometry. Closely spaced junctions on divided roads share a cycle. The signal locations and timings are gameplay estimates. Pedestrians request an all-red phase to use the zebra crossings. They queue along the pavement, wait for vehicles to clear and check for gaps at uncontrolled crossings. Walkers use separate lanes in each direction on the stripes. The spacing calculations in `src/spacing.js` allow extra room for open umbrellas. Rain prompts walking pedestrians to open umbrellas or hurry to nearby shop awnings and covered waiting areas. These shelters are procedurally placed. Simulated drivers in `src/traffic.js` leave speed-dependent following gaps, queue by lane and yield to earlier arrivals on intersecting paths. They wait for the whole zebra crossing to clear, even if the light turns green. At uncontrolled crossings they also slow for the first person waiting at the curb. Players can choose when to cross.

In rain, `src/rain.js` draws tire spray and stretches reflected lights along the line of sight, masked to paved streets. The reflections approximate light on wet asphalt and do not render a second copy of the city.

Map data © OpenStreetMap contributors (ODbL); keep the credit on screen.
To refresh it: `npm run fetch`, then `npm run city` (writes `public/city.json`).

- `scripts/build-city.mjs` decides building style, estimated heights and which shop gets which sign.
- `src/ground.js` roads and river, `buildings.js` houses and temples, `landmarks.js` That Dam, small stupas and compound walls, `street.js` vehicles and cables, `main.js` riding and controls.
- `src/places.js` Patuxai, the Presidential Palace, Wat Si Saket, Haw Phra Kaew and the riverside with the Night Market, each modelled by hand (with `src/kit.js`) after looking at public photos. Positions come from the map; heights, ornament and the unseen sides are estimates. The CDE office has the right position, outline and roof, but its front is a guess. The market's place along the river is approximate, it is open at all hours, and its street is closed to cars.
- `src/bots.js` walkers, monks, stall holders, guests and cyclists.
- `public/tex` photo-scanned materials from Poly Haven (CC0), colour-evened.
- `src/models.js` detailed people and vehicles, drawn close to the rider; the simple shapes in `bots.js` and `street.js` stand in for them further away.
- `src/sound.js` all sound: made in the browser, no recordings. Speech uses the device's own voices; each person gets a man's or woman's voice, in Lao or Thai when the device has one that really makes sound, otherwise in English.
- `src/touch.js` the thumb joystick; `src/device.js` decides what counts as a phone and keeps the picture wide, turning the page when the phone is upright (add `?phone` to the address to try it on a computer). Phones get smaller pictures, shorter view distance and fewer people.
- `src/pace.js` aims for 60 fps: lowers the resolution when graphics are the limit, restores it when that does not help, and sharpens again when there is room.
- `scripts/models` converts the downloaded originals (kept out of the project) into `public/models`.
- About 98% of building heights, all fronts and most trees are invented by rule. The river is drawn at high water.

## Models

People and their movements: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT licence, Copyright (c) Microsoft Corporation. The sinh skirts, monks' robes and riding poses are our own additions.

Vehicles, all [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recoloured and simplified:

- [Generic passenger car pack](https://sketchfab.com/3d-models/20f9af9b8a404d5cb022ac6fe87f21f5) by Comrade1280
- [Toyota Hilux Low Poly](https://sketchfab.com/3d-models/87dc5e8d45724fe6b4b68b1f432976fc) by sebodeweb
- [[HW-XYZ_school] detailed draft of tuk-tuk](https://sketchfab.com/3d-models/916b76665fb9458cac7473bd446cdd98) by iraida (lengthened with a side bench, mirrored for right-hand traffic, new Lao signs)
- [honda-smart-dio-z4-2006-1](https://sketchfab.com/3d-models/ef6060608fe04cacbf6d4c817f494d6c) by Alexander Chen
- [Yellow bicycle](https://sketchfab.com/3d-models/4cc719f387cb4cb4aea6e12a27e06e2e) by Tatyana Volk
- [Gerobak Lumpia](https://sketchfab.com/3d-models/bca4551289cb456dbf2de4ed91e4acfc) by billionlioe (signs repainted)

- `src/bump.js` what people, drivers and things answer when you run into them.
- `src/host.js` the person who walks out of the CDE office to welcome you.

## Browsers

Needs WebGL 2: iOS or Safari 15+, and Chrome, Edge or Firefox from about 2020 on. `vite.config.js` sets how old the JavaScript may be. A browser that cannot run the game gets a message and a Try again button (`index.html`). After a crash or a lost graphics context the game uses a lighter picture for three days (`src/device.js`); add `?phone=light` to the address to try it.
