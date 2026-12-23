# sunanda2000.github.io

Sunanda's portfolio: a page that is one giant motor shaft, held in place by a live control loop.

- **Navigation is motor control.** Choosing a section sets a target angle, and a simulated PID controller swings the page there.
- **The stator is alive.** Coils around the rim light in three phases as the shaft moves.
- **The robot arm shares the gains.** It solves inverse kinematics for the pen and runs one controller per joint, so bad tuning ruins its handwriting.
- **A watchdog** restores safe gains if the loop goes unstable.
- **Also here:** what a microcontroller does before `main()`, and any character sent over SPI.

## Stack

Plain HTML, CSS and JavaScript in one file, with SVG, Canvas and the Web Audio API. No dependencies and no build step. The typeface is Saira, under the SIL Open Font License.

## Working on it

```sh
npm start      # http://localhost:8000
npm install    # once, for the tests
npm test       # browser tests
```

Facts live in `index.html`: the `JOBS` list near the start of the script, and the text in each section.
