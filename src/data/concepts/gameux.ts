import type { Concept } from '../types'

export const gameUx: Concept[] = [
  {
    id: 'instant-feedback',
    name: 'Instant Feedback',
    aka: ['input acknowledgement', 'same-frame response', 'button-to-response feedback', 'feedback on rejected input'],
    origin: 'Game feel and interaction design practice; builds on human-computer interaction research into response times',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Every input gets a visible or audible response on the next frame or so, even when the action itself takes longer or is refused, so the player never wonders whether the press registered.',
    useWhen: [
      'I press the button and nothing seems to happen for a moment',
      'players mash the button because they are not sure it worked',
      'pressing an ability on cooldown does nothing at all',
      'the menu feels dead even though it is fast',
      'the attack starts but the controls still feel laggy',
    ],
    prompt:
      'Audit this game for input acknowledgement. List every input the player can make, in gameplay and in menus, and for each record how many frames pass between the press and the first change the player can see or hear. Separate acknowledgement from result: the action may need wind-up, a network round trip or a loading step, but something should respond within a frame or two, such as a sound, a button depress, the first frame of an anticipation pose, or a highlight. Pay special attention to rejected inputs: an ability on cooldown, a locked door, an unaffordable item or a menu option that is unavailable must answer with a clear refusal, a different sound and a brief shake or flash, never silence. Measure with a frame capture or a high-speed phone video of the controller and screen together, not by feel. Finish with the inputs where the delay is in the pipeline itself, such as buffering or vsync, which no amount of feedback will hide.',
    why:
      'Splitting acknowledgement from result lets slow actions still feel responsive. The rule about rejected inputs catches the silent failures that make players think the controller is broken, and filming the controller and screen together gives a real number instead of an argument.',
    watchOut:
      'Feedback that promises an outcome the game then reverses, such as a hit sound before the server rejects the hit, erodes trust. Acknowledge the press, not the result, when the result is uncertain.',
    related: ['perceived-performance', 'optimistic-ui', 'hitstop', 'coyote-time'],
    tags: ['game feel', 'feedback', 'input', 'responsiveness', 'controls'],
  },

  {
    id: 'debounce-throttle',
    name: 'Debounce and Throttle',
    aka: ['debouncing', 'throttling', 'rate limiting input', 'leading edge versus trailing edge', 'input auto-repeat'],
    origin: 'Electronics, where mechanical switches bounce and need debouncing; adopted by interface and game programming',
    domains: ['engineering', 'games', 'design'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Control how often a burst of events triggers work: debounce waits for the burst to stop, throttle caps the rate during it, and the choice of edge decides whether the user feels a delay.',
    useWhen: [
      'the search box fires a request on every keystroke',
      'double clicking the buy button charged the player twice',
      'holding the stick scrolls the menu far too fast to stop on anything',
      'the save button feels laggy since we stopped it firing twice',
      'resizing the window makes everything stutter',
    ],
    prompt:
      'For each event source in this interface or game, decide between debounce and throttle and specify the settings. Debounce, which waits until events stop for a set time, suits work where only the final value matters: search as you type, autosave, window resize. Throttle, which allows at most one call per interval, suits continuous streams where regular updates matter: scroll, pointer or stick movement, position updates sent over the network. For each, give the interval in milliseconds and choose the edge. Use the leading edge for buttons and other discrete actions, so the first press fires immediately and repeats are ignored, because a trailing debounce on a button adds its whole delay to every press. For debounced input that can run continuously, set a maximum wait so a fast typist still sees results. Flush pending calls when the field loses focus or the screen closes, so the last value is not dropped. For held directional input in menus, use an initial delay before repeating, then a steady repeat rate.',
    why:
      'Most debounce bugs come from the wrong edge, not the wrong mechanism. Insisting on leading edge for buttons, a maximum wait, and a flush on close removes the three usual complaints: laggy buttons, results that never appear while typing, and lost final edits.',
    watchOut:
      'Debouncing a payment or purchase button in the interface is not protection against double charges. The server still needs an idempotent operation, because retries and second devices bypass the client.',
    related: ['instant-feedback', 'idempotency-keys', 'client-data-fetching-strategy', 'perceived-performance'],
    tags: ['input', 'events', 'performance', 'frontend', 'game programming'],
  },

  {
    id: 'predictive-prefetching',
    name: 'Predictive Prefetching',
    aka: ['prefetching', 'preloading the next screen', 'speculative loading', 'intent-based preloading'],
    origin: 'Interface and game streaming practice',
    domains: ['games', 'engineering'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Load what the player is likely to need next during idle time, using signals of intent, so the wait has already happened by the time they ask.',
    useWhen: [
      'opening the inventory takes a second every single time',
      'the next level only starts loading when the player walks through the door',
      'switching tabs in the menu shows a spinner for content we could have guessed',
      'the game hitches when the player turns a corner into a new area',
    ],
    prompt:
      'Design a prefetching plan for this game or app. List the transitions players make most often and the signals that predict each one before it happens: the cursor or focus resting on a menu item, the player approaching a door or facing a direction, the last screen they visited, the usual next step in a flow. For each, say what to load, when the signal fires, and how much memory and bandwidth it may use. Give prefetches a lower priority than anything the player has actually requested, make them cancellable when the prediction turns out wrong, and cap how many run at once. Say what gets evicted to make room. Skip prefetching on metered or slow connections and on low-memory devices, and say how that is detected. Finish with the measurement that shows whether it works: the hit rate of predictions, and the wait players actually experience at each transition before and after.',
    why:
      'Tying each prefetch to a concrete intent signal keeps it from becoming load-everything. Low priority, cancellation and a hit-rate measure are what stop speculative work from slowing down the requests that are real.',
    watchOut:
      'Wrong predictions cost memory, battery and data, and on consoles the memory budget is fixed. A prefetch that evicts what the player is about to return to makes things worse.',
    related: ['lazy-vs-eager-loading', 'perceived-performance', 'loading-masking', 'client-data-fetching-strategy'],
    tags: ['loading', 'performance', 'streaming', 'responsiveness', 'prediction'],
  },

  {
    id: 'loading-masking',
    name: 'Loading Masking',
    aka: ['masked loading', 'loading corridor', 'elevator loading', 'squeeze-through gap', 'hidden loading screen'],
    origin: 'Console level design and streaming practice; well-known examples include long elevator rides and narrow gaps the player must squeeze through',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Hide unavoidable loading behind something the player is doing anyway, such as a corridor, an elevator, a slow door or a squeeze through a gap, so the game streams the next area without a loading screen.',
    useWhen: [
      'we have a loading screen between every area and it breaks immersion',
      'players walk through a door and the game freezes for a second',
      'the next area pops in or appears with blurry textures',
      'the elevator ride is fine on fast hardware and painfully long on slow hardware',
    ],
    prompt:
      'Plan how this game hides loading between areas. For each transition, choose a masking device: a winding corridor that blocks sightlines, an elevator or lift, a door that opens slowly, a narrow gap the player squeezes through, a crawlspace, a cutscene or a fade. Estimate how long each must last on the slowest target hardware, and design the space so the previous area can be unloaded once it is out of sight. Make the device pay its way with something to see or hear, such as dialogue, a view, or environmental story, so it does not read as padding. Then handle variable load times: let the device end as soon as loading finishes on fast hardware rather than at a fixed length, and define what happens if loading overruns, such as a door that stays shut a moment longer or a character line that buys time, rather than a hitch or a frozen frame. Finish by listing transitions where a plain fade or loading screen is the honest choice.',
    why:
      'Sizing every device to the slowest hardware, and planning for overruns, is what keeps the mask from breaking on the machines that need it most. Ending early on fast hardware stops the trick becoming a fixed tax on everyone else.',
    watchOut:
      'Players learn the pattern. Too many identical squeeze points or elevators become a joke, and backtracking through them doubles the cost. Vary the devices and keep them short where loading allows.',
    related: ['predictive-prefetching', 'perceived-performance', 'skeleton-vs-spinner', 'wayfinding', 'asset-streaming'],
    tags: ['level design', 'loading', 'streaming', 'immersion', 'game design'],
  },

  {
    id: 'gestalt-principles',
    name: 'Gestalt Principles',
    aka: ['gestalt grouping', 'proximity and similarity', 'figure-ground', 'common region', 'common fate'],
    origin: 'Gestalt psychology, developed by Max Wertheimer, Wolfgang Köhler and Kurt Koffka in the early twentieth century',
    domains: ['design', 'games'],
    intents: ['critique', 'structure'],
    oneLiner:
      'People see elements as belonging together when they are close, look alike, share a container, line up or move together, so layout communicates structure whether you intend it to or not.',
    useWhen: [
      'people read the label as belonging to the wrong field',
      'the HUD looks like a scatter of unrelated widgets',
      'the settings screen feels cluttered even though nothing is extra',
      'players think two different buttons do the same thing because they look identical',
      'the enemy blends into the background in busy scenes',
    ],
    prompt:
      'Audit this screen or HUD using Gestalt grouping. First write down the functional groups: which elements belong together because they relate to the same thing. Then describe the visual groups a newcomer would see, using proximity, similarity of colour, shape and size, common region such as a shared panel, alignment and continuity, and common fate, meaning elements that animate or move together. List every place where the two disagree: a label closer to the neighbouring control than to its own, unrelated items styled the same, related items split across panels, or HUD parts that animate together but mean different things. For each mismatch, give a fix that changes spacing or styling before adding borders or boxes. Apply one rule throughout: the gap between groups must be clearly larger than the gap within a group. Finally check figure and ground for anything the player must spot quickly, such as enemies, pickups or interactable objects, against the busiest backgrounds the game has.',
    why:
      'Comparing functional groups with perceived groups turns a vague sense of clutter into specific mismatches. The between-group gap rule and the preference for spacing over boxes fix most layouts without adding visual noise.',
    watchOut:
      'The principles describe perception, not taste, and they compete: strong colour similarity can override proximity. Check the result with people who have not seen the screen before.',
    related: ['visual-hierarchy', 'five-second-test', 'information-architecture', 'heuristic-evaluation'],
    tags: ['visual design', 'layout', 'perception', 'hud', 'grouping'],
  },

  {
    id: 'recognition-over-recall',
    name: 'Recognition over Recall',
    aka: ['recognition rather than recall', 'knowledge in the world', 'reduce memory load', 'control reminders'],
    origin: 'Cognitive psychology; one of Jakob Nielsen\'s ten usability heuristics',
    domains: ['design', 'games'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Show people the options, controls and information they need at the moment they need it, rather than expecting them to remember it from earlier.',
    useWhen: [
      'players come back after a week and have no idea what they were doing',
      'nobody remembers the combo we taught in the tutorial',
      'people have to write down the crafting recipes on paper',
      'users must remember a code from one screen to type into another',
      'the controls screen is the only place the inputs are listed',
    ],
    prompt:
      'Find every place in this interface or game where the user must remember something instead of being shown it. Look for: inputs taught once and never shown again, codes or names carried from one screen to another, recipes and requirements only visible elsewhere, objectives buried in a menu, and abbreviations or icons explained only in a tutorial. For each, propose how to put the information in front of the user at the point of use, such as a button prompt, a tooltip, a recent-items list, a requirement shown on the item itself, or a summary on return. Then run a returning-user check: write what someone who stopped for two weeks needs to recall to carry on, and make sure the game or app tells them, through a recap, a current objective or recent history. Finally say which reminders should fade once the user shows mastery and come back after a long break or repeated failure, so experts are not nagged.',
    why:
      'The returning-user check catches the most common failure, since designers test with fresh memories and players do not. Reminders that fade with mastery and return after a gap resolve the usual objection that prompts clutter the screen.',
    watchOut:
      'Showing everything all the time trades a memory problem for a clutter problem. Show information where and when it is used, not permanently.',
    related: ['heuristic-evaluation', 'progressive-disclosure-ui', 'contextual-prompts', 'hicks-law'],
    tags: ['usability', 'memory', 'onboarding', 'interface', 'heuristics'],
  },

  {
    id: 'consistency-and-standards',
    name: 'Consistency and Standards',
    aka: ['internal consistency', 'external consistency', 'platform conventions', 'confirm and cancel buttons'],
    origin: 'One of Jakob Nielsen\'s ten usability heuristics; console platform conventions and certification requirements',
    domains: ['design', 'games'],
    intents: ['critique', 'structure'],
    oneLiner:
      'The same action should look and work the same everywhere in the product, and match the conventions of the platform, so people can carry what they learned from one place to the next.',
    useWhen: [
      'back is a different button on different screens',
      'players keep pressing the wrong button to confirm',
      'the same icon means two different things in two menus',
      'every screen in the game was designed by a different person and it shows',
      'testers on one console say the menus feel backwards',
    ],
    prompt:
      'Check this interface or game for consistency, internal and external. Internal: build an inventory of recurring actions and elements, such as confirm, cancel, back, close, delete, pick up, interact and the main icons and colours, and for each list every place it appears and how it is triggered and shown. Flag every variant and recommend one standard. Pay particular attention to colour meanings, since a colour used for rarity in one place and for danger in another will be misread. External: list the conventions of each target platform and input device that players already know, such as which face button confirms and which cancels, where the pause or options button goes, how system menus open, and the platform holder\'s certification requirements, and flag where we break them. For every deliberate break, write why it is worth the cost of relearning. Finish with the rules to record in a style guide so new screens stay consistent.',
    why:
      'An inventory of each recurring action across every screen produces evidence instead of taste. Separating internal from external consistency, and requiring a reason for each deliberate break, stops a team copying one platform\'s button layout onto every other.',
    watchOut:
      'Consistency serves learnability, not uniformity for its own sake. Two things that behave differently should look different, even if that breaks a visual pattern.',
    related: ['principle-of-least-astonishment', 'heuristic-evaluation', 'design-system-governance', 'mental-model'],
    tags: ['usability', 'conventions', 'heuristics', 'interface', 'platforms'],
  },

  {
    id: 'mental-model',
    name: 'Mental Model',
    aka: ['user mental model', 'conceptual model', 'system image', 'designer model versus user model'],
    origin: 'Kenneth Craik introduced the idea in 1943; Don Norman applied it to design in The Design of Everyday Things',
    domains: ['design', 'games'],
    intents: ['diagnose', 'reframe'],
    oneLiner:
      'People act on their own internal picture of how a system works, which is built only from what the system shows them, so problems come from the gap between that picture and how the system really works.',
    useWhen: [
      'players keep doing something that makes perfect sense to them and is wrong',
      'testers invent rules about the game that do not exist',
      'everyone thinks the stealth system works differently from how it does',
      'users are surprised by results that follow the rules exactly',
      'adding more tutorial text has not fixed the confusion',
    ],
    prompt:
      'Find the gaps between how this system works and how players think it works. First write the designer\'s model: the real rules, in plain sentences. Then gather the players\' models: in playtests or interviews, ask people to explain how a mechanic works and to predict what will happen before they act, and record their wording. Note superstitions, rules they believe that do not exist. List each mismatch and trace it to what the game shows them, its feedback, visuals, names and numbers, since that is all players can build a model from. For each mismatch, recommend one of three fixes and say why: change the system to match the model players already have, change what the system shows so the right model forms, or accept the mismatch because it is harmless. Prefer the first two over tutorial text, which players skip and forget.',
    why:
      'Asking players to predict before acting reveals their model directly, rather than inferring it from failures. Tracing each mismatch to what the game shows points at feedback and presentation, which is usually where the fix is, instead of more instructions.',
    watchOut:
      'Players do not need the full model, only one accurate enough to make good decisions. Exposing every formula can overload people who were doing fine.',
    related: ['think-aloud-usability-test', 'principle-of-least-astonishment', 'consistency-and-standards', 'ladder-of-inference'],
    tags: ['usability', 'cognition', 'playtesting', 'game design', 'feedback'],
  },

  {
    id: 'wayfinding',
    name: 'Wayfinding',
    aka: ['environmental navigation', 'landmarks', 'leading lines', 'breadcrumbing', 'weenie'],
    origin: 'Architecture and urban planning, notably Kevin Lynch\'s The Image of the City (1960); applied in level design and theme park design',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Help players know where they are and where to go using the environment itself, through landmarks, light, sightlines, paths and distinct districts, rather than relying on markers and maps.',
    useWhen: [
      'players get lost and wander in circles',
      'testers walk straight past the way forward',
      'every corridor looks the same so nobody knows where they are',
      'people only navigate by staring at the minimap',
      'players cannot find their way back to the hub',
    ],
    prompt:
      'Review this level or map for navigation through the environment. Use Lynch\'s five elements: paths, edges, districts, nodes and landmarks. Name the landmarks visible from most of the space and check that each one is unique and seen from the decision points that need it. Check that districts look clearly different in colour, lighting, architecture or sound, so players know which part they are in. At each decision point, say what draws the eye toward the intended route: light, colour, a contrasting object, motion, framing, or leading lines in the geometry, and whether the critical path is visibly different from optional branches. Then run a test with the HUD, map and markers switched off: mark where testers hesitate, turn back or get lost, and fix those spots in the environment before adding any interface. Finish with how players reorient after a fight, a cutscene or a fall, since that is when people lose their bearings.',
    why:
      'Testing with the HUD switched off shows whether the space itself communicates, which a marker hides. The reorientation check covers the moments after combat or cutscenes, where players most often lose the route.',
    watchOut:
      'Over-signposting, such as yellow paint on every climbable ledge, can feel patronising and break immersion. Match the strength of the cues to how much exploration the design wants.',
    related: ['minimap-and-compass', 'waypoint-markers', 'information-scent', 'visual-hierarchy', 'weenie-landmarks', 'breadcrumbing', 'golden-path-level-design'],
    tags: ['level design', 'navigation', 'environment', 'game design', 'landmarks'],
  },

  {
    id: 'minimap-and-compass',
    name: 'Minimap and Compass',
    aka: ['minimap', 'compass bar', 'radar', 'navigation HUD', 'north-up versus rotating map'],
    origin: 'HUD design practice in action and open-world games',
    domains: ['games', 'design'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Choose an on-screen orientation aid, such as a minimap, a compass strip or nothing, by what players need to know at a glance, without pulling their eyes away from the world.',
    useWhen: [
      'players spend the whole game watching the corner of the screen',
      'nobody looks at the scenery because they follow the map',
      'the map in the corner is so cluttered with icons it is useless',
      'people get turned around when the map rotates',
      'we cannot decide whether the game needs a radar at all',
    ],
    prompt:
      'Decide the orientation aid for this game. Start from what the player needs at a glance during play: their facing, nearby threats, the direction to an objective, or the layout around them. Then compare options against those needs: a minimap, a compass strip at the top of the screen, a radar that shows only threats, an in-world map the character holds, or nothing. For a minimap, decide north-up or player-rotated and justify it, set the zoom and the radius, and limit which icons may appear, with a priority order for when they overlap. For a compass strip, decide which markers it shows and how it shows height differences. Then address the cost: an aid that answers every question becomes the place players look instead of the world. Give options to scale, simplify or hide it, and say whether it should fade during exploration and return in combat. Check it at the safe area edge, on a small screen, and for colour-blind readability.',
    why:
      'Starting from what the player needs at a glance, and naming the cost of watching the map instead of the world, frames this as a design trade-off rather than a default feature. Icon limits and a priority order are the details that keep minimaps readable.',
    watchOut:
      'Removing the aid without improving the environment just makes players lost. The world has to carry the information the HUD stops showing.',
    related: ['wayfinding', 'waypoint-markers', 'visual-hierarchy', 'safe-area'],
    tags: ['hud', 'navigation', 'interface', 'game design', 'orientation'],
  },

  {
    id: 'waypoint-markers',
    name: 'Waypoint Markers',
    aka: ['objective markers', 'quest markers', 'map pins', 'navigation markers', 'off-screen indicators'],
    origin: 'HUD design practice in action and open-world games',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'On-screen indicators that point to objectives or points of interest, which need clear rules for when they show, how they behave off screen and at the edges, and when to step back.',
    useWhen: [
      'the screen is covered in floating icons',
      'players follow the arrow and ignore the world we built',
      'the objective marker points through a wall and players get stuck',
      'the arrow on the edge of the screen jitters back and forth',
      'players cannot mark places they want to come back to',
    ],
    prompt:
      'Specify the marker system for this game. Define the marker types, such as main objective, optional objective, player-placed pin, teammate and point of interest, and give each a distinct shape as well as a colour. For each, say when it appears and when it hides: by distance, by whether the objective is visible, by the player\'s choice, and whether only the active objective shows. Specify the behaviour that commonly breaks: clamping to the screen edge with an arrow when the target is off screen, without jitter at the boundary; scaling or fading with distance; showing distance and height difference; and what happens when markers overlap. Decide whether the marker points in a straight line or along a walkable route, because a straight line through walls sends players into dead ends. Let players place their own pins. Finish with options to show fewer markers or none, and say how the world must carry the information when they are off.',
    why:
      'Edge clamping, overlap and route-versus-straight-line are where marker systems usually fail in play. Asking how the world carries the information with markers off keeps the system from replacing the level design.',
    watchOut:
      'Markers are an easy fix for confusing levels, and once players have them they stop reading the environment. Treat them as a backup for wayfinding, not a substitute.',
    related: ['wayfinding', 'minimap-and-compass', 'visual-hierarchy', 'gestalt-principles'],
    tags: ['hud', 'navigation', 'objectives', 'interface', 'game design'],
  },

  {
    id: 'contextual-prompts',
    name: 'Contextual Prompts',
    aka: ['interaction prompts', 'button prompts', 'context-sensitive prompts', 'press to interact', 'input glyphs'],
    origin: 'Game interface practice',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Show the input for an action only when and where the action is available, using the glyph of the device the player is holding, so players know what they can do right now.',
    useWhen: [
      'players do not realise they can open that door',
      'the game shows keyboard keys while I am using a controller',
      'the press-to-interact prompt flickers when I stand at the edge of its range',
      'two objects are close together and I keep picking up the wrong one',
      'the prompt covers the thing I am trying to look at',
    ],
    prompt:
      'Design the contextual prompt system for this game. For each interactable, define when the prompt appears: range, facing angle, line of sight, and whether the action is possible right now. Add hysteresis, a slightly larger range for hiding than for showing, so the prompt does not flicker at the boundary. When several interactables are in range, define how one is chosen, such as the one nearest the centre of the screen or the camera\'s aim, and how the player can tell which one will be used. Show the glyph for the device currently in use, switching immediately when the player changes device, and respect remapped controls so the prompt shows the button that actually does it. Distinguish press, hold and repeated press visually, and show hold progress. Say where prompts sit, attached to the object or fixed on the HUD, and make sure they never hide the object. Finish with when prompts should fade for actions the player has clearly learned.',
    why:
      'Hysteresis, target selection between nearby objects, and glyphs that follow both the active device and remapping are the three details that cause most prompt bugs. Distinguishing press from hold avoids a common source of failed inputs.',
    watchOut:
      'Prompts on everything turn the world into a checklist and spoil discovery. Reserve them for actions the player cannot otherwise guess.',
    related: ['recognition-over-recall', 'instant-feedback', 'game-accessibility-options', 'fitts-law'],
    tags: ['hud', 'input', 'prompts', 'interface', 'controls'],
  },

  {
    id: 'controller-focus-navigation',
    name: 'Controller Focus Navigation',
    aka: ['gamepad menu navigation', 'spatial navigation', 'focus states', 'D-pad navigation', 'directional focus'],
    origin: 'Console and television interface practice',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'With a gamepad or remote there is no pointer, so exactly one element always has focus and every direction press must move it somewhere predictable, which is a spatial problem rather than a tab order.',
    useWhen: [
      'pressing down in the menu jumps to a button on the other side of the screen',
      'I opened a submenu and when I came back the cursor was at the top again',
      'there is a button on the screen that I cannot reach with the stick',
      'I cannot tell which option is selected against the background',
      'the menu works with a mouse and is a mess with a controller',
    ],
    prompt:
      'Audit this interface for controller navigation. For every screen, map each focusable element and what up, down, left and right do from it, and flag any press that goes somewhere surprising, does nothing without feedback, or leaves an element unreachable. Specify explicit neighbours where automatic spatial navigation guesses wrong, especially in irregular layouts and between panels. Decide where focus starts on each screen, and make sure returning to a screen restores focus to the element the player left, not to the top. Decide where lists wrap and where they stop. Make the focused element obvious against every background it can appear on, using more than colour, such as scale, outline or motion. Check that focus never lands on hidden, disabled or off-screen elements, that a scrolling list keeps the focused item in view, and that shoulder buttons switch tabs consistently. Check that switching between mouse and controller mid-screen hands focus over cleanly.',
    why:
      'Mapping every direction from every element finds the jumps and dead ends that a quick play-through misses. Restoring focus on return is the detail most often forgotten and the one players notice most in deep menus.',
    watchOut:
      'Spatial navigation and keyboard tab order are different models. A screen that passes a keyboard audit can still be unusable with a stick, so test each input on its own.',
    related: ['keyboard-navigation', 'focus-management', 'gestalt-principles', 'consistency-and-standards'],
    tags: ['controller', 'menus', 'navigation', 'interface', 'console'],
  },

  {
    id: 'legibility-at-distance',
    name: 'Legibility at Distance',
    aka: ['10-foot UI', 'readable text on TV', 'couch distance', 'text size for handheld', 'minimum text size'],
    origin: 'Television and console interface practice, often called designing for the ten-foot experience',
    domains: ['games', 'design'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Size and style text and icons for the worst real viewing condition, a small TV across a room or a handheld screen, not the large monitor the team works on.',
    useWhen: [
      'the subtitles are unreadable from the sofa',
      'the text looks fine on my monitor and tiny on the handheld',
      'players lean towards the TV to read item descriptions',
      'white text disappears over bright snow and sky',
      'reviewers complained that the font is too small',
    ],
    prompt:
      'Review this game\'s text and icons for readability in real viewing conditions. Define the worst cases for our platforms: a small TV at typical sofa distance, and a handheld screen held in the hand, where the same interface is rendered smaller. Check every text style against those, including subtitles, item descriptions, tooltips, HUD numbers and button prompts, and flag anything below the minimum sizes required or recommended by each platform holder. Check contrast against the brightest and busiest backgrounds the text can appear over, and add an outline, drop shadow or backing plate where it fails. Check the font for thin strokes, tight spacing and easily confused characters. Check numbers players read in a hurry, such as health and ammo, from across a room. Then specify a text size option that scales the interface without breaking layout, and test it at the largest setting. Finish with the test procedure: view on the actual hardware at the actual distance, not as a screenshot on a desktop monitor.',
    why:
      'Defining the worst viewing case per platform and testing on real hardware at real distance catches problems that never appear at a desk. Checking text over the brightest backgrounds finds the subtitle failures players complain about most.',
    watchOut:
      'Scaling everything up crowds the screen and pushes against the safe area. A text size option with a layout that reflows usually works better than one large default.',
    related: ['safe-area', 'visual-hierarchy', 'game-accessibility-options', 'accessibility-audit'],
    tags: ['typography', 'readability', 'console', 'hud', 'accessibility'],
  },

  {
    id: 'safe-area',
    name: 'Safe Area',
    aka: ['title safe', 'action safe', 'overscan', 'safe zone', 'screen notch and rounded corners'],
    origin: 'Broadcast television, where edges of the picture could be cut off by the set; carried into console and mobile interface design',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Keep essential interface inside the region every display will actually show, allowing for TV overscan, phone notches, rounded corners and system gesture areas.',
    useWhen: [
      'the health bar is cut off on some TVs',
      'the score is hidden behind the camera notch on some phones',
      'buttons in the corner clash with the swipe-home gesture',
      'the HUD looks fine on the dev kit and clipped at a friend\'s house',
      'on an ultrawide monitor the HUD is stretched to the far edges',
    ],
    prompt:
      'Make this game\'s interface respect safe areas on every target. Separate full-bleed content, such as backgrounds and the game world, which should fill the screen, from essential interface, such as the HUD, text, prompts and buttons, which must stay inside the safe area. For consoles, read the system safe-area setting, or offer an in-game calibration screen with a frame the player adjusts until it sits at the edge of their TV, and lay out the HUD relative to that rather than to the raw screen edge. For mobile, use the platform\'s safe-area insets for notches, rounded corners and home indicators, keep touch controls clear of system gesture zones, and handle each orientation. For PC, decide how the HUD anchors on ultrawide and very tall aspect ratios, with an option to keep it near the centre. Check what moves when the safe area changes: anchored elements should slide in, not scale or overlap. Finish with a test list of devices and settings, including the smallest safe area allowed.',
    why:
      'Separating full-bleed content from essential interface stops the common over-correction of shrinking the whole game. An in-game calibration screen and aspect-ratio anchoring cover the cases that platform defaults miss.',
    watchOut:
      'Modern TVs often show the full picture, so the problem is easy to miss in the office. Treat certification requirements as the floor, and test with the safe area set to its smallest.',
    related: ['legibility-at-distance', 'responsive-breakpoints', 'minimap-and-compass', 'visual-hierarchy'],
    tags: ['hud', 'layout', 'console', 'mobile', 'display'],
  },

  {
    id: 'game-accessibility-options',
    name: 'Game Accessibility Options',
    aka: ['control remapping', 'subtitles and captions', 'colour-blind modes', 'motion comfort', 'difficulty assists'],
    origin: 'Game accessibility practice, including the Game Accessibility Guidelines and platform holders\' accessibility guidelines',
    domains: ['games', 'design'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Give players ways to adjust controls, text, audio, colour, motion and difficulty to suit their bodies and senses, so more people can play and finish the game.',
    useWhen: [
      'a player with one hand cannot play because the controls are fixed',
      'deaf players miss warnings that only exist as sound',
      'colour-blind testers cannot tell the teams apart',
      'some players get motion sick within ten minutes',
      'players cannot hold a button down for as long as the game requires',
    ],
    prompt:
      'Plan accessibility options for this game. Cover these areas. Controls: full remapping on every input device, including menus, with toggle as an alternative to hold and an option to replace rapid button presses. Text and audio: subtitles on by default or offered at first launch, with speaker names, adjustable size and a background, plus captions or visual indicators for sounds that matter to play, such as footsteps and warnings, and separate volume sliders. Colour: never use colour alone to carry meaning; add shape, pattern or icon, and treat colour-blind filters as an extra, not the fix. Motion: options for field of view, camera shake, motion blur, head bob and flashing effects. Difficulty and timing: assists such as slower speed, extended timers, aim help and skippable sections, without locking content. Show the most important settings at first launch, before any intro or tutorial, so players can make the game playable before it starts. Rank the list by how many players each item unblocks and how cheap it is if designed in now.',
    why:
      'Showing key settings at first launch reaches players before an inaccessible intro locks them out. Requiring redundant cues rather than colour filters fixes the root problem, and ranking by players unblocked turns a long checklist into a plan.',
    watchOut:
      'Many of these, especially remapping and redundant cues, are cheap when designed in and expensive when added late. Test with disabled players, not only against a checklist.',
    related: ['accessibility-audit', 'contextual-prompts', 'legibility-at-distance', 'impact-frame', 'screen-shake', 'motion-blur'],
    tags: ['accessibility', 'inclusive design', 'settings', 'controls', 'subtitles'],
  },

  {
    id: 'game-localisation',
    name: 'Game Localisation',
    aka: ['localization', 'l10n', 'localisation QA', 'LQA', 'culturalisation', 'pseudo-localisation'],
    origin: 'Game publishing practice',
    domains: ['games', 'engineering'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Adapting a game for each language and region covers text, voice, fonts, art with words in it, and content that may need to change for culture or age rating, not just translating strings.',
    useWhen: [
      'the German build has text spilling out of every button',
      'Japanese characters show up as empty boxes',
      'the translated voice lines are longer than the animations',
      'there is English text painted into the textures',
      'a symbol in the game caused trouble in one country',
    ],
    prompt:
      'Plan localisation for this game. Start a pseudo-localised build early, with every string replaced by longer text and accented or non-Latin characters, to find hard-coded text, overflow and missing glyphs before translators start. Give translators context for every string: a screenshot or description, who is speaking to whom, a character limit, and what each placeholder will contain. Check fonts and glyph coverage for every target script, including the size of font atlases for Chinese, Japanese and Korean. Find text baked into textures, videos and UI art and plan how it will be replaced. For voice-over, decide which languages get full voice, subtitles only or a mix, and how timing works when translated lines are longer than the animation or cinematic, such as flexible timing or lip sync per language. Plan a cultural and ratings review per region covering symbols, gestures, maps, religious references and content that rating boards treat differently. Finish with a schedule: a string freeze date, how late changes are handled, and a localisation testing pass on real builds in every language.',
    why:
      'A pseudo-localised build finds the structural problems weeks before translation, when they are cheap to fix. Voice timing, text inside art and per-region content review are the game-specific costs that software internationalisation checklists leave out.',
    watchOut:
      'Late script changes multiply across every language and every recorded voice. Without a string freeze and change tracking, localisation becomes the release bottleneck.',
    related: ['internationalization', 'legibility-at-distance', 'game-accessibility-options', 'ux-microcopy'],
    tags: ['localisation', 'translation', 'voice-over', 'release', 'game production'],
  },
]
