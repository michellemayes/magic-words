import type { Concept } from '../types'

export const gameAudio: Concept[] = [
  {
    id: 'spatial-audio',
    name: 'Spatial Audio',
    aka: ['HRTF', 'head-related transfer function', 'binaural audio', '3D audio', 'positional audio'],
    origin: 'Psychoacoustics research on how the head and outer ear filter sound; applied in game audio engines as binaural rendering',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Render each sound so its direction and distance can be heard, using panning and attenuation on speakers and a head-related transfer function on headphones to add front, back and height cues.',
    useWhen: [
      'I cannot tell whether the footsteps are in front of me or behind me',
      'everything sounds like it is coming from inside my head',
      'players get shot from somewhere and have no idea which way to turn',
      'sounds stay the same loudness no matter how far away they are',
      'the enemy sounds wrong as the camera swings around the character',
    ],
    prompt:
      'Review how this game positions sound. First sort every sound into world sounds that should be placed in space and sounds that should not, such as music, UI and usually the player character\'s own voice. For placed sounds, give each category an attenuation curve with a minimum and maximum distance, and check the source assets are mono, since a stereo file cannot be placed at a point. Say where the listener sits: in a third-person game the camera gives correct panning but wrong distances, so state whether to attenuate from the character and pan from the camera, or place the listener between them. Use HRTF rendering only on headphones and fall back to panning on speakers. Then name the known weak spots: front-back confusion and height are the least reliable cues, so list which gameplay-critical sounds need a visual or haptic backup. Finish with accessibility: a mono output option for players who hear in one ear, and on-screen sound indicators.',
    why:
      'Separating the listener position for panning from the one for attenuation fixes the most common third-person complaint, and admitting that front-back and height cues are unreliable gets backup cues designed instead of assuming HRTF solves direction.',
    watchOut:
      'Generic HRTFs fit some heads better than others, so a direction that is obvious to one tester can be ambiguous to the next. Test with several people on several pairs of headphones.',
    related: ['occlusion-and-obstruction', 'reverb-zones', 'doppler-effect', 'accessibility-audit'],
    tags: ['game audio', 'spatial audio', 'hrtf', 'positional sound', 'mixing'],
  },

  {
    id: 'occlusion-and-obstruction',
    name: 'Occlusion and Obstruction',
    aka: ['sound occlusion', 'sound obstruction', 'audio occlusion', 'muffling through walls'],
    origin: 'Game audio engine practice for approximating sound propagation through geometry',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Muffle a sound according to what stands between it and the listener: occlusion when the source is fully blocked, so both the direct sound and its reflections are filtered, and obstruction when only the direct path is blocked and the reflections still arrive.',
    useWhen: [
      'I can hear the enemy perfectly clearly through a concrete wall',
      'a character behind a pillar sounds exactly the same as one in the open',
      'sounds in the next room are as loud as sounds in this room',
      'the muffling flickers on and off when someone walks past a doorway',
      'gunfire from another floor sounds like it is right next to me',
    ],
    prompt:
      'Design how sound reacts to geometry in this game, and keep the two cases separate. Occlusion: the source is fully blocked, as in another room with the door shut, so apply a low-pass filter and volume drop to both the direct sound and its reverb send. Obstruction: something sits in the direct path, such as a pillar or a crate, but the space is shared, so filter only the direct sound and leave the reverb untouched. Say how blocking is detected, for example a few rays per source rather than one so partial cover gives a partial value, and how often each source is tested, scaled by distance and priority. Smooth every change over roughly 100 to 300 ms so a ray grazing a doorframe does not make the sound flicker. Where sound should travel around a wall through an open door rather than through it, say whether rooms and portals are needed. Then list the gameplay-critical sounds, such as enemy footsteps, and decide whether occlusion is allowed to hide them.',
    why:
      'Most implementations treat the two as one effect and filter everything, which makes an obstructed sound in the same room feel as if it moved next door. Keeping the reverb unfiltered for obstruction and smoothing the transitions are the details that make it read as physical.',
    watchOut:
      'Raycasts cost CPU per source per test. Budget them with the voice count and drop the test for distant or quiet sounds.',
    related: ['spatial-audio', 'reverb-zones', 'audio-lod', 'voice-limiting'],
    tags: ['game audio', 'occlusion', 'obstruction', 'propagation', 'filtering'],
  },

  {
    id: 'reverb-zones',
    name: 'Reverb Zones',
    aka: ['convolution reverb', 'impulse response reverb', 'environmental reverb', 'acoustic zones'],
    origin: 'Game audio practice; convolution reverb comes from studio and film post-production, using impulse responses recorded in real spaces',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Give each space its own reverb so a cave, a corridor and an open field sound different, blending between them as the listener moves, using either algorithmic presets or convolution with recorded impulse responses.',
    useWhen: [
      'the cathedral sounds exactly like the cupboard',
      'walking from outside into a tunnel changes nothing about the sound',
      'the echo snaps on suddenly when I cross a doorway',
      'dialogue gets washed out and hard to understand in big rooms',
      'gunshots feel dry and fake no matter where you are',
    ],
    prompt:
      'Plan the reverb for this game\'s spaces. Map the level into zones and give each a setting: decay time, pre-delay, early reflection level, high-frequency damping and wet level. Blend between zones over a transition region rather than switching at a line. Set send levels per sound category, since footsteps and weapons want plenty of reverb while UI, music and most dialogue want little or none, and cap the wet level on dialogue so it stays intelligible. Then handle the case most setups miss: a sound made inside a space should carry that space\'s reverb even when the listener is outside it, so say whether reverb follows the emitter, the listener or both. Choose algorithmic or convolution reverb per zone: convolution with impulse responses sounds more like a real room but costs more and is harder to tweak, so use it where the space matters most. Finish with a budget of shared reverb buses rather than one reverb per sound.',
    why:
      'Asking whether reverb follows the emitter or the listener catches the shot fired inside a tunnel that sounds dry to someone standing at its mouth. Per-category send levels and a dialogue cap stop reverb from becoming mud.',
    watchOut:
      'Long reverbs on many overlapping sounds build up quickly. Check the mix in the busiest moment of play, not in an empty test level.',
    related: ['occlusion-and-obstruction', 'spatial-audio', 'ambience-beds'],
    tags: ['game audio', 'reverb', 'acoustics', 'convolution', 'mixing'],
  },

  {
    id: 'doppler-effect',
    name: 'Doppler Effect',
    aka: ['doppler shift', 'pitch shift with speed', 'fly-by pitch'],
    origin: 'Physics, described by Christian Doppler in 1842; applied in game audio engines',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Raise the pitch of a sound as its source approaches the listener and lower it as it moves away, based on their relative speed, so fast objects sound like they are passing by.',
    useWhen: [
      'the race cars sound static as they scream past the camera',
      'the whole soundscape warps in pitch when I spin the camera quickly',
      'a sound shrieks up in pitch for a moment after the player respawns',
      'jets flying overhead have no sense of speed',
    ],
    prompt:
      'Set up pitch shift with relative speed for this game. Compute it from the velocity of source and listener along the line between them, then apply a scale factor rather than full physical strength, and clamp the pitch range so extreme speeds do not go cartoonish. Say which sounds use it: vehicles, projectiles and fly-bys yes, while music, UI and dialogue almost never. Then guard against the bugs it causes. Teleports, respawns, camera cuts and snapping objects create huge momentary velocities, so reset or ignore velocity on those frames and smooth it over a few frames otherwise. Decide where listener velocity comes from: taking it from a camera that whips around makes every sound in the world bend at once, so use the character\'s movement or turn listener velocity off. Finally, for signature moments such as a jet passing low, say whether an authored pass-by recording would sound better than the computed shift.',
    why:
      'The effect itself is one formula. The instructions that matter are the reset on teleports and the choice of listener velocity, because those are what produce the pitch spikes and warping players report as bugs.',
    watchOut:
      'Full-strength physical values often sound exaggerated and tiring in a game. Tune by ear in play, and give players a way to reduce it if motion-driven pitch bothers them.',
    related: ['spatial-audio', 'randomised-sound-variation', 'principle-of-least-astonishment'],
    tags: ['game audio', 'doppler', 'pitch', 'vehicles', 'physics'],
  },

  {
    id: 'ambience-beds',
    name: 'Ambience Beds',
    aka: ['ambient bed', 'background ambience', 'room tone', 'ambient layers', 'spot emitters'],
    origin: 'Film sound editing and game audio practice',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Build the background sound of a place from a continuous non-directional loop plus positioned spot sounds and scattered random one-shots, so it feels alive without obviously repeating.',
    useWhen: [
      'the forest sounds like the same thirty second loop over and over',
      'I can hear the exact same bird call every half minute',
      'the level feels dead and empty when nothing is happening',
      'it goes completely silent between fights',
      'the background noise drowns out the dialogue',
    ],
    prompt:
      'Design the background sound for this location in three layers. A bed: a long, seamless, non-directional loop that sets the overall character, such as wind, distant traffic or room tone. Spot emitters: positioned loops tied to things in the world, such as a fountain, a generator or a stream. One-shots: short sounds like birds, creaks or distant dogs, triggered at random intervals and positions around the listener. Move anything recognisable out of the bed and into the one-shots, because a distinctive event baked into a loop is what makes the repetition audible. Give the one-shots interval ranges and a rule against the same sample playing twice in a row. Say how the layers change with zone, time of day and weather, and how they crossfade. Leave room in the mix: keep the bed out of the frequency range dialogue and gameplay cues need, and duck it during dialogue. Never let a space fall to digital silence unless the silence is the point.',
    why:
      'The instruction to pull recognisable events out of the loop and into randomised one-shots is the fix for the repeating bird. Reserving space for dialogue stops the bed from being turned down until it is useless.',
    watchOut:
      'More layers is not more atmosphere. A dense ambience fights with gameplay sounds, so check it under combat as well as in quiet exploration.',
    related: ['randomised-sound-variation', 'reverb-zones', 'adaptive-music'],
    tags: ['game audio', 'ambience', 'sound design', 'atmosphere', 'loops'],
  },

  {
    id: 'randomised-sound-variation',
    name: 'Randomised Sound Variation',
    aka: ['pitch randomisation', 'volume randomisation', 'random containers', 'round robin samples', 'machine-gun effect'],
    origin: 'Game audio and sampler practice',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Play frequent sounds from a pool of variations with small random changes to pitch and volume, so repeated events such as footsteps and gunshots never sound like the same recording on a loop.',
    useWhen: [
      'the footsteps sound like a typewriter',
      'automatic gunfire sounds robotic and repetitive',
      'every coin pickup is the identical sound and it gets grating',
      'players notice the same clip playing twice in a row',
      'the hit sounds get annoying after ten minutes',
    ],
    prompt:
      'Add variation to the sounds in this game that repeat often. List the high-frequency sounds first: footsteps per surface, weapon fire, impacts, pickups, UI clicks. For each, give the number of variations, a pitch range in semitones or cents and a volume range in decibels, starting small, around one or two semitones and a couple of decibels, and tuning by ear. Use a no-repeat rule such as shuffle or avoiding the last few picks, because pure random selection regularly plays the same sample twice in a row. Where a sound can be split into layers, such as the transient, body and tail of a gunshot, randomise each layer separately so a few files combine into many results. Then list what must not be randomised in pitch: musical stingers and UI tones that need to stay in key, voice lines, and any sound players use to judge something precisely, such as a reload timing cue.',
    why:
      'The no-repeat rule is the instruction most people skip, and it is what removes the double-play players notice. Splitting into layers gets more variety per megabyte than recording more files, and the do-not-randomise list protects sounds where pitch carries meaning.',
    watchOut:
      'Too much pitch range makes a weapon sound like several different weapons. Variation should be heard as liveliness, not as inconsistency.',
    related: ['ambience-beds', 'voice-limiting', 'hitstop'],
    tags: ['game audio', 'sound design', 'variation', 'repetition', 'randomisation'],
  },

  {
    id: 'audio-lod',
    name: 'Audio LOD',
    aka: ['audio level of detail', 'sound LOD', 'distance-based audio simplification', 'sound aggregation'],
    origin: 'Game audio optimisation practice, borrowing the level-of-detail idea from rendering',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Spend less processing on sounds the player can barely hear by simplifying them with distance, and replace crowds of distant sources with a single aggregate sound.',
    useWhen: [
      'the audio thread spikes in big battles',
      'a hundred distant soldiers each play their own footsteps and nobody can hear them',
      'the sound budget is blown by things far off screen',
      'performance drops in crowded scenes and the profiler points at audio',
    ],
    prompt:
      'Design distance-based simplification for this game\'s audio. For each sound category, define tiers by distance or audibility and say what changes at each: the number of layers played, whether occlusion rays and HRTF processing still run, how often position and parameters update, and whether a cheaper or shorter asset is swapped in. Then handle crowds: when many similar sources are far away, such as an army, rain on many surfaces or a distant firefight, replace them with one aggregate sound driven by how many there are and where their centre is, and fade individual sources back in as they come close. Add hysteresis between tiers so a sound hovering at a boundary does not pop back and forth. State the measurable target, for example audio CPU time per frame in the worst scene on the weakest platform, and how you will check that the change is inaudible, by comparing captures of the same scene with and without it.',
    why:
      'The aggregate-sound instruction is what solves large scenes, since simplifying a hundred voices one by one still costs a hundred voices. Hysteresis and an inaudibility check stop the optimisation from creating a new artefact.',
    watchOut:
      'Distance is not the same as importance. A distant sniper shot may matter more than a nearby bird, so tie the tiers to priority as well as range.',
    related: ['voice-limiting', 'occlusion-and-obstruction', 'performance-budget', 'graceful-degradation'],
    tags: ['game audio', 'optimisation', 'lod', 'performance', 'cpu budget'],
  },

  {
    id: 'adaptive-music',
    name: 'Adaptive Music',
    aka: ['dynamic music', 'interactive music', 'vertical layering', 'horizontal resequencing', 'music stems'],
    origin: 'Game music practice; LucasArts\' iMUSE system in the early 1990s is an early example',
    domains: ['games', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Make the score respond to what is happening in play, by fading layers of one piece in and out or by moving between sections at musical boundaries, instead of playing a fixed track.',
    useWhen: [
      'the battle music keeps starting and stopping as enemies wander in and out of view',
      'the soundtrack cuts off mid-phrase when the fight ends',
      'the music has nothing to do with what is happening on screen',
      'the calm track is still playing while the boss is attacking',
      'switching tracks sounds like someone changed the radio station',
    ],
    prompt:
      'Design the music system for this game. List the game states and any continuous intensity value the music should follow. Choose a technique for each situation: vertical layering, where stems of one piece share a timeline and fade in or out with intensity, suits gradual change; horizontal resequencing, where the music moves between sections, suits clear changes of state. For every transition, say when it may happen, such as on the next beat, bar or phrase, and whether it uses a transition segment or a stinger. Add hysteresis: a minimum time in a state and a delay before leaving it, so combat music does not flap when an enemy steps behind cover. Give the end of combat as much care as the start, since a wind-down that resolves musically reads better than a cut. Then cover the edge cases: pausing, dying, loading screens, cutscenes and two states requested at once. Finish with what the composer must deliver: stems, loop points, tempo and key constraints.',
    why:
      'Hysteresis and the end-of-combat transition are the two things players notice when they are missing, and naming the composer\'s deliverables surfaces the constraints that have to be agreed before the music is written, not after.',
    watchOut:
      'Music that tracks every event too closely becomes a sound effect and tells players things the design wanted hidden, such as an enemy being nearby. Decide what the music is allowed to reveal.',
    related: ['ambience-beds', 'state-pattern', 'voice-limiting'],
    tags: ['game audio', 'music', 'adaptive', 'composition', 'transitions'],
  },

  {
    id: 'voice-limiting',
    name: 'Voice Limiting',
    aka: ['sound priority', 'voice stealing', 'virtual voices', 'instance limits', 'polyphony limits'],
    origin: 'Sampler and synthesiser polyphony management; standard in game audio middleware',
    domains: ['games', 'engineering'],
    intents: ['prioritize', 'structure'],
    oneLiner:
      'Cap how many sounds play at once and decide by priority which ones play, which get cut and which keep running silently, so the important sounds survive when too much happens at once.',
    useWhen: [
      'in a big explosion the important dialogue line just disappears',
      'twenty identical impact sounds stack into a horrible loud mess',
      'random sounds cut out when the screen gets busy',
      'a looping sound comes back from the start after it was dropped',
      'there is a click every time a sound gets cut off',
    ],
    prompt:
      'Set up voice management for this game. Give a total voice budget per platform. For each sound, set an instance limit, such as at most three of the same impact at once, and the behaviour when it is reached: refuse the new sound, stop the oldest or stop the quietest. Define a priority scheme by category, with dialogue and gameplay-critical cues at the top and marked as never stolen, then combine base priority with current audibility so a loud nearby sound can beat an inaudible one of higher category. Use virtual voices for sounds that are dropped but still logically playing: track their position and time so loops resume at the right point when they become audible again. Fade any stolen voice out over a few milliseconds rather than cutting it, to avoid clicks. Then test the worst case: the busiest moment in the game, with a list of which sounds must still be heard there.',
    why:
      'Combining priority with audibility, and marking a few sounds as never stolen, is what keeps the critical line alive in the busiest moment. Virtual voices fix the loop that restarts from the beginning, a bug people rarely trace back to voice stealing.',
    watchOut:
      'If too many sounds are marked never-steal, the system has nothing to cut and the budget breaks. Keep that tier small.',
    related: ['audio-lod', 'load-shedding', 'performance-budget', 'randomised-sound-variation'],
    tags: ['game audio', 'mixing', 'voices', 'priority', 'performance'],
  },
]
