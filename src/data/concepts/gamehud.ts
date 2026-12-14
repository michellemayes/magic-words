import type { Concept } from '../types'

export const gameHud: Concept[] = [
  {
    id: 'hud-information-hierarchy',
    name: 'HUD Information Hierarchy',
    aka: ['HUD priority tiers', 'HUD triage', 'what goes on the HUD', 'HUD information budget'],
    origin: 'Game UI design practice, applying visual hierarchy and attention research to heads-up displays',
    domains: ['games', 'design'],
    intents: ['prioritize', 'structure'],
    oneLiner:
      'Rank every piece of information the HUD could show by how urgently and how often the player needs it, then give each tier a matching place, size and persistence on screen.',
    useWhen: [
      'everything on screen is shouting at the same volume',
      'players miss the one warning that actually matters',
      'the screen is cluttered but every element has a defender',
      'we keep adding widgets to the corners and nobody removes any',
      'testers cannot tell me what their health was when they died',
    ],
    prompt:
      'Build an information hierarchy for this game\'s HUD. List every element the HUD shows or could show, then score each on two axes: urgency (does ignoring it for two seconds get the player killed or cost them the run?) and frequency (does the player consult it every few seconds, every minute, or rarely?). Sort them into tiers: critical and constant (health, ammo in a shooter), critical but occasional (low-health warning, incoming threat), ambient (score, currency, objective text) and on request (full map, stats). For each tier specify screen placement relative to the player\'s focal point, size, contrast, whether it is always visible or appears on change, and what animation or sound may draw attention to it. Cap the number of elements allowed to animate at once. Flag any element that sits in the wrong tier today, and any information the player needs that is missing or only available in a menu. Finish with a list of elements to cut or move off the HUD entirely, and say what the player loses if each one goes.',
    why:
      'Scoring urgency and frequency separately stops the common mistake of making rare but important things permanently loud. Forcing a cut list makes the model argue for removal rather than only rearranging clutter.',
    watchOut:
      'The hierarchy shifts between game modes and moments, so a single static ranking can be wrong in a boss fight or a menu-heavy downtime section. Validate the tiers with playtest recall, not designer opinion.',
    related: ['visual-hierarchy', 'dynamic-hud', 'peripheral-glanceability', 'diegetic-ui', 'progressive-disclosure-ui'],
    tags: ['hud', 'ui', 'hierarchy', 'clutter', 'game ui'],
  },

  {
    id: 'dynamic-hud',
    name: 'Dynamic HUD',
    aka: ['contextual HUD', 'auto-hiding HUD', 'HUD fade when idle', 'adaptive HUD', 'minimal HUD mode'],
    origin: 'Common practice in action and open-world games that hide interface elements until they become relevant',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'HUD elements appear when their value changes or becomes relevant and fade out when idle, so the screen stays clean during exploration without hiding information in combat.',
    useWhen: [
      'the interface covers the scenery when nothing is happening',
      'we want a clean screen but players lose track of their ammo',
      'the health bar is always there even at full health',
      'elements pop in and out so often it is distracting',
      'players do not know where to look for a value that is hidden',
    ],
    prompt:
      'Design show and hide rules for each HUD element in this game. For every element, define the triggers that reveal it (value changes, entering combat, drawing a weapon, taking damage, a threshold such as health below a third, a dedicated button), how long it lingers after the last trigger, and how it leaves (fade duration, not a hard cut). Specify which elements must never hide because the player needs them for split-second decisions, and which should stay visible while below a safe threshold even with no change. Add hysteresis so an element does not flicker when a trigger toggles rapidly, and group related elements so they appear together rather than one by one. Give every hidden element a fixed home position so players learn where it will appear. Provide a button to summon the full HUD and settings to choose between always on, dynamic and off per element. Finish by listing the moments where a hidden value could surprise the player, such as running out of ammo mid-fight, and how the rules prevent it.',
    why:
      'Naming triggers, linger time and hysteresis turns a vague wish for a cleaner screen into rules a programmer can implement. Asking for surprise cases targets the main failure, which is hiding something the player needed.',
    watchOut:
      'Auto-hiding can hurt players who rely on constant reference, including some players with memory or attention differences. Always offer an always-on option and keep positions fixed.',
    related: ['hud-information-hierarchy', 'hud-customisation', 'diegetic-ui', 'game-accessibility-options'],
    tags: ['hud', 'ui', 'contextual', 'immersion', 'game ui'],
  },

  {
    id: 'health-bar-design',
    name: 'Health Bar Design',
    aka: ['ghost bar', 'delayed damage bar', 'chip damage indicator', 'segmented health', 'HP bar'],
    origin: 'Fighting game and action game convention, refined across many genres',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'A health display that communicates current value, recent loss, recoverable portions and danger thresholds at a glance, using techniques like a delayed ghost bar and segments.',
    useWhen: [
      'players cannot tell how much damage that hit just did',
      'my health went down and I did not notice',
      'it is hard to judge whether I can survive one more hit',
      'shields, armour and health all blur together',
      'regenerating health is confusing to read',
    ],
    prompt:
      'Specify the health display for this game. Show the current value instantly, then add a delayed ghost bar in a contrasting colour that holds the previous value for a short beat and drains down, so the size of each hit is readable. Decide whether healing previews the same way, filling ahead in a lighter tone. If some damage is recoverable, such as chip damage, grey health or a rally window, give it a distinct fill and say how the player learns the rule. Decide whether to segment the bar: segments help players count hits and plan around regeneration that refills only to the next segment, but clutter long bars. For layered pools (shield, armour, health, overheal), define order, colour and how the break of each layer is announced. Mark danger thresholds and say what happens at them. State whether the number is shown and when. Check readability with colour removed, at minimum UI scale and over bright and dark scenes, and list every effect that can occlude the bar.',
    why:
      'Naming the ghost bar, recoverable damage and layered pools gives the model the distinctions that separate a functional bar from a merely present one. The colour-removed and occlusion checks catch the usual legibility failures.',
    watchOut:
      'Too many layers and fills make the bar harder to read than a plain number. Add complexity only where the mechanic needs the player to reason about it.',
    related: ['low-health-warning', 'boss-health-bar', 'redundant-encoding', 'feedback-layering', 'character-anchored-gauges'],
    tags: ['hud', 'health', 'feedback', 'combat', 'game ui'],
  },

  {
    id: 'damage-direction-indicators',
    name: 'Damage Direction Indicators',
    aka: ['hit direction indicator', 'damage arcs', 'incoming fire indicator', 'threat direction marker'],
    origin: 'Shooter and action game convention for showing where damage came from',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Screen markers, usually arcs around the centre, that point toward the source of incoming damage so the player can turn and respond instead of dying confused.',
    useWhen: [
      'players die without knowing who shot them',
      'I got hit from behind and had no idea where to turn',
      'testers spin around looking for the enemy',
      'the red flash tells me I am hurt but not from where',
      'damage from grenades and fire all looks the same',
    ],
    prompt:
      'Design the incoming damage direction feedback for this game. Place indicators in a ring around the screen centre or reticle, not at the screen edges, so the eye does not travel. Point each indicator at the attacker\'s position relative to the camera, updating as the player turns, and decide whether it tracks the attacker\'s current position or freezes at the moment of the hit. Scale opacity or size with damage dealt, and fade over roughly one to two seconds. Distinguish types where it matters to the response: direct fire, explosive splash, damage over time, environmental hazards and fall damage should not all look the same, and some should show no direction at all. Specify how simultaneous attackers stack without merging into a solid ring. Pair the visual with spatial audio and, where available, directional haptics. For third person, decide whether direction is relative to the camera or the character and stay consistent. Add an option for players who need stronger indicators, and test whether players turn the correct way within a second.',
    why:
      'Asking for placement near the centre, tracking behaviour and type distinctions covers the decisions teams usually leave to default. The turn-correctly test gives a measurable pass condition.',
    watchOut:
      'In competitive games, persistent tracking indicators can leak information the designers wanted hidden, such as a sniper\'s live position. Decide deliberately how much the indicator reveals.',
    related: ['meta-ui-screen-effects', 'spatial-audio', 'feedback-layering', 'peripheral-glanceability', 'haptic-feedback'],
    tags: ['hud', 'combat', 'feedback', 'shooter', 'awareness'],
  },

  {
    id: 'hit-markers',
    name: 'Hit Markers',
    aka: ['hit confirmation', 'hit feedback', 'hit indicator', 'kill confirm marker', 'headshot marker'],
    origin: 'Popularised in console first-person shooters and now standard across shooters',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'A brief mark near the reticle, usually with a sound, that confirms a shot connected and distinguishes ordinary hits, critical hits, shield breaks and kills.',
    useWhen: [
      'I cannot tell if my shots are landing',
      'shooting enemies feels like firing into nothing',
      'headshots do not feel any different from body shots',
      'players do not know when an enemy\'s armour broke',
      'it is unclear whether the target died or just ran off',
    ],
    prompt:
      'Specify hit confirmation for this game. Define distinct marker states for a body hit, a critical or weak-point hit, a hit on armour or shields, a shield break, damage that was blocked or resisted, and a kill, and give each its own shape, colour and sound so they remain distinct without colour. Place the marker at the reticle and keep it short, around a tenth to a quarter of a second, stacking or scaling for rapid fire rather than flickering. Decide whether markers confirm client-predicted hits or wait for the server, and explain the trade between responsiveness and false confirmations. Layer with enemy reactions, hitstop where appropriate and controller haptics, so the marker is not the only feedback. Say whether markers appear for damage over time and splash, and whether they show through walls. Provide options to toggle, resize and recolour markers. Finish by describing a five second firefight and the exact sequence of feedback the player receives.',
    why:
      'Listing the states forces the model to cover shield breaks and resisted damage, which are the cases players most often misread. Raising client versus server confirmation surfaces the networking trade-off that decides whether markers can be trusted.',
    watchOut:
      'Strong hit feedback can mask poor enemy reactions or weapon feel. Markers confirm hits; they do not make shooting satisfying on their own.',
    related: ['reticle-design', 'floating-damage-numbers', 'feedback-layering', 'hitstop', 'lag-compensation'],
    tags: ['hud', 'shooter', 'feedback', 'combat', 'game feel'],
  },

  {
    id: 'reticle-design',
    name: 'Reticle Design',
    aka: ['crosshair design', 'crosshair bloom', 'dynamic crosshair', 'reticle states', 'aim indicator'],
    origin: 'Shooter design practice, drawing on optical sight conventions',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'The aiming mark at the centre of the screen, designed to communicate accuracy, range, target type and weapon state without obscuring the target.',
    useWhen: [
      'the crosshair covers the enemy at long range',
      'players do not understand why their shots miss',
      'aiming feels inaccurate even when it is not',
      'every weapon has the same aiming mark',
      'the aim point gets lost against bright backgrounds',
    ],
    prompt:
      'Design the reticle system for this game. For each weapon class, specify the shape and what it communicates: spread (bloom that expands with movement and sustained fire and shows the real cone, not a decorative one), effective range, projectile drop, charge or lock-on progress. Define states and how each looks: neutral, over an enemy, over an ally (with firing blocked or warned), out of range, reloading, unable to fire. Keep the centre point visible and the gap around it large enough not to cover a distant target\'s head. Ensure contrast on every background with an outline or adaptive colour. Decide how the reticle behaves when aiming down sights, in third person where camera and muzzle disagree, and when cover blocks the shot. Show whether bloom is honest by comparing it to the actual spread model. Offer options for shape, colour, size, opacity and a static centre dot. Finish with the states a player could confuse and how to separate them.',
    why:
      'Asking whether bloom matches the actual spread catches a common source of players feeling cheated. Enumerating states, including ally and blocked-shot cases, covers behaviour that otherwise goes unspecified.',
    watchOut:
      'A reticle that conveys too many states becomes noisy at the exact point the player stares at. Push secondary information to the ring around it or to audio.',
    related: ['hit-markers', 'peripheral-glanceability', 'game-accessibility-options', 'redundant-encoding'],
    tags: ['hud', 'shooter', 'aiming', 'crosshair', 'game ui'],
  },

  {
    id: 'ammo-and-resource-readouts',
    name: 'Ammo and Resource Readouts',
    aka: ['ammo counter', 'resource display', 'mana and stamina display', 'magazine counter', 'resource HUD'],
    origin: 'Game UI convention across shooters, action and role-playing games',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'The display of consumable resources such as ammunition, mana or fuel, designed so the player knows when to reload, conserve or switch before running dry.',
    useWhen: [
      'players keep running out of bullets mid-fight without warning',
      'reloading at the wrong moment gets people killed',
      'nobody looks at the counter in the corner',
      'it is unclear how much reserve is left versus what is loaded',
      'mana and stamina are hard to tell apart',
    ],
    prompt:
      'Specify how this game shows consumable resources. For each resource, state what the player must decide from it (reload now, conserve, switch weapon, retreat) and design the readout to answer that decision, not just show a number. Separate the immediately usable amount (loaded magazine, current mana) from reserve, and decide which deserves prominence. Choose between a numeric count, a bar, discrete pips or a diegetic display on the weapon, based on how precisely the player needs to know. Define the low threshold and how it escalates: colour shift, pulse, a distinct sound on the last few shots, and an empty click with a prompt. Consider placing a small duplicate near the reticle for fast-firing weapons. Show how pickups and regeneration are announced. Check that similar resources use different shape as well as colour. Finish with a list of moments where the player is most likely to run dry unexpectedly and what the readout does at each.',
    why:
      'Tying each readout to a decision stops the model from producing decorative counters. Separating loaded from reserve and designing the low escalation addresses the two most common complaints.',
    watchOut:
      'Low ammunition warnings that fire too often train players to ignore them. Tune thresholds per weapon rather than using one global percentage.',
    related: ['hud-information-hierarchy', 'low-health-warning', 'character-anchored-gauges', 'diegetic-ui', 'redundant-encoding'],
    tags: ['hud', 'resources', 'shooter', 'ammo', 'game ui'],
  },

  {
    id: 'cooldown-indicators',
    name: 'Cooldown Indicators',
    aka: ['ability cooldown display', 'radial cooldown', 'ability readiness', 'cooldown sweep', 'skill timer'],
    origin: 'Role-playing, MOBA and action game convention',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Visual and audio signals that show which abilities are ready, how long until others return, and the exact moment something comes off cooldown.',
    useWhen: [
      'I press an ability and nothing happens because it is not ready',
      'players do not notice when their ultimate is available',
      'I have to stare at the ability bar instead of the fight',
      'it is not clear why an ability is greyed out',
      'abilities with charges are confusing',
    ],
    prompt:
      'Design ability readiness feedback for this game. For each ability, show four distinct states: ready, recharging, unavailable for another reason (no resource, silenced, out of range, no target) and ready with charges. Use a radial sweep or fill for recharging and add a remaining-seconds number when the cooldown is long enough for players to plan around. Make the reason an ability is unavailable visible, because a grey icon alone does not say whether to wait or to fix something. Announce readiness with a brief flash and, for important abilities, a sound or a cue near the character, so players can track it without looking at the bar. For charge systems, show both the charge count and the next charge\'s progress. When an input is rejected, give a clear refusal rather than silence. Decide whether cooldowns are shown on enemies and allies. Finish by listing which abilities need a peripheral cue and which can rely on the bar alone.',
    why:
      'Separating recharging from unavailable for another reason addresses the most frequent confusion. Asking which abilities need peripheral cues keeps the player\'s eyes on the action.',
    watchOut:
      'Readiness sounds for every ability turn into noise. Reserve audio cues for long or decisive cooldowns.',
    related: ['instant-feedback', 'peripheral-glanceability', 'status-effect-display', 'character-anchored-gauges', 'ui-sound-design'],
    tags: ['hud', 'abilities', 'cooldowns', 'combat', 'game ui'],
  },

  {
    id: 'status-effect-display',
    name: 'Status Effect Display',
    aka: ['buff and debuff icons', 'status icons', 'aura display', 'condition indicators', 'effect tray'],
    origin: 'Role-playing and MMO convention, now common in action games',
    domains: ['games', 'design'],
    intents: ['structure', 'prioritize'],
    oneLiner:
      'A system for showing temporary effects on the player and others, prioritising the ones that demand action and keeping the rest readable but quiet.',
    useWhen: [
      'there are so many little icons nobody reads them',
      'players do not notice they are poisoned until they die',
      'I cannot tell good effects from bad ones',
      'nobody knows what that icon means',
      'effects stack and the tray overflows',
    ],
    prompt:
      'Design the status effect display for this game. Sort every effect into tiers: those that demand immediate action (cleanse, dodge, stop moving), those that change tactics, and those that are informational. Give only the first tier strong cues on the character itself, such as a tint, particle effect or animation, plus a sound, and keep the icon tray for the rest. Separate positive and negative effects by position and by frame shape, not only colour. Show duration with a radial sweep or bar, and stack counts with a number. Set a maximum number of visible icons and define how the overflow collapses. Make every icon inspectable, on hover or a held button, with a plain description. Decide which effects are visible on enemies and allies, and where. Check that icons remain distinct at minimum scale and in greyscale. Finish with any effect that currently gives no cue at all and how the player should learn about it.',
    why:
      'Tiering by required action prevents the tray of identical icons that nobody reads. Requiring cues on the character for the urgent tier moves critical information to where the player is already looking.',
    watchOut:
      'Effects designed with dozens of variants defeat any display. Sometimes the fix is fewer effects, not better icons.',
    related: ['hud-information-hierarchy', 'redundant-encoding', 'cooldown-indicators', 'nameplates', 'recognition-over-recall'],
    tags: ['hud', 'status effects', 'buffs', 'icons', 'game ui'],
  },

  {
    id: 'floating-damage-numbers',
    name: 'Floating Damage Numbers',
    aka: ['damage numbers', 'damage popups', 'floating combat text', 'damage text', 'crit numbers'],
    origin: 'Role-playing and looter game convention for showing damage dealt in the world',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Numbers that pop out of targets when they take damage, styled to show critical hits, damage types and resistance without burying the fight in text.',
    useWhen: [
      'players cannot tell whether a new weapon is better',
      'the screen fills with numbers during big fights',
      'critical hits do not feel special',
      'players want to see how much damage they are doing',
      'I cannot tell which numbers are mine in co-op',
    ],
    prompt:
      'Specify floating damage numbers for this game. Decide first what question they answer for the player (is this build stronger, is this enemy resistant, did I crit) and whether that question matters in this genre. Define styles for ordinary hits, critical hits, damage types, resisted or immune damage, healing and damage to shields. Set motion: spawn near the hit point, rise or arc with a short ease, then fade in under a second. Handle volume: merge rapid hits from the same source into a running total, cap the number on screen, and shrink or drop small values during busy moments. Scale size with distance only within limits so distant numbers stay readable and near ones do not cover the target. In co-op, separate your numbers from others or hide others by default. Give options to turn them off, show only crits, or show totals. Finish by describing what the screen looks like in the busiest fight and whether the numbers still help.',
    why:
      'Starting from the question the numbers answer keeps the model from adding them by default. Merging, capping and co-op ownership address the clutter that makes numbers useless at scale.',
    watchOut:
      'Numbers reward optimisation and can pull attention from the fight. In tense or atmospheric games, other feedback is often better.',
    related: ['hit-markers', 'world-space-ui-scaling', 'combo-and-streak-display', 'juice'],
    tags: ['hud', 'damage', 'feedback', 'rpg', 'combat'],
  },

  {
    id: 'nameplates',
    name: 'Nameplates',
    aka: ['overhead health bars', 'unit frames over heads', 'enemy health bars', 'ally markers', 'name tags'],
    origin: 'MMO and strategy game convention, now common across multiplayer and action games',
    domains: ['games', 'design'],
    intents: ['structure', 'prioritize'],
    oneLiner:
      'Labels and small bars attached to characters in the world that show identity, allegiance, health and status, filtered so crowds stay readable.',
    useWhen: [
      'big fights turn into a wall of floating bars',
      'I cannot tell allies from enemies in a crowd',
      'the bars above enemies cover their attacks',
      'players cannot find their healer in a raid',
      'names are unreadable at a distance',
    ],
    prompt:
      'Design overhead labels for characters in this game. Decide what each shows (name, level, allegiance, health, cast bar, key status effects) and for which unit types, because a common enemy needs less than a boss or a party member. Encode allegiance with shape and position as well as colour. Define visibility rules: always, when damaged, when targeted, in combat, within a range, and with line of sight. Set a priority so the current target, threats to the player and party members win when space is limited, and fade or shrink others. Prevent overlap with stacking or offset rules, and decide whether labels clamp to screen edges when the unit is off screen. Keep labels from covering attack tells by placing them above the silhouette and lowering opacity during wind-ups. Specify size limits with distance so they remain readable but do not grow huge up close. Offer per-type toggles. Finish with how the screen reads in the largest crowd the game allows.',
    why:
      'Per-type content and priority rules address the crowd problem directly. Mentioning attack tells stops labels from hiding the information combat depends on.',
    watchOut:
      'Players often want full control over these, and defaults that suit new players annoy experts. Ship sensible defaults and detailed options.',
    related: ['world-space-ui-scaling', 'status-effect-display', 'telegraphing', 'redundant-encoding', 'legibility-at-distance'],
    tags: ['hud', 'world-space ui', 'multiplayer', 'mmo', 'readability'],
  },

  {
    id: 'boss-health-bar',
    name: 'Boss Health Bar',
    aka: ['boss bar', 'boss HP bar', 'phase indicator', 'boss name banner', 'encounter health bar'],
    origin: 'Long-standing action game convention, from arcade games to modern soulslikes',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'A large, dedicated health display for a major enemy that frames the encounter, shows progress and phases, and marks the fight as special.',
    useWhen: [
      'players do not know if they are making progress in the big fight',
      'the boss transformation came out of nowhere',
      'the final enemy feels like any other enemy',
      'nobody knows how close they were when they died',
      'multiple bosses at once are confusing',
    ],
    prompt:
      'Design the health display for this game\'s major encounters. Place a wide bar with the boss\'s name in a consistent location away from the player\'s own vitals, usually top or bottom centre, and introduce it with a beat that marks the fight as special. Use a delayed ghost bar so heavy hits are visible. Decide how phases are shown: notches at transition thresholds, separate bars, or a hidden phase that is announced on arrival, and be deliberate about how much to reveal in advance. Show armour, stagger or break gauges as separate elements if they drive tactics. For multiple bosses or a boss with parts, define stacking and which bar is emphasised. Decide whether to show numbers and whether to reveal remaining health exactly or only approximately. On death, show how far the player got, because near misses motivate retries. Finish with how the bar handles healing, invulnerable windows and any fight where health is not the real win condition.',
    why:
      'Naming phases, stagger gauges and the progress-on-death screen covers the design choices that shape a boss fight\'s drama and retry motivation, not just its look.',
    watchOut:
      'Revealing exact phase thresholds can drain tension, and hiding them can feel unfair. The right answer depends on the game\'s tone.',
    related: ['health-bar-design', 'telegraphing', 'hud-information-hierarchy', 'juice'],
    tags: ['hud', 'boss', 'combat', 'encounter design', 'game ui'],
  },

  {
    id: 'objective-tracker',
    name: 'Objective Tracker',
    aka: ['quest tracker', 'mission tracker', 'objective list', 'task HUD', 'current goal display'],
    origin: 'Common in open-world and mission-based games',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'An on-screen summary of what the player is currently trying to do, updated as steps complete, so they can resume after a break or distraction.',
    useWhen: [
      'players come back after a break and do not know what to do next',
      'testers ask what they are supposed to be doing',
      'the quest list on screen is a wall of text',
      'it is unclear when a step has been completed',
      'too many quests are tracked at once',
    ],
    prompt:
      'Design the on-screen goal display for this game. Show the active goal as a short imperative phrase with a verb and a target, under about eight words, plus a progress count where relevant. Decide how many goals can be tracked at once and how the player chooses them. Define the update moments: a new step should appear with a brief animation and sound, a completed step should tick off visibly before disappearing, and failed or changed steps need their own state. Link the text to waypoints and the map where the game uses them, and say how the player turns guidance down. Decide when the tracker hides, such as during cutscenes, combat or exploration, and how it returns. Make the full description available on demand rather than on screen. Check that the tracker answers the question \'what should I do right now?\' for a player returning after a week. Finish by rewriting any current objectives that are vague, passive or too long.',
    why:
      'The eight-word imperative rule and the returning-player test give concrete quality bars. Asking for rewrites of current text produces immediately useful output.',
    watchOut:
      'Highly explicit trackers can reduce exploration and discovery. Some games are better served by a journal the player opens than by persistent text.',
    related: ['waypoint-markers', 'minimap-and-compass', 'dynamic-hud', 'recognition-over-recall'],
    tags: ['hud', 'quests', 'navigation', 'objectives', 'game ui'],
  },

  {
    id: 'kill-feed',
    name: 'Kill Feed',
    aka: ['event feed', 'killfeed', 'combat log ticker', 'elimination feed', 'obituary list'],
    origin: 'Multiplayer shooter convention dating back to early online first-person shooters',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'A short scrolling list of recent eliminations and major events that lets players track the state of a match without seeing every fight.',
    useWhen: [
      'players do not know their teammate just died',
      'the list of who killed whom scrolls by too fast to read',
      'it is hard to tell which names are on my team',
      'big events in other parts of the map go unnoticed',
      'the event list covers part of the play area',
    ],
    prompt:
      'Design the match event list for this multiplayer game. Decide which events earn a line: eliminations, objective captures, revives, streaks, disconnects. Format each line as actor, icon for the method, target, and use team colour plus a side marker or shape so allegiance reads without colour. Highlight lines involving the player and their squad. Set a maximum number of lines and a lifetime, and decide how bursts are handled so a multi-kill does not push out the line the player needed. Position the list where it does not cover sightlines and keep it out of the reticle area. Decide what the method icon shows (weapon, ability, headshot, environmental) and whether it reveals information that should be hidden, such as an enemy\'s location. Consider whether certain events should also be announced by voice or a central banner. Offer options to filter, shrink or hide it. Finish by checking it is readable at the end of a chaotic team fight.',
    why:
      'Specifying line format, burst handling and allegiance encoding gives a buildable spec. Questioning what the icon reveals catches competitive information leaks.',
    watchOut:
      'For some players, a public list of who killed them invites toxicity. Consider how names are shown and whether to hide them in casual modes.',
    related: ['hud-information-hierarchy', 'redundant-encoding', 'combo-and-streak-display', 'peripheral-glanceability'],
    tags: ['hud', 'multiplayer', 'shooter', 'events', 'game ui'],
  },

  {
    id: 'hud-customisation',
    name: 'HUD Customisation',
    aka: ['HUD layout editor', 'HUD scale and opacity', 'movable HUD', 'UI scale setting', 'interface customisation'],
    origin: 'MMO and competitive game practice, increasingly standard as an accessibility feature',
    domains: ['games', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Player controls over the size, opacity, position and visibility of HUD elements, so the interface fits their screen, their eyesight and their playstyle.',
    useWhen: [
      'the text is too small on my TV and too big on my monitor',
      'players with ultrawide screens have the interface pushed to the edges',
      'competitive players want to move things around',
      'some players say the interface is too busy and others want more',
      'the interface gets cut off on some televisions',
    ],
    prompt:
      'Plan the player-facing HUD options for this game. Start with a global UI scale with a range that covers handheld and couch distances, and a safe-zone adjustment for televisions that crop the image. Add per-element visibility (always, dynamic, off), per-element scale and opacity where it matters, and colour options for allegiance, reticle and markers. Decide whether to offer a layout editor; if so, specify snapping, anchoring to screen edges or centre, a constraint on overlapping critical elements, and a reset to default. For ultrawide displays, provide an option to keep the HUD within a 16:9 area. Include presets, such as minimal, default and full, so most players never need the editor. Show changes live over gameplay rather than in a blank preview. Make sure every option can be reached with a controller. Finish by listing which elements must stay fixed for gameplay clarity and why.',
    why:
      'Covering scale, safe zones, ultrawide and presets alongside a layout editor reflects what players actually request. The fixed-element list forces the model to protect gameplay clarity.',
    watchOut:
      'Full layout freedom multiplies test cases and can let players hide critical information. Presets and constraints keep it manageable.',
    related: ['game-accessibility-options', 'legibility-at-distance', 'dynamic-hud', 'hud-information-hierarchy'],
    tags: ['hud', 'accessibility', 'settings', 'customisation', 'game ui'],
  },

  {
    id: 'peripheral-glanceability',
    name: 'Peripheral Glanceability',
    aka: ['eye travel', 'screen zones', 'focal area', 'glanceable HUD', 'HUD placement'],
    origin: 'Human factors research on peripheral vision and cockpit display design, applied to game HUDs',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Place information according to how far the player\'s eyes must travel from the action, keeping critical values near the focal point and using peripheral vision only for changes.',
    useWhen: [
      'players have to look away from the fight to check their health',
      'nobody notices the warning in the corner',
      'the interface works on a monitor but not on a big TV',
      'the important stuff is in the corners of the screen',
      'players die while reading the screen',
    ],
    prompt:
      'Map this game\'s HUD against the player\'s gaze. Identify the focal point (usually the reticle or the character) and draw zones: the central area seen without moving the eyes, a near zone readable with a quick glance, and the periphery where only motion, brightness change and colour shifts are noticed, not detail. Place every element in a zone based on how often and how fast it must be read. Anything requiring precise reading should not sit in the periphery; peripheral elements should signal change with motion or a pulse so the player knows when to glance. Measure eye travel in degrees of visual angle for typical setups, such as a monitor at arm\'s length and a television across a room, because the same layout spreads differently. Check for ultrawide and handheld screens. Finish with the three elements whose placement costs the player most and a proposed new position for each.',
    why:
      'Talking in zones and visual angle replaces vague clutter complaints with a measurable layout problem. The distinction between reading detail and noticing change explains why corner warnings get missed.',
    watchOut:
      'Pulling everything toward the centre clutters the area the player must see clearly. The goal is the right zone for each element, not proximity for all.',
    related: ['hud-information-hierarchy', 'character-anchored-gauges', 'legibility-at-distance', 'visual-hierarchy', 'meta-ui-screen-effects'],
    tags: ['hud', 'layout', 'attention', 'human factors', 'game ui'],
  },

  {
    id: 'meta-ui-screen-effects',
    name: 'Meta UI Screen Effects',
    aka: ['damage vignette', 'blood on screen', 'low-health desaturation', 'screen-space feedback', 'full-screen status effects'],
    origin: 'The meta category of game interfaces, as distinct from diegetic, spatial and non-diegetic UI',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Full-screen effects tied to the character\'s state, such as a red vignette when hurt or desaturation near death, that communicate without adding a widget.',
    useWhen: [
      'players do not realise they are about to die',
      'the screen goes so red I cannot see the enemy',
      'getting hit does not feel like anything',
      'the blurry effect when hurt makes people feel sick',
      'status effects have no visible impact',
    ],
    prompt:
      'Specify the full-screen effects this game uses to communicate the player\'s state. For each state (damage taken, low health, poison, stun, drowning, being spotted), define the effect (vignette, colour shift, desaturation, blur, chromatic distortion, pulse), its intensity curve against the underlying value, its onset and recovery timing, and the sound that accompanies it. Keep the centre of the screen clear: effects should live in the edges so the player can still aim and see threats at the moment they most need to. Make sure the effect scales so heavy damage looks different from light damage, and that combined states do not stack into an unreadable screen. Avoid effects that impair the player\'s ability to recover, such as heavy blur during low health, unless that is a deliberate design choice. Offer an intensity slider and separate toggles for blur, distortion and flashing. Finish by checking each effect with colour vision deficiency simulation and in the darkest and brightest scenes.',
    why:
      'Mapping each state to an intensity curve and timing turns screen effects into a designed system rather than a collection of filters. Keeping the centre clear addresses the main usability cost.',
    watchOut:
      'Screen effects can cause discomfort or trigger photosensitivity. Flashing and pulsing effects need limits and options.',
    related: ['diegetic-ui', 'low-health-warning', 'vignetting', 'feedback-layering', 'game-accessibility-options'],
    tags: ['hud', 'screen effects', 'feedback', 'immersion', 'accessibility'],
  },

  {
    id: 'world-space-ui-scaling',
    name: 'World-Space UI Scaling',
    aka: ['billboarding', 'distance scaling', 'UI occlusion', 'world-anchored UI', 'screen-space versus world-space UI'],
    origin: 'Game UI and rendering practice for interface elements placed in the 3D scene',
    domains: ['games', 'design', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Rules for how interface elements attached to objects in the 3D world face the camera, change size with distance, and handle being hidden behind geometry.',
    useWhen: [
      'labels over objects are tiny far away and huge up close',
      'markers show through walls when they should not',
      'markers disappear behind walls when they should not',
      'text in the world turns into a smear at an angle',
      'world icons jitter as the camera moves',
    ],
    prompt:
      'Specify behaviour for every interface element anchored in this game\'s 3D world. For each type, choose an orientation: full billboard facing the camera, cylindrical billboard that only rotates around the vertical axis, or fixed in the world for diegetic elements. Choose a scaling rule: constant screen size, true world scaling, or world scaling clamped between a minimum readable size and a maximum that never covers the target. Define fade by distance and an optional fade when the element is very close or behind the camera. Decide occlusion per type: hidden behind geometry, shown with a silhouette or reduced opacity, or always on top; and whether objectives clamp to the screen edge when off screen. Handle jitter by snapping to pixels or smoothing the anchor, and handle depth sorting when several overlap. Render text with a method that stays sharp at all scales. Finish with a table of element types and their rules.',
    why:
      'Splitting orientation, scaling, occlusion and off-screen behaviour gives the model the four independent decisions most teams merge into one. The final table makes it implementable.',
    watchOut:
      'Showing everything through walls can break stealth and competitive balance. Occlusion is a design decision as much as a rendering one.',
    related: ['nameplates', 'waypoint-markers', 'diegetic-ui', 'legibility-at-distance', 'interactable-highlighting'],
    tags: ['world-space ui', 'rendering', 'hud', '3d', 'game ui'],
  },

  {
    id: 'low-health-warning',
    name: 'Low-Health Warning',
    aka: ['critical health alert', 'danger state', 'near-death feedback', 'heartbeat warning', 'low HP indicator'],
    origin: 'Long-standing game convention, from early console beeps to modern audiovisual danger states',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'A layered alert that tells the player they are close to death, strong enough to notice in combat but not so harsh that it blocks recovery or becomes noise.',
    useWhen: [
      'players die without realising they were nearly dead',
      'the beeping when nearly dead is unbearable',
      'nobody notices the bar turned red',
      'players do not know to retreat or heal',
      'the danger effect makes it impossible to see',
    ],
    prompt:
      'Design the danger state for when the player is close to death. Pick the threshold based on how many typical hits remain, not a fixed percentage, and consider two stages: caution and critical. For each stage define the layers: health bar change (colour plus pulse or shape change), screen edge effect, audio (heartbeat, muffled mix, breathing) and haptics, and how each scales as health drops further. Keep the centre of the screen clear so the player can still fight or flee. Make the cue point to an action: highlight the heal button, show the nearest health pickup, or prompt to retreat. Make sure the alert ends clearly when the player recovers. Avoid sounds that loop endlessly at the same pitch; vary or reduce them over time so players do not mute the game. Provide an intensity option. Finish by checking the warning against the loudest, busiest fight in the game.',
    why:
      'Basing the threshold on hits remaining and tying the cue to an action makes the warning useful rather than just alarming. Addressing audio fatigue covers why such warnings get muted.',
    watchOut:
      'Some games deliberately hide exact danger to create tension. Decide whether uncertainty is part of the experience before maximising clarity.',
    related: ['health-bar-design', 'meta-ui-screen-effects', 'feedback-layering', 'ui-sound-design'],
    tags: ['hud', 'health', 'warning', 'feedback', 'combat'],
  },

  {
    id: 'combo-and-streak-display',
    name: 'Combo and Streak Display',
    aka: ['combo counter', 'kill streak display', 'multiplier display', 'style meter', 'chain counter'],
    origin: 'Fighting, character action and arcade game convention',
    domains: ['games', 'design'],
    intents: ['structure', 'ideate'],
    oneLiner:
      'A display that celebrates consecutive successes and shows how close the player is to losing the chain, turning sustained skill into visible reward.',
    useWhen: [
      'players do not realise they are building a multiplier',
      'the chain breaks and nobody knows why',
      'long combos do not feel rewarding',
      'players do not know how long they have before the chain drops',
      'the counter is distracting in the middle of the action',
    ],
    prompt:
      'Design the display for consecutive successes in this game. Define what extends the chain, what breaks it and the timeout, and make the timeout visible with a draining bar or shrinking ring so the player can pace themselves. Escalate presentation with the chain: size, colour, rank names or letters, sound pitch and music layers, with clear tiers rather than continuous growth. Show the reward the chain is building (score multiplier, resource gain) next to the count. When the chain breaks, show why and what the final value was, then fade without punishing the player with a loud failure sting. Place the counter near the action but away from the reticle and the enemy telegraph area. For multiplayer streaks, decide what other players see. Finish by checking the display at the highest realistic chain and making sure it does not obscure play.',
    why:
      'Making the timeout visible and showing the reason for breaks are the two details that turn a counter into a skill loop. Tiered escalation keeps celebration readable.',
    watchOut:
      'Streak displays can push players into one optimal play pattern. If variety matters, reward it explicitly in the chain rules.',
    related: ['juice', 'floating-damage-numbers', 'kill-feed', 'timer-and-countdown-display'],
    tags: ['hud', 'combos', 'feedback', 'scoring', 'game feel'],
  },

  {
    id: 'timer-and-countdown-display',
    name: 'Timer and Countdown Display',
    aka: ['countdown timer', 'match timer', 'time limit display', 'round clock', 'urgency timer'],
    origin: 'Arcade and competitive game convention',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Presenting time limits and countdowns so players can plan, while escalating urgency as time runs out without creating unreadable panic.',
    useWhen: [
      'players run out of time without noticing',
      'the clock is too small to matter',
      'the final seconds do not feel tense',
      'players cannot tell how long until the next wave',
      'there are several timers and nobody knows which matters',
    ],
    prompt:
      'Design timer presentation for this game. List every timer (match clock, round timer, respawn, wave countdown, timed objective, buff duration) and rank them by how much the player plans around each. Choose the format for each: digits for precise planning, a bar or ring for rough sense, or audio only. Use a format suited to the scale, such as minutes and seconds for long timers and tenths only in the last seconds. Define escalation stages: a gentle cue at a planning threshold, a stronger cue near the end, and a final count with ticking sound, colour and scale change. Keep digit widths fixed so the number does not jitter. Make sure the most important timer wins when several are visible. Announce pauses, extensions and overtime clearly. Finish by checking the final ten seconds for readability during the most hectic moment.',
    why:
      'Ranking timers by planning value and specifying staged escalation prevents both missed deadlines and noisy clutter. The fixed digit width detail catches a common polish issue.',
    watchOut:
      'Visible countdowns add stress, which some players find unpleasant. Consider options to hide non-critical timers.',
    related: ['hud-information-hierarchy', 'combo-and-streak-display', 'ui-sound-design', 'peripheral-glanceability'],
    tags: ['hud', 'timers', 'urgency', 'game ui', 'competitive'],
  },

  {
    id: 'character-anchored-gauges',
    name: 'Character-Anchored Gauges',
    aka: ['stamina wheel', 'gauge near the character', 'local HUD', 'contextual meter', 'floating player gauge'],
    origin: 'Action and open-world game practice of placing temporary meters beside the player character',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Small, temporary meters placed beside the player character, such as a stamina wheel, so a fast-changing value is read without leaving the action.',
    useWhen: [
      'players run out of stamina because the bar is in the corner',
      'climbing or sprinting ends without warning',
      'the player looks away from the character to check a meter',
      'a temporary meter clutters the corner HUD',
      'it is hard to judge how much breath is left underwater',
    ],
    prompt:
      'Identify which meters in this game should live beside the player character instead of in the corner HUD. Good candidates change quickly, matter during movement or combat, and are needed only some of the time: stamina, breath, charge, heat, grip. For each, specify shape (a ring or arc reads well around a point), position relative to the character and camera, size, and how it avoids covering the character\'s silhouette or incoming threats. Define when it appears and fades, ideally only when the value is not full. Show depletion with a colour change and a pulse near empty, and a distinct state for exhaustion or the penalty that follows. Decide how it behaves when the camera moves, zooms or the character is off-centre, and in split screen. Make sure it reads at minimum UI scale. Finish by listing which corner HUD elements can be removed as a result.',
    why:
      'The selection criteria give the model a test for which meters belong near the character. Asking what can be removed from the corner turns the move into a net reduction in clutter.',
    watchOut:
      'Too many meters around the character crowd the most important part of the screen. Limit it to one or two at a time.',
    related: ['peripheral-glanceability', 'dynamic-hud', 'diegetic-ui', 'health-bar-design'],
    tags: ['hud', 'stamina', 'layout', 'game ui', 'feedback'],
  },

  {
    id: 'detection-meter',
    name: 'Detection Meter',
    aka: ['stealth awareness indicator', 'alert meter', 'suspicion meter', 'enemy awareness indicator', 'visibility meter'],
    origin: 'Stealth game convention showing how close enemies are to spotting the player',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'A display of enemy awareness that fills as the player is noticed, giving a readable window to react before being fully spotted.',
    useWhen: [
      'players get caught and do not know why',
      'being spotted feels random',
      'players cannot tell if they are hidden in the shadows',
      'the guard suddenly attacks with no warning',
      'there is no way to know which enemy has noticed me',
    ],
    prompt:
      'Design the awareness feedback for this stealth game. Decide what the meter represents: per-enemy suspicion (an indicator over each guard or an arc pointing at them) or the player\'s own visibility (light and noise exposure), and consider showing both. Define the stages, such as unaware, suspicious, searching and alerted, with distinct icons, colours, audio barks and animations, and the fill rate that drives each stage based on distance, light, movement and noise. Make the warning window long enough for the player to react and make the reason readable: is it light, noise or line of sight? Point off-screen indicators toward the enemy who is noticing. Show the decay when the player breaks line of sight. Pair every stage with an enemy behaviour change so the world confirms the meter. Finish by listing situations where detection would feel unfair and how the feedback addresses each.',
    why:
      'Separating enemy suspicion from player visibility, and requiring the cause to be readable, addresses why detection feels random. Pairing each stage with enemy behaviour keeps HUD and world consistent.',
    watchOut:
      'A very explicit meter can turn stealth into watching a bar instead of the world. Lean on enemy behaviour and audio where the game\'s tone allows.',
    related: ['telegraphing', 'damage-direction-indicators', 'diegetic-ui', 'spatial-audio'],
    tags: ['hud', 'stealth', 'awareness', 'ai', 'feedback'],
  },

  {
    id: 'hold-to-confirm',
    name: 'Hold-to-Confirm',
    aka: ['hold to interact', 'press and hold', 'progress ring on hold', 'long press confirm', 'hold button prompt'],
    origin: 'Game interaction convention for preventing accidental actions, common in console games',
    domains: ['games', 'design'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Requiring the player to hold a button for a short time, with a filling ring, before a consequential or accidental-prone action completes.',
    useWhen: [
      'players keep accidentally selling items',
      'pressing the wrong button skipped the cutscene',
      'opening doors takes forever and feels sluggish',
      'players cannot tell how long they need to hold',
      'holding buttons is hard for some players',
    ],
    prompt:
      'Decide which actions in this game should require a held press, and specify how they work. Use holds for actions that are destructive, irreversible, expensive or easily triggered by accident, such as selling, deleting, skipping, quitting or spending premium currency, and for actions that sit on the same button as something frequent. Do not use holds for routine interactions where a tap is safe. For each, set the duration (usually under a second, longer only for truly destructive actions), and show a filling ring or bar on the prompt that starts instantly on press. Decide what happens on early release: cancel cleanly with no partial effect. Add a sound that rises with progress and a confirm sound on completion. Provide accessibility options to switch holds to toggles or taps and to adjust duration. Finish by listing every current hold and saying whether each should stay, shorten or become a tap.',
    why:
      'Giving criteria for when a hold is justified stops the model from adding holds everywhere. The accessibility options and the review of current holds make the output practical.',
    watchOut:
      'Holds slow down frequent actions and cause strain for some players. They are a safeguard for rare, costly actions, not a default.',
    related: ['contextual-prompts', 'instant-feedback', 'game-accessibility-options', 'interactable-highlighting'],
    tags: ['interaction', 'input', 'accessibility', 'prompts', 'game ui'],
  },

  {
    id: 'interactable-highlighting',
    name: 'Interactable Highlighting',
    aka: ['object outlines', 'hover glow', 'interaction highlight', 'loot glow', 'detective vision'],
    origin: 'Game UI practice for marking objects the player can use, pick up or interact with',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Visual treatment that marks which objects in the world the player can interact with and which one their input will affect, without flattening the art.',
    useWhen: [
      'players do not know which objects they can pick up',
      'I pressed interact and grabbed the wrong item',
      'testers walk past the key item',
      'everything glows and the world looks like a theme park',
      'it is unclear which lever the button will pull',
    ],
    prompt:
      'Design how this game marks objects the player can use. Separate three layers: ambient signals that are always present (art direction, placement, signifiers in the environment), a proximity highlight that appears when the player is in range, and a focus highlight on the single object the next press will affect. Choose the treatment for each (outline, rim light, glow, shimmer, icon) and how it handles distance, clutter and occlusion. Define the target-selection rule when several objects are in range, such as nearest to the screen centre or to the reticle, and make the selected one unmistakable. Decide whether highlights differ by type (loot, door, climbable, enemy), using shape or icon as well as colour. If there is a scan or sense mode that reveals everything, specify when and how it is used. Offer intensity options. Finish by checking that highlights remain visible in the darkest and busiest areas, and that the world still looks authored when they are off.',
    why:
      'Splitting ambient, proximity and focus layers clarifies which problem each highlight solves. The target-selection rule addresses the frequent wrong-object complaint.',
    watchOut:
      'Heavy highlighting can make the world look artificial and remove discovery. Prefer environmental signifiers, and use highlights to confirm rather than replace them.',
    related: ['signifiers', 'affordance', 'contextual-prompts', 'hold-to-confirm', 'world-space-ui-scaling'],
    tags: ['interaction', 'world-space ui', 'readability', 'game ui', 'feedback'],
  },
]
