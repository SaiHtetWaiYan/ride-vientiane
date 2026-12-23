# Help improve Ride Vientiane

Everyone is welcome, whether or not you write code.

## Without code

[Open an issue](https://github.com/SaiHtetWaiYan/ride-vientiane/issues) to:

- report a problem (say which phone or computer and which browser you use)
- tell us about a place that looks wrong, or one that is missing
- correct the Lao words

If you add a photo, please only share one you took yourself.

If a street or building outline is wrong, the best place to fix it is [OpenStreetMap](https://www.openstreetmap.org), where the game's map comes from.

## With code

You need [Node.js](https://nodejs.org) 22.12 or newer.

1. Fork this repository and download your fork.
2. Start the game on your computer:

   ```bash
   npm install
   npm run dev
   ```

   Open the address it prints. Add `?phone` to the address to see the phone version.
3. Make your change on a new branch.
4. Check it:

   ```bash
   npm test
   npm run build
   ```

5. Open a pull request. Say what changed and why, and add a screenshot if it changes how the game looks.

The tests run by themselves on every pull request. When a change is accepted into `main`, the game is published by itself.

[How it works](docs/HOW-IT-WORKS.md) explains what each file does.

## Please keep in mind

- **Speed:** the game aims for 60 frames a second and also has to run on phones.
- **Older browsers:** it should still work in browsers from about 2020.
- **Pictures, sounds and 3D models:** only add ones with a licence that allows sharing. Credit them in `public/credits.html`.
- **Real people:** don't add their names, faces or voices without their permission.
- **Size:** keep each pull request to one change, so it is easy to review.

By contributing, you agree that your code is shared under the [MIT licence](LICENSE).
