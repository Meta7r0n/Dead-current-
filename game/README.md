# Dead Current • The Blackout

**v0.02.4 / Mercer Pharmacy** is a single-player, first-person survival prototype set in downtown Millhaven, NJ. The build is a complete three-wave encounter with an optional endless continuation.

## Walking the block

Six routes connect Mercer Street to two back lanes. On the west side, walk through the Rialto, follow Service Alley south, then return through East End Auto. The Night Owl Diner cuts across the middle. On the east side, head through the garage, circle the utility yard and return via Pharmacy Walk. The Laurel Hotel lobby gives you another way back to the street.

Press M or tap the folded map to pause and see your position. In Field Test, selecting a numbered destination clears the practice targets, restores the projector and puts you at that location. In Survival you travel on foot. Both modes use the same map.

## Mercer Pharmacy

In Field Test, choose **Block map → 9 Pharmacy Walk** to face all three bays from across the street. The shutters start raised. On the left, you can circle the display aisle, pass behind the counter and cut through either opening into the middle passage. The yellow collection tray is empty and reserved for a future pickup.

The middle bay still leads to the Utility Yard. Walk or sprint through the right bay and up the stairs, then turn left at the 02 sign. The larger stockroom opens onto the east awning. To return, follow the low wall back to the landing and walk down. Infected can use both the stairs and the exterior routes.

## Above Mercer Street

Both awnings run the length of the block. From an intact car or van roof, run and jump toward the nearest storefront. Keep moving to catch the lip. The outer edge of each awning is clear for running. Step off to drop back to the street.

The five fire escapes are optional and unmarked. The lowest ladder on each one starts on the awning. Face the rungs at the short end of the platform, then walk forward or use Jump to climb through the opening in the deck. Release forward when you arrive. Turn around to find the next flight at the opposite end, or face the opening you just came through to go back down. Infected can pursue you via vehicles and ladders.

**Truck 04** is optional in both modes. From the west awning, enter Dispatch above Night Owl and approach the brass key. Its pickup reveals the electric utility truck on the map. Approach the rear locker to open it and fit a 36-charge cell. The upgrade lasts for that run, including new waves and Endless. The east awning leads to the pharmacy stockroom. Both rooms are accessible without using a ladder.

In Field Test, you can travel to the nine ground locations. Collecting the key adds **Truck 04** to the block map as a shortcut to the rear locker. Survival has no fast travel.

## Play

For phones, use the [private game link](https://dead-current-millhaven.meta7r0n.chatgpt.site/) in Safari with the owner account. If graphics startup stalls, the loader offers a low-graphics restart. Touch mode selects a smaller texture atlas and starts on Low by default. The game uses WebGL 2. A preview with scripting disabled shows a browser link.

Append `?low=1` to restart with lower graphics and rain off. Use `?touch=1` to show the touch controls on a desktop for layout checks.

Open the HTML in `dist` in a modern desktop browser with WebGL 2 and hardware acceleration. The file works offline, with no installation, account, CDN, or local server. Use an actual browser if a file viewer only shows a preview. Touch controls are included for mobile browsers. Use landscape for a wider view.

**Field Test** starts with an empty street and prevents damage. Press F to bring in an infected. The first summon on an open street appears ahead of you. Move around a truck, wait for the infected to round it, and try the arc projector. The field caps at 12 living infected.

**Climb + melee drill** is in the Field Test block map. Jump when the prompt appears and watch for the approaching infected. Tap melee for a single punch or hold to repeat. Drag on the fist to turn on a touch screen. The first hit interrupts an attack and knocks a standing target back. Two hits take down a full-health infected. Melee uses no charge. An interrupted recharge resumes after your swing. Reopen the map and select the drill again to reset it.

**Climbing** uses the same button as jumping. Stand near an intact car and face a hood, roof or trunk. On vans, climb the hood first, jump again for the cab, then walk onto the rear roof. You can climb dumpsters, crates, barriers, the diner counter, the hotel desk, coffee table and sofa. You can clear low barriers with a running jump. Step off to drop to the ground. Infected can follow you up. Burning wrecks and walls stay off limits.

**Start Survival** sends 5, 8 and 11 infected in successive waves. The counter includes enemies still due to arrive. Direction arrows warn about threats to your sides and rear. Your projector recharges after 24 pulses, or you can recharge it early. Charge and health refill between waves. Clear wave 3 to win, then choose Go Endless to keep playing. Pausing freezes the encounter. Starting a new run clears the old one.

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | WASD | Left stick |
| Sprint | Hold Shift | Push to the edge |
| Look | Mouse or arrow keys | Drag the scene |
| Fire | Left click or hold X | Hold lightning, drag to track |
| Aim | Hold right mouse or Z | Toggle target |
| Jump or climb | Space | Up arrow changes to steps near a ledge |
| Ladder | Walk toward the rungs or press Space | Push toward the rungs or tap the ladder |
| Melee | V, E or middle mouse | Fist |
| Crouch | Hold C | Toggle down arrow |
| Recharge | R | Circular arrow |
| Pause | P or Escape | Pause button |
| Block map | M | Folded map |
| Field Test spawn | F | Spawn infected |

If the mouse stays visible, drag to look, press X to fire, and use P to pause. If Escape releases pointer lock, the game automatically pauses. Switching tabs pauses the run.

The Settings menu offers a frame counter, camera bob, rain, volume, sensitivity, and graphics presets. Low lowers internal resolution and skips the planar reflection pass. Medium and High use reflections. Only preferences are saved, subject to browser storage availability.

## Build and test

Node 22.13+ or 24 and npm are recommended. Use the folder that contains package.json.

```sh
npm ci
npm run dev
```

Use Vite's local address during editing. To typecheck, bundle and run tests, use the following commands.

```sh
npm run build
npm test
npx playwright install chromium
npm run smoke
```

The last two commands are for the browser test. An existing Chromium binary also works through the CHROMIUM_PATH environment variable. SOFTWARE_GL=1 selects software WebGL in headless test environments. The tests exercise the offline HTML without external networking. The browser executable and dependencies are only needed to run the development tools.

Use `npm run build -- --site` from the game folder to also emit a static site into the sibling dist directory. The ordinary build only writes the self-contained HTML to the project’s own dist folder.

## Source map

| File | Responsibility |
| --- | --- |
| src/sim.ts | Fixed 90 Hz simulation, movement, shared navigation field, hits, waves, outcomes |
| src/traverse.ts | Surface heights, ledge detection, climbs, collision and landing |
| src/upper.ts | Awnings, rooms, fire escapes, ride paths and pursuit across floors |
| src/pharmacy.ts | Open storefronts, shelves, pharmacy counter, stairwell and upstairs stockroom |
| src/access.ts | Walkable decks, doors, utility vehicle detailing and mission objects |
| src/hands.ts | First-person glove and sleeve animation for climbs and punches |
| src/block.ts and src/plan.ts | Shared wall and furniture layout, destination points, map drawing |
| src/district.ts and src/cars.ts | Side streets, passageways, interiors, and vehicle panels |
| src/art.ts | Geometry batching, textures, lighting and surface shaders |
| src/city.ts | Facades, trucks, signs, utility poles, street details |
| src/scene.ts | Camera, WebGL, quality presets and reflections |
| src/figures.ts | Articulated infected, shadows, projector model and animation |
| src/weather.ts and src/tracer.ts | Rain, smoke, fire, glow and electrical effects |
| src/input.ts and src/sound.ts | Keyboard, pointer, touch and synthesized audio |
| src/main.ts, src/logo.ts, src/style.css and index.html | State, title artwork, menus and HUD |
| scripts/build.mjs | Inlines CSS, code and the Three.js license into a standalone HTML file |
| tests | Simulation tests and Playwright smoke test |

## Checkpoint scope

One connected city block with nine landmarks, one fictional arc projector, three visual variations of a common infected and synthesized sound. The art, lettering, effects and models are authored in code. Three.js is bundled under its MIT license. Colliders are simplified boxes and character hit volumes. Navigation uses a shared grid. The two upper rooms and all exterior fire escapes are open. Building rooftops, other upper rooms and power equipment remain scenery. Fire is decorative.

This release keeps the original three waves and one fictional arc projector. More weapons and the full art review remain future work. Earlier builds are preserved at /v0023.html, /v0022.html, /v0021.html, /v002.html and /v0011.html.
