# smartcube

A speedcubing timer for practicing Rubik's cube solves. It runs in the browser on computers and phones.

![The smartcube timer](docs/timer.png)

## Features

- Timer for 15 events, from 2x2x2 to 7x7x7 plus Megaminx, Square-1 and more, with a scramble for each
- Inspection countdown, +2 and DNF penalties, and typed-in times
- Averages (Mo3, Ao5, Ao12, Ao50, Ao100) and a chart that shows whether you're getting faster
- Algorithm lists (OLL, PLL, COLL, WV) with a trainer that can focus on your slowest cases
- Light and dark themes, colors and timer fonts
- Backup files, and import from csTimer

## Try it

**[Open smartcube](https://ericc1532.github.io/smartcube-timer/)**. There is nothing to install.

To run your own copy, download the project and open `index.html`.

On a computer, hold any key until the timer is ready, let go to start, and press any key to stop.
On a phone, hold and tap the screen instead.

Your solves stay in your browser and are never sent anywhere. Use **Settings > Save backup** to keep a copy.

## How it's built

Plain HTML, CSS and JavaScript, with no framework or build step. Built with help from Claude Code.

## Feedback

Found a problem or have an idea? Use **Settings > Send feedback** in the app.

The Nunito and JetBrains Mono fonts are used under the SIL Open Font License (see `fonts/`).
