import type { Concept } from '../types'

export const gameFlow: Concept[] = [
  {
    id: 'nested-tooltips',
    name: 'Nested Tooltips',
    aka: ['tooltips within tooltips', 'keyword glossary tooltips', 'locked tooltips', 'hyperlinked tooltips', 'tooltip pinning'],
    origin: 'Strategy and role-playing game interface practice, where dense rules text led designers to let keywords open their own tooltips',
    domains: ['games', 'design'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Let keywords inside a tooltip open their own tooltip, which the player can pin and explore, so dense rules text stays short without leaving anyone to guess what a term means.',
    useWhen: [
      'the ability description uses words that are never explained anywhere',
      'our tooltips have grown into paragraphs nobody reads',
      'players have to alt-tab to the wiki to understand a status effect',
      'the tooltip vanishes the moment I move the mouse towards it',
      'there is no way to read the tooltip text on a controller',
    ],
    prompt:
      'Design a layered tooltip system for this game. First, build a glossary of every rules term that appears in item, ability and status text, with one canonical definition each, and mark the terms that must be linked. Keep the top-level tooltip to the numbers and effects the player needs to decide, and push definitions down a level behind the highlighted keyword. Specify how a tooltip becomes stable enough to explore: a lock after a short hover delay, a timer ring that shows when it will lock, or a button press to pin it, and how a pinned tooltip is dismissed. Define the controller path, such as a button that enters the tooltip and lets the stick move between keywords. Cap the depth, show a breadcrumb or stacked layout so players know where they are, and keep stacked tooltips from covering the thing being inspected. Finish with a check that every keyword in the game text has a glossary entry and that terms are spelled and coloured the same everywhere.',
    why:
      'Separating the decision layer from the definition layer keeps tooltips short for experts and complete for newcomers. Insisting on a lock mechanism and a controller path solves the two ways these systems usually fail: tooltips that run away from the cursor and tooltips a gamepad cannot reach.',
    watchOut:
      'Deep nesting can hide that the underlying rules are too complicated. If players routinely need three levels to understand one card, simplify the mechanics or the wording rather than add more links.',
    related: ['item-comparison-tooltips', 'progressive-disclosure-ui', 'in-game-encyclopedia', 'recognition-over-recall', 'controller-focus-navigation'],
    tags: ['tooltips', 'ui', 'game design', 'rules text', 'glossary'],
  },

  {
    id: 'notification-queue',
    name: 'Notification Queue',
    aka: ['toast queue', 'notification priority', 'toast stacking', 'notification rate limiting', 'message batching'],
    origin: 'Interface design practice for transient messages, adapted to games where many systems report events at once',
    domains: ['games', 'design'],
    intents: ['structure', 'prioritize'],
    oneLiner:
      'Route every transient message through one queue with priorities, merging and rate limits, so important alerts are seen and trivial ones do not bury them.',
    useWhen: [
      'the screen fills with pop-ups whenever the player picks up a stack of items',
      'an achievement toast covered the boss warning',
      'players miss the quest update because ten other messages arrived at once',
      'every system shows its own pop-ups in its own corner',
      'messages pile up during a cutscene and all fire at the end',
    ],
    prompt:
      'Design a single notification queue for this game. List every system that can show a transient message, such as pickups, quest updates, achievements, social invites, level-ups and system warnings, and give each a priority tier, a screen region, a display duration and whether it can be skipped or merged. Merge similar events, so ten gold pickups become one counter that updates rather than ten toasts. Set a maximum number visible at once, a minimum gap between new arrivals, and what happens to overflow: drop, condense into a summary, or send to a log the player can open later. Define when the queue pauses, such as during cutscenes, dialogue, boss intros and menus, and how held messages are released afterwards without a flood. Make high-priority alerts interrupt lower ones, and make sure no toast ever covers critical HUD elements. Finish with a stress test scenario, such as a full inventory dump plus an achievement plus a party invite at once, and describe exactly what the player sees.',
    why:
      'Treating messages as a shared queue rather than a feature per system forces priority and merging decisions in one place. The stress test makes the model show what actually appears on screen at the worst moment, which is where these systems break.',
    watchOut:
      'Over-aggressive merging can hide information players care about, such as which rare item dropped. Keep a readable history so nothing that was condensed is lost.',
    related: ['hud-information-hierarchy', 'ui-clutter-budget', 'visual-hierarchy', 'peripheral-glanceability', 'loot-reveal'],
    tags: ['notifications', 'ui', 'hud', 'priority', 'game design'],
  },

  {
    id: 'loot-reveal',
    name: 'Loot Reveal',
    aka: ['reward unboxing', 'chest opening sequence', 'rarity anticipation', 'drop reveal', 'pack opening'],
    origin: 'Game reward presentation practice, especially in action role-playing games, collectible card games and gacha games',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Stage the moment a reward is revealed with anticipation, a rarity tell and a payoff scaled to its value, while keeping it quick to read and skip for repeated rewards.',
    useWhen: [
      'opening a chest feels flat even when the item is great',
      'every drop gets the same fanfare so nothing feels special',
      'players skip the chest animation every single time',
      'the legendary drop looked exactly like a common one until I read the tooltip',
      'opening twenty packs takes forever',
    ],
    prompt:
      'Design the reveal sequence for rewards in this game. Map each reward tier to a reveal budget: how long the sequence lasts, which feedback layers it uses, such as light colour, beam, sound sting, camera move and haptics, and when the rarity is signalled. Decide where the rarity tell comes: early, as a coloured beam or glow that builds anticipation, or late, as a surprise. Make the common case fast, under a second, and save the long sequence for genuinely rare outcomes so it keeps its meaning. Specify skip and fast-forward behaviour, a bulk open option for many rewards, and a summary screen that lists everything gained afterwards. Make sure the item is readable at the end of the sequence: name, rarity, key stat and comparison with what is equipped. If the game sells randomised rewards, note where the presentation could exaggerate odds or pressure spending, and check it against platform and regional rules on disclosure.',
    why:
      'Tying the reveal budget to rarity prevents the fanfare inflation that makes every drop feel the same. Asking for skip, bulk open and a summary covers the repeated case, which is how most players experience the sequence most of the time.',
    watchOut:
      'Reveal theatre around paid random rewards raises ethical and legal concerns. A sequence engineered to heighten near misses or pressure purchases can be manipulative, whatever it does for engagement figures.',
    related: ['variable-reward', 'rarity-colour-coding', 'juice', 'feedback-layering', 'progress-celebration'],
    tags: ['rewards', 'loot', 'presentation', 'game feel', 'game design'],
  },

  {
    id: 'progress-celebration',
    name: 'Progress Celebration',
    aka: ['level-up screen', 'rank-up moment', 'milestone fanfare', 'skippable celebration', 'unlock announcement'],
    origin: 'Game reward presentation practice for marking progression milestones',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Mark progression milestones with a moment sized to their importance that tells the player what changed and what to do next, without stopping play for longer than it earns.',
    useWhen: [
      'levelling up pops a full-screen panel in the middle of a fight',
      'players do not notice they unlocked something new',
      'the rank-up animation is fun the first time and annoying the tenth',
      'after the fanfare nobody knows what the new level actually gave them',
      'we have five different level-up screens in different styles',
    ],
    prompt:
      'Design how this game celebrates progress. List every milestone, such as level-up, rank-up, new ability, area unlock and completion percentage, and give each a size: a small in-HUD flourish, a medium banner, or a full-screen moment. Never interrupt active combat or time-critical play for a full-screen celebration; hold it for the next safe moment and say how the game detects that. For each celebration, state exactly what the player gained and what action it opens up, with a direct shortcut to that action, such as spending skill points or equipping the new item. Specify skip behaviour: tap to finish instantly, hold to skip entirely, and automatic shortening after the player has seen a type several times. Make sure several milestones arriving together merge into one sequence rather than queueing three screens. Use a consistent visual and audio language across all of them, and finish with the milestones that should get no celebration at all.',
    why:
      'Sizing celebrations to importance and deferring them to safe moments keeps them from becoming interruptions. Requiring each one to say what changed and link to the next action turns a fanfare into useful guidance.',
    watchOut:
      'Celebrating trivial progress cheapens the important milestones and can feel patronising. Some players switch these off entirely, so never put information only in the celebration.',
    related: ['loot-reveal', 'notification-queue', 'meta-loop', 'juice', 'ui-motion-timing'],
    tags: ['progression', 'rewards', 'ui', 'pacing', 'game design'],
  },

  {
    id: 'post-match-summary',
    name: 'Post-Match Summary',
    aka: ['end-of-match screen', 'after action report', 'results screen', 'match debrief', 'end of round summary'],
    origin: 'Competitive and session-based game interface practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'The screen after a match that answers, in order, who won, how the player did, what they earned and what to do next, without trapping them in a sequence of panels.',
    useWhen: [
      'the end screen is a wall of numbers nobody reads',
      'players mash through five results panels to get back into a game',
      'people do not know why their rank went down',
      'we lose the party when the match ends because everyone is stuck on different screens',
      'there is no way to see what I did well or badly in that match',
    ],
    prompt:
      'Design the post-match flow for this game. Order it by what the player wants to know: the result first, then their own performance against a meaningful comparison, such as their average or their team, then progress and rewards, then the next action. Pick the three or four stats that explain why the match went the way it did rather than everything recorded, and put the full table one step away. Explain any rank or rating change in plain words and show the factors that moved it. Highlight one or two personal moments, such as a best play or a personal record, and one specific thing to improve if the design supports it. Keep the party together: show teammates, let the player queue again, invite, report or add friends from this screen, and make the play-again action reachable within a second or two. Specify what is skippable and what happens if the player leaves mid-sequence, so rewards are never lost.',
    why:
      'Ordering by the player\'s questions rather than by system turns a stats dump into a story. Asking for a fast play-again path and a party-preserving flow addresses the retention problem that results screens quietly cause.',
    watchOut:
      'Per-player blame stats can feed toxicity in team games. Be careful about ranking teammates against each other publicly, and test how players use the screen when they lose.',
    related: ['scoreboard-design', 'progress-celebration', 'lobby-and-party-ui', 'death-recap', 'kill-feed'],
    tags: ['multiplayer', 'results', 'ui', 'competitive', 'game design'],
  },

  {
    id: 'hint-escalation',
    name: 'Hint Escalation',
    aka: ['graduated hints', 'tiered hints', 'progressive hints', 'hint ladder', 'stuck detection'],
    origin: 'Puzzle and adventure game design practice, and the tiered hint guides that predated in-game hint systems',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Help stuck players in steps, from a gentle nudge to the full answer, so they get the smallest push that unsticks them and keep as much of the solving as possible.',
    useWhen: [
      'players get stuck on the puzzle and quit',
      'our only hint gives away the whole solution',
      'testers either breeze through or look it up online',
      'we want to help without insulting players who like to figure things out',
      'people keep walking past the thing they need to interact with',
    ],
    prompt:
      'Design a graduated hint system for this game. For each puzzle or blocking moment, write three to four tiers: first a nudge towards where to look, then a hint about which element or mechanic matters, then a hint about the relationship to work out, and finally the explicit answer. Decide how hints are triggered: player request only, an offer after detected struggle, or environmental hints that appear without a menu, such as a character remark or a light on the important object. Define the struggle signals, such as time without progress, repeated failed attempts or wandering the same space, and set thresholds conservatively so solvers are not interrupted. Require a confirmation before revealing the full answer, and let players turn offers off. Track which tier players needed per puzzle, and use that to find puzzles that need redesign rather than better hints.',
    why:
      'Writing the tiers explicitly forces the designer to know what insight each puzzle demands. Separating struggle detection from the hint content, and logging which tier was used, turns the system into a diagnostic tool for the puzzles themselves.',
    watchOut:
      'Hints that fire too eagerly take away the satisfaction of solving. Stuck detection based only on time misreads players who are exploring or simply taking a break.',
    related: ['on-demand-help', 'teach-by-doing', 'difficulty-curve-pacing', 'flow-state', 'gameplay-telemetry'],
    tags: ['puzzles', 'hints', 'onboarding', 'difficulty', 'game design'],
  },

  {
    id: 'on-demand-help',
    name: 'On-Demand Help',
    aka: ['re-readable tutorials', 'tutorial archive', 'controls reference', 'help library', 'tips menu'],
    origin: 'Game interface practice and general usability guidance on help and documentation',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Keep every tutorial, control and mechanic explanation available to reread at any time, so a player who skipped, forgot or returned after a break can find it again without restarting.',
    useWhen: [
      'I came back to the game after a month and forgot how everything works',
      'the tutorial pop-up appeared once and I dismissed it by accident',
      'there is no way to see the controls without opening the remapping screen',
      'players ask on forums how a mechanic the tutorial covered works',
      'the tips only appear on loading screens',
    ],
    prompt:
      'Design the help that players can reach at any time in this game. Make every tutorial message, once shown, saved to a library organised by topic and by when it was learned, with the same images or short clips it used originally. Provide a controls reference from the pause menu that shows the current bindings for the active input device, including remapped buttons, grouped by context such as movement, combat and menus. Decide which mechanics also deserve a short practice space or replayable tutorial. Add a returning player path: detect a long break and offer a brief recap of controls and current goals. Make help searchable or well indexed if there are more than a couple of dozen entries, and link to it from relevant places, such as a help button on complex screens. Keep wording consistent with the in-game names and glossary.',
    why:
      'Treating tutorials as a library rather than a one-time event fixes the most common onboarding complaint after launch. Insisting that the controls reference reflects remapped bindings and the active device prevents help that is wrong for the player reading it.',
    watchOut:
      'A help library does not rescue a confusing mechanic. If many players need to look something up, the teaching or the design needs work first.',
    related: ['hint-escalation', 'ftue', 'in-game-encyclopedia', 'pause-menu-design', 'input-method-hot-swapping'],
    tags: ['tutorials', 'help', 'onboarding', 'menus', 'game design'],
  },

  {
    id: 'destructive-confirmation',
    name: 'Destructive Confirmation',
    aka: ['confirm before delete', 'are you sure dialogue', 'irreversible action safeguard', 'sell confirmation', 'undo instead of confirm'],
    origin: 'Interaction design practice on error prevention and recovery for irreversible actions',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Guard irreversible actions in proportion to what they destroy, preferring undo or recovery where possible and making genuine confirmations name exactly what will be lost.',
    useWhen: [
      'a player deleted their save by mashing through a dialogue',
      'someone sold their best item by accident and support cannot restore it',
      'we ask are you sure for everything so players click yes without reading',
      'the delete button sits right next to the load button',
      'players accidentally dismantled a rare item while sorting the inventory',
    ],
    prompt:
      'Audit every destructive action in this game, such as deleting a save, overwriting a slot, selling or dismantling items, spending a rare currency, leaving a ranked match, resetting a skill tree and abandoning a quest. Rate each by how valuable and how recoverable the loss is. For low-stakes, frequent actions, remove the confirmation and offer undo or a buyback list instead. For high-stakes actions, use a confirmation that names the specific thing being lost, such as the save slot, playtime and character name, puts the cancel option in the default focus position, and uses a different button or a hold to confirm so muscle memory cannot fire it. For the rarest irreversible cases, consider a soft delete or recovery window. Protect bulk actions by excluding locked, favourited or rare items by default. Make sure destructive buttons are never adjacent to frequent safe ones and have a distinct colour and icon. List which actions get undo, which get a confirmation, and which get both.',
    why:
      'Scaling protection to the cost of the loss avoids the confirmation fatigue that makes dialogues useless. Naming the specific loss, defaulting focus to cancel and preferring undo are the details that actually prevent accidents.',
    watchOut:
      'Too many guards slow down experienced players doing routine cleanup. Undo needs real support in the save and economy systems, which can be harder to build than a dialogue.',
    related: ['hold-to-confirm', 'save-system-ux', 'command-pattern', 'soft-delete-tradeoffs', 'consistency-and-standards'],
    tags: ['confirmation', 'undo', 'error prevention', 'ui', 'game design'],
  },

  {
    id: 'unsaved-changes-guard',
    name: 'Unsaved Changes Guard',
    aka: ['apply and revert', 'keep these settings countdown', 'discard changes prompt', 'display settings revert timer', 'settings rollback'],
    origin: 'Operating system and game settings practice, notably the timed revert after changing display modes',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Make settings changes either apply live or warn before they are lost, and automatically revert risky display changes after a countdown unless the player confirms they can still see the screen.',
    useWhen: [
      'I changed the resolution and now the screen is black and I cannot get back',
      'leaving the settings menu threw away all my changes without asking',
      'some settings apply instantly and others need an apply button and players cannot tell which',
      'players set a refresh rate their monitor does not support and had to edit a config file',
      'pressing back saves changes in one menu and discards them in another',
    ],
    prompt:
      'Design the save and revert behaviour for this game\'s settings. Classify every setting as live-apply, which takes effect immediately and saves on exit, or deferred, which needs an explicit apply because it is slow or risky, such as resolution, display mode, refresh rate, monitor selection and graphics API. Mark the difference visibly. When the player leaves with unapplied changes, show a prompt with apply, discard and cancel, and make the back button behave the same in every settings screen. For risky display changes, show a confirmation after applying with a visible countdown, around ten to fifteen seconds, that reverts to the last working values if the player does nothing. Store the last known good configuration and provide a recovery route that works without seeing the screen, such as a launch option, a safe mode or holding a key at boot. Add a per-section reset to defaults with its own confirmation.',
    why:
      'Splitting settings into live and deferred, and saying so on screen, removes the ambiguity that causes lost changes. The timed revert and a recovery path that needs no working display handle the worst case, a player locked out of their own game.',
    watchOut:
      'Some changes only show problems later, such as instability after a few minutes, which a short countdown cannot catch. Keep the safe mode route even when the countdown exists.',
    related: ['live-settings-preview', 'settings-menu-organisation', 'destructive-confirmation', 'graceful-degradation', 'atomicity'],
    tags: ['settings', 'menus', 'error prevention', 'ui', 'pc games'],
  },

  {
    id: 'connection-error-ux',
    name: 'Connection Error UX',
    aka: ['disconnect handling', 'reconnect flow', 'offline state', 'network error messaging', 'rejoin match'],
    origin: 'Online game interface practice, drawing on general error message and resilience design',
    domains: ['games', 'design', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Design what players see and can do when the connection degrades, drops or fails, so they know what happened, what they kept and how to get back, instead of hitting an error code.',
    useWhen: [
      'players get kicked to the title screen with an error code and no explanation',
      'when the server hiccups the game just freezes with no message',
      'people lose their match rewards when their connection drops for a second',
      'there is no way to rejoin a match after a crash',
      'players blame the game when it is their own connection',
    ],
    prompt:
      'Map every network failure this game can hit and design the experience for each: high latency or packet loss, a brief drop, a full disconnect mid-match, a server outage, a failed login, a platform service outage and maintenance. For each state, specify what the player sees in plain language, whose side the problem is likely on, whether play continues, and what they can do. Show degradation before failure, with a subtle connection indicator during play. On a drop, try to reconnect automatically with a visible status and a cancel option, rather than ejecting immediately, and keep the player\'s slot open for a set time so they can rejoin the same match. State what progress and rewards are kept when a session ends unexpectedly. Keep any single-player or offline features available when the service is down. Attach a short reference code for support, never as the only message. Finish with how the game tells players about planned maintenance in advance.',
    why:
      'Enumerating failure states one by one stops the model from writing a single generic error screen. Asking whose side the problem is on, what is kept, and how to rejoin covers the questions players actually have when a connection fails.',
    watchOut:
      'Messages that guess the cause wrongly, such as blaming the player\'s connection during a server outage, damage trust more than a vague message. Only say what the client can actually detect.',
    related: ['error-message-design', 'graceful-degradation', 'retry-with-backoff', 'offline-first-sync', 'matchmaking-wait-ux'],
    tags: ['networking', 'errors', 'multiplayer', 'ui', 'resilience'],
  },

  {
    id: 'matchmaking-wait-ux',
    name: 'Matchmaking Wait UX',
    aka: ['queue screen', 'matchmaking queue', 'estimated wait time', 'queue pop', 'searching for match'],
    origin: 'Online game interface practice, drawing on research into how people perceive waiting',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Make the wait for a match feel shorter and more trustworthy with honest estimates, things to do while waiting and an unmissable alert when the match is found.',
    useWhen: [
      'players stare at a spinner while searching for a match',
      'people alt-tab during the queue and miss the match when it pops',
      'the estimated wait time is always wrong',
      'players cancel and requeue because they think the search is stuck',
      'nobody knows why the queue takes so long at night',
    ],
    prompt:
      'Design the matchmaking wait for this game. Show elapsed time and an estimate based on recent real waits for the same mode, region and rank, and update or widen it honestly rather than showing a fixed guess. Explain long waits when the cause is known, such as a small population at this hour or strict ping limits, and offer a choice, such as widening the region or switching modes. Let players do something useful while queued: browse menus, change loadouts, practise in a training area or play a warm-up, without losing their place. When a match is found, alert with a distinct sound, a taskbar or window flash and a controller vibration, and give a clear accept window. Penalise or requeue players who fail to accept in a way that does not punish the others in the lobby. Make cancelling easy and say whether the place in line is lost. Finish with the telemetry to watch: wait time distribution, cancel rate by wait time and missed accepts.',
    why:
      'Honest estimates, a useful activity during the wait and an alert that reaches players who looked away are the three levers that change how the wait feels. Asking for cancel rate by wait time ties the design to a measurable outcome.',
    watchOut:
      'Hiding long waits with distractions does not fix a population or matchmaking problem. Estimates that are wildly optimistic train players to ignore them.',
    related: ['perceived-performance', 'lobby-and-party-ui', 'connection-error-ux', 'skeleton-vs-spinner', 'gameplay-telemetry'],
    tags: ['multiplayer', 'matchmaking', 'waiting', 'ui', 'online games'],
  },

  {
    id: 'lobby-and-party-ui',
    name: 'Lobby and Party UI',
    aka: ['party system', 'squad screen', 'pre-game lobby', 'friend invites', 'party leader controls'],
    origin: 'Online game interface practice for grouping players before and between matches',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'The screens where players form groups, see who is ready and agree on what to play, designed so friends can get into a match together quickly and stay together between matches.',
    useWhen: [
      'it takes forever to get my friends into the same game',
      'nobody can tell who in the group is ready',
      'the party falls apart after every match',
      'invites arrive while I am in a match and disappear',
      'only the leader can change anything and nobody knows who the leader is',
    ],
    prompt:
      'Design the party and lobby flow for this game. Cover forming a group through friend invites, platform invites, join codes and joining a friend in progress, and say what happens to invites received during a match. Show each member clearly: name, platform, input device if it matters for matchmaking, ready state, voice activity and connection quality. Define who controls what: the leader picks mode and starts the queue, everyone controls their own loadout and ready state, and leadership passes automatically if the leader leaves. Make readiness explicit with a ready toggle and a visible reason when the group cannot queue, such as a member who is too low level or on an incompatible version. Keep the party intact after a match and return everyone to the same lobby. Include cross-platform friend handling, privacy settings for who can join, and tools to mute, kick or report. Finish with the smallest number of steps from launching the game to being in a match with a friend.',
    why:
      'Measuring the steps from launch to playing with a friend gives the model a concrete target. Spelling out roles, readiness and what blocks a queue removes the confusion that stalls groups, and keeping the party after a match addresses the biggest everyday frustration.',
    watchOut:
      'Cross-platform parties depend on platform rules and certification requirements that vary. Check what each platform allows before promising a feature.',
    related: ['matchmaking-wait-ux', 'post-match-summary', 'social-presence', 'platform-certification-ui', 'connection-error-ux'],
    tags: ['multiplayer', 'social', 'lobby', 'ui', 'online games'],
  },

  {
    id: 'contextual-ping',
    name: 'Contextual Ping',
    aka: ['ping system', 'smart ping', 'context-sensitive marker', 'non-verbal communication', 'map ping'],
    origin: 'Team-based online game design; popularised by battle royale and team shooters that built rich ping systems as an alternative to voice chat',
    domains: ['games', 'design'],
    intents: ['structure', 'ideate'],
    oneLiner:
      'One button that marks whatever the player is aiming at and automatically says the right thing about it, such as an enemy here, loot there or go this way, so teams can communicate without voice.',
    useWhen: [
      'random teammates never talk and we cannot coordinate',
      'players do not want to use voice chat with strangers',
      'pointing out an enemy takes too long in the middle of a fight',
      'our map markers say nothing about what is there',
      'the team spams markers and the screen becomes unreadable',
    ],
    prompt:
      'Design a context-sensitive ping system for this game. Define what a single press does depending on what is under the reticle or cursor: an enemy, an item, a location, a door, a vehicle, an objective. For each, specify the marker icon, colour, voice line and whether it tracks a moving target or stays fixed. Add a hold or double press for a small set of extra meanings, such as danger, I am going here and acknowledge, and decide how teammates reply with one press. Make pings readable in world, on the compass and on the map, with distance shown and with priority over decoration. Set limits: a cap on active pings per player, a short lifetime, and spam cooldowns. Make sure pings carry information without colour alone, use the voice line in the player\'s language for each teammate, and work with controllers. Finish with a muting option per player and a list of situations to playtest, such as a fight where four players ping at once.',
    why:
      'Starting from what is under the reticle forces the design to infer meaning rather than ask the player to choose it. Including spam limits and a four-player stress case covers the failure that turns pings into noise.',
    watchOut:
      'Pings can be used to harass or annoy teammates. Muting, cooldowns and reporting are needed from the start, and a ping system complements voice rather than replacing it for coordinated teams.',
    related: ['quick-chat-wheel', 'social-presence', 'minimap-and-compass', 'redundant-encoding', 'game-localisation'],
    tags: ['multiplayer', 'communication', 'teamwork', 'ui', 'game design'],
  },

  {
    id: 'quick-chat-wheel',
    name: 'Quick Chat Wheel',
    aka: ['quick chat', 'comms wheel', 'emote wheel', 'canned messages', 'radio commands'],
    origin: 'Multiplayer game practice of preset radio commands and quick chat messages for team communication without typing',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'A small set of preset messages on a radial menu or shortcut keys, chosen so players can say the few things a team actually needs mid-match without typing or voice.',
    useWhen: [
      'controller players have no way to talk to the team',
      'typing in chat gets you killed',
      'our preset messages are never used because nobody needs them',
      'the canned messages get used mostly to taunt',
      'messages need to work across players who speak different languages',
    ],
    prompt:
      'Design the preset communication set for this game. List the messages teams actually need, grouped by moment: strategy, such as attack or defend a point, status, such as low on health or need ammo, coordination, such as wait for me or on my way, and social, such as thanks, sorry and good game. Keep the default wheel to around eight entries so each has a stable direction players can learn, and allow customisation of which messages sit where. Decide which messages should attach context automatically, such as the player\'s location or health. Specify the input: a held button with a radial menu, a tap for the most common message, and keyboard shortcuts on PC. Localise every message so each player sees and hears it in their own language. Add rate limits, a mute per player, and restrict or remove messages that are mostly used to taunt after a loss.',
    why:
      'Starting from the moments a team needs to communicate, and capping the wheel at a learnable size, produces a set that is actually used. Including localisation and anti-spam measures avoids the two common ways these systems fail.',
    watchOut:
      'Preset messages that can be used sarcastically, such as a well played after a loss, will be. Watch how messages are used after launch and be willing to remove some.',
    related: ['contextual-ping', 'radial-menu', 'game-localisation', 'controller-focus-navigation', 'social-presence'],
    tags: ['multiplayer', 'communication', 'radial menu', 'controller', 'ui'],
  },

  {
    id: 'scoreboard-design',
    name: 'Scoreboard Design',
    aka: ['in-match scoreboard', 'tab screen', 'leaderboard overlay', 'team score display', 'match standings'],
    origin: 'Multiplayer game interface practice, from arena shooters to modern team games',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'The overlay that shows who is winning and how each player is doing, designed around the decisions players make from it rather than every stat the game tracks.',
    useWhen: [
      'the tab screen is a grid of numbers nobody understands',
      'players flame whoever has the fewest kills even when they played support',
      'you cannot see the team score without opening a menu',
      'the scoreboard covers the whole screen and players die checking it',
      'new players have no idea what the columns mean',
    ],
    prompt:
      'Design the scoreboard for this game. Start with the decisions players make from it: who to target, whether the team is winning, which role is missing, who needs help. Choose columns that serve those decisions and reflect what wins matches in this mode, not just kills, and label each with a clear header and a tooltip. Put the overall team state, score, time and objectives in an always-visible element, and keep the detailed overlay for a held button. Decide what is hidden from opponents to avoid giving away information. Sort teams in a stable order rather than reshuffling every second. Highlight the local player and their party, and show connection or disconnect state. Make it readable at a glance on a television from the couch and on a small handheld screen. Consider whether some stats should be visible only to the player themselves to reduce blame on teammates, and say how that changes behaviour.',
    why:
      'Anchoring the columns to decisions and win conditions stops the board from becoming a stat dump that rewards the wrong play. Separating the always-visible state from the held overlay keeps players from dying while they read.',
    watchOut:
      'Every public stat shapes behaviour. Kill counts encourage chasing kills over objectives, and showing performance numbers can increase harassment of weaker players.',
    related: ['post-match-summary', 'kill-feed', 'hud-information-hierarchy', 'spectator-ui', 'ten-foot-ui'],
    tags: ['multiplayer', 'hud', 'competitive', 'ui', 'game design'],
  },

  {
    id: 'spectator-ui',
    name: 'Spectator UI',
    aka: ['observer HUD', 'broadcast UI', 'esports overlay', 'spectator mode', 'caster tools'],
    origin: 'Esports broadcast and in-game observer mode practice',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'A separate interface for people watching rather than playing, showing both sides, the state of the match and the action worth following, instead of reusing one player\'s HUD.',
    useWhen: [
      'watching a match shows a player\'s HUD and nothing about the other team',
      'viewers cannot tell who is winning on stream',
      'the observer keeps missing the important fight',
      'tournament organisers want overlays but we have no way to hide our UI',
      'dead players watching their teammates are bored and confused',
    ],
    prompt:
      'Design the spectator interface for this game, covering three audiences: dead players watching teammates, casual viewers, and tournament broadcasts. For each, list what they need to understand: the score, both teams\' resources and positions, who is alive, ability and ultimate readiness, and where the next fight is likely. Replace the first-person HUD with a balanced layout that shows both sides, uses team colours consistently and leaves the centre of the screen for action. Give observers tools: switching player views, a free camera, an overhead map, a highlight of current fights, picture-in-picture and replay of recent moments. For broadcasts, provide a clean feed option with no UI, data that external overlays can read, and safe areas for a broadcaster\'s graphics. Decide what information to delay or hide to prevent ghosting, where watchers pass information to players. Make everything readable at stream resolution.',
    why:
      'Naming three distinct audiences prevents a single compromise that serves none of them. Asking for a clean feed, readable data and anti-ghosting measures covers the needs of tournaments, which a game team rarely thinks about until the first event.',
    watchOut:
      'Spectator tools take real work and may not pay off if the game is not watched. Start with what dead players and streamers need before building full broadcast tooling.',
    related: ['scoreboard-design', 'kill-feed', 'minimap-and-compass', 'hud-information-hierarchy', 'ui-clutter-budget'],
    tags: ['spectating', 'esports', 'broadcast', 'hud', 'multiplayer'],
  },

  {
    id: 'death-recap',
    name: 'Death Recap',
    aka: ['killcam', 'damage breakdown', 'death screen', 'killed by summary', 'cause of death'],
    origin: 'Competitive multiplayer and action game interface practice',
    domains: ['games', 'design'],
    intents: ['explain', 'structure'],
    oneLiner:
      'Show the player what killed them, how and from where, quickly enough to learn from it and briefly enough not to delay the next attempt.',
    useWhen: [
      'I died and have no idea what hit me',
      'players think the game cheated when they lose',
      'people complain about one-shots that were actually several hits',
      'nobody learns from dying, they just repeat the same mistake',
      'the death screen takes so long players quit instead of retrying',
    ],
    prompt:
      'Design the recap shown when the player dies in this game. Show the killer, the attack or ability that dealt the final blow, and a breakdown of damage taken over the last few seconds by source, type and amount, including damage over time and environmental damage. Consider a short replay from the killer\'s view or an overhead view, and say how much time it costs. Answer the questions players actually ask: where were they, why did I not see them, how much health did they have left. Flag unusual causes clearly, such as fall damage or a teammate. In competitive games, check that the replay does not reveal information the player should not have, and that it matches what the server decided rather than a client-side guess. Keep it skippable and make respawn or retry available immediately. In single-player games, use the recap to point to a counter, such as the attack that can be dodged.',
    why:
      'Focusing on the questions players ask after dying turns frustration into learning. Requiring the replay to match the server and avoid leaking information addresses the specific ways recaps erode trust in online games.',
    watchOut:
      'Recaps can expose netcode discrepancies, such as a killcam showing a different moment from what the victim saw, which can feed complaints. Explaining latency honestly is better than hiding it.',
    related: ['fast-retry', 'lag-compensation', 'damage-direction-indicators', 'post-match-summary', 'hit-markers'],
    tags: ['death', 'feedback', 'learning', 'ui', 'combat'],
  },

  {
    id: 'fast-retry',
    name: 'Fast Retry',
    aka: ['instant restart', 'death to retry time', 'quick respawn', 'retry loop', 'checkpoint restart'],
    origin: 'Action and precision platformer design practice, where very short restart times make high difficulty tolerable',
    domains: ['games', 'design'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Cut the time from failing to trying again down to seconds, removing reloads, unskippable sequences and long walks back, so difficulty feels like practice rather than punishment.',
    useWhen: [
      'every death means a loading screen and a walk back to the boss',
      'players quit after dying a few times even though the challenge is fair',
      'the cutscene before the fight plays every time I retry',
      'the restart menu takes four button presses',
      'testers say the game is too hard but the failures are short',
    ],
    prompt:
      'Measure and shorten the failure loop in this game. For each kind of failure, such as death, mission fail or puzzle reset, time every step from the moment of failure to the moment the player regains control: death animation, fade, menu, load, cutscene, walk back and setup. Set a target for each challenge type based on how often players are expected to fail, with very short targets for challenges meant to be retried many times. Then propose fixes in order of impact: skip or shorten death sequences after the first time, place checkpoints immediately before hard sections, skip pre-fight cutscenes on retry, keep the level in memory and reset its state instead of reloading, and offer a one-button restart. Say what state must be reset and what should persist, such as collected items or progress inside a long fight. Finish with a stopwatch table of each failure before and after.',
    why:
      'Timing each step separately exposes the hidden costs that add up to long retries. Tying the target to how often failure is expected keeps fast retry focused on the places that need it.',
    watchOut:
      'Some designs use the cost of failure deliberately to give weight to decisions, such as survival or roguelike games. Shorten waste, not stakes, and check that a faster loop does not encourage mindless repetition.',
    related: ['death-recap', 'difficulty-curve-pacing', 'flow-state', 'boot-to-gameplay', 'save-system-ux'],
    tags: ['difficulty', 'pacing', 'checkpoints', 'loading', 'game design'],
  },

  {
    id: 'photosensitivity-safety',
    name: 'Photosensitivity Safety',
    aka: ['flash limits', 'Harding test', 'seizure safety', 'photosensitive epilepsy guidelines', 'flash and pattern testing'],
    origin: 'Broadcast guidelines on flashing and patterns for photosensitive epilepsy, and the Harding analyser used to test video; the WCAG three-flash rule applies the same idea to digital content',
    domains: ['games', 'design'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Find and fix flashing lights, rapid luminance changes, saturated red flashes and high-contrast moving patterns that can trigger seizures, and test the game against established flash limits.',
    useWhen: [
      'the explosion effects strobe white across the whole screen',
      'we got a warning from a platform about flashing content',
      'the lightning storm flickers very quickly',
      'our UI flashes red rapidly at low health',
      'a tester said a moving striped pattern made them feel unwell',
    ],
    prompt:
      'Review this game for photosensitivity risk. List every source of flashing or rapid change: explosions, muzzle flashes, lightning, damage flashes, low-health pulses, screen shake with bright light, strobing UI, transitions, and high-contrast stripes or patterns that move, scroll or rotate. For each, estimate how often it flashes per second, how much of the screen it covers, and how large the luminance change is, and flag any that may exceed about three flashes in a second over a significant area, any saturated red flashes and any regular moving patterns. Propose fixes that preserve intent: lower the intensity, reduce the area, slow or smooth the change, or replace a flash with a non-flashing cue. Add a setting that reduces flashes and screen effects, and avoid relying on it as the only fix. Recommend testing captured gameplay with a recognised flash analyser, especially combat-heavy scenes and cinematics, and note that a seizure warning screen does not replace fixing the content.',
    why:
      'Breaking risk into frequency, area, luminance change, red and patterns mirrors how the established guidelines work. Asking for fixes that preserve intent, and for testing with an analyser on real captures, makes the result actionable rather than a vague warning.',
    watchOut:
      'This is a starting point, not a certification. Estimates from descriptions are unreliable; only measured analysis of real footage shows whether content passes. Some markets and platforms have specific requirements.',
    related: ['game-accessibility-options', 'accessibility-audit', 'meta-ui-screen-effects', 'low-health-warning', 'ui-motion-timing'],
    tags: ['accessibility', 'safety', 'epilepsy', 'vfx', 'testing'],
  },

  {
    id: 'redundant-encoding',
    name: 'Redundant Encoding',
    aka: ['never colour alone', 'dual coding', 'shape and colour coding', 'colour-independent design', 'colour plus icon'],
    origin: 'Information design and accessibility guidance, including the WCAG criterion on use of colour',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Carry every important distinction in at least two channels, such as colour plus shape, icon, pattern, position or text, so it survives colour blindness, poor screens, bright rooms and quick glances.',
    useWhen: [
      'colour-blind players cannot tell the enemy team from their own',
      'item rarity is only shown by the colour of the border',
      'the red and green status lights look the same on some monitors',
      'our colour-blind filter breaks the art and still does not help much',
      'players misread the map because objectives differ only in colour',
    ],
    prompt:
      'Audit this game for information that depends on colour alone. List every place colour carries meaning: teams, friend or foe, rarity, status effects, health states, map markers, puzzle elements, damage types, and buttons or traffic-light indicators. For each, propose a second channel that works without colour: a distinct shape, an icon, a pattern or texture, a position, an outline style, a label or a sound. Make the shapes distinguishable at the smallest size they appear and in motion. Then check the colours themselves: simulate common colour vision deficiencies, view in greyscale, and check contrast against the busiest backgrounds. Prefer fixing the core design over adding a filter, and where a colour-blind setting still helps, offer custom colours for key categories, such as enemy and ally outlines, instead of a whole-screen filter. Finish with a list of the distinctions ranked by how critical they are to play.',
    why:
      'Asking for a second channel per distinction makes the fix concrete rather than a palette tweak. The greyscale check and the preference for design fixes over filters reflect what works in practice, since full-screen filters often distort the art without fixing the problem.',
    watchOut:
      'Adding shapes and icons everywhere adds clutter. Prioritise the distinctions that matter in fast play, and let others rely on context or text.',
    related: ['game-accessibility-options', 'rarity-colour-coding', 'high-contrast-mode', 'icon-language', 'gestalt-principles'],
    tags: ['accessibility', 'colour', 'colour blindness', 'ui', 'readability'],
  },

  {
    id: 'high-contrast-mode',
    name: 'High-Contrast Mode',
    aka: ['high contrast option', 'contrast mode', 'low vision mode', 'character outline mode', 'flat colour highlighting'],
    origin: 'Operating system accessibility features and game accessibility practice for low-vision players',
    domains: ['games', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'An option that strips the scene down to clear, contrasting categories, such as player, enemies, interactables and terrain, each rendered in bold, solid colour against a muted background, for players who cannot pick out detail.',
    useWhen: [
      'low-vision players cannot find enemies in the dark levels',
      'players with poor eyesight cannot tell what they can interact with',
      'the art is beautiful but everything blends into the background',
      'we only have a brightness slider for visibility issues',
      'text in the menus is grey on dark grey',
    ],
    prompt:
      'Design a contrast option for this game aimed at low-vision players. Define the categories that matter for play, such as the player character, allies, enemies, hazards, interactables, collectibles and walkable ground, and render each in a solid, bold colour or outline against a desaturated or dimmed world. Let players choose the colour for each category and the strength of the background dimming. Extend it to the UI: raise text contrast, add solid backplates behind text, thicken outlines and make focus states unmistakable. Specify the technical approach, such as a material override, a post-process using object IDs or stencil, or outline shaders, and which objects need tagging. Check that hazards and enemies remain distinct from each other and visible in every lighting condition. Make the mode toggle easily, preview it live and save it with the profile. Finish with testing by players with low vision, not just simulations.',
    why:
      'Categorising what matters for play gives the mode a purpose beyond raising contrast. Asking for custom colours, a UI pass and a technical plan for tagging objects makes it buildable rather than a single slider.',
    watchOut:
      'The mode changes how the game looks dramatically, so art teams may resist it. It does not replace good default contrast, and it needs maintenance as new content is added.',
    related: ['redundant-encoding', 'game-accessibility-options', 'text-scrims-and-backplates', 'interactable-highlighting', 'live-settings-preview'],
    tags: ['accessibility', 'low vision', 'contrast', 'rendering', 'settings'],
  },

  {
    id: 'hold-toggle-alternatives',
    name: 'Hold and Toggle Alternatives',
    aka: ['hold versus toggle', 'toggle aim', 'toggle sprint', 'hold to press alternatives', 'button mashing alternatives'],
    origin: 'Game accessibility guidance on reducing sustained and repetitive input',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Offer toggles in place of holds and single presses or holds in place of rapid mashing, so actions that demand sustained or repetitive input do not exclude players with limited strength, endurance or dexterity.',
    useWhen: [
      'my hand hurts after holding the sprint button for an hour',
      'players with motor impairments cannot get through the quick-time events',
      'the escape sequence requires mashing a button as fast as possible',
      'aiming needs a trigger held down for the whole fight',
      'some players asked for toggle crouch and we have no setting for it',
    ],
    prompt:
      'Audit this game for inputs that demand sustained or repeated effort. List every hold, such as aim, sprint, crouch, block, charge and interact, and every mashing or rapid input, such as quick-time events, struggle sequences and rapid fire. For each, decide whether a toggle, a single press, an automatic option or an adjustable timing works, and what has to change in the design to support it, such as how a toggle ends when the context changes. Define edge cases: what happens to toggled aim when reloading, to toggled sprint when stopping, or to toggles during cutscenes and menus. Keep the default for players who prefer holding, and offer per-action settings rather than one global switch. Separately, check hold-to-confirm actions and long holds in menus for an adjustable duration. Finish with a table of each action, its current input, the alternative and any design implications.',
    why:
      'Working action by action, with the edge cases for each toggle, avoids alternatives that break in ordinary play. Per-action settings fit the reality that players need different help for different inputs.',
    watchOut:
      'Some designs depend on holding as a cost, such as stamina or tension. Decide whether the alternative changes difficulty and whether that matters, rather than refusing the option outright.',
    related: ['game-accessibility-options', 'hold-to-confirm', 'input-buffering', 'controller-focus-navigation', 'settings-menu-organisation'],
    tags: ['accessibility', 'controls', 'motor', 'input', 'settings'],
  },

  {
    id: 'ui-sound-design',
    name: 'UI Sound Design',
    aka: ['menu sounds', 'earcons', 'interface audio', 'UI audio feedback', 'navigation sounds'],
    origin: 'Interface sound design practice; earcons are a term from auditory display research for abstract, structured interface sounds',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'A consistent family of short interface sounds for move, select, back, error, success and notifications, mixed to support the game rather than tire the player.',
    useWhen: [
      'the menu sounds are irritating after a few minutes',
      'every button makes the same click',
      'players cannot tell from the sound whether an action worked',
      'the menus feel dead and quiet',
      'the notification sound is louder than the dialogue',
    ],
    prompt:
      'Design the interface sound set for this game. List the events that need sounds: focus move, select, back, tab switch, slider change, error or refusal, purchase, equip, notifications by priority, and achievements. Build them as a family with a shared character drawn from the game\'s world, and use pitch, length and direction to encode meaning, such as rising for confirm, falling for back and a distinct timbre for errors. Keep frequent sounds very short and quiet so they do not fatigue, and use small random variation on repeated sounds. Define how the menu mix sits under music and voice, how sounds behave during pause, and how they duck or are ducked by other audio. Include a separate UI volume setting. Check that critical cues are paired with visual feedback for deaf and hard-of-hearing players, and that sounds are distinguishable on small speakers.',
    why:
      'Treating sounds as a family that encodes meaning, rather than one file per button, produces audio that teaches as well as decorates. Calling out frequency and fatigue directs effort to the sounds players hear thousands of times.',
    watchOut:
      'Stylised UI sounds can clash with the world or feel dated quickly. Test the full set over long sessions, since fatigue only shows up over time.',
    related: ['feedback-layering', 'instant-feedback', 'randomised-sound-variation', 'adaptive-music', 'ui-motion-timing'],
    tags: ['audio', 'ui', 'feedback', 'menus', 'sound design'],
  },

  {
    id: 'ui-motion-timing',
    name: 'UI Motion Timing',
    aka: ['animation durations', 'skippable UI animation', 'stagger timing', 'menu transition speed', 'interface motion'],
    origin: 'Interface motion design practice and animation principles applied to menus and HUDs',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Choose durations, easing and stagger for interface animation so it explains change and feels responsive, and never makes the player wait to act.',
    useWhen: [
      'the menus look nice but feel slow',
      'I cannot press anything until the panel finishes sliding in',
      'the list items fade in one by one and it takes ages',
      'some screens animate quickly and others slowly',
      'players with motion sensitivity find the menus uncomfortable',
    ],
    prompt:
      'Set motion timing rules for this game\'s interface. Define a small scale of durations, such as very short for focus changes, short for panels and medium for full-screen transitions, and a small set of easing curves, and apply them consistently. Make every animation interruptible: the player can act on the destination as soon as input arrives, and a second press skips to the end rather than queueing. Use stagger for lists sparingly with a total cap, so long lists do not take longer than short ones. Check every animation that blocks input and remove the block or shorten it. Make motion explain spatial relationships, such as panels sliding from where they came from. Add a reduced motion option that replaces large movements with fades or cuts, and respect platform settings where available. Finish with a list of every blocking animation and its new duration.',
    why:
      'A shared duration scale and interruptibility rule fix the inconsistency and sluggishness that make menus feel slow. Asking for a list of blocking animations finds the specific places that waste the player\'s time.',
    watchOut:
      'Too little motion can make changes hard to follow. The goal is purposeful motion, not none, and timing that feels right varies with hardware and frame rate.',
    related: ['easing-curves', 'screen-transitions', 'animation-principles', 'perceived-performance', 'ui-sound-design'],
    tags: ['animation', 'ui', 'motion', 'menus', 'responsiveness'],
  },

  {
    id: 'screen-transitions',
    name: 'Screen Transitions',
    aka: ['menu transitions', 'spatial navigation model', 'shared element transitions', 'menu flow continuity', 'navigation animation'],
    origin: 'Interface motion design practice on spatial continuity between screens',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Make moving between menus and screens reflect a consistent spatial model, so players always know where they came from, where they are and how to get back.',
    useWhen: [
      'players get lost in the menus',
      'every screen just cuts to the next and it feels disjointed',
      'going back takes you somewhere unexpected',
      'tabs slide left in one menu and right in another',
      'the menu structure feels like a maze',
    ],
    prompt:
      'Define the spatial model of this game\'s menus and the transitions that express it. Map every screen and how players reach it, and decide the model: tabs side by side that slide horizontally, depth that pushes forward and pops back, overlays that rise over the current screen. Make the direction of each transition match the model, so going deeper always moves one way and back always reverses it. Use shared elements to connect related screens, such as an item icon that grows into the detail view. Keep the back button behaviour consistent and predictable, returning to the previous screen with focus on the element the player left. Make transitions short and interruptible. Check edge cases: deep links from notifications, returning from gameplay, and controller and mouse paths. Finish with a diagram of the navigation and the transition for each edge.',
    why:
      'Starting from a spatial model gives each transition a reason, which keeps them consistent. Requiring focus restoration on back and handling deep links prevents the disorientation that makes menus feel like a maze.',
    watchOut:
      'Elaborate transitions add implementation cost and can slow things down. Consistency matters more than spectacle, and a simple cut is better than a misleading slide.',
    related: ['ui-motion-timing', 'screen-stack', 'controller-focus-navigation', 'menu-depth-flattening', 'focus-management'],
    tags: ['navigation', 'menus', 'motion', 'ui', 'information architecture'],
  },
]
