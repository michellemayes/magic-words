import type { Concept } from '../types'

export const gameProduction: Concept[] = [
  {
    id: 'ab-captures',
    name: 'A/B Captures',
    aka: ['before and after captures', 'flip comparison', 'image flipping', 'locked camera comparison', 'side-by-side captures'],
    origin: 'Real-time rendering and art review practice',
    domains: ['games', 'engineering'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Judge a visual change by capturing the same frame from two builds or settings under identical conditions and flipping between them, instead of comparing from memory.',
    useWhen: [
      'I think the new lighting looks better but I cannot tell what changed',
      'the art lead says it looks worse and nobody can point to where',
      'we argue about a shader change by looking at two different screenshots',
      'the optimisation might have changed how things look and we are not sure',
      'side-by-side screenshots never seem to match up',
    ],
    prompt:
      'Set up a controlled before-and-after comparison for this visual change. Make the two captures identical except for the change: same camera position and angle, time of day, weather, random seed, resolution and quality settings, with animation paused or captured on the same frame. Turn off or settle auto-exposure first, because exposure drifting between captures will look like the change. Save stills losslessly, not as compressed screenshots or streamed video. Present them as a flip, toggling between A and B in the same place, rather than side by side, since the eye spots a change far more easily when the image switches in place. Add a difference image to show where pixels changed. Choose several views, including the worst case for the change, not just the hero shot. For anything that moves, such as temporal anti-aliasing, shimmer or ghosting, capture short lossless clips at the same frame rate, because stills hide temporal artefacts.',
    why:
      'Locking exposure and the random seed removes the differences that are not the change, and asking for a flip rather than side by side makes small changes visible. The temporal-clip instruction catches artefacts that a pair of stills will always miss.',
    watchOut:
      'Whoever made the change knows which capture is which and tends to see an improvement. When the decision is a matter of taste, hide the labels.',
    related: ['blind-review', 'reference-matching', 'visual-regression-testing', 'regression-benchmarking'],
    tags: ['game development', 'rendering', 'art review', 'comparison', 'captures'],
  },

  {
    id: 'blind-review',
    name: 'Blind Review',
    aka: ['blind comparison', 'blind A/B test', 'ABX test', 'double-blind listening test', 'unlabelled review'],
    origin: 'Controlled experiment practice; used widely in audio as ABX listening tests',
    domains: ['games', 'research'],
    intents: ['critique', 'decide'],
    oneLiner:
      'Have reviewers judge versions of an asset or build without knowing which is which, so the choice reflects what they see or hear rather than who made it or which one is new.',
    useWhen: [
      'everyone prefers the new version as soon as they know it is the new one',
      'the review always goes the way the senior artist wants',
      'we spent a month on the new compression and I am not sure anyone can hear the difference',
      'two mixes sound different to me but I suspect it is just volume',
      'feedback on the build is coloured by who worked on it',
    ],
    prompt:
      'Run a blind comparison for this decision. First write down the question, because it changes the test: which one do people prefer, or can anyone tell them apart at all, which needs a discrimination test such as ABX. Remove every label, file name and tell, and randomise which version appears first or on which side for each reviewer. Have someone who does not know the answer run the session, or follow a script, so their reactions do not give it away. Match the things that bias judgement but are not the change: loudness for audio, since the louder version is reliably preferred, and resolution, crop and exposure for images. Include at least one pair where both sides are identical as a control, so you can see which reviewers report differences that are not there. Collect every judgement in writing before revealing anything. Then say how many reviewers and trials are needed before the result means more than chance.',
    why:
      'Loudness matching and the identical-pair control are the instructions people leave out, and they are what separate a real preference from a volume difference or a reviewer who always hears a change.',
    watchOut:
      'Blind preference tests measure first impressions. Something that wins in a ten-second comparison can tire people over a long session, so match the test to how the asset is actually experienced.',
    related: ['ab-captures', 'design-critique', 'confounders-check', 'pre-registration'],
    tags: ['game development', 'review', 'bias', 'evaluation', 'audio'],
  },

  {
    id: 'reference-matching',
    name: 'Reference Matching',
    aka: ['photo reference matching', 'photo targets', 'match to reference', 'photographic ground truth'],
    origin: 'Film visual effects and real-time rendering practice',
    domains: ['games', 'design'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Recreate a real photograph in the engine under matching camera and lighting conditions and compare the two directly, so rendering and materials are tuned against evidence instead of memory.',
    useWhen: [
      'the scene looks like a game but I cannot say why',
      'the grass looks fake and nobody agrees what is wrong with it',
      'we keep tweaking the sky and it never looks like a real sky',
      'the materials look plastic next to the concept photo',
      'every artist has a different idea of what realistic means',
    ],
    prompt:
      'Set up a reference match for this scene or material. Choose photographs whose conditions are known: time of day, weather, camera, lens and ideally exposure settings, and preferably with a grey ball, chrome ball or colour chart in frame to calibrate against. Recreate the camera in engine, including focal length and exposure, and match the lighting as closely as the engine allows. Compare with grading and stylised post-processing turned off, then add them back. Match in order of scale: first overall exposure and the brightness ratios between sky, sunlit and shadowed surfaces, then colour and saturation, then material response, and only then texture detail, because detail work is wasted while the values are wrong. Measure with a pixel or luminance picker on matching regions, not by eye alone, and compare by flipping at the same framing. Finally, list where the art direction deliberately departs from the photo, so those differences are not corrected away.',
    why:
      'Matching big brightness ratios before texture detail is the instruction that saves the most time, since most fake-looking scenes are wrong in their values, not their textures. Recording deliberate departures keeps realism from overriding the art direction.',
    watchOut:
      'A camera has its own response and white balance. Treat the photo as evidence about relationships between values, not as a target to copy pixel for pixel.',
    related: ['look-development', 'ab-captures', 'visual-hierarchy'],
    tags: ['game development', 'rendering', 'art direction', 'lighting', 'materials'],
  },

  {
    id: 'look-development',
    name: 'Look Development',
    aka: ['lookdev', 'look dev', 'lookdev scene', 'asset look validation'],
    origin: 'Animation and visual effects studio practice, adopted by game art teams',
    domains: ['games', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Define and validate how assets should look in a controlled scene, under several known lighting conditions and the game\'s own post-processing, before they are placed into levels.',
    useWhen: [
      'the character looked great in the modelling tool and terrible in the level',
      'assets look fine in one level and wrong in the next',
      'every artist lights their test scene differently',
      'props from different artists do not look like they belong in the same game',
      'we keep fixing materials after they are already in the world',
    ],
    prompt:
      'Set up a look development process for this project. Build a standard review scene with fixed lighting setups: a neutral grey environment, a few environment maps covering bright daylight, overcast and a dark interior, and the harshest lighting the game actually contains. Include reference objects such as a grey ball, a chrome ball and a colour chart, and a turntable so assets are seen from every side. Use the same tonemapper, exposure and post-processing as the shipping game, since an asset approved under different settings has not been approved. Write checks every asset must pass: albedo values within a physically plausible range, avoiding pure black and pure white, roughness that reads correctly in every lighting setup, and scale against a standard reference figure. Define the visual target with paintovers or reference images, and the sign-off: who approves, in which lighting setups, and what screenshots go with the approval.',
    why:
      'Requiring the shipping post-processing and the harshest in-game lighting is what stops assets from passing review and then breaking in the level. Fixed lighting setups make assets from different artists comparable.',
    watchOut:
      'A review scene is not the game. Spot-check approved assets in real levels, especially ones whose lighting differs most from the review setups.',
    related: ['reference-matching', 'ab-captures', 'design-critique', 'design-system-governance'],
    tags: ['game development', 'art pipeline', 'materials', 'lighting', 'art direction'],
  },

  {
    id: 'gameplay-telemetry',
    name: 'Gameplay Telemetry',
    aka: ['heatmaps', 'death heatmaps', 'player telemetry', 'game analytics', 'telemetry heatmaps'],
    origin: 'Game analytics and level design practice',
    domains: ['games', 'product'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Record what players do in the game, such as where they die, quit, get stuck or travel, and plot it over the level, so design decisions rest on the behaviour of many players rather than a few anecdotes.',
    useWhen: [
      'we do not know where players are giving up',
      'reviews say the third level is too hard but we cannot see where',
      'we want to know which routes players actually take through the map',
      'nobody uses the side area we spent a month building',
      'we cannot tell whether the balance patch helped',
    ],
    prompt:
      'Plan gameplay data collection for this game. Start from the design questions, such as where players quit, which encounters kill most often and which routes they take, and derive the events from them rather than logging everything. For each event, record position, level, build version, session, time played and some measure of progress or skill. When plotting heatmaps, normalise by traffic: show deaths per player who reached an area, not raw deaths, because busy areas collect more of everything. Segment by build and by player group, since merging data from different builds or from new and veteran players smears real problems away. Pair death and quit maps with path and time-spent maps, so you can see where people went as well as where they failed. Say how data is sampled and sent so it does not affect performance, and the consent and privacy rules for collecting it. Finish with what the data cannot tell you, which is why players did something, and how a playtest will answer that.',
    why:
      'Normalising by traffic is what keeps a heatmap from simply showing where most players go. Separating builds and player groups stops the data from averaging out the very problem you are looking for.',
    watchOut:
      'Players who quit early leave less data than those who finish. Look at who is missing from the data before trusting what it shows.',
    related: ['playtesting', 'cohort-analysis', 'survivorship-bias', 'user-journey-mapping', 'observability-instrumentation'],
    tags: ['game development', 'analytics', 'telemetry', 'heatmaps', 'level design'],
  },

  {
    id: 'playtesting',
    name: 'Playtesting',
    aka: ['playtest', 'Kleenex testing', 'fresh-eyes playtest', 'silent observation playtest'],
    origin: 'Game development practice; "Kleenex tester" is industry slang for a player used once so they stay new to the game',
    domains: ['games', 'research'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Watch people who have never seen the game play it without help, then compare what they experienced with what the design intended, focusing on difficulty, understanding and engagement rather than task completion.',
    useWhen: [
      'the team thinks the game is easy and new players keep dying',
      'we have played it so much we cannot tell whether it is fun',
      'players miss the mechanic the whole level is built around',
      'the tutorial made sense to us but nobody outside the team gets it',
      'testers say they liked it and then stop playing after ten minutes',
    ],
    prompt:
      'Write a plan for observing new players with this build. Recruit people who match the target audience and have not played it, and use each one only once for a given section, since a returning player has already learned it. Before the session, write down what you intend players to feel, understand and do at each point, so observations can be compared against intent. Give minimal instructions and stay silent while they play: no explaining, no hints, no reacting, because the moment you help you lose what you came to see. Do not ask them to narrate, as talking aloud changes how people play fast or demanding games. Record screen, face and controller if possible, and note where they hesitate, die, get lost, misread something or put the controller down. Afterwards, ask what they remember and what they think the goal was in their own words, before any question about whether they enjoyed it. Finish with how findings are compared across players and turned into changes for the next build.',
    why:
      'Writing the intended experience down first turns watching into measurement, and banning help and narration keeps the session from teaching the game it is supposed to test. That is the main difference from a task-based usability test.',
    watchOut:
      'Players are good at showing where something is wrong and poor at prescribing the fix. Treat suggested solutions as signs of a problem, not as design.',
    related: ['think-aloud-usability-test', 'gameplay-telemetry', 'blind-review', 'exploratory-testing-charter', 'flow-state'],
    tags: ['game development', 'playtesting', 'user research', 'game design', 'observation'],
  },
]
