import type { Concept } from '../types'

export const gameFeel: Concept[] = [
  {
    id: 'coyote-time',
    name: 'Coyote Time',
    aka: ['input forgiveness', 'ledge grace period', 'grace window', 'ledge forgiveness'],
    origin: 'Platformer game design; named for the cartoon coyote who runs off a cliff and only falls once he notices',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Keep accepting an input for a few frames after the moment it technically stopped being valid, so the game honours what the player meant rather than what the frame counter says.',
    useWhen: [
      'players swear they pressed jump and the character just fell off the edge',
      'the controls are technically correct and still feel unfair',
      'people insist they tapped the button right before it disappeared',
      'the game feels stiff and punishing at the edges of every action',
      'testers blame themselves for misses that feel like the game\'s fault',
    ],
    prompt:
      'Audit this interaction for input forgiveness. List every action whose validity depends on a precise moment: jumping off a ledge, landing, a button that hides or moves, a timed window. For each, add two grace windows and give them in milliseconds and in frames at our frame rate. A late window, which keeps the action valid for a short time after the condition ended, such as still allowing a jump just after walking off a platform. An early window, or input buffer, which remembers an input pressed just before it became valid and fires it the moment it can. Start around 80 to 150 ms and tune by playtest, not by feel at the desk. Then state what each window must not allow: double jumps, an action firing twice, or forgiveness that a skilled player can exploit in a way that breaks the design.',
    variants: [
      {
        label: 'App and web interfaces',
        prompt:
          'Apply input forgiveness to this interface. Find the places where a click or tap can land just after the target changed: buttons that move as content loads, menus that close on a slight overshoot, toasts that vanish under the cursor. Give each a grace period or a hover-intent delay, and say how long.',
      },
    ],
    why:
      'Naming both the late window and the input buffer, with a number in frames, gets a concrete mechanic instead of "make the controls more responsive". Asking what the window must not allow keeps the forgiveness from becoming an exploit.',
    watchOut:
      'Too much grace reads as floaty, and players notice when they can jump from thin air. Windows also interact with each other, so tune them together.',
    related: ['hitstop', 'perceived-performance', 'fitts-law', 'principle-of-least-astonishment', 'input-buffering'],
    tags: ['game design', 'game feel', 'input', 'controls', 'forgiveness'],
  },

  {
    id: 'hitstop',
    name: 'Hitstop',
    aka: ['hit pause', 'hitlag', 'freeze frames', 'impact pause'],
    origin: 'Fighting and action game design',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Freeze or slow the action for a handful of frames at the instant a hit lands, so contact registers as weight instead of the attack passing straight through.',
    useWhen: [
      'attacks connect but feel like swinging at air',
      'the combat has no weight even with good sound and particles',
      'heavy and light hits feel the same',
      'players cannot tell whether they actually hit anything',
    ],
    prompt:
      'Add a short freeze at the moment of impact to this game\'s hits. For each attack type, give the freeze length in frames at our frame rate, scaled to the strength of the hit, with light hits around two to four frames and the heaviest several times longer. Say what freezes: usually both attacker and target, while camera shake, particles and sound keep playing so the pause reads as impact rather than a stutter. Say how input works during the freeze, buffered so the next move fires when it ends, and whether the freeze is global or local to the two characters. Then flag where it must be shortened or dropped: rapid multi-hit attacks where pauses stack into slowdown, and online play where a freeze has to stay in sync between players.',
    why:
      'Scaling the pause by strength and keeping effects running through it are the two details that make it read as weight. Input buffering during the freeze stops it from making controls feel laggy.',
    watchOut:
      'Pauses add up. A long combo with a freeze on every hit can slow the game more than anyone intended, so cap the total.',
    related: ['impact-frame', 'coyote-time', 'perceived-performance', 'screen-shake', 'juice'],
    tags: ['game design', 'game feel', 'combat', 'juice', 'feedback'],
  },

  {
    id: 'impact-frame',
    name: 'Impact Frame',
    aka: ['contact frame', 'hit flash', 'smear frame', 'sakuga impact'],
    origin: 'Japanese animation, where a stylised frame marks the moment of contact; borrowed by game VFX',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Mark the single instant of contact with one or a few exaggerated frames, such as inverted colour, high contrast or abstract shapes, so the eye registers the peak before motion resumes.',
    useWhen: [
      'the big moment in the animation goes by without anyone noticing it',
      'the climax of the effect feels flat compared to the build-up',
      'every frame of the animation has the same intensity',
      'the finishing blow looks like any other hit',
    ],
    prompt:
      'Find the moments in this animation or effect that deserve a marked instant of contact, and design one for each. Pick only the peaks, since emphasis on every beat is emphasis on none. For each, describe the frame or frames: duration in frames, the treatment such as colour inversion, a flat high-contrast silhouette, a white flash, radial lines or a smear, and what happens immediately before and after so it has contrast to work against. Say how it pairs with sound and with any freeze on the hit. Then check photosensitivity: no more than three flashes in any one-second period, avoid saturated red flashes, and offer a reduced-motion setting that swaps the flash for something gentler.',
    why:
      'Restricting it to peaks and asking for the frames on either side keeps it from turning into constant noise. The flash limit is one most people forget until review.',
    watchOut:
      'Full-screen flashes are a seizure risk. Treat the three-flashes-per-second limit as a hard rule, not a style choice.',
    related: ['hitstop', 'visual-hierarchy', 'accessibility-audit'],
    tags: ['animation', 'game feel', 'vfx', 'emphasis', 'motion'],
  },

  {
    id: 'input-buffering',
    name: 'Input Buffering',
    aka: ['jump buffering', 'jump buffer', 'input queue', 'buffered input', 'early input window'],
    origin: 'Fighting game and platformer design',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Remember a button press made slightly too early and perform it the first frame it becomes legal, so the player is not punished for being a fraction ahead of the game.',
    useWhen: [
      'I press jump just before landing and nothing happens',
      'combos drop even though I am sure I hit the next button',
      'the controls eat inputs when I mash',
      'the character ignores what I press while an attack is still finishing',
      'players have to wait for the animation to end before pressing anything',
    ],
    prompt:
      'Add an input buffer to this game. List every state where the player can press a button that is not yet allowed: in the air before landing, during an attack\'s recovery, during a freeze on hit, during a menu transition. For each, say whether the press is stored, how long it is kept in milliseconds and in frames at our frame rate (a starting point is 4 to 10 frames), and what happens when it expires. Decide what the buffer holds: only the most recent press, or a short queue, and which actions win if two are buffered. Store the press as an event with a timestamp, not as a "button is held" check, so a tap that is already released still counts. Then say what the buffer must not do: fire an action the player has since changed their mind about, for example by pressing a different direction, or let a held button repeat an action the player only meant once.',
    why:
      'Storing a timestamped press event rather than polling the held state is the detail most first implementations miss, and it is why short taps get dropped. Asking what cancels a buffered input stops the buffer from doing things the player no longer wants.',
    watchOut:
      'Long buffers make the game act on stale intent, which feels just as wrong as dropped inputs. Pair it with the late window from coyote time and tune both together.',
    related: ['coyote-time', 'hitstop', 'animation-cancelling', 'perceived-performance'],
    tags: ['game design', 'game feel', 'input', 'controls', 'forgiveness'],
  },

  {
    id: 'screen-shake',
    name: 'Screen Shake',
    aka: ['camera shake', 'trauma', 'trauma-based shake', 'camera trauma', 'shake trauma model'],
    origin: 'Action game feedback; the trauma model was presented by Squirrel Eiserloh in his GDC talk on juicing cameras with math',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Briefly jolt the camera on big events, ideally driven by a single decaying trauma value so shakes stack sensibly and fade smoothly instead of jittering at random.',
    useWhen: [
      'explosions look like they happen to someone else',
      'the camera wobble looks jittery and cheap',
      'several hits at once make the camera go completely crazy',
      'big impacts have no physical punch on screen',
      'players complain the camera shaking makes them feel sick',
    ],
    prompt:
      'Design camera shake for this game using a trauma model. Keep one trauma value between 0 and 1. Events add to it (give an amount for each event type, so a small hit adds little and an explosion adds a lot), it is clamped at 1, and it decays linearly over time. Drive the actual shake from trauma squared or cubed, not trauma itself, so small amounts are barely visible and large ones are dramatic. Sample smooth noise such as Perlin noise over time for each axis, rather than a new random number each frame, so the motion reads as a shake rather than jitter. Say which axes move: translation, and rotation around the view axis, which often reads better in 2D. Apply the shake as an offset on top of the camera\'s normal position, never by moving the camera itself, so it cannot drift. Then give an accessibility setting that scales or disables it, and list moments where it must stay off, such as menus and precise aiming.',
    why:
      'Squaring trauma and sampling smooth noise are the two non-obvious steps that turn shake from random jitter into something that scales with the event. Applying it as an offset prevents the common bug where the camera ends up somewhere else.',
    watchOut:
      'Shake is one of the most common motion sickness triggers. Ship the slider, and keep shake low in first person where the whole view moves.',
    related: ['hitstop', 'impact-frame', 'camera-damping', 'juice', 'accessibility-audit'],
    tags: ['game design', 'game feel', 'camera', 'juice', 'feedback'],
  },

  {
    id: 'camera-look-ahead',
    name: 'Camera Look-Ahead',
    aka: ['camera lead', 'look-ahead', 'forward focus', 'camera offset in movement direction', 'projected focus'],
    origin: 'Side-scrolling camera design, surveyed in Itay Keren\'s "Scroll Back" talk and article on side-scroller cameras',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Shift the camera ahead of the player in the direction they are moving or aiming, so they see what they are about to run into rather than what they have already passed.',
    useWhen: [
      'enemies appear on screen too late to react to',
      'the player is always dead centre and half the screen shows where I have been',
      'running fast means I keep hitting things I could not see',
      'the camera snaps sideways every time I turn around',
    ],
    prompt:
      'Add look-ahead to this game\'s camera. Decide what drives the lead: movement velocity, facing direction, aim direction, or a mix, and say how far ahead the camera goes at full speed, as a fraction of the screen. Ease the lead in and out rather than snapping, and add hysteresis so a quick turn or a single step back does not swing the camera across the screen: the lead should only flip after the player has committed to the new direction for a short time or distance. Handle vertical lead separately from horizontal, since jumping should not throw the view up and down; many platformers only move vertically when the player lands on a new height. Then list where look-ahead must be overridden: at level edges, in rooms with a fixed framing, and when a boss or point of interest should stay in view.',
    why:
      'Hysteresis on direction change and separate vertical rules are what keep the camera from swinging, which is the usual complaint once a basic lead is added.',
    watchOut:
      'Too much lead puts the character near the screen edge and makes close-range action hard to read. Lead in first person is usually unnecessary.',
    related: ['camera-damping', 'screen-shake', 'visual-hierarchy'],
    tags: ['game design', 'game feel', 'camera', 'platformer', 'framing'],
  },

  {
    id: 'camera-damping',
    name: 'Camera Damping',
    aka: ['camera smoothing', 'camera lag', 'smooth follow', 'critically damped spring', 'camera dead zone', 'camera window'],
    origin: 'Real-time camera practice in games and control systems',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Have the camera follow its target with controlled lag, using a spring or exponential smoothing and a dead zone, so it feels steady without losing the player.',
    useWhen: [
      'the camera is glued to the character and every tiny movement shakes the view',
      'the camera feels laggy and swims behind the player',
      'the follow behaves differently at 30 and 144 frames per second',
      'the view stutters when the character moves at speed',
      'the camera overshoots and wobbles when the player stops',
    ],
    prompt:
      'Review and fix how this camera follows its target. First add a dead zone or camera window: a region in which the target can move without the camera moving at all. Outside it, smooth the follow. If the code does "position = lerp(position, target, k)" every frame, replace it with a frame-rate-independent form such as lerp(position, target, 1 - exp(-rate * dt)), or a critically damped spring, and explain why a fixed factor per frame behaves differently at different frame rates. Give the smoothing as a time constant or half-life in seconds rather than an unexplained factor. Say whether the camera updates after the target has moved in the same frame, since updating before or in a different update loop causes visible stutter. Use separate settings per axis if horizontal and vertical need different feel, and say what snaps instantly, such as a respawn or a cut.',
    why:
      'Naming the exp(-rate * dt) form and the update order targets the two bugs behind most camera stutter and frame-rate-dependent lag. Asking for a half-life gives a tunable number instead of a magic constant.',
    watchOut:
      'Heavy smoothing is a substitute for good framing only up to a point. If players fight the camera, the dead zone or lead is usually wrong, not the damping.',
    related: ['camera-look-ahead', 'screen-shake', 'magic-numbers-constants', 'easing-curves'],
    tags: ['game feel', 'camera', 'smoothing', 'frame rate', 'programming'],
  },

  {
    id: 'movement-curves',
    name: 'Acceleration and Deceleration Curves',
    aka: ['acceleration curve', 'deceleration curve', 'friction curve', 'movement curves', 'ground friction', 'time to top speed', 'turnaround speed'],
    origin: 'Platformer and character controller design',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Shape how fast a character reaches top speed, stops and turns around, as separately tuned values, because those few frames decide whether movement feels snappy, slippery or heavy.',
    useWhen: [
      'the character feels like it is on ice',
      'movement is twitchy and starts at full speed instantly',
      'turning around feels sluggish',
      'I overshoot every small platform',
      'the character stops dead the moment I let go and it looks robotic',
    ],
    prompt:
      'Tune this character\'s ground movement with separate curves for each phase. Give each as a time in frames at our frame rate as well as a rate: time from standing to top speed, time from top speed to stop when input is released, and time to reverse direction when the player pushes the other way. Make the turnaround its own value, usually faster than stopping, because players expect to reverse quickly. Say whether each phase is linear or curved, and whether small stick deflection gives slower top speed. Give the same set for other surfaces, such as ice or mud, as multipliers rather than new code paths. Then check the result against the level: can the player stop on the smallest platform, and line up a jump without overshooting? Report the values in a table so a designer can change them without reading code.',
    why:
      'Separating turnaround from deceleration is the instruction people forget, and it is where most "slippery" complaints come from. Stating times in frames makes the feel something designers can compare and tune.',
    watchOut:
      'Realistic inertia often plays worse than it looks. Tune for control first and add weight through animation and sound if needed.',
    related: ['air-control', 'momentum-preservation', 'weight-and-heft', 'magic-numbers-constants'],
    tags: ['game design', 'game feel', 'movement', 'controls', 'platformer'],
  },

  {
    id: 'air-control',
    name: 'Air Control',
    aka: ['aerial steering', 'mid-air control', 'air acceleration', 'air strafing'],
    origin: 'Platformer and first-person shooter movement design',
    domains: ['games', 'design'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Decide how much the player can steer once they leave the ground, from none to full, since it trades realism and commitment against precision and forgiveness.',
    useWhen: [
      'once I jump I cannot correct anything and miss the platform',
      'the character changes direction in mid-air like it has a jetpack',
      'jumping feels unfair because you are locked in on takeoff',
      'mid-air movement feels completely different from walking',
    ],
    prompt:
      'Define the in-air movement rules for this character. Give air acceleration, air deceleration and air turnaround as fractions of the ground values, and say whether top speed in the air is capped at the speed the player jumped with. State whether releasing the stick in the air keeps horizontal speed or bleeds it off, since many games keep it and players rely on that. Decide whether the player can reverse direction fully in the air, and whether some actions, such as a wall jump or a dash, temporarily remove control so the move cannot be cancelled by holding the stick. Explain the design intent: committed jumps for a deliberate, weighty game, or high control for precision platforming. Then test against the hardest jump in the level and say whether the values make it fair.',
    why:
      'Asking whether control is locked after specific moves catches the common bug where holding the stick cancels a wall jump. Tying values to design intent keeps the answer from being a random number.',
    watchOut:
      'Air control interacts with momentum. If speed carries through jumps, unlimited air acceleration can become an exploit, as strafe-jumping did in Quake-engine games.',
    related: ['movement-curves', 'variable-jump-height', 'momentum-preservation', 'coyote-time'],
    tags: ['game design', 'game feel', 'movement', 'jumping', 'platformer'],
  },

  {
    id: 'variable-jump-height',
    name: 'Variable Jump Height',
    aka: ['short hop', 'jump cut', 'release to cut jump', 'hold for higher jump', 'analogue jump'],
    origin: 'Platformer design, a staple since the 8-bit era',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Let the player control jump height by how long they hold the button, usually by cutting upward speed or raising gravity when the button is released.',
    useWhen: [
      'every jump is the same height and I keep hitting my head',
      'there is no way to do a small hop',
      'the jump feels like a fixed animation rather than something I control',
      'tapping and holding the button do exactly the same thing',
    ],
    prompt:
      'Implement variable jump height for this character. Pick one method and explain it: on release, multiply upward velocity by a factor such as 0.5, or switch to a higher gravity until the apex. Give the minimum jump height from a single-frame tap and the maximum from a full hold, in tiles or metres, and check that both are useful in the level. Only apply the cut while the character is still rising, so releasing on the way down does nothing. Decide what happens when a jump is buffered or triggered by coyote time and the button is already released by the time it fires: it should give the short jump, not the full one. Exclude jumps the player did not start, such as springs, bounces off enemies or knockback, unless the design wants them cut too. Give all values as named constants.',
    why:
      'The buffered-and-already-released case and the exclusion of springs and knockback are the edge cases that produce strange jumps in testing. Asking for both extremes in level units checks the range is actually used.',
    watchOut:
      'A very low minimum jump makes accidental taps feel weak. Some games read the hold for a few frames before committing.',
    related: ['apex-hang', 'fast-fall', 'input-buffering', 'coyote-time'],
    tags: ['game design', 'game feel', 'jumping', 'platformer', 'controls'],
  },

  {
    id: 'apex-hang',
    name: 'Apex Hang',
    aka: ['gravity modulation', 'hang time', 'falling gravity multiplier', 'asymmetric gravity', 'jump arc tuning'],
    origin: 'Platformer design; defining a jump by height and time to apex was set out in Kyle Pittman\'s GDC talk "Building a Better Jump"',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Change gravity across the jump, lighter near the peak and heavier on the way down, so the arc feels controlled at the top and decisive on landing.',
    useWhen: [
      'the jump feels floaty',
      'the character drifts down like a balloon',
      'jumping feels like a perfect parabola and somehow wrong',
      'there is no time to line up at the top of the jump',
      'I cannot change the jump without breaking every level',
    ],
    prompt:
      'Rework this jump by defining it in terms designers can reason about: jump height and time to reach the apex, then derive gravity and initial velocity from them (gravity = 2 * height / time squared, initial velocity = 2 * height / time). Use a different gravity for the fall, usually stronger, by defining a separate time to fall from the apex. Add an apex band: when vertical speed is close to zero and the button is held, reduce gravity for a few frames so the player has a moment to aim. Cap fall speed with a terminal velocity. Give every value in frames or seconds at our frame rate and in tiles, and show the resulting horizontal jump distance at top run speed. Then list which level gaps and heights depend on these values, so a change can be checked.',
    why:
      'Deriving gravity from height and time to apex turns jump tuning into two understandable numbers instead of guessing at gravity. The extra fall gravity and the apex band are what remove floatiness while keeping control at the peak.',
    watchOut:
      'Every change to the arc changes which gaps are possible. Keep a test level with the critical jumps and re-run it after each tweak.',
    related: ['variable-jump-height', 'fast-fall', 'air-control', 'magic-numbers-constants'],
    tags: ['game design', 'game feel', 'jumping', 'gravity', 'platformer'],
  },

  {
    id: 'fast-fall',
    name: 'Fast Fall',
    aka: ['fastfall', 'fast falling', 'down to drop faster', 'dive'],
    origin: 'Platform fighter and platformer design',
    domains: ['games', 'design'],
    intents: ['structure'],
    oneLiner:
      'Let the player press down in the air to fall faster on demand, giving them control over the descent and not only the rise.',
    useWhen: [
      'I spend too long waiting to come back down',
      'there is no way to get to the ground quickly after a jump',
      'advanced players want more control over landing timing',
      'aerial attacks are hard to time because the descent is always the same',
    ],
    prompt:
      'Add a player-triggered faster fall to this character. Say how it is triggered: tapping or holding down while in the air, and whether only after the apex or at any time. Say what it does: set fall speed straight to a higher value, or raise gravity, and give the new terminal velocity as a multiple of the normal one. Decide whether it can be cancelled, and how it interacts with a drop-through platform input, since both often use down and must not fight each other. Check analogue sticks: a slight downward tilt while running off a ledge should not trigger it, so require a firm flick or a threshold. Then give the landing feedback that makes it read: a heavier sound, a little dust, perhaps a short squash on landing.',
    why:
      'The conflict with drop-through platforms and accidental triggering from a slight tilt are the two problems that show up as soon as players try it.',
    watchOut:
      'In games with mostly casual players a fast fall can go unused. It earns its place when timing landings matters, as in combat or speed-running.',
    related: ['apex-hang', 'variable-jump-height', 'dead-zones-response-curves', 'squash-and-stretch'],
    tags: ['game design', 'game feel', 'jumping', 'platformer', 'controls'],
  },

  {
    id: 'corner-correction',
    name: 'Corner Correction',
    aka: ['corner nudge', 'ledge nudge', 'head bump correction', 'collision forgiveness'],
    origin: 'Platformer design; Celeste is a frequently cited example',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'When the player clips the corner of a block by a few pixels, quietly slide them around it instead of stopping them dead.',
    useWhen: [
      'I hit my head on the corner of a ceiling and the jump stops',
      'the jump fails because I was one pixel off',
      'dashing into the edge of a platform stops me cold',
      'collisions feel pixel-perfect in a bad way',
    ],
    prompt:
      'Add corner correction to this character controller. When the character moves up into a ceiling and the overlap is only at the edge, within a small number of pixels (a starting point is a few pixels at our art resolution), shift them sideways just enough to clear the corner and keep their vertical speed. Do the same when moving horizontally into the lip of a platform during a jump or dash: nudge them up onto it if they are only a few pixels short. Only correct in the direction that clears the obstacle, never into another wall, and test the nudged position for collision before applying it. Then list where it must not apply, such as narrow gaps meant to be precise, and say how to visualise the correction in a debug mode so it can be tuned.',
    why:
      'Requiring a collision check on the nudged position and a debug view stops the correction from pushing the player into walls, which is the bug that makes teams remove it.',
    watchOut:
      'Too large a correction is visible and makes collisions feel inconsistent. Keep it small enough that players never notice it happening.',
    related: ['coyote-time', 'input-buffering', 'step-offset'],
    tags: ['game design', 'game feel', 'collision', 'forgiveness', 'platformer'],
  },

  {
    id: 'step-offset',
    name: 'Step Offset',
    aka: ['step-up', 'step height', 'max step height', 'stair stepping', 'step climb'],
    origin: 'Character controller practice; exposed as a setting in common engines such as Unity and Unreal',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Let a walking character climb small ledges and stairs automatically up to a set height, so tiny bumps in the geometry do not stop them.',
    useWhen: [
      'the character gets stuck on a tiny bump in the floor',
      'walking up stairs is jittery or impossible',
      'the player catches on the edge of every kerb and rug',
      'stairs need a hidden ramp to be walkable',
    ],
    prompt:
      'Set up step-up handling for this character controller. Give the maximum step height in world units and relate it to the character\'s size and the level\'s standard stair height. Describe the method: detect a blocking obstacle at foot level, check there is room above it for the character, then move them up and onto it. Smooth the camera and the visual mesh over the step so the view does not jump on every stair, while the collision position moves instantly. Make sure stepping down is handled too, by snapping to the ground when the drop is within the step height, so the character does not briefly become airborne going downstairs. Then list places where stepping must not happen, such as ledges meant to need a jump, and how designers can mark them.',
    why:
      'Separating the instant collision move from the smoothed visual and camera, and handling the step down, are the two details that stop stairs from feeling juddery.',
    watchOut:
      'A large step height lets players walk up things meant to block them. Check level boundaries and climbable-looking props after changing it.',
    related: ['slope-handling', 'corner-correction', 'camera-damping'],
    tags: ['game feel', 'character controller', 'collision', 'movement', 'level design'],
  },

  {
    id: 'slope-handling',
    name: 'Slope Handling',
    aka: ['slope limit', 'walkable floor angle', 'ground snapping', 'slope sliding', 'slope speed'],
    origin: 'Character controller practice in 2D and 3D games',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Decide how a character moves on angled ground: what counts as walkable, how speed changes, and how they stay attached to the surface going downhill.',
    useWhen: [
      'the character bounces down hills instead of running down them',
      'running uphill is much slower or faster than it should be',
      'the player slides off gentle ramps',
      'the character can climb walls by jumping into them repeatedly',
      'walking over the top of a hill launches me into the air',
    ],
    prompt:
      'Define slope behaviour for this character controller. Give the maximum walkable angle and say what happens beyond it: slide, block, or allow with a speed penalty. Project movement onto the ground plane so the character moves along the slope at the intended speed, then decide deliberately whether uphill and downhill speeds differ. Add ground snapping: when moving over a crest or downhill, stick the character to the surface within a small distance so they do not go briefly airborne, and turn snapping off when they jump. Make sure jumping on a steep slope does not let them climb an unwalkable wall by repeated jumps. Say how the character\'s visual orientation follows the slope, and how slope affects the jump direction. Then give a test course of slopes at several angles to check each rule.',
    why:
      'Ground snapping and the repeated-jump wall climb are the two slope bugs almost every controller ships with first. Asking for a test course turns feel into something checkable.',
    watchOut:
      'Physics-based characters fight slope rules. If you use a rigidbody controller, expect to override friction and gravity on slopes explicitly.',
    related: ['step-offset', 'movement-curves', 'momentum-preservation'],
    tags: ['game feel', 'character controller', 'movement', 'collision', 'physics'],
  },

  {
    id: 'animation-cancelling',
    name: 'Animation Cancelling',
    aka: ['animation canceling', 'cancel windows', 'move cancelling', 'interruptible frames', 'recovery cancelling'],
    origin: 'Fighting and action game design',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Allow specific actions to interrupt an animation at defined frames, so the game stays responsive while the commitment of each action remains a deliberate design choice.',
    useWhen: [
      'once I start an attack I am stuck watching it play out',
      'the combat feels sluggish even though the animations look great',
      'players found a way to skip the slow part of every move',
      'dodging cannot interrupt anything so I get hit unfairly',
    ],
    prompt:
      'Design the cancel rules for this game\'s actions. Break each action into startup, active and recovery frames at our frame rate. For each, list which other actions can interrupt it and from which frame, as a table: for example a dodge can cancel recovery but not startup, and an attack can chain into the next only after it connects. State the cost each action is supposed to carry, such as risk on a whiff or a stamina cost, and check that no cancel removes that cost. Decide whether cancels are allowed only on hit or also on a miss. Say how inputs pressed before a cancel window opens are buffered. Then check every pair for loops, where two moves cancel into each other forever, and say how the animation blends so a cancel does not pop visually.',
    why:
      'A frame table of who can cancel what, plus the check that no cancel removes an action\'s cost, turns a vague responsiveness complaint into a balance-aware design. The loop check catches infinite combos early.',
    watchOut:
      'Cancels that exist only because of an animation bug become part of the game once players find them. Decide which accidental cancels to keep as features before launch.',
    related: ['input-buffering', 'hitstop', 'telegraphing', 'state-pattern'],
    tags: ['game design', 'combat', 'animation', 'responsiveness', 'controls'],
  },

  {
    id: 'animation-principles',
    name: 'Twelve Principles of Animation',
    aka: ['animation principles', 'anticipation', 'follow-through', 'overlapping action', 'overshoot', 'Disney principles'],
    origin: 'Frank Thomas and Ollie Johnston, "The Illusion of Life: Disney Animation" (1981)',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Use the classic animation principles, especially anticipation, follow-through, overlapping action and overshoot, to make motion read clearly and feel alive.',
    useWhen: [
      'the animation is technically smooth but looks lifeless',
      'everything starts and stops at once and looks robotic',
      'the character moves like a puppet',
      'the UI transitions look mechanical',
      'it is hard to tell what the character is about to do',
    ],
    prompt:
      'Critique this animation against the twelve principles of animation, focusing on the ones that matter most in a game: anticipation, follow-through and overlapping action, overshoot and settle, slow in and slow out, arcs, and timing. For each, say where it is missing and what to add, with frame counts at our frame rate. Then adjust for interactivity: anticipation delays the action the player asked for, so keep it short on player moves (a few frames, or move it into the recovery of the previous action) and generous on enemy attacks, where it warns the player. Put follow-through and overlap on secondary parts such as hair, cloth and weapons, so they can continue after the main body is already free to act. List any principle that would cost responsiveness and how to keep the look without the delay.',
    why:
      'The twist for games is that anticipation on the player\'s own actions costs responsiveness, while on enemies it is essential. Moving follow-through onto secondary parts keeps the look without locking controls.',
    watchOut:
      'Film timing applied to player characters makes controls feel late. Judge every added frame of player anticipation by how it plays, not by how it looks in the editor.',
    related: ['squash-and-stretch', 'easing-curves', 'telegraphing', 'animation-cancelling'],
    tags: ['animation', 'game feel', 'motion', 'principles', 'character'],
  },

  {
    id: 'squash-and-stretch',
    name: 'Squash and Stretch',
    aka: ['squash & stretch', 'jelly deformation', 'volume-preserving scale', 'landing squash'],
    origin: 'One of the twelve principles of animation from Disney\'s animators',
    domains: ['games', 'design'],
    intents: ['structure'],
    oneLiner:
      'Deform an object along its motion, stretching when it moves fast and squashing on impact while keeping its volume, so it reads as flexible and alive.',
    useWhen: [
      'the character looks stiff when it jumps and lands',
      'the bouncing ball looks like a rigid disc',
      'landings have no impact',
      'the sprite feels like a cardboard cutout',
    ],
    prompt:
      'Add squash and stretch to this game\'s key motions. For each event, such as jump takeoff, peak, landing, hit and a button press in the UI, give the scale on each axis and how many frames it lasts at our frame rate. Preserve volume: if height scales by a factor, width scales by roughly its inverse. Scale around the correct pivot, usually the feet for a landing, so the character does not appear to sink into or float above the ground. Drive it from the event, such as landing speed, so a big fall squashes more than a small hop. Ease back to normal with a little overshoot. Apply it to the visual only, never the collision shape. Then say how strong it should be for the art style, since subtle values suit realistic art and large values suit cartoon styles.',
    why:
      'The pivot at the feet and keeping it off the collision shape are the two details that stop it from causing visual or gameplay bugs. Scaling by landing speed makes it informative rather than decorative.',
    watchOut:
      'Strong squash on a realistic character looks wrong. Match the amount to the style, and keep it off text and icons the player must read.',
    related: ['animation-principles', 'easing-curves', 'juice', 'impact-frame'],
    tags: ['animation', 'game feel', 'juice', 'motion', 'deformation'],
  },

  {
    id: 'easing-curves',
    name: 'Easing Curves',
    aka: ['easing functions', 'tweening', 'ease in out', 'interpolation curves', 'Penner easing', 'motion curves'],
    origin: 'Animation practice; Robert Penner\'s easing equations became the standard set used by most tweening libraries',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Choose the curve a value follows as it changes over time, so movement accelerates and settles naturally instead of moving at constant speed.',
    useWhen: [
      'the menus slide in like a robot',
      'motion starts and stops abruptly',
      'things move at a constant speed and look cheap',
      'the bounce in the animation looks wrong',
      'transitions feel slow even though they are short',
    ],
    prompt:
      'Review every animated transition in this game or interface and assign an easing curve and duration to each. Use ease-out for things entering or responding to the player, so they react immediately and settle, ease-in for things leaving, and ease-in-out for things moving from one place to another on screen. Avoid ease-in on anything triggered by player input, since it delays visible response. Use overshoot, such as back or elastic curves, sparingly and only where the style supports it. Give durations in milliseconds, keep frequent transitions short, and make durations scale with distance where objects travel different lengths. Collect the curves into a small named set so the whole game moves consistently. Then flag interrupted animations: say how a tween that is cancelled halfway continues from its current value rather than jumping.',
    why:
      'The rule against ease-in on player-triggered motion and the interrupted-tween check are the parts that affect responsiveness. A small named set keeps the motion language consistent.',
    watchOut:
      'Elaborate curves on every element make an interface feel busy and slow. Respect reduced-motion settings for large movements.',
    related: ['animation-principles', 'perceived-performance', 'camera-damping', 'squash-and-stretch'],
    tags: ['animation', 'motion', 'ui', 'game feel', 'tweening'],
  },

  {
    id: 'root-motion',
    name: 'Root Motion',
    aka: ['animation-driven movement', 'root bone motion', 'in-place versus root motion', 'motion extraction'],
    origin: 'Character animation practice in 3D game engines',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Move the character using the motion recorded in the animation\'s root bone rather than code, trading control responsiveness for movement that matches the animation exactly.',
    useWhen: [
      'the feet slide across the floor while walking',
      'the character moves but the animation does not match the speed',
      'attacks lunge forward in the animation but the character stays put',
      'the controls feel heavy since we switched to animation-driven movement',
      'networked characters drift out of sync with their animation',
    ],
    prompt:
      'Decide where this game should use root motion and where code should drive movement. For each kind of movement, such as locomotion, attacks, dodges, climbing and cutscenes, say which approach fits and why: root motion matches feet and body exactly, while code-driven movement responds instantly and is easier to tune. A common split is code-driven locomotion with root motion for attacks and set-piece moves. For root motion, say how it is blended with player input, how collisions stop it, and how it interacts with slopes and steps. For code-driven movement, say how the animation playback speed is matched to actual speed to avoid foot sliding. Then cover networking: which side computes the motion, and how it is kept in sync.',
    why:
      'Asking for a per-movement decision instead of a global switch leads to the common hybrid, and the networking and collision questions are where root motion usually causes trouble later.',
    watchOut:
      'Root motion locomotion can make controls feel delayed, because the character only moves as fast as the animation allows. Test responsiveness before committing.',
    related: ['motion-matching', 'inverse-kinematics', 'movement-curves', 'animation-cancelling'],
    tags: ['animation', 'character controller', 'movement', '3d', 'game engine'],
  },

  {
    id: 'motion-matching',
    name: 'Motion Matching',
    aka: ['pose matching', 'motion database search', 'data-driven locomotion'],
    origin: 'Developed at Ubisoft and presented by Simon Clavet at GDC 2016, used for For Honor',
    domains: ['games', 'engineering'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Instead of a hand-built animation state machine, search a large database of motion capture every few frames for the clip whose pose and future trajectory best match what the player wants.',
    useWhen: [
      'our locomotion state machine has become an unmaintainable web of transitions',
      'starts, stops and turns look canned no matter how many blends we add',
      'we have hours of motion capture and no good way to use it',
      'the character pivots unnaturally when changing direction',
    ],
    prompt:
      'Evaluate whether this project should use motion matching for locomotion. Explain the method: at a regular interval, build a query from the current pose (such as foot positions and velocities) and the desired future trajectory from player input, then find the closest frame in an animation database and blend to it. Say what data it needs: unstructured motion capture covering starts, stops, turns and speeds, often captured as long "dance cards" of movement. List the costs: capture volume, memory, search time per frame and tools for tuning feature weights. Compare it with a state machine plus blend spaces for our scope. If we proceed, say how the desired trajectory is generated from input so responsiveness is not lost, and how to debug a bad match.',
    why:
      'Naming the query, the trajectory and the data requirement makes the evaluation concrete. Asking how input becomes a trajectory addresses the main risk, which is that the character moves naturally but responds late.',
    watchOut:
      'Without a large, well-covered database, motion matching looks worse than a good state machine. It is a pipeline decision as much as a code one.',
    related: ['root-motion', 'inverse-kinematics', 'procedural-animation', 'build-vs-buy'],
    tags: ['animation', 'locomotion', 'motion capture', 'character', 'game engine'],
  },

  {
    id: 'inverse-kinematics',
    name: 'Inverse Kinematics',
    aka: ['IK', 'foot planting', 'foot IK', 'two-bone IK', 'look-at IK', 'hand IK'],
    origin: 'Robotics, adopted for character animation',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Work out joint angles from where a hand or foot needs to be, so characters plant feet on uneven ground, grip objects and look at targets.',
    useWhen: [
      'the feet float above the stairs or sink into slopes',
      'hands do not line up with the weapon or the ledge',
      'the character stares straight ahead while talking to someone beside them',
      'the feet slide while the character stands still',
    ],
    prompt:
      'Add inverse kinematics where this character needs to meet the world. For feet: trace down from each foot to find the ground, place the foot at the hit point aligned to the surface normal, and lower the pelvis by the amount needed so the lower foot can reach, otherwise the leg stretches. Blend the effect in and out by speed and state, usually full when standing and reduced when running or in the air. For hands, use IK to hold weapons and props with both hands and to grab ledges. For the head and eyes, use a look-at with angle limits so the neck never twists past what is natural. Say which solver suits each case, such as two-bone IK for limbs, and how it is ordered relative to the base animation. List where IK should switch off to avoid popping.',
    why:
      'Lowering the pelvis and blending IK by speed are the steps that separate convincing foot planting from stretched legs and jittering feet.',
    watchOut:
      'IK traces on noisy collision make feet jitter. Smooth the targets over time and use simplified collision for foot traces.',
    related: ['procedural-animation', 'root-motion', 'motion-matching', 'slope-handling'],
    tags: ['animation', 'ik', 'character', '3d', 'procedural'],
  },

  {
    id: 'procedural-animation',
    name: 'Procedural Animation',
    aka: ['runtime animation', 'procedural locomotion', 'physics-based animation', 'code-driven animation'],
    origin: 'Real-time animation practice in games and simulation',
    domains: ['games', 'engineering'],
    intents: ['decide', 'ideate'],
    oneLiner:
      'Generate or adjust motion with code at runtime, from simple springs on secondary parts to full legged locomotion, so movement reacts to the actual situation.',
    useWhen: [
      'creatures with many legs would need hundreds of hand-made animations',
      'the character never reacts to the terrain it walks on',
      'canned animations look repetitive',
      'tails, antennae and cloth hang stiff no matter what the body does',
    ],
    prompt:
      'Identify where procedural animation would help this game and design it. Separate three levels: secondary motion on top of authored animation, such as springs on tails, ears and cables; adjustments to authored animation, such as leaning into turns, IK foot placement and aiming; and fully procedural motion, such as legs that step to targets chosen from the body\'s movement. For each candidate, give the method, the parameters a designer tunes, and how it is kept stable at different frame rates. Explain how procedural layers blend with authored animation, and when the authored pose should win. Then list failure modes to test: jitter at low frame rates, limbs crossing, and unusual states such as standing on a moving platform.',
    why:
      'Breaking it into three levels keeps the answer from defaulting to "do everything procedurally", and the frame rate and failure-mode questions are what keep runtime animation from looking broken.',
    watchOut:
      'Procedural motion can feel weightless without animator input. Keep artists in the loop for timing and posing.',
    related: ['inverse-kinematics', 'active-ragdoll', 'motion-matching', 'camera-damping'],
    tags: ['animation', 'procedural', 'character', 'physics', 'programming'],
  },

  {
    id: 'active-ragdoll',
    name: 'Ragdoll and Active Ragdoll',
    aka: ['ragdoll', 'ragdoll physics', 'powered ragdoll', 'physical animation', 'physics-driven character'],
    origin: 'Physics-based character animation in games',
    domains: ['games', 'engineering'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Simulate a character as linked physical bodies, either limp on death or powered by joint motors that try to follow an animation, so it reacts to forces in the world.',
    useWhen: [
      'every death animation looks the same',
      'hits do not physically move the character',
      'characters fall through stairs and play an animation in mid-air',
      'bodies twitch and fold into impossible shapes after death',
      'we want characters to stumble and recover rather than play a canned reaction',
    ],
    prompt:
      'Design physics-driven character behaviour for this game. Decide between a passive ragdoll, which takes over when the character dies or is knocked out, and an active ragdoll, where joint motors drive the physical body toward the animated pose so it can be pushed and still recover. For a passive ragdoll, describe the handover: match velocities from the animation so the body does not snap, set joint limits per joint, and add damping so bodies settle instead of jittering. For an active ragdoll, give the motor strength per body region, how it weakens on a hit and recovers, and how balance is kept. Describe the return to animation, such as a get-up blended from the ragdoll pose. Then cover performance: how many ragdolls can run at once and when they freeze or sleep.',
    why:
      'Matching velocities at handover and setting per-joint limits and damping are the steps that stop the snapping and twitching that make ragdolls look cheap.',
    watchOut:
      'Active ragdolls are hard to make controllable. If precise movement matters, keep the gameplay body animation-driven and use physics as a visual layer.',
    related: ['procedural-animation', 'inverse-kinematics', 'hitstop', 'weight-and-heft'],
    tags: ['animation', 'physics', 'ragdoll', 'character', 'combat'],
  },

  {
    id: 'juice',
    name: 'Juice',
    aka: ['game juice', 'juiciness', 'game feel polish', 'juice it or lose it'],
    origin: 'Popularised by the GDC talk "Juice It or Lose It" by Martin Jonasson and Petri Purho',
    domains: ['games', 'design'],
    intents: ['ideate', 'critique'],
    oneLiner:
      'Add generous, layered feedback such as motion, particles, sound and camera effects to every player action, so the game feels alive and satisfying even with the same rules.',
    useWhen: [
      'the game works but feels lifeless',
      'the prototype is fun on paper but nobody smiles playing it',
      'actions feel like changing numbers in a spreadsheet',
      'the game feels like a placeholder even after the art went in',
    ],
    prompt:
      'Do a feedback pass on this game. List each player action and each important game event, and for each give what happens on screen and in sound at the moment it occurs: motion such as squash or recoil, particles, camera shake, a pause on impact, a sound, a change in colour or scale. Prioritise the actions players do most often, since they carry most of the feel. Make each effect proportional to how much the event matters, so the big moments stand out from routine ones. Then check readability: can a player still see the important information during the busiest moment? Give an intensity setting or a way to turn effects off. Finally, describe a before-and-after test: play with all of it disabled, then with it on, and note which additions changed how the game feels and which only added noise.',
    why:
      'Scaling effects to the importance of the event and the disabled-versus-enabled comparison keep the pass from becoming uniform noise. Starting with the most frequent actions points the work where it matters.',
    watchOut:
      'Juice cannot fix a dull core mechanic, and too much of it hides information and tires players. Treat it as amplification, not a substitute.',
    related: ['feedback-layering', 'screen-shake', 'hitstop', 'squash-and-stretch', 'visual-hierarchy', 'impact-frame'],
    tags: ['game design', 'game feel', 'feedback', 'polish', 'juice'],
  },

  {
    id: 'feedback-layering',
    name: 'Feedback Layering',
    aka: ['multimodal feedback', 'redundant feedback', 'sound visual haptic feedback', 'cross-modal feedback'],
    origin: 'Game feel and interaction design practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Signal each important event through several channels at once, such as sound, visuals and vibration, timed together so they read as one event and no single channel is required.',
    useWhen: [
      'players miss important events when they are looking elsewhere',
      'the hit sound plays a moment after the flash and it feels off',
      'deaf or hard-of-hearing players cannot tell when they are being attacked',
      'with the sound off the game is much harder to play',
      'some events have great audio and nothing visual',
    ],
    prompt:
      'Map the feedback for this game\'s important events across channels. Make a table with a row per event, such as taking damage, landing a hit, low health, an enemy alert or a pickup, and columns for visual, audio, haptic and interface. Fill in what each channel does, and mark events that rely on only one channel. For anything the player must react to, make sure at least two channels carry it, so players who cannot hear, see colour well or feel vibration still get it. Check timing: say whether all layers fire on the same frame, and fix anything that lags, since a sound even slightly after its visual reads as a separate event. Give each event a clear priority so that when many happen at once, the important ones are not drowned out.',
    why:
      'The rule that anything the player must react to uses two channels, and the frame-sync check, turn layering into an accessibility and readability tool rather than decoration.',
    watchOut:
      'Every layer adds to sensory load. More channels on every minor event makes the important ones harder to notice.',
    related: ['juice', 'haptic-feedback', 'accessibility-audit', 'visual-hierarchy'],
    tags: ['game design', 'feedback', 'accessibility', 'audio', 'game feel'],
  },

  {
    id: 'haptic-feedback',
    name: 'Haptic Feedback',
    aka: ['haptics', 'rumble', 'controller vibration', 'force feedback', 'HD rumble', 'adaptive triggers', 'trigger resistance'],
    origin: 'Controller and device design, from rumble motors to voice-coil haptics such as Nintendo\'s HD Rumble and the PlayStation 5 DualSense\'s adaptive triggers',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Use vibration and trigger resistance to convey touch, such as impacts, textures and tension, designed as deliberately as sound rather than as a generic buzz.',
    useWhen: [
      'the controller buzzes the same way for everything',
      'vibration is so constant players turn it off',
      'pulling the trigger feels identical for every weapon',
      'we support a new controller and its features feel bolted on',
    ],
    prompt:
      'Design the haptics for this game. List the events that deserve vibration and give each a pattern: intensity, duration in milliseconds, envelope and, where the hardware supports it, frequency, so a heavy landing feels low and a gravel surface feels fine and grainy. Treat silence as part of the design, keeping continuous rumble rare so events stand out. Use left and right motors or actuators to convey direction where possible. If the controller has adaptive triggers, define the resistance profile for each relevant action, such as a bow string that tightens, and say what happens when the action is not available. Provide fallbacks for controllers with simpler motors. Give an intensity slider and an off switch, and make sure nothing relies on haptics alone.',
    why:
      'Asking for patterns with envelopes, deliberate silence and per-controller fallbacks produces haptics that carry information rather than noise.',
    watchOut:
      'Strong vibration drains batteries and can be uncomfortable or painful for some players. Strong trigger resistance can tire hands in long sessions, so let players reduce it.',
    related: ['feedback-layering', 'juice', 'accessibility-audit'],
    tags: ['game design', 'haptics', 'controllers', 'feedback', 'hardware'],
  },

  {
    id: 'aim-assist',
    name: 'Aim Assist',
    aka: ['aim magnetism', 'bullet magnetism', 'aim slowdown', 'sticky aim', 'aim friction', 'target snapping', 'auto-aim'],
    origin: 'Console shooter design for analogue sticks',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Help analogue-stick players hit targets by slowing, pulling or bending their aim near enemies, tuned so it feels like skill rather than the game playing itself.',
    useWhen: [
      'aiming with a controller feels impossible next to mouse players',
      'players overshoot targets with the stick',
      'shots that looked on target keep missing',
      'the auto-aim is so strong it feels like cheating',
    ],
    prompt:
      'Design aim assistance for this game\'s controller players. Break it into separate components and give each a strength and range: slowdown, which reduces sensitivity when the reticle is over or near a target; pull or rotation assist, which moves the view to follow a target the player is already tracking; and magnetism, which bends shots toward a target after firing. Make assistance scale with distance and only apply while the player is giving input, so it never aims for a player who is not touching the stick. Say how it chooses between several targets and how it avoids dragging the view off a target the player is deliberately moving away from. Decide whether it applies against human opponents and how strength differs by input device. Give debug visualisation so testers can see when it is active.',
    why:
      'Splitting assist into slowdown, pull and magnetism makes each tunable, and requiring player input keeps it from feeling automatic. The multi-target and moving-away rules are where assist feels wrong.',
    watchOut:
      'Aim assist across input types in competitive play is contentious. Be transparent with players and consider separate settings or matchmaking by input.',
    related: ['dead-zones-response-curves', 'coyote-time', 'accessibility-audit', 'fitts-law'],
    tags: ['game design', 'shooter', 'controls', 'aiming', 'accessibility'],
  },

  {
    id: 'dead-zones-response-curves',
    name: 'Dead Zones and Response Curves',
    aka: ['dead zone', 'deadzone', 'stick response curve', 'sensitivity curve', 'turn rate', 'look acceleration', 'radial dead zone', 'input curve'],
    origin: 'Analogue controller input handling',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Shape raw analogue stick and trigger input with dead zones, curves and turn-rate rules, so small motions give fine control, large ones give speed, and worn sticks do not drift.',
    useWhen: [
      'the camera drifts slowly when nobody is touching the stick',
      'aiming is either too twitchy or too slow and nothing in between',
      'diagonal movement is faster or snaps to eight directions',
      'small corrections to aim are impossible',
      'turning around takes forever with the controller',
    ],
    prompt:
      'Review how this game processes analogue stick input. Use a radial dead zone on the stick vector, not separate per-axis dead zones, which snap diagonals toward the axes, and rescale the remaining range so output starts at zero just outside the dead zone instead of jumping. Add an outer dead zone so full output is reachable on worn sticks. Apply a response curve, such as exponential, so small deflections give fine control and large ones give speed, and give the curve as a formula. For camera turning, give the maximum turn rate in degrees per second, and consider a ramp that increases turn speed after the stick has been held at full deflection for a moment. Make dead zone, sensitivity and curve player settings. Then check movement separately from camera, since the same curve rarely suits both.',
    why:
      'The radial-versus-axial dead zone and rescaling after it are the two fixes most games need, and they are invisible to anyone who has not read about them. Separating camera from movement avoids one compromise curve for both.',
    watchOut:
      'Stick hardware varies a lot. Test on several controllers, including worn ones, before choosing defaults.',
    related: ['aim-assist', 'movement-curves', 'accessibility-audit', 'magic-numbers-constants'],
    tags: ['game feel', 'input', 'controllers', 'aiming', 'camera'],
  },

  {
    id: 'telegraphing',
    name: 'Telegraphing',
    aka: ['readability', 'attack tells', 'wind-up', 'enemy tells', 'combat readability', 'signposting attacks'],
    origin: 'Action game and combat design',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Give every threat a clear warning before it hits, through pose, sound, colour or timing, so players lose to their own mistakes rather than to surprises.',
    useWhen: [
      'players say they died to something they never saw coming',
      'enemy attacks feel cheap and random',
      'testers cannot tell which attacks to block and which to dodge',
      'the boss is hard but nobody understands why they lost',
      'in a crowded fight it is impossible to tell who is about to hit me',
    ],
    prompt:
      'Audit this game\'s threats for readability. For each enemy attack or hazard, list the warning the player gets, the warning time in frames at our frame rate before it can hit, and which channels carry it: pose, a distinct sound, a colour or flash, a ground marker. Check that each attack is distinguishable from the others at a glance, especially attacks that need different responses such as a block versus a dodge. Make warning length fit the difficulty and the distance at which the attack happens, and keep the same kind of tell meaning the same thing across all enemies. Look at crowded scenes: say what happens when several enemies telegraph at once and how many may attack together. Mark off-screen threats with a sound or an edge indicator. Finally, flag tells that only work with sound or only with colour.',
    why:
      'Asking for warning frames per attack and consistent meaning across enemies turns "cheap" into a measurable list. The crowded-scene and off-screen checks cover where readability fails in practice.',
    watchOut:
      'Very long tells make enemies trivial. Difficulty should come from combining readable attacks, not from hiding them.',
    related: ['animation-principles', 'feedback-layering', 'visual-hierarchy', 'accessibility-audit'],
    tags: ['game design', 'combat', 'readability', 'enemies', 'fairness'],
  },

  {
    id: 'weight-and-heft',
    name: 'Weight and Heft',
    aka: ['heft', 'weightiness', 'heaviness', 'sense of mass', 'feeling of weight'],
    origin: 'Game feel and animation practice',
    domains: ['games', 'design'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Make characters, weapons and objects feel as heavy as they look by combining movement curves, animation timing, camera, sound and impact feedback, not by physics alone.',
    useWhen: [
      'the giant robot moves like a paper cutout',
      'the huge hammer feels like swinging a stick',
      'the character feels floaty and has no mass',
      'heavy and light weapons feel the same',
      'objects bounce around like they are made of cardboard',
    ],
    prompt:
      'Diagnose why this character, weapon or object does not feel as heavy as intended, and propose changes across every layer. Movement: slower acceleration and turn-around, and a short commitment once moving. Animation: longer anticipation, overshoot and settle, and secondary motion that lags. Impact: a pause on hit, camera shake scaled to mass, and a landing squash. Camera: slight dip or shake on footsteps for very large things. Sound: low-frequency content and a distinct tail. Physics: mass ratios when it collides with other objects. For each change, say what it costs in responsiveness, and keep the player\'s own inputs responsive even when the character is heavy, for example by putting weight in the follow-through rather than the startup. Then rank the changes by impact on feel per unit of control lost.',
    why:
      'Listing every layer stops the answer from reaching only for physics values, and ranking by feel gained per unit of control lost keeps weight from making the game unplayable.',
    watchOut:
      'Weight often fights responsiveness. Heavy feel on the player character needs more care than on enemies or props.',
    related: ['movement-curves', 'hitstop', 'animation-principles', 'screen-shake'],
    tags: ['game design', 'game feel', 'animation', 'physics', 'feedback'],
  },

  {
    id: 'momentum-preservation',
    name: 'Momentum Preservation',
    aka: ['momentum conservation', 'speed carry', 'velocity carry-over', 'speed tech', 'keeping speed between moves'],
    origin: 'Platformer and movement-shooter design',
    domains: ['games', 'design'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Decide which transitions keep the player\'s speed, such as jumping, landing, sliding or wall-jumping, so fast movement flows from one action into the next instead of resetting.',
    useWhen: [
      'every jump kills my speed',
      'landing from a slide stops the character dead',
      'movement feels like a series of disconnected actions',
      'speedrunners found a way to go much faster than intended',
      'there is no reward for skilful movement',
    ],
    prompt:
      'Define how this game carries momentum between movement actions. Make a table of transitions, such as run to jump, jump to land, land to slide, slide to jump, wall contact to wall jump, and dash to fall, and for each say whether horizontal and vertical speed are kept, scaled, capped or reset. Make the rules intentional: decide what top speed the game should allow and how a skilled player reaches it, and which actions are meant to build speed. Look for chains that add speed every cycle and say whether to cap them or keep them as advanced technique. Check that levels still work at the highest achievable speed, not only at run speed. Then give feedback that shows the player they are keeping momentum, such as trails, sound pitch or camera field of view.',
    why:
      'A transition table makes speed rules explicit, and the check for chains that add speed every cycle catches exploits before speedrunners do. It also forces a decision on which exploits become features.',
    watchOut:
      'High-speed movement can break level design and camera framing. Decide early whether speed tech is part of the game.',
    related: ['movement-curves', 'air-control', 'slope-handling', 'camera-look-ahead'],
    tags: ['game design', 'game feel', 'movement', 'speed', 'platformer'],
  },
]
