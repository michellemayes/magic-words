import type { Concept } from '../types'

export const gameMenus: Concept[] = [
  {
    id: 'inventory-layout',
    name: 'Inventory Layout',
    aka: ['grid inventory', 'list inventory', 'spatial inventory', 'tetris inventory', 'backpack UI'],
    origin: 'Game interface practice; grid, list and spatial inventories each have long histories across role-playing, survival and action games',
    domains: ['games', 'design'],
    intents: ['decide', 'structure'],
    oneLiner:
      'The choice of how carried items are arranged on screen, as a grid of icons, a sortable list or a spatial puzzle of shapes, which decides whether managing the bag is quick admin or a deliberate part of play.',
    useWhen: [
      'players spend ages scrolling the bag to find one potion',
      'the item grid is pretty but nobody can tell the swords apart',
      'we want carrying capacity to matter but weight limits feel like spreadsheets',
      'the backpack screen works with a mouse and is painful on a controller',
      'players keep asking for a list view',
    ],
    prompt:
      'Recommend an inventory layout for this game and specify it. First decide whether managing the inventory is meant to be play or admin. If it is play, as in survival or extraction games where packing under pressure is the tension, a spatial grid where items have shapes can carry that. If it is admin, choose between a grid of icons, which suits fewer visually distinct items and fast recognition, and a list, which suits many similar items that differ by numbers, names or stats. Estimate the typical and maximum item count, and how many items share an icon. Specify slot size, how stacks and counts are shown, where the details panel sits, and how a selected item is described without opening another screen. Define the controller path: how focus moves across the grid, how to jump between categories, and how many presses a common action such as equip, use or drop takes. Finish with the three most frequent inventory tasks and their press counts with mouse and with gamepad.',
    why:
      'Asking whether inventory is play or admin settles the grid, list or spatial argument on design intent rather than taste. Counting items per icon and presses per task turns a layout debate into numbers you can compare.',
    watchOut:
      'Spatial inventories are slow by design and frustrate players who did not come for that tension. A layout tuned for a hundred items can feel empty and over-engineered early in the game.',
    related: ['inventory-sorting-filtering', 'controller-focus-navigation', 'item-comparison-tooltips', 'hotbar-quick-slots', 'hicks-law'],
    tags: ['inventory', 'ui', 'menus', 'layout', 'game design'],
  },

  {
    id: 'inventory-sorting-filtering',
    name: 'Inventory Sorting and Filtering',
    aka: ['sort inventory', 'inventory filters', 'auto sort', 'item categories', 'new item markers'],
    origin: 'Game interface practice, borrowing from list and table design in general software',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Giving players fast ways to reorder and narrow a large collection of items, by category, value, recency or relevance, so the item they want is reachable in a press or two.',
    useWhen: [
      'my bag is full of junk and I cannot find anything',
      'players complain they cannot tell which items are new',
      'auto sort keeps moving things I placed on purpose',
      'there is no way to see only the gear I can actually equip',
      'selling junk takes forever one item at a time',
    ],
    prompt:
      'Design sorting and filtering for this game\'s inventory. List the questions players ask of their bag, such as what is new, what is better than what I wear, what can I sell, what do I need for this recipe, and map each to a sort key or a filter. Specify default sort, whether the chosen sort persists between visits, and whether sort is stable so items do not jump when one is added. Define categories as tabs or filters, and say which items belong to more than one. Add markers for new and unseen items and say when they clear: on hover, on opening the tab, or on a clear-all button. Give junk handling: a mark-as-junk action, a sell-all-junk button, and protection through favourites or locks so a valuable item is never sold by accident. For controller play, map sort and filter to face or shoulder buttons with on-screen glyphs. Finish with the tasks that should take one press after this change.',
    why:
      'Starting from the questions players ask of their bag produces filters that match real needs instead of a generic category list. Stable sorting, clear rules for new-item markers and lock protection address the three things players resent most.',
    watchOut:
      'Too many filters become their own menu to learn. If players need heavy sorting just to cope, the real problem may be too many low-value item drops.',
    related: ['inventory-layout', 'progressive-disclosure-ui', 'hicks-law', 'shoulder-button-tabs', 'information-scent'],
    tags: ['inventory', 'sorting', 'filters', 'ui', 'menus'],
  },

  {
    id: 'item-comparison-tooltips',
    name: 'Item Comparison Tooltips',
    aka: ['gear comparison', 'stat comparison', 'side-by-side tooltip', 'upgrade arrows', 'stat deltas'],
    origin: 'Role-playing and loot game interface practice, popularised by games with frequent gear drops',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Showing a candidate item next to what the player currently has equipped, with the differences highlighted, so the upgrade decision takes a glance rather than mental arithmetic.',
    useWhen: [
      'players cannot tell whether a new sword is better than theirs',
      'people open the character screen after every drop to check stats',
      'the tooltip lists ten numbers and nobody reads them',
      'players equip gear that is objectively worse because it looks rarer',
      'the green and red arrows are confusing with two weapon slots',
    ],
    prompt:
      'Specify item comparison for this game. When the player focuses an item, show it beside the item it would replace, and define which equipped item is compared when there are several candidate slots, such as two rings or main and off hand, and how the player cycles between them. Show differences as deltas next to each stat, positive and negative, and say what counts as better for stats where lower is better, such as cooldown or weight. Add one summary line that answers the real question, such as overall damage per second or a power score, and state its formula honestly so players can trust it. Do not rely on red and green alone: add arrows or plus and minus signs. Order stats so the ones that change are first, and collapse unchanged lines. Say how comparisons work in shops, loot pickups and crafting previews, not just the inventory. Finish with the hardest case in the game, such as items with conditional effects, and how its comparison will read.',
    why:
      'Naming the slot-selection rule and the direction of better catches the bugs that make comparisons lie. The summary line plus honest formula answers the player\'s actual question while still letting experts check the detail.',
    watchOut:
      'A single power score can flatten build-defining effects and push players to equip by number. Conditional or set-bonus effects rarely compare cleanly and need words rather than deltas.',
    related: ['nested-tooltips', 'rarity-colour-coding', 'shop-and-vendor-ui', 'game-accessibility-options', 'visual-hierarchy'],
    tags: ['tooltips', 'loot', 'stats', 'ui', 'comparison'],
  },

  {
    id: 'rarity-colour-coding',
    name: 'Rarity Colour Coding',
    aka: ['item rarity colours', 'loot tiers', 'item quality colours', 'loot colour scale'],
    origin: 'Long-standing convention in loot-driven role-playing and shooter games, where a shared colour ladder for item quality became widely recognised',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'A consistent colour ladder for item quality, applied everywhere items appear, that lets players judge value at a glance and is backed up by a second cue for those who cannot rely on colour.',
    useWhen: [
      'players cannot tell good loot from junk on the ground',
      'our purple means different things in different menus',
      'colour-blind players say every item looks the same',
      'we added a new top tier and ran out of colours that read as special',
      'the loot beam colours clash with the environment',
    ],
    prompt:
      'Define a rarity colour system for this game. List the tiers, keep them few enough to memorise, and assign each a colour, saying whether you follow the widely recognised genre ladder or deliberately depart from it and why. Check each colour against every background it appears on: inventory panels, the world, loot beams, chat and tooltips. Pair colour with at least one other cue, such as a frame shape, a pip count, a name label or an icon border pattern, so tiers are distinguishable without colour vision. Make sure the colours stay reserved for rarity and are not reused for factions, damage types or UI states. Specify where rarity shows: dropped items, beams or glints, pickup notifications, tooltips, shops and chat links. Leave headroom for tiers you might add later. Finish with a greyscale screenshot test and a simulated colour-vision check of the inventory and a loot drop.',
    why:
      'Requiring a second cue and a greyscale test builds accessibility into the system rather than bolting a filter on later. Reserving the colours and listing every surface where rarity appears stops the ladder from eroding as features are added.',
    watchOut:
      'Strong rarity colours teach players to chase colour over fit, which can undermine build variety. Following genre convention helps recognition but makes the game look like every other loot game.',
    related: ['game-accessibility-options', 'consistency-and-standards', 'item-comparison-tooltips', 'loot-reveal', 'icon-language'],
    tags: ['loot', 'colour', 'rarity', 'accessibility', 'ui'],
  },

  {
    id: 'radial-menu',
    name: 'Radial Menu',
    aka: ['weapon wheel', 'pie menu', 'selection wheel', 'ring menu'],
    origin: 'Pie menus come from human-computer interaction research; games adopted them as weapon and item wheels because they map naturally to analogue sticks',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'A circular menu where options sit at directions around a centre and are chosen by flicking a stick or the mouse, so selection depends on direction rather than distance and becomes muscle memory.',
    useWhen: [
      'switching weapons on a controller takes too many presses',
      'players open the wheel and still pick the wrong item',
      'we have more consumables than buttons',
      'the game pauses for the wheel and it kills the pace',
      'the selection flickers when the stick returns to centre',
    ],
    prompt:
      'Specify a radial menu for this game. Set the number of slices, keeping to around eight so each maps to a clear stick direction, and say what happens when there are more items: a second ring, pages on shoulder buttons, or nested wheels. Define input: hold to open and release to select, or tap to toggle; the dead zone at the centre that means cancel; how selection is kept when the stick springs back so the last direction wins; and whether mouse selection uses angle only. Decide whether the game pauses, slows time or keeps running while the wheel is open, and why that fits the pacing. Keep slot positions fixed so players learn them, and let players assign what goes where. Show the item name and key info for the highlighted slice in the centre. Add a quick-swap tap that returns to the previous selection without opening the wheel. Finish with the error cases: empty slots, items out of ammo and accidental opens.',
    why:
      'Naming the release behaviour, centre dead zone and time scaling fixes the details that make wheels feel either crisp or slippery. Fixed slot positions and a quick-swap tap are what turn a wheel into muscle memory.',
    watchOut:
      'Radial menus are poor for long or frequently changing lists and awkward for some players with motor impairments. Offer direct bindings or a list alternative, and allow remapping.',
    related: ['hotbar-quick-slots', 'quick-chat-wheel', 'dead-zones-response-curves', 'game-accessibility-options', 'controller-focus-navigation'],
    tags: ['radial menu', 'weapon wheel', 'controller', 'ui', 'input'],
  },

  {
    id: 'hotbar-quick-slots',
    name: 'Hotbar and Quick Slots',
    aka: ['action bar', 'quick bar', 'quick slots', 'belt slots', 'skill bar'],
    origin: 'Game interface practice from role-playing, survival and online multiplayer games',
    domains: ['games', 'design'],
    intents: ['structure', 'prioritize'],
    oneLiner:
      'A small set of player-assigned slots bound to direct inputs, so the few things used in the moment are one press away while the full inventory stays in a menu.',
    useWhen: [
      'players keep opening the inventory mid-fight to drink a potion',
      'the action bar has thirty slots and nobody uses half',
      'the PC layout does not translate to a controller',
      'players forget what they put on each slot',
      'the hotbar empties when an item runs out and never refills',
    ],
    prompt:
      'Design the hotbar and quick slots for this game. Start by listing what players need during play without pausing, ranked by how often and how urgently, and size the bar to that, not to the screen width. Specify bindings for keyboard and controller separately: on a gamepad, say whether slots are cycled with the D-pad, chorded with a held shoulder button, or reached through a wheel. Define assignment: drag and drop with a mouse, and a focus-and-press path with a controller. Say what happens when a consumable runs out: the slot greys out with a count of zero and refills when more is picked up, rather than vanishing. Show cooldowns, counts and unavailability clearly on each slot. Decide whether the bar is always visible or fades when not in use. Allow several saved bars or loadouts if the game supports switching roles. Finish with the press count to use the most common consumable in combat on each input method.',
    why:
      'Sizing the bar from a ranked list of urgent actions keeps it focused. Treating keyboard and controller bindings as separate designs, and defining the empty-slot behaviour, avoid the two failures players report most.',
    watchOut:
      'A large hotbar can become a substitute for good contextual design and overwhelm newer players. Chorded controller layouts are hard for some players and need remapping options.',
    related: ['radial-menu', 'loadout-screen', 'inventory-layout', 'hicks-law', 'game-accessibility-options'],
    tags: ['hotbar', 'quick slots', 'controls', 'ui', 'hud'],
  },

  {
    id: 'shoulder-button-tabs',
    name: 'Shoulder-Button Tabs',
    aka: ['bumper tabs', 'LB RB tabs', 'L1 R1 tab switching', 'tabbed menus on controller'],
    origin: 'Console menu convention, where shoulder buttons switch top-level tabs and triggers often switch sub-tabs',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Using the shoulder buttons to move between a menu\'s top-level tabs, with on-screen glyphs beside the tab bar, so players can jump sections without walking focus up to the top of the screen.',
    useWhen: [
      'switching sections means pushing up through the whole list to reach the tab bar',
      'players do not realise there are more tabs',
      'the bumper buttons do different things on different screens',
      'the tab bar wraps around and players get lost',
      'we have tabs inside tabs and it is confusing on a gamepad',
    ],
    prompt:
      'Audit how this game\'s menus switch between sections on a controller and specify shoulder-button tabs. Map the top-level tabs to the bumpers and, only where a second level is genuinely needed, sub-tabs to the triggers, and use that same mapping on every screen. Show the button glyphs at either end of the tab bar, matching the current input device. Decide whether tabs wrap from last to first and apply it consistently. Say where focus lands when a tab changes: the first item, or the item last focused on that tab, and prefer remembering it. Keep the tab content area responsive while the switch happens, with no loading delay. Check that the tab bar is visible and labelled so players know how many tabs exist and which is current. Finish with a list of screens that break the convention today and the fix for each.',
    why:
      'Specifying one mapping for every screen, focus memory per tab and the wrap rule targets the inconsistencies that make console menus feel clumsy. Asking for a list of screens that break the convention makes the audit actionable.',
    watchOut:
      'Two levels of shoulder-and-trigger tabs is the practical limit; deeper structures need a different layout. Some platforms and players remap shoulder buttons, so tabs must also be reachable by normal focus navigation.',
    related: ['controller-focus-navigation', 'consistency-and-standards', 'menu-depth-flattening', 'contextual-prompts'],
    tags: ['controller', 'menus', 'tabs', 'navigation', 'console'],
  },

  {
    id: 'menu-depth-flattening',
    name: 'Menu Depth Flattening',
    aka: ['clicks to anything', 'menu depth', 'hub versus drill-down', 'shallow menus', 'menu tree audit'],
    origin: 'Information architecture practice on breadth versus depth of navigation, applied to game menus',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Measuring how many presses each common task takes from where players start, and reshaping the menu tree so frequent tasks are shallow while rare ones can stay deeper.',
    useWhen: [
      'it takes six screens to change one weapon mod',
      'players get lost in the menus and back out to start again',
      'every feature got its own submenu',
      'the main menu is a maze on a controller',
      'players do not know where a setting lives',
    ],
    prompt:
      'Map this game\'s menu tree and flatten it where it matters. Draw every screen as a node, with the press count from both the pause menu and the main menu to reach it. List the twenty tasks players perform most often, with their frequency if you have data, and record the presses for each on mouse and on controller, including confirm and back steps. Flag any frequent task deeper than three levels or more than about five presses. For each, choose a fix: promote it to a hub screen, add a shortcut button from the place players already are, merge sibling screens, or add a context action on the item itself. Decide between a hub layout, where one screen shows many sections, and drill-down, where each choice opens the next, based on how often players move sideways between sections. Keep back behaviour predictable so the player always returns to where they came from. Finish with a before and after table of press counts.',
    why:
      'Counting presses per task from real starting points replaces a vague sense that menus are too deep with a ranked list. Distinguishing hub from drill-down by how often players move sideways gives a principled reason to choose.',
    watchOut:
      'Flattening everything produces a cluttered hub that is slower to scan. Depth is fine for rare tasks; optimise the frequent ones and leave the rest.',
    related: ['information-architecture', 'hicks-law', 'controller-focus-navigation', 'shoulder-button-tabs', 'menu-funnel-analytics'],
    tags: ['menus', 'navigation', 'information architecture', 'ui', 'flow'],
  },

  {
    id: 'pause-menu-design',
    name: 'Pause Menu Design',
    aka: ['pause screen', 'escape menu', 'in-game menu', 'start menu'],
    origin: 'Game interface practice; the pause menu is a near-universal convention across platforms',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Designing the screen players reach by pressing pause so it stops play reliably, offers the few things people need mid-session, and returns them to the action exactly as they left it.',
    useWhen: [
      'the game does not actually pause when the menu is up',
      'players quit to the main menu by accident and lose progress',
      'the pause screen is a wall of options',
      'pressing pause during a cutscene does something weird',
      'players do not know whether the game saved before they quit',
    ],
    prompt:
      'Audit and specify this game\'s pause menu. Confirm what pausing actually stops: simulation, timers, audio, physics, cutscenes and network play, and say clearly what happens in online modes where the world cannot pause. Order the options by how often players need them mid-session, typically resume, settings, controls, objective or map, and quit, and keep the list short. Make resume the default focus and make the pause button itself close the menu. Guard destructive actions such as quit, restart and load with a confirmation that states what will be lost since the last save, and show the time of the last save. Say how pause behaves when the controller disconnects, the window loses focus or the console is suspended, and make all of those pause automatically. Show useful context on the screen, such as the current objective, without crowding the options. Finish with every way the player can leave this menu and where each one lands.',
    why:
      'Asking what pausing really stops surfaces the bugs where timers or audio keep running. Tying the quit confirmation to the last save time and auto-pausing on disconnect directly protect player progress.',
    watchOut:
      'Online and multiplayer games cannot truly pause and need clear messaging instead. Do not let the pause menu become the dumping ground for every feature that lacks a home.',
    related: ['save-system-ux', 'settings-menu-organisation', 'menu-depth-flattening', 'unsaved-changes-guard', 'platform-certification-ui'],
    tags: ['pause menu', 'menus', 'ui', 'flow', 'game design'],
  },

  {
    id: 'settings-menu-organisation',
    name: 'Settings Menu Organisation',
    aka: ['options menu', 'settings layout', 'graphics settings', 'game options structure', 'settings descriptions'],
    origin: 'Game interface practice combined with information architecture and accessibility guidance',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Grouping, ordering and explaining game options so players can find what they want, understand what each does and change it safely, without wading through hundreds of unlabelled toggles.',
    useWhen: [
      'players cannot find the subtitle option',
      'the graphics tab is a hundred toggles nobody understands',
      'people break their game with a setting and cannot undo it',
      'the same option appears in two places with different values',
      'accessibility features are buried at the bottom',
    ],
    prompt:
      'Reorganise this game\'s settings. Inventory every option, then group by what players are trying to do: display, graphics, audio, controls, gameplay, interface, and accessibility. Surface the most commonly changed options, such as subtitles, brightness, volume, sensitivity and difficulty, near the top or in the first-launch flow. Give every option a one-line description of what it changes, what it costs in performance where relevant, and the recommended value. Offer presets for graphics with a custom state. Provide reset to default per section and a confirm or revert timer for display changes that could leave the screen unreadable. Say which changes apply immediately and which need a restart, and mark the latter. Make accessibility options visible as their own section and also findable within the relevant category. Add search for large menus. Finish with the five options players most often cannot find today and where they will now live.',
    why:
      'Grouping by player goal, describing each option and adding revert timers address the three ways settings fail: they are hard to find, hard to understand and risky to change. Listing the hardest-to-find options keeps the redesign tied to real complaints.',
    watchOut:
      'Grouping by goal can scatter related technical options that enthusiasts expect together. Settings that apply instantly may still need performance testing on low-end hardware.',
    related: ['live-settings-preview', 'progressive-disclosure-ui', 'game-accessibility-options', 'information-architecture', 'consistency-and-standards'],
    tags: ['settings', 'options', 'menus', 'accessibility', 'ui'],
  },

  {
    id: 'live-settings-preview',
    name: 'Live Settings Preview',
    aka: ['real-time settings preview', 'settings preview window', 'apply as you change', 'visual comparison preview'],
    origin: 'Game interface practice, especially for graphics, brightness and accessibility options',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Letting players see the effect of a setting as they change it, on the actual game or a representative sample, so they choose by sight instead of guessing from a label.',
    useWhen: [
      'players toggle a graphics option and cannot see any difference',
      'people set brightness so the dark areas are pitch black',
      'nobody knows what ambient occlusion does',
      'every change means leaving the menu to check',
      'subtitle size looks fine in the menu and tiny in game',
    ],
    prompt:
      'Add live preview to this game\'s settings. For each option, decide the best preview: the running scene behind a translucent menu, a small sample image or split-screen before-and-after, or a dedicated test scene. Graphics options should preview on a frame that shows the feature clearly, such as shadows or foliage, and show the frame time cost. Brightness and gamma need a calibration image with marks that should be just visible. Subtitle, text size and colour options should preview on real subtitle text over a busy background. Audio sliders should play a sample of the relevant channel. Colour-vision filters should preview on gameplay colours. Make changes reversible until confirmed, with a timer revert for display mode and resolution. Say which options cannot be previewed live and why. Finish with a list ordered by how often players change each option and how its preview will look.',
    why:
      'Choosing a preview type per option forces thought about what the player actually needs to see. Naming the calibration image, real subtitle sample and frame-time cost makes preview useful rather than decorative.',
    watchOut:
      'Live preview of heavy graphics changes can hitch or reload shaders. A preview scene that differs from real gameplay can mislead players about performance.',
    related: ['settings-menu-organisation', 'game-accessibility-options', 'instant-feedback', 'text-scrims-and-backplates'],
    tags: ['settings', 'preview', 'graphics', 'accessibility', 'ui'],
  },

  {
    id: 'boot-to-gameplay',
    name: 'Boot to Gameplay',
    aka: ['time to play', 'title screen flow', 'splash screens', 'press start screen', 'time to first input'],
    origin: 'Game production and certification practice; time from launch to play is a common quality concern across platforms',
    domains: ['games', 'design'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Measuring and cutting the time and presses between launching the game and actually playing, from splash screens through title screens to the continue button.',
    useWhen: [
      'it takes forever to get into the game after launching',
      'there are four logos before the title screen',
      'players have to press through three screens to continue their save',
      'the press start screen seems pointless',
      'returning players do not need the intro every time',
    ],
    prompt:
      'Audit this game\'s boot flow from launch to first control of the character. Record every step with its duration and required input: platform splash, engine and publisher logos, legal or health notices, shader compilation, online sign-in, press start, main menu, save selection and loading. Mark each as required by platform rules, contractually required, technically necessary, or optional. For optional ones, make them skippable or remove them, and skip intros for returning players. Put Continue as the default focus on the main menu, resuming the most recent save. Move background work such as shader compilation, sign-in and content checks behind interactive screens rather than blocking ones, and show progress if they must block. Decide whether a press start screen is needed for the platform, such as for identifying the controller or user. Finish with a before and after timeline in seconds and presses for both a new and a returning player.',
    why:
      'Classifying each step by why it exists separates the screens you must keep from those you can drop. Timing a returning player separately catches the most common annoyance, repeating intros on every launch.',
    watchOut:
      'Some notices, logos and sign-in steps are required by platforms or contracts. Check certification requirements before removing anything.',
    related: ['save-system-ux', 'loading-masking', 'ftue', 'platform-certification-ui', 'perceived-performance'],
    tags: ['boot', 'title screen', 'flow', 'loading', 'menus'],
  },

  {
    id: 'save-system-ux',
    name: 'Save System UX',
    aka: ['save slots', 'autosave indicator', 'checkpoint saving', 'manual save', 'save confirmation'],
    origin: 'Game design practice combined with platform guidance on saving and data safety',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Designing how and when progress is saved and how players see it, so they always know what is safe, can tell saves apart and never lose hours of play to a crash, a quit or an overwrite.',
    useWhen: [
      'players lost an hour because they did not know when it last saved',
      'someone overwrote their only save by accident',
      'people are afraid to turn the console off',
      'save slots all look the same',
      'a crash during saving corrupted the file',
    ],
    prompt:
      'Specify the save system experience for this game. Decide the saving model: autosave, checkpoints, manual saves or a mix, and list every event that triggers an autosave. Show an autosave indicator while writing and state the rule to not power off while it shows. Give save slots enough identity to tell apart: location, play time, character, timestamp, and a screenshot. Confirm before overwriting and show what will be lost. Keep at least one rolling backup or a separate autosave slot so a bad manual save cannot trap the player. Write saves atomically so a crash or power loss leaves the old file intact. Show last-save time in the pause menu and quit confirmation. Handle cloud saves: conflicts between devices, which wins, and how the player chooses. Finish with the failure cases, such as full storage, corruption and sync conflicts, and the message for each.',
    why:
      'Listing autosave triggers and requiring a rolling backup plus atomic writes target the real causes of lost progress. Asking for messages on full storage, corruption and sync conflict makes sure the rare cases get designed rather than discovered by players.',
    watchOut:
      'Manual saving can be part of the design tension in some genres, and too-frequent autosaves can undermine it or cause hitches. Platforms have their own rules about save indicators and storage.',
    related: ['atomicity', 'pause-menu-design', 'boot-to-gameplay', 'unsaved-changes-guard', 'platform-certification-ui'],
    tags: ['saving', 'progress', 'autosave', 'ui', 'reliability'],
  },

  {
    id: 'skill-tree-ui',
    name: 'Skill Tree UI',
    aka: ['talent tree', 'perk tree', 'ability tree', 'passive tree', 'skill web'],
    origin: 'Role-playing game interface practice, where trees, webs and grids of upgrades are a long-standing convention',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Presenting a network of unlockable abilities so players can see what each node does, what it leads to and what they can afford, and plan a path without reading every node.',
    useWhen: [
      'players do not know which skills to pick',
      'the tree is huge and you cannot see where you are',
      'navigating the skill web on a controller is painful',
      'nobody understands the prerequisites',
      'people regret spending points and cannot undo it',
    ],
    prompt:
      'Design or audit the skill tree screen for this game. Show four states clearly: owned, available now, locked by prerequisites, and locked by cost, without relying on colour alone. Give each node a tooltip with what it does, its cost, what it requires and what it unlocks. Let players preview the effect on their stats before committing. Add path planning: mark a target node and show the route and total cost to reach it. For large trees, provide zoom, a mini overview, and a way to jump to owned or available nodes. Define controller navigation across a non-grid layout: how focus moves between connected nodes and how to jump between branches. Decide the respec policy and show its cost. Group nodes by playstyle with labels so new players can choose a direction. Finish with the three most common first-session questions about the tree and how the screen answers them.',
    why:
      'Separating the four node states and adding route planning turn a decorative graph into a decision tool. Naming controller navigation for non-grid layouts targets the part that is most often broken on console.',
    watchOut:
      'A tree that needs this much UI may be too complex for its audience. Previews and planning help but cannot fix nodes that are not meaningfully different.',
    related: ['nested-tooltips', 'controller-focus-navigation', 'player-expression', 'progressive-disclosure-ui', 'hicks-law'],
    tags: ['skill tree', 'progression', 'ui', 'menus', 'rpg'],
  },

  {
    id: 'crafting-ui',
    name: 'Crafting UI',
    aka: ['crafting menu', 'recipe screen', 'crafting interface', 'workbench UI'],
    origin: 'Survival and role-playing game interface practice',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'The screen where players turn materials into items, designed so they can see what they can make, what they are missing and where to get it, and craft in bulk without repetitive pressing.',
    useWhen: [
      'players do not know what they can craft right now',
      'I have to remember recipes or look them up online',
      'crafting twenty arrows takes twenty presses',
      'players cannot see where to find the missing material',
      'the recipe list is enormous and unsorted',
    ],
    prompt:
      'Design the crafting screen for this game. Show recipes in three groups: craftable now, missing ingredients, and unknown or locked. For each recipe, list ingredients with owned and needed counts, mark what is missing, and say where missing materials can be found or which recipe makes them. Add a craft quantity control and a craft-maximum button, and hold-to-craft for repeated crafting. Let players pin a recipe so its missing materials show in the HUD or on the map. Decide whether crafting draws from storage chests as well as the bag. Show the result with a comparison against equipped gear when it is equipment. Filter recipes by category and by craftable now. On controller, keep focus on the recipe after crafting so repeating it is one press. Finish with the press count to craft a common consumable in bulk before and after.',
    why:
      'Splitting recipes into craftable, missing and locked answers the first question players ask. Pinning, bulk crafting and pulling from storage remove the busywork that makes crafting feel like chores.',
    watchOut:
      'Showing every recipe at once can spoil discovery in games where finding recipes is the fun. Crafting from storage can remove intended inventory pressure.',
    related: ['inventory-sorting-filtering', 'item-comparison-tooltips', 'shop-and-vendor-ui', 'hicks-law', 'progressive-disclosure-ui'],
    tags: ['crafting', 'inventory', 'ui', 'menus', 'survival'],
  },

  {
    id: 'shop-and-vendor-ui',
    name: 'Shop and Vendor UI',
    aka: ['vendor screen', 'merchant menu', 'trading UI', 'buyback', 'buy and sell screen'],
    origin: 'Role-playing and action game interface practice; also relevant to in-game stores',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'The screen where players buy and sell with characters in the game, designed to make prices, affordability and comparisons clear and to make mistakes reversible.',
    useWhen: [
      'players accidentally sold their best item',
      'the shop does not show if an item is better than mine',
      'I cannot tell how much money I have while browsing',
      'selling loot one item at a time is tedious',
      'players cannot tell which items they can afford',
    ],
    prompt:
      'Design the vendor screen for this game. Keep currency totals visible at all times and show after-purchase totals before confirming. Separate buy and sell clearly, with tabs or side-by-side panels. Mark items the player cannot afford, cannot use, or already owns. Include comparison with equipped gear for every equipment listing. Add a quantity selector for stackable goods and a sell-all-junk action. Offer buyback of recently sold items at the same price, so mistakes can be undone. Respect favourites or locks so protected items cannot be sold. Decide whether stock refreshes, and say when. Keep price formatting consistent and say whether prices change with reputation or other factors. If the game has real-money stores, keep them visually distinct from in-world vendors. Finish with the most common accidental-loss scenario and how this design prevents it.',
    why:
      'Buyback, locks and visible after-purchase totals target the mistakes players complain about. Separating real-money stores from in-world vendors is a trust issue worth stating explicitly.',
    watchOut:
      'Store-like presentation of in-world vendors can feel commercial and break immersion. Real-money storefronts carry legal and ethical considerations beyond interface design.',
    related: ['item-comparison-tooltips', 'inventory-sorting-filtering', 'rarity-colour-coding', 'crafting-ui', 'unsaved-changes-guard'],
    tags: ['shop', 'vendor', 'economy', 'ui', 'menus'],
  },

  {
    id: 'world-map-screen',
    name: 'World Map Screen',
    aka: ['full map', 'map screen', 'fog of war map', 'map legend', 'map filters'],
    origin: 'Open-world and role-playing game interface practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'The full-screen map where players orient, plan routes and choose where to go next, designed for readable layers, filters, zoom and a clear sense of what is known and unknown.',
    useWhen: [
      'the map is covered in so many icons you cannot read it',
      'players cannot tell what each map icon means',
      'zooming and panning the map on a controller is clumsy',
      'players cannot tell which areas they have explored',
      'it is hard to set a waypoint on the map',
    ],
    prompt:
      'Design the world map screen for this game. Define the layers: terrain, regions, points of interest, quests, collectables, player markers and fog of war, and decide which show at each zoom level so icons do not stack. Provide filters by category, and a legend reachable with one press. Show the player\'s position and facing, and centre on the player when opening. Give controller controls for pan, zoom, cursor snapping to points of interest, and placing custom markers, and keep cursor speed tuned for precision. Distinguish unexplored, discovered and completed areas clearly. Let the player set a waypoint that appears in the HUD compass or minimap. Add fast travel from the map if the game supports it, with confirmation and cost. Finish with a busy region screenshot, before and after filtering and zoom rules.',
    why:
      'Defining layers by zoom level and a one-press legend address clutter directly. Cursor snapping and tuned speed are what make map navigation tolerable on a controller.',
    watchOut:
      'Too much information on the map can turn exploration into a checklist. Fog of war and unknown markers can be deliberate design and should not always be removed.',
    related: ['minimap-and-compass', 'waypoint-markers', 'wayfinding', 'controller-focus-navigation', 'icon-language'],
    tags: ['map', 'navigation', 'open world', 'ui', 'menus'],
  },

  {
    id: 'quest-log',
    name: 'Quest Log',
    aka: ['journal', 'objectives screen', 'mission log', 'quest tracker', 'task list'],
    origin: 'Role-playing and open-world game interface practice',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'The screen that keeps track of what the player is doing and why, designed so returning players can remember the story, see the next step and choose which quest to follow.',
    useWhen: [
      'players come back after a week and have no idea what they were doing',
      'the journal is a wall of text',
      'players cannot tell main quests from side tasks',
      'there is no way to choose which quest the marker follows',
      'completed quests clutter the list',
    ],
    prompt:
      'Design the quest log for this game. Group quests by type, such as main, side and repeatable, and sort within each by relevance, distance or recency. Show for each quest a one-line next step, its location, and a short recap of the story so far, written for someone returning after a break. Let players track one or more quests and show the tracked objective in the HUD. Separate active, completed and failed quests, and keep completed ones accessible but out of the way. Mark new and updated quests. Add recommended level or difficulty where it matters. Link each quest to the map. On controller, keep the next step and track action one press away. Finish with a returning-player test: describe what the log shows to a player who left mid-quest a month ago, and whether that is enough to continue.',
    why:
      'Writing for a returning player is the single most useful test of a quest log. Splitting next step from story recap gives both a quick answer and context.',
    watchOut:
      'Some games deliberately avoid explicit objectives to encourage exploration. Long recap text is rarely read; keep the next step short and visible.',
    related: ['world-map-screen', 'waypoint-markers', 'in-game-encyclopedia', 'visual-hierarchy', 'progressive-disclosure-ui'],
    tags: ['quests', 'journal', 'objectives', 'ui', 'menus'],
  },

  {
    id: 'in-game-encyclopedia',
    name: 'In-Game Encyclopedia',
    aka: ['codex', 'bestiary', 'glossary', 'compendium', 'lore database'],
    origin: 'Role-playing, strategy and science fiction game practice',
    domains: ['games', 'design'],
    intents: ['structure', 'explain'],
    oneLiner:
      'A browsable in-game reference for lore, enemies, mechanics and terms, unlocked through play and linked from where those things appear, so players can look things up without leaving the game.',
    useWhen: [
      'players keep looking up enemy weaknesses on a wiki',
      'nobody remembers what the status effects do',
      'our lore is rich but nobody reads it',
      'the tutorial explained a mechanic once and players forgot',
      'the codex is a long alphabetical list nobody opens',
    ],
    prompt:
      'Design the in-game encyclopedia for this game. Split entries into mechanics and terms, which players need to play, and lore, which they read for interest, and treat them differently. Mechanics entries should be short, precise and reachable from the place the term appears, through a tooltip link or a hold-to-inspect prompt. Lore entries can be longer and unlock through discovery. Define a bestiary entry: what it shows when first seen and what unlocks with further encounters, such as weaknesses and drops. Mark new entries and let players search and filter. Re-explain tutorial mechanics here, with short animations or images where words are not enough. Decide what is hidden to avoid spoilers. Finish with the five mechanics players most often look up outside the game and where each now lives.',
    why:
      'Separating play-critical mechanics from optional lore keeps the reference useful under pressure. Linking from where the term appears means players actually reach it.',
    watchOut:
      'An encyclopedia is not a fix for mechanics that need to be clearer in play. Long lore entries often go unread no matter how well presented.',
    related: ['nested-tooltips', 'quest-log', 'teach-by-doing', 'progressive-disclosure-ui', 'information-scent'],
    tags: ['codex', 'lore', 'reference', 'ui', 'menus'],
  },

  {
    id: 'loadout-screen',
    name: 'Loadout Screen',
    aka: ['loadout editor', 'class setup', 'gear presets', 'build presets', 'equipment screen'],
    origin: 'Shooter, action and role-playing game interface practice',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'The screen where players assemble and save combinations of gear, weapons and abilities, designed for fast editing, clear comparison and quick switching between saved setups.',
    useWhen: [
      'changing one attachment takes several screens',
      'players want to save setups for different modes',
      'the gear setup page hides stats that matter',
      'switching loadouts between matches is too slow',
      'players cannot tell what each slot does',
    ],
    prompt:
      'Design the loadout screen for this game. Lay out all slots on one view with what is equipped, so the whole build is visible at once. Let players edit any slot in place, with comparison against the current item. Show the stats that change, using deltas, and a summary of the build\'s strengths. Support saved presets with names and icons, and a quick switch between them before or during matches where the rules allow. Define limits such as points or weight clearly with a running total. Let players copy, rename and reset presets, and share them where it makes sense. Keep unlock requirements visible on locked items. On controller, define how focus moves around the slots and back from the item picker to the slot just edited. Finish with the press count to change one attachment and to switch presets, before and after.',
    why:
      'One-view layout and focus returning to the edited slot cut most loadout friction. Naming presets, running limits and press counts keeps the screen tied to what players do most.',
    watchOut:
      'Large numbers of presets add management overhead. Competitive games may need to restrict switching mid-match for balance.',
    related: ['hotbar-quick-slots', 'item-comparison-tooltips', 'menu-depth-flattening', 'controller-focus-navigation', 'player-expression'],
    tags: ['loadout', 'equipment', 'presets', 'ui', 'menus'],
  },

  {
    id: 'character-creator-ui',
    name: 'Character Creator UI',
    aka: ['character customisation', 'avatar creator', 'character editor', 'appearance editor'],
    origin: 'Role-playing and online game interface practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'The screen where players design their character, organised so they can get a good result quickly with presets and then refine as deeply as they like without getting lost in sliders.',
    useWhen: [
      'the character creator has two hundred sliders',
      'players spend an hour and still hate their character',
      'there is no way to see the character in game lighting',
      'players lose their work when they back out by accident',
      'people want to change their appearance later',
    ],
    prompt:
      'Design the character creator for this game. Start with presets or a randomiser that produce good-looking results immediately, then let players refine. Group options from broad to detailed: body, face, hair, then fine features, using progressive disclosure. Show the character in representative lighting and poses, with a way to rotate, zoom and preview in-game outfits and expressions. Provide undo, redo and reset per section, and warn before backing out with unsaved changes. Let players save and load appearance presets. Keep slider ranges inclusive and avoid gendered defaults where they are not needed; offer pronoun and voice choices separately from body. Decide whether appearance can be changed later in the game and how. Make sure controller users can adjust sliders precisely and quickly. Finish with the time to a satisfying character for a player who wants five minutes and for one who wants an hour.',
    why:
      'Starting from presets and layering detail serves both fast and thorough players. Testing representative lighting and the cost of backing out prevents the most common disappointments.',
    watchOut:
      'Very deep creators are expensive to build and can delay starting play. Inclusive options need careful research and are not just a matter of adding sliders.',
    related: ['progressive-disclosure-ui', 'player-expression', 'unsaved-changes-guard', 'live-settings-preview', 'hicks-law'],
    tags: ['character creator', 'customisation', 'avatar', 'ui', 'menus'],
  },

  {
    id: 'dialogue-choice-ui',
    name: 'Dialogue Choice UI',
    aka: ['dialogue wheel', 'conversation choices', 'paraphrase problem', 'dialogue options'],
    origin: 'Role-playing and narrative game interface practice; the gap between a short choice label and what the character actually says is widely discussed by players and developers',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Presenting conversation choices so players understand what their character will say and roughly what it will lead to, without spoiling the line or the consequence.',
    useWhen: [
      'my character said something totally different from the option I picked',
      'players cannot tell which choice ends the conversation',
      'the options are too long to read before the timer runs out',
      'players reload saves because a choice surprised them',
      'there is no way to tell which choices matter',
    ],
    prompt:
      'Design the dialogue choice interface for this game. Decide between full lines, which avoid surprises but are slow, and short paraphrases, which are quick but can mislead. If paraphrasing, write each label so it captures tone and intent, and add icons or tags for tone, such as friendly, sarcastic or threatening, and for function, such as end conversation, investigate or commit. Mark choices that have lasting consequences and choices that end the conversation. Keep positions consistent if using a wheel, so the same type of answer appears in the same place. Show already-explored options differently. If choices are timed, say how long and offer an option to extend or remove the timer. Show the full line in subtitles once chosen. Test with players who pick a label and then describe what they expected, comparing with what the character said.',
    why:
      'Naming the paraphrase problem and adding tone and function tags address the single most common complaint about dialogue interfaces. The expectation test gives direct evidence of mismatch.',
    watchOut:
      'Over-signposting consequences can make choices feel mechanical. Full lines may slow fast-paced conversations.',
    related: ['radial-menu', 'player-expression', 'game-accessibility-options', 'consistency-and-standards', 'text-scrims-and-backplates'],
    tags: ['dialogue', 'narrative', 'choices', 'ui', 'rpg'],
  },

  {
    id: 'controller-text-entry',
    name: 'Controller Text Entry',
    aka: ['virtual keyboard', 'on-screen keyboard', 'gamepad typing', 'name entry screen'],
    origin: 'Console interface practice; platforms provide system keyboards that games can call',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Letting players enter text with a gamepad, usually through the platform\'s on-screen keyboard, designed so names, searches and chat are quick and rarely needed.',
    useWhen: [
      'typing a character name with a controller is painful',
      'our custom on-screen keyboard is slow and missing letters',
      'players cannot search the store on console',
      'the keyboard covers the field you are typing into',
      'chat on console is basically unusable',
    ],
    prompt:
      'Design text entry for controller players in this game. Use the platform\'s system keyboard where possible, since it supports languages, accessibility tools and connected keyboards, and only build a custom one if there is a strong reason. List every place text is needed and ask whether each could avoid typing: random name generators, suggestions, quick-chat presets, or search filters. Where typing is needed, keep the field visible above the keyboard, set character limits and allowed characters up front, and validate before submitting rather than after. Support physical keyboards plugged into consoles. Handle profanity filtering and name rules with clear messages. Finish with a list of each text field, whether typing can be avoided, and the expected press count for a typical entry.',
    why:
      'Preferring the system keyboard and asking whether typing can be avoided altogether are the two highest-leverage decisions. Listing every field forces a check of each place controller players get stuck.',
    watchOut:
      'System keyboards differ by platform and may not suit every context. Removing typing can limit expression in games where names or chat matter.',
    related: ['controller-focus-navigation', 'quick-chat-wheel', 'input-method-hot-swapping', 'platform-certification-ui', 'character-creator-ui'],
    tags: ['controller', 'text entry', 'keyboard', 'console', 'ui'],
  },

  {
    id: 'input-method-hot-swapping',
    name: 'Input Method Hot-Swapping',
    aka: ['dynamic input prompts', 'mouse and gamepad switching', 'input device detection', 'glyph switching'],
    origin: 'PC game interface practice, where players often switch between mouse, keyboard and controller during a session',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Detecting which input device the player is using right now and switching button prompts, cursors and menu behaviour to match, instantly and without flicker.',
    useWhen: [
      'the prompts show keyboard keys when I am using a controller',
      'the menu focus disappears when I pick up the gamepad',
      'the mouse cursor stays on screen during controller play',
      'prompts flicker between keyboard and controller icons',
      'Steam Deck players see the wrong button glyphs',
    ],
    prompt:
      'Specify input method switching for this game. Detect the last meaningful input, ignoring stick drift below a threshold and tiny mouse movements, and switch the active method on the next frame. When switching to controller, hide the mouse cursor and give a visible focus to the last hovered or default item; when switching to mouse, show the cursor and remove focus highlight unless keyboard navigation is used. Swap every button prompt, including tutorial text, to the active device and the right glyph set for the specific controller, such as different console layouts. Add a short delay or hysteresis so prompts do not flicker when inputs mix. Let players force a prompt style in settings. Test transitions mid-menu, mid-text-entry and mid-gameplay. Finish with a list of screens that currently show the wrong prompts or lose focus.',
    why:
      'Defining thresholds, hysteresis and focus behaviour on switch targets the bugs players notice most. Asking for the right glyph set for each controller catches a common certification and polish issue.',
    watchOut:
      'Some players intentionally use mixed input, such as a gamepad with mouse aiming, which needs care so prompts stay sensible. Detection libraries do not always identify every controller correctly.',
    related: ['contextual-prompts', 'controller-focus-navigation', 'consistency-and-standards', 'dead-zones-response-curves', 'platform-certification-ui'],
    tags: ['input', 'controller', 'prompts', 'pc', 'ui'],
  },

  {
    id: 'text-scrims-and-backplates',
    name: 'Text Scrims and Backplates',
    aka: ['subtitle background', 'text backing', 'readability overlay', 'drop shadow and outline', 'letterbox behind subtitles'],
    origin: 'Broadcast and film captioning practice, applied to game subtitles and interface text',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Placing a translucent shape, gradient or outline behind text that sits over the game world, so it stays readable no matter how bright, busy or colourful the scene behind it becomes.',
    useWhen: [
      'subtitles disappear over snow and bright skies',
      'white text over explosions cannot be read',
      'the HUD text is unreadable in some levels',
      'players turned subtitles off because they could not read them',
      'the outline makes text look blurry at small sizes',
    ],
    prompt:
      'Make all text over the game world readable in this game. List every place text sits over gameplay or cinematics: subtitles, HUD labels, prompts, damage numbers, names and notifications. For each, choose a treatment: an outline or drop shadow for short, small text; a translucent box or gradient scrim for subtitles and longer text; or a solid backplate where readability is critical. Give players control over subtitle background opacity, text size and colour, with a preview. Test each treatment over the brightest, darkest and busiest scenes in the game, and measure contrast between text and its immediate backing rather than the scene. Keep scrims tight to the text and consistent in placement. Make sure treatments scale with text size and resolution. Finish with a contact sheet of screenshots showing each text type over the worst backgrounds before and after.',
    why:
      'Matching treatment to text type, and measuring contrast against the immediate backing, gives a reliable result. Testing over the worst backgrounds and giving players control address the readability complaints that lead players to turn subtitles off.',
    watchOut:
      'Heavy backplates cover the scene and can clash with art direction. Outlines alone are often not enough for long text or busy scenes.',
    related: ['legibility-at-distance', 'game-accessibility-options', 'live-settings-preview', 'visual-hierarchy', 'safe-area'],
    tags: ['text', 'subtitles', 'readability', 'accessibility', 'ui'],
  },
]
