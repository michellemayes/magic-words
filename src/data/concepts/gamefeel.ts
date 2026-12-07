import type { Concept } from '../types'

export const gameFeel: Concept[] = [
  {
    id: 'coyote-time',
    name: 'Coyote Time',
    aka: ['input forgiveness', 'ledge grace period', 'grace window'],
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
    related: ['hitstop', 'perceived-performance', 'fitts-law', 'principle-of-least-astonishment'],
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
    related: ['impact-frame', 'coyote-time', 'perceived-performance'],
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
]
