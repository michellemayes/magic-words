import type { Concept } from '../types'

export const gameUiTech: Concept[] = [
  {
    id: 'game-ui-style-guide',
    name: 'Game UI Style Guide',
    aka: ['UI art bible', 'UI style sheet', 'HUD style guide', 'UI visual language document'],
    origin: 'Game art direction practice, where an art bible fixes the visual rules for a project; applied to interface art and kept alongside design system practice from software',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'A living document that fixes the visual rules of a game\'s interface, from type scale and colour roles to panel shapes, states and motion, so every screen looks like it came from the same hand.',
    useWhen: [
      'every menu looks like a different artist made it',
      'new screens keep inventing their own button styles',
      'we argue about the same shade of red on every screen',
      'outsourced UI comes back looking nothing like ours',
      'the HUD and the menus feel like two different games',
    ],
    prompt:
      'Write a UI style guide for this game that another artist could follow without asking me questions. Start with the intent: three to five words for how the interface should feel and how it relates to the world, such as in-fiction device, clean overlay or hand-made paper. Then fix the rules in this order: colour roles (not just swatches, but which colour means interactive, selected, disabled, danger, rarity and so on, with contrast checked against busy backgrounds), the type scale with a minimum size per platform, spacing on a grid, panel and frame construction, iconography rules, every button and list item state (default, focused, pressed, disabled, selected), and motion timings. For each rule give a do and a don\'t example drawn from our existing screens. Mark which rules are fixed and which are open to a screen\'s needs. Finish with the three most inconsistent existing screens and what they would change to comply.',
    why:
      'Asking for colour roles and component states rather than a mood board forces the rules that actually drift between screens. Do and don\'t examples from real screens make the guide enforceable instead of aspirational.',
    watchOut:
      'A guide written before the core screens exist tends to be wrong. Draft it from two or three finished screens, then revise; a guide nobody updates becomes a museum piece that artists quietly ignore.',
    related: ['icon-language', 'game-typography', 'design-system-governance', 'theming-and-dark-mode', 'visual-hierarchy'],
    tags: ['ui', 'art direction', 'style guide', 'consistency', 'visual design'],
  },

  {
    id: 'nine-slice-scaling',
    name: 'Nine-Slice Scaling',
    aka: ['9-slice', 'nine-patch', '9-patch', 'sliced sprites', 'border scaling'],
    origin: 'Long-standing sprite and interface technique, known as nine-patch on Android and sliced sprites in game engines',
    domains: ['games', 'design', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Split a panel or button image into a three by three grid so the corners stay fixed, the edges stretch or tile in one direction and only the centre fills, letting one small texture draw boxes of any size without distortion.',
    useWhen: [
      'the button corners get blurry and stretched when the text is longer',
      'we export a separate panel image for every size of dialogue box',
      'the frame border looks thicker on wide panels than on narrow ones',
      'our UI textures are using far too much memory for simple boxes',
      'the ornate border warps when the window resizes',
    ],
    prompt:
      'Review the panels, buttons and frames in this game\'s UI and specify how each should be built as a sliced sprite. For each asset give the border insets in pixels, whether edges and centre should stretch or tile (tile anything with a repeating pattern, stretch flat gradients), the minimum size below which the corners would overlap, and whether the centre should be drawn at all or left hollow to save fill. Flag art that cannot be sliced cleanly, such as diagonal gradients, ornaments in the middle of an edge or drop shadows that differ per side, and suggest how to redraw it so it can. Check the pixels-per-unit or reference resolution so borders stay the same physical thickness at every screen scale and on high-density displays. List which existing per-size images can be deleted once slicing is in place.',
    why:
      'Naming the stretch versus tile choice and the minimum size catches the two usual artefacts, smeared patterns and overlapping corners. Asking which art cannot be sliced pushes the fix back to the artist instead of hiding it in code.',
    watchOut:
      'Slicing suits frames and flat fills; richly painted panels with unique detail across the whole surface still need bespoke art or layered pieces.',
    related: ['ui-atlasing-and-batching', 'anchors-and-aspect-ratios', 'game-ui-style-guide', 'overdraw'],
    tags: ['ui', 'sprites', 'textures', 'layout', 'technical art'],
  },

  {
    id: 'ui-atlasing-and-batching',
    name: 'UI Atlasing and Batching',
    aka: ['sprite atlas', 'texture atlas for UI', 'UI draw call batching', 'canvas rebuild cost'],
    origin: 'Real-time rendering practice applied to interface rendering; engines batch UI geometry that shares a material and texture',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Pack UI sprites that appear together into shared texture atlases and arrange the hierarchy so neighbouring elements share a material, letting the renderer draw a whole screen in a few batches instead of hundreds.',
    useWhen: [
      'opening the inventory drops the frame rate on console',
      'the profiler shows hundreds of draw calls just for the HUD',
      'one number ticking up makes the whole UI rebuild every frame',
      'the menu stutters when the list scrolls',
      'mobile builds run hot while the player is sitting in menus',
    ],
    prompt:
      'Profile this game\'s UI rendering and produce a plan to cut its draw calls and rebuild cost. First measure: draw calls and batches per screen, which elements break batches (a different texture, material, mask or a text element sandwiched between sprites), and which canvases or layers rebuild every frame and why. Then plan the atlases by usage, not by folder: group sprites that are on screen together, keep always-visible HUD sprites in a small atlas of their own, and keep rarely seen screens out of the resident atlas so memory stays low. Reorder sibling elements so draws with the same texture are contiguous. Split frequently changing elements, such as timers, health and ammo, onto their own canvas or layer so they do not dirty static ones. Check masks, effects and fonts, which commonly break batching. Give expected draw counts before and after for the three heaviest screens.',
    why:
      'Separating draw calls from rebuild cost targets both common causes of UI slowdown. Planning atlases by what appears together, rather than by asset folder, is the distinction that actually reduces batch breaks.',
    watchOut:
      'Huge atlases waste memory and can bloat downloads when one sprite changes. Measure on target hardware; on some platforms the CPU cost of layout and rebuilds matters far more than the draw count.',
    related: ['draw-calls-and-state-changes', 'instancing-and-batching', 'nine-slice-scaling', 'retained-vs-immediate-mode-ui', 'ui-layering-and-draw-order'],
    tags: ['ui', 'performance', 'rendering', 'textures', 'optimisation'],
  },

  {
    id: 'retained-vs-immediate-mode-ui',
    name: 'Retained vs Immediate Mode UI',
    aka: ['IMGUI', 'immediate mode GUI', 'retained mode GUI', 'scene graph UI'],
    origin: 'Graphics and tools programming; immediate mode interfaces were popularised in game tooling by programmers looking for simpler debug and editor UI',
    domains: ['games', 'engineering'],
    intents: ['decide', 'explain'],
    oneLiner:
      'Choose between a UI that keeps a persistent tree of widgets and updates it on change (retained) and one that rebuilds the interface from game state every frame in code (immediate), knowing each suits different jobs.',
    useWhen: [
      'our debug menus take forever to build in the editor',
      'the UI and the game state keep falling out of sync',
      'artists cannot touch the menus because they are all code',
      'we are picking a UI framework for the new engine',
      'animating menu transitions is painful in our tools UI',
    ],
    prompt:
      'Recommend retained or immediate mode UI for each part of this project, and explain the trade. Retained mode keeps a widget tree that persists between frames: it suits player-facing screens where artists lay things out visually, where animation, styling, accessibility and localisation matter, and where only changes should cost time. Immediate mode describes the UI in code each frame directly from state: it suits debug overlays, cheat menus, editor tools and profilers, where programmers want zero synchronisation bugs and fast iteration. For each area of our UI, give the choice and the reasons, the cost of state synchronisation in retained mode and how we would bind data to avoid stale displays, and the per-frame cost and lack of artist control in immediate mode. Note where a hybrid works, such as immediate style code on top of a retained renderer. Finish with how the choice affects controller navigation and screen readers.',
    why:
      'Framing the choice per area of the project, rather than once for the whole game, reflects how most studios actually work. Naming synchronisation and artist control as the real costs keeps the answer away from a performance-only debate.',
    watchOut:
      'The labels describe the programming model, not the renderer; many immediate mode libraries cache heavily underneath, and many retained systems are driven from code. Judge the actual library.',
    related: ['ui-data-binding', 'ui-atlasing-and-batching', 'screen-stack', 'controller-focus-navigation'],
    tags: ['ui', 'architecture', 'tools', 'game programming', 'frameworks'],
  },

  {
    id: 'ui-data-binding',
    name: 'UI Data Binding',
    aka: ['view models for game UI', 'MVVM for games', 'reactive UI binding', 'UI observers'],
    origin: 'Software interface architecture such as Model-View-ViewModel, adapted to game engines and their UI frameworks',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Connect UI widgets to a view model that exposes display-ready values and change notifications, so screens update when game state changes without the UI reaching into gameplay objects every frame.',
    useWhen: [
      'the health bar sometimes shows the old value after respawning',
      'every UI script polls the player object in its update loop',
      'changing the inventory code breaks three menus',
      'the UI crashes when the object it was looking at is destroyed',
      'we cannot test the menus without running the whole game',
    ],
    prompt:
      'Design a data binding layer for this game\'s UI. For each screen, define a view model that exposes exactly what the screen shows, already formatted for display: localised strings, percentages, colour states, can-afford flags. Specify which game systems feed each view model and how: events or observable properties for values that change occasionally, a single per-frame read only for truly continuous values such as a moving reticle. Cover lifetime: subscribe when a screen opens, unsubscribe when it closes, and handle the source object being destroyed or swapped, such as on respawn or character change. Say how lists are bound so adding one item does not rebuild the whole list. Keep logic and formatting out of the widgets and out of gameplay code. Finish with how to drive each screen from fake view model data, so UI can be built and tested without gameplay running.',
    why:
      'Insisting on display-ready values and explicit lifetimes targets the stale values and dangling references that cause most UI bugs. Driving screens from fake data gives UI artists independence, which is the payoff studios notice.',
    watchOut:
      'A heavy binding framework adds indirection and garbage collection cost; for a small game, a few clear events may be enough. Binding everything per frame recreates polling with extra steps.',
    related: ['mvvm-architecture', 'observer-pattern', 'retained-vs-immediate-mode-ui', 'screen-stack', 'client-state-management'],
    tags: ['ui', 'architecture', 'data binding', 'game programming', 'mvvm'],
  },

  {
    id: 'screen-stack',
    name: 'Screen Stack',
    aka: ['UI navigation stack', 'menu stack', 'modal management', 'UI layer stack', 'pushdown UI state'],
    origin: 'Common game UI architecture, related to pushdown automata and navigation stacks in mobile frameworks',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Manage screens as a stack where opening pushes, back pops, and the top screen owns input and focus, with explicit rules for which layers sit above the stack, such as notifications and system dialogues.',
    useWhen: [
      'pressing back from the shop takes the player to the wrong menu',
      'two popups open at once and both take input',
      'the pause menu opens on top of the inventory and the game unpauses when you close it',
      'the controller loses focus after a dialogue box closes',
      'a disconnect message appears behind the settings screen',
    ],
    prompt:
      'Design the screen management for this game\'s UI. Model screens as a stack: opening a screen pushes it, back pops it, and only the top screen receives input and holds focus. Define layers that sit outside the main stack, such as the HUD beneath it, and toasts, system dialogues and connection errors above it, with a priority for which one wins input. For each screen specify: whether it is full screen or a modal over the one below, whether the screen below keeps rendering or updating, whether it pauses gameplay, what back does, and where focus goes when it is revealed again (restore the last focused element, never reset to the top). Cover replace operations, such as going from title to gameplay, clearing the stack on load, and what happens when a system event interrupts mid-transition. List current bugs in our menus that this model would fix.',
    why:
      'Most menu bugs are ownership bugs: who has input, who has focus, who decides pause. Making each screen declare those properties turns scattered edge cases into a table that can be checked.',
    watchOut:
      'Some flows are not stacks, such as tabbed hubs and branching wizards; model those as a single screen with internal state rather than forcing pushes and pops.',
    related: ['controller-focus-navigation', 'focus-management', 'ui-data-binding', 'pause-menu-design', 'notification-queue'],
    tags: ['ui', 'architecture', 'navigation', 'menus', 'input'],
  },

  {
    id: 'anchors-and-aspect-ratios',
    name: 'Anchors and Aspect Ratios',
    aka: ['resolution-independent layout', 'UI anchoring', 'UI scaling modes', 'reference resolution'],
    origin: 'Game engine UI layout systems, which anchor elements to screen edges and scale from a reference resolution',
    domains: ['games', 'design', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Lay out the interface by anchoring each element to the edge or centre it belongs to and scaling from a reference resolution, so it holds together on every screen shape and size instead of only the one it was designed on.',
    useWhen: [
      'the HUD looks fine on my monitor but overlaps on a laptop',
      'on tablets the buttons drift into the middle of the screen',
      'the minimap gets cut off on some phones',
      'everything is tiny on a 4K screen and huge on the Steam Deck',
      'we only ever test at 1920 by 1080',
    ],
    prompt:
      'Audit this game\'s UI layout for resolution and aspect ratio independence. For each HUD element and screen, state what it should be anchored to (a corner, an edge, the centre, or another element), its pivot, and whether it should scale with screen height, width or the smaller dimension. Choose a reference resolution and scaling mode and justify it. Test at a matrix of shapes: 16:9, 16:10, 4:3, 21:9, tall phone portrait and landscape, and handheld. Also test at several pixel densities. For each failure, say whether the fix is the anchor, the scaling mode, a layout group that reflows, or a separate layout variant for that shape. Respect the platform safe area on top of the anchors. Finish with a list of screenshots to capture in automated tests so regressions are caught.',
    why:
      'Asking what each element is anchored to, not just where it sits, gets at the cause of drifting and overlapping UI. A fixed test matrix of shapes prevents the habit of only checking one monitor.',
    watchOut:
      'Pure scaling keeps proportions but can make text unreadably small on small screens; some layouts need genuinely different arrangements per device, not one stretched design.',
    related: ['safe-area', 'ultrawide-support', 'responsive-breakpoints', 'nine-slice-scaling', 'legibility-at-distance'],
    tags: ['ui', 'layout', 'resolution', 'multiplatform', 'hud'],
  },

  {
    id: 'ultrawide-support',
    name: 'Ultrawide Support',
    aka: ['21:9 support', '32:9 support', 'ultrawide HUD', 'Hor+ field of view'],
    origin: 'PC game development practice as 21:9 and wider monitors became common among players',
    domains: ['games', 'design', 'engineering'],
    intents: ['plan', 'diagnose'],
    oneLiner:
      'Make the game work on very wide monitors by widening the view without cropping it, keeping the HUD within comfortable eye travel, and handling cutscenes, menus and 2D art that were authored for 16:9.',
    useWhen: [
      'players with wide monitors get black bars on the sides',
      'the health bar is so far left on a 21:9 screen nobody sees it',
      'the image looks zoomed in and cropped on wide screens',
      'cutscenes stretch or show the edge of the set',
      'reviews complain the PC port does not support wide monitors',
    ],
    prompt:
      'Write an ultrawide plan for this game covering 21:9 and 32:9. For the camera, use horizontal-plus field of view so wider screens see more at the sides rather than cropping the top and bottom; check that gameplay balance, fog of war and level boundaries still hold with the extra view. For the HUD, offer a setting that constrains HUD elements to a 16:9 or user-chosen box in the centre, because anchoring to the far edges forces large eye and head movement. For menus, keep content centred and extend backgrounds rather than stretching layouts. For cutscenes, decide per scene between pillarboxing, extending the frame, or reframing, and check for exposed set edges or pop-in at the sides. For 2D art and full-screen effects such as vignettes, check they extend or tile. List what must be tested and at which resolutions.',
    why:
      'Separating camera, HUD, menus, cutscenes and full-screen art covers the five places ultrawide breaks. The HUD constraint setting answers the real complaint, eye travel, rather than just making it fit.',
    watchOut:
      'A wider view can be a competitive advantage in multiplayer; some games cap the field of view for fairness, and that choice should be explicit rather than accidental.',
    related: ['anchors-and-aspect-ratios', 'peripheral-glanceability', 'hud-customisation', 'safe-area'],
    tags: ['ui', 'pc', 'resolution', 'hud', 'camera'],
  },

  {
    id: 'split-screen-ui',
    name: 'Split-Screen UI',
    aka: ['local co-op UI', 'couch co-op HUD', 'per-viewport HUD', 'shared screen UI'],
    origin: 'Console local multiplayer tradition, where each player gets a viewport on one shared screen',
    domains: ['games', 'design', 'engineering'],
    intents: ['plan', 'diagnose'],
    oneLiner:
      'Design the interface so it works when the screen is divided between two to four players, with each viewport readable, each player\'s menus and prompts clearly theirs, and shared screens handled without one player blocking the others.',
    useWhen: [
      'in two-player mode the HUD text is unreadable',
      'player two cannot tell which prompt is for them',
      'opening the inventory pauses the game for everyone',
      'the HUD was designed for one full screen and we bolted on co-op',
      'subtitles cover both players\' views in local co-op',
    ],
    prompt:
      'Specify how this game\'s UI should work in split-screen for two, three and four players. For each HUD element decide whether it is per player inside the viewport, shared and placed across the split, or dropped in split mode; scale per-viewport text so it still meets minimum legibility at the smaller size rather than shrinking with the viewport. Give each player a consistent colour or icon used on their viewport border, prompts and cursor. Define which screens open inside a player\'s viewport without pausing, which take over the whole screen and pause everyone, and who can dismiss them. Decide how shared information is shown once, such as subtitles, timers and objectives. Cover controller assignment, a player joining or dropping mid-session, and vertical versus horizontal splits for two players. List which screens need redesign rather than scaling.',
    why:
      'Asking per element whether it is per player, shared or dropped forces the triage that bolted-on co-op skips. Pause and ownership rules address the friction players actually argue about on the sofa.',
    watchOut:
      'Some full-screen interfaces, such as large maps or skill trees, cannot fit a quarter screen; accept a pausing full-screen view for those rather than an unreadable miniature.',
    related: ['legibility-at-distance', 'screen-stack', 'anchors-and-aspect-ratios', 'ten-foot-ui', 'controller-focus-navigation'],
    tags: ['ui', 'multiplayer', 'co-op', 'hud', 'console'],
  },

  {
    id: 'vr-ui-placement',
    name: 'VR UI Placement',
    aka: ['VR comfort zones', 'wrist UI', 'world-locked UI', 'head-locked UI', 'XR interface placement'],
    origin: 'Virtual reality design guidance from headset makers and developers, built on human field of view and comfortable viewing distances',
    domains: ['games', 'design'],
    intents: ['plan', 'decide'],
    oneLiner:
      'Place interface in virtual reality at comfortable depths and angles, choosing for each element whether it is fixed to the world, the body, the hand or the head, because a flat overlay glued to the face causes strain and discomfort.',
    useWhen: [
      'players say the menu in our headset game makes their eyes hurt',
      'the health number is stuck to the face and feels wrong',
      'menus appear behind walls or inside objects',
      'players have to crane their neck to read the quest text',
      'we ported our flat HUD into the headset and it does not work',
    ],
    prompt:
      'Plan the placement of every UI element in this VR game. For each, choose a reference frame: world-locked (fixed in the scene), body-locked (follows the player\'s position and lazily follows heading), hand or wrist attached, or head-locked; reserve head-locked for very brief, minimal feedback because it causes strain and feels unnatural. Place readable panels at a comfortable distance, roughly arm\'s length or further, slightly below eye level and within a comfortable horizontal arc so reading does not need large head turns. Size text by angular size, not pixels. Handle depth conflicts so menus never clip into walls or sit behind geometry, and decide whether they render on top. Specify how menus are summoned and dismissed, and how they behave when the player turns or moves. Cover seated, standing and room-scale play and left-handed players for wrist UI.',
    why:
      'Choosing a reference frame per element is the core VR UI decision and the one flat-screen habits skip. Asking for angular size and depth conflicts turns vague comfort into measurable rules.',
    watchOut:
      'Comfortable ranges vary by headset optics and by person; treat guideline numbers as starting points and test with real players for strain and nausea.',
    related: ['diegetic-ui', 'world-space-ui-scaling', 'in-fiction-device-framing', 'game-accessibility-options'],
    tags: ['vr', 'xr', 'ui', 'comfort', 'spatial ui'],
  },

  {
    id: 'ten-foot-ui',
    name: 'Ten-Foot UI',
    aka: ['TV interface design', 'couch UI', 'living room UI', 'big screen mode'],
    origin: 'Interface design for televisions and media centres, named for the typical distance between sofa and screen',
    domains: ['games', 'design'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Design the whole interface for a viewer sitting across the room with a controller: large type, few choices per screen, simple directional navigation and clear focus, rather than a desk interface scaled up.',
    useWhen: [
      'our PC menus feel awful on the television',
      'there are too many small options on one screen for a gamepad',
      'players on the sofa cannot tell what is selected',
      'the console version feels like a port of the PC version',
      'we are bringing a desktop game to a TV and handheld',
    ],
    prompt:
      'Review this game\'s menus as if played on a television from a sofa with a controller, and produce a redesign plan. Check text size against viewing distance on a typical TV, and contrast on a living room screen that may have aggressive picture settings. Reduce choices per screen and group options so each screen has one clear purpose. Make every element reachable by directional navigation in a predictable grid, with a focus state visible from across the room, not a subtle hover tint. Replace interactions that assume a mouse, such as small checkboxes, drag sliders, right-click menus and hover tooltips, with controller-friendly equivalents. Map consistent buttons to confirm, back and contextual actions, and show the glyphs on screen. Respect safe areas for TVs that overscan. For each screen, list what to remove, merge or enlarge, and what stays the same as on PC.',
    why:
      'Treating TV play as a different context rather than a text-size issue catches navigation and density problems as well as legibility. Listing mouse assumptions to replace gives concrete fixes.',
    watchOut:
      'Over-simplifying for TV can frustrate PC players if both share one interface; many games keep separate layouts or density settings per input method.',
    related: ['legibility-at-distance', 'controller-focus-navigation', 'safe-area', 'input-method-hot-swapping', 'virtual-cursor'],
    tags: ['ui', 'console', 'tv', 'controller', 'menus'],
  },

  {
    id: 'virtual-joystick',
    name: 'Virtual Joystick',
    aka: ['on-screen joystick', 'virtual thumbstick', 'touch joystick', 'floating joystick'],
    origin: 'Mobile game control design, developed as touchscreen games tried to replicate analogue sticks',
    domains: ['games', 'design'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'An on-screen stick for touch devices whose behaviour, fixed or floating, dead zone, radius and recentring, decides whether movement feels precise or slippery without physical feedback.',
    useWhen: [
      'players keep losing the movement stick on the phone screen',
      'our touch movement feels slippery and imprecise',
      'thumbs drift off the control during long fights',
      'the movement circle covers the action in the bottom left',
      'mobile reviews say the controls are clunky',
    ],
    prompt:
      'Specify the on-screen stick for this mobile game. Choose fixed (always in one place, good for learnability), floating (appears where the thumb lands inside a zone, forgiving), or dynamic (follows the thumb when it drags past the edge), and justify it for this game\'s genre. Define the activation zone, the visual radius, the dead zone, the travel at which input reaches full magnitude, whether input is analogue or snapped to eight or four directions, and what happens when the thumb drifts outside the radius. Decide its visibility: full, faint, or shown only while touched, so it does not hide gameplay. Consider whether a stick is right at all versus tap-to-move, swipe or auto-move. Cover left-handed layouts, tablet sizes and simultaneous touches with action buttons. Give a playtest checklist to tune it.',
    why:
      'Naming fixed versus floating versus dynamic and the numeric parameters moves the conversation from feels bad to adjustable values. Asking whether a stick is right at all prevents copying console controls by default.',
    watchOut:
      'Touch sticks will never match physical precision; genres that need fine aiming often benefit more from aim assist or gyro aiming than from stick tuning.',
    related: ['touch-target-layout', 'fitts-law', 'game-accessibility-options', 'instant-feedback'],
    tags: ['mobile', 'touch', 'controls', 'input', 'ui'],
  },

  {
    id: 'touch-target-layout',
    name: 'Touch Target Layout',
    aka: ['thumb zones', 'mobile game HUD layout', 'touch button placement', 'mobile control layout'],
    origin: 'Mobile interface design research on thumb reach and touch target sizes, applied to games',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Place and size every tappable control in a mobile game around where thumbs naturally rest and reach in the way the device is held, keeping frequent actions in easy zones and dangerous ones away from accidents.',
    useWhen: [
      'players keep hitting the wrong ability button on phones',
      'the pause button is easy to tap by accident in a fight',
      'reaching the top corner means letting go of movement',
      'the buttons are fine on a tablet but cramped on small phones',
      'thumbs cover the important part of the screen',
    ],
    prompt:
      'Audit the touch layout of this mobile game for the way it is held, landscape two-thumb or portrait one-hand. Map the screen into easy, stretch and hard reach zones for that grip and place each control by frequency: the most frequent actions in the easiest zone, rare actions in stretch zones, and destructive or session-ending actions such as quit or spend away from frequent ones. Check each target\'s size and spacing against platform guidelines in physical size, not pixels, and enlarge hit areas beyond the visual where neighbours allow. Check that thumbs resting on controls do not hide enemies, prompts or text. Test on the smallest and largest supported devices and with notches. Offer a layout editor or presets and a left-handed mirror. List the five worst misplacements and their fixes.',
    why:
      'Placing controls by frequency and danger gives a ranking rule rather than a vague ergonomics check. Physical size and occlusion by thumbs are the two issues desktop-trained designers forget.',
    watchOut:
      'Reach maps vary with hand size and grip; validate with playtests across hand sizes rather than relying on a single heat zone diagram.',
    related: ['fitts-law', 'virtual-joystick', 'safe-area', 'hud-customisation', 'destructive-confirmation'],
    tags: ['mobile', 'touch', 'layout', 'hud', 'ergonomics'],
  },

  {
    id: 'virtual-cursor',
    name: 'Virtual Cursor',
    aka: ['gamepad cursor', 'controller-driven cursor', 'software cursor', 'free cursor on console'],
    origin: 'Console game interface practice, used for map screens, strategy games and ports of mouse-driven interfaces',
    domains: ['games', 'design'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'A pointer moved with a thumbstick in place of a mouse, which needs acceleration, friction, magnetism and snapping tuned so it does not feel like steering a shopping trolley.',
    useWhen: [
      'moving the pointer with the stick on console is painfully slow',
      'the pointer overshoots small buttons on the map',
      'our PC strategy game needs to work with a controller',
      'players hate the mouse-style menus on Steam Deck',
      'it is hard to select tiny items in the inventory grid with a gamepad',
    ],
    prompt:
      'Decide whether this game\'s controller interface should use a stick-driven pointer or directional focus navigation, screen by screen. Use a pointer only where targets are irregular or spatial, such as world maps, strategy views and painting; use focus navigation for lists, grids and menus. For each pointer screen, specify the speed curve with acceleration and a precision zone near the centre of the stick, friction that slows the pointer over interactive elements, magnetism or snapping toward the nearest target, and whether the right stick or a trigger offers a slow mode. Size targets for pointer use and show clearly what is under the cursor. Define how the pointer hides when the player switches to directional input and returns on stick movement. List screens where the pointer currently replaces navigation that should be focus based.',
    why:
      'Forcing the pointer versus focus decision per screen stops lazy ports. Naming friction, magnetism and precision zones gives the tuning vocabulary that separates usable cursors from frustrating ones.',
    watchOut:
      'Strong magnetism can trap the pointer or make precise placement impossible; tune it off for free placement tasks and test with players who were not on the team.',
    related: ['controller-focus-navigation', 'ten-foot-ui', 'fitts-law', 'input-method-hot-swapping'],
    tags: ['controller', 'console', 'input', 'ui', 'cursor'],
  },

  {
    id: 'ui-wireframing',
    name: 'UI Wireframing',
    aka: ['greybox UI', 'paper prototyping game menus', 'menu flow mock-ups', 'lo-fi UI prototype'],
    origin: 'Interaction design practice of low-fidelity wireframes and paper prototypes, applied to game menus and HUD',
    domains: ['games', 'design'],
    intents: ['plan', 'ideate'],
    oneLiner:
      'Sketch screens and flows in plain boxes and placeholder text before any art, then click or tap through them with real players, so structure and navigation get fixed while change is still cheap.',
    useWhen: [
      'we spent weeks on menu art and then redesigned the flow',
      'nobody can agree what the inventory screen should contain',
      'the UI artist is waiting on designers to decide the screens',
      'our menus look polished but players get lost in them',
      'we want to test the shop flow before building it',
    ],
    prompt:
      'Produce greybox wireframes and a flow for this part of the game\'s UI. First list the player\'s tasks on these screens in order of frequency. Draw each screen with grey boxes and real or realistic data, including the longest localised string and the most items a list will hold, not ideal sample content. Show every state: empty, loading, error, full, and with and without a controller. Map the flow between screens, including back and cancel, and count the presses for the three most common tasks. Then write a five-player test script: tasks to attempt without help, what to watch for, and what counts as failure. Keep visual style out entirely; flag any decision that depends on art. End with the open questions the test must answer before art starts.',
    why:
      'Requiring worst-case data, all states and press counts makes the wireframe test what breaks in production. Banning visual style keeps feedback on structure.',
    watchOut:
      'Greyboxes do not test feel, motion or readability over gameplay; a HUD in particular must be tested in context before it is signed off.',
    related: ['information-architecture', 'proof-of-concept-vs-prototype', 'menu-depth-flattening', 'menu-funnel-analytics'],
    tags: ['ui', 'prototyping', 'wireframes', 'ux research', 'menus'],
  },

  {
    id: 'menu-funnel-analytics',
    name: 'Menu Funnel Analytics',
    aka: ['UI telemetry', 'menu drop-off analysis', 'screen flow analytics', 'store conversion funnel'],
    origin: 'Product analytics funnel analysis applied to game menus and front-end flows',
    domains: ['games', 'design', 'data'],
    intents: ['diagnose', 'prioritize'],
    oneLiner:
      'Instrument the steps of menu flows, from boot to gameplay, store to purchase or setup to match, so you can see where players drop out, hesitate or back up, instead of guessing which screen is the problem.',
    useWhen: [
      'lots of players install the game but never reach the first match',
      'we do not know whether anyone uses the crafting screen',
      'players open the store and leave without buying',
      'we cannot tell where in the setup flow people quit',
      'designers argue about which menu is confusing',
    ],
    prompt:
      'Design analytics for this game\'s key menu flows. Pick three to five flows that matter, such as first boot to gameplay, matchmaking, store to purchase, or loadout to match start. For each, list the steps as events with consistent names and properties: screen opened, primary action taken, back or cancel pressed, time on screen, input device and whether it is a first visit. Define the funnel metrics: completion rate per step, median and slowest times, backtracks and loops between the same two screens. Say how to segment by platform, new versus returning players and region, and how to tell a deliberate exit from a crash or disconnect. Note privacy and consent requirements for each platform. Finish with the decisions each funnel should inform, and the qualitative follow-up, such as playtest sessions, to find out why a step loses players.',
    why:
      'Naming flows and steps up front avoids logging everything and learning nothing. Backtracks and time on screen reveal confusion that completion rates alone hide, and pairing with playtests answers the why.',
    watchOut:
      'Funnels show where, not why, and small samples mislead; a drop at one step can be caused by an earlier screen or by a technical fault rather than the design.',
    related: ['gameplay-telemetry', 'cohort-analysis', 'ftue', 'boot-to-gameplay', 'ui-wireframing'],
    tags: ['analytics', 'telemetry', 'ui', 'funnels', 'menus'],
  },

  {
    id: 'sdf-text-rendering',
    name: 'SDF Text Rendering',
    aka: ['signed distance field fonts', 'distance field text', 'MSDF fonts', 'TextMeshPro-style text'],
    origin: 'Real-time graphics technique for rendering crisp vector-like glyphs from small textures, popularised in game engines in the late 2000s and extended with multi-channel distance fields',
    domains: ['games', 'engineering', 'design'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Store each glyph as a distance-to-edge field rather than a bitmap, so text stays sharp at any size or zoom and outlines, glows and shadows can be drawn in the shader cheaply.',
    useWhen: [
      'text looks blurry when we scale it up',
      'we bake a separate font texture for every size',
      'damage numbers in world space look fuzzy up close',
      'outlined text costs us extra draw calls',
      'the sharp corners on our display font look rounded',
    ],
    prompt:
      'Review this game\'s text rendering and recommend where to use distance field fonts. Explain the trade: single-channel distance fields scale well and give cheap outlines and glows but round off sharp corners; multi-channel variants keep corners; bitmap fonts remain best for tiny pixel-perfect text and pixel-art styles. For each font and use (body text, headings, world-space labels, damage numbers), choose a method and specify atlas size, sampling point size and padding or spread, which limits how thick outlines and shadows can be. Cover the character set and how dynamic atlases handle languages with large character sets, such as Chinese, Japanese and Korean, and fallback fonts. Check for artefacts at small sizes and set a minimum size or hinting strategy. Finish with memory and draw cost before and after.',
    why:
      'Spelling out single versus multi-channel versus bitmap avoids the assumption that one technique fits all text. Linking spread to outline thickness and character sets to atlas strategy catches the usual shipping problems.',
    watchOut:
      'Distance fields can look soft at very small sizes and need care with hinting; large character sets make atlas management the real engineering cost.',
    related: ['game-typography', 'game-localisation', 'world-space-ui-scaling', 'ui-atlasing-and-batching'],
    tags: ['text', 'fonts', 'rendering', 'ui', 'shaders'],
  },

  {
    id: 'icon-language',
    name: 'Icon Language',
    aka: ['iconography system', 'consistent icons', 'icon set rules', 'symbol vocabulary'],
    origin: 'Graphic and interface design practice of designing icons as a system with shared grid, stroke and meaning, applied to games',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Design icons as one vocabulary where shape, colour and framing carry consistent meaning across the game, so players learn the rules once and can read new icons on sight.',
    useWhen: [
      'players cannot tell the fire buff from the fire damage icon',
      'every system invented its own icons and they clash',
      'the same symbol means two different things in different menus',
      'icons become unreadable blobs at small sizes',
      'new players keep hovering over icons to find out what they mean',
    ],
    prompt:
      'Audit and define the icon language for this game. Inventory every icon and group them by meaning. Set the grammar: which property carries which meaning, for example frame shape for category (buff, debuff, ability, item), colour for element or rarity, and a corner badge for modifiers; one property, one meaning, everywhere. Set construction rules: grid, stroke weight, level of detail, light direction and the smallest size each icon must read at. Flag collisions where one symbol means two things, or one meaning has several symbols. Check each icon in silhouette and in greyscale so meaning does not depend on colour alone. Mark which icons need text labels because no symbol is universal. Finish with a list of icons to redraw, merge or retire.',
    why:
      'Treating icons as a grammar, one property per meaning, produces learnable systems instead of a pile of pictures. Silhouette and greyscale checks catch legibility and colour-blind failures early.',
    watchOut:
      'Icons are not self-explanatory, and cultural readings differ; important or abstract actions still need labels or tooltips, especially on first encounter.',
    related: ['game-ui-style-guide', 'redundant-encoding', 'rarity-colour-coding', 'silhouette-detail', 'signifiers'],
    tags: ['icons', 'ui', 'visual design', 'consistency', 'readability'],
  },

  {
    id: 'ui-clutter-budget',
    name: 'UI Clutter Budget',
    aka: ['visual noise budget', 'HUD budget', 'screen real estate budget', 'information density limit'],
    origin: 'Game UI and HUD design practice, borrowing the idea of budgets from performance and memory planning',
    domains: ['games', 'design'],
    intents: ['prioritize', 'critique'],
    oneLiner:
      'Set an explicit limit on how much screen area and how many simultaneous elements and animations the interface may use in each context, so every new feature must earn its space or displace something.',
    useWhen: [
      'every feature team adds something to the HUD and nobody removes anything',
      'in big fights the screen is buried under numbers and icons',
      'players say they cannot see the game behind the interface',
      'new notifications keep stacking on top of each other',
      'screenshots of our game look messy',
    ],
    prompt:
      'Set a clutter budget for this game\'s interface. For each context, such as exploration, combat, boss fight, menus and cutscene, measure the current screen coverage of UI, the number of simultaneous elements, and how many are animating or flashing at once, using screenshots and captures from the busiest moments, not calm ones. Propose a budget for each, with the central play area kept mostly clear. Rank every element by how often the player acts on it and what happens if they miss it; the bottom of the list is what fades out, collapses, moves to a menu or is cut when the budget is exceeded. Define rules for peaks: what gets suppressed when many events fire at once, such as merging damage numbers or queueing notifications. Make the budget a review gate: any new element must say what it displaces.',
    why:
      'Measuring at peak moments and ranking by consequence of missing turns clutter from taste into a trade-off. Making new elements name what they displace stops the slow creep that causes clutter.',
    watchOut:
      'A low budget can hide information some players rely on; pair it with customisation and accessibility options rather than forcing a minimal HUD on everyone.',
    related: ['hud-information-hierarchy', 'dynamic-hud', 'visual-hierarchy', 'notification-queue', 'hud-customisation'],
    tags: ['hud', 'ui', 'clutter', 'prioritisation', 'readability'],
  },

  {
    id: 'skeuomorphic-game-ui',
    name: 'Skeuomorphic Game UI',
    aka: ['material UI', 'in-world material treatment', 'textured UI', 'parchment and leather UI'],
    origin: 'Skeuomorphism in interface design, imitating physical materials; long used in games for fantasy, historical and survival settings',
    domains: ['games', 'design'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Style the interface as physical materials from the world, such as parchment, brass, leather or stamped metal, to reinforce setting, while keeping the information as readable as a flat design.',
    useWhen: [
      'our flat menus feel out of place in a medieval game',
      'the textured parchment menus are hard to read',
      'the UI looks like a mobile app on top of a gritty world',
      'every panel is so ornate the actual information gets lost',
      'the art team wants the menus to feel handmade',
    ],
    prompt:
      'Review this game\'s UI material treatment and propose a design that supports the setting without hurting readability. For each screen type, choose the material and justify it from the world: what object would this information live on, and who made it. Keep texture and ornament on frames, headers and backgrounds, and keep content areas calm with consistent contrast behind text. Check that interactive states, such as focus, selected and disabled, remain clear when everything is textured; materials often hide them. Limit the number of materials so the system stays coherent. Test the treatment at small screen sizes, on TVs, and with high-contrast mode. Note the production cost: unique painted panels, slicing, localisation of text baked into art. Finish with which screens should lean in and which should stay plain.',
    why:
      'Asking what object the information would live on ties style to the world instead of decoration. Separating ornament on frames from calm content areas preserves readability, the usual casualty.',
    watchOut:
      'Heavy material treatments age quickly and slow iteration; text baked into textures blocks localisation and resizing.',
    related: ['diegetic-ui', 'in-fiction-device-framing', 'game-ui-style-guide', 'high-contrast-mode', 'text-scrims-and-backplates'],
    tags: ['ui', 'art direction', 'visual design', 'immersion', 'style'],
  },

  {
    id: 'holographic-ui',
    name: 'Holographic UI',
    aka: ['sci-fi hologram UI', 'hologram interface', 'futuristic HUD', 'scanline UI'],
    origin: 'Science fiction film and game interface design conventions, such as translucent projections, scanlines and glitches',
    domains: ['games', 'design'],
    intents: ['critique', 'decide'],
    oneLiner:
      'The sci-fi treatment of interfaces as translucent projected light, with glow, scanlines and flicker, which sells the setting but needs strict rules to stay legible against bright and busy scenes.',
    useWhen: [
      'our sci-fi HUD is unreadable over bright backgrounds',
      'the glowing translucent menus look cool in screenshots but nobody can read them',
      'the flicker effect on the UI gives some players headaches',
      'scanlines make the small text shimmer',
      'blue on blue panels disappear in the space levels',
    ],
    prompt:
      'Review this game\'s hologram-style UI and set rules that keep the look but guarantee legibility. Test every panel against the brightest, busiest and most similar-coloured backgrounds in the game. Specify a backing: a dark translucent scrim, a blur behind the panel or an outer glow, with a minimum contrast for text. Restrict scanlines, noise and chromatic fringing to frames and decorative elements, never over body text or numbers, and keep them out of small sizes where they shimmer. Limit flicker, glitch and pulse effects in frequency and amplitude, and provide an option to disable them for photosensitive players. Use more than hue to separate states, since monochrome palettes are common in this style. Define how the effect scales in world space versus screen space. List the screens that break these rules.',
    why:
      'Testing against the worst backgrounds and confining effects to frames preserves the look while protecting text. Explicitly limiting flicker connects style to photosensitivity risk.',
    watchOut:
      'Transparent UI will always compete with the scene behind it; some information, such as long text, is better shown on an opaque panel even in a hologram aesthetic.',
    related: ['text-scrims-and-backplates', 'photosensitivity-safety', 'meta-ui-screen-effects', 'redundant-encoding', 'diegetic-ui'],
    tags: ['ui', 'sci-fi', 'visual design', 'readability', 'effects'],
  },

  {
    id: 'fourth-wall-ui',
    name: 'Fourth-Wall UI',
    aka: ['meta-fictional UI', 'self-aware interface', 'UI that addresses the player', 'meta UI tricks'],
    origin: 'Theatre term for the imaginary wall between actors and audience; games have long used interfaces that acknowledge or subvert the player and the machine',
    domains: ['games', 'design'],
    intents: ['ideate', 'critique'],
    oneLiner:
      'Interface that knows it is an interface, such as fake crashes, menus that change because of the story, or a character who reads the save file, used deliberately to surprise or unsettle the player.',
    useWhen: [
      'we want the menu to change as the story goes wrong',
      'we want a moment that makes the player feel watched',
      'the writers want a character to talk to the player directly',
      'we are planning a fake crash or glitch as a scare',
      'the twist only works if it breaks the normal interface',
    ],
    prompt:
      'Help me design a meta-fictional interface moment for this game. Start from the story beat it serves and the feeling wanted: unease, humour, complicity or revelation. Propose several options at different levels of intensity, from subtle (a menu label changing, the title screen evolving) to strong (a fake crash, a character addressing the player\'s save data or settings). For each, check the risks: players believing the game or console is actually broken and quitting or refunding, conflict with platform rules about system messages and fake errors, accessibility (screen readers, players who need predictable menus), streaming and recording, and what happens on replay. Specify how the player is reassured afterwards and how the effect is skippable on later playthroughs. Recommend the one with the best payoff to risk.',
    why:
      'Anchoring the trick to a story beat and an emotion prevents gimmickry. Listing the specific risks, including platform rules and players thinking the game is broken, keeps the idea shippable.',
    watchOut:
      'Imitating system dialogues or crashes can fail certification or confuse players for real; land the effect once and do not let it block saving, settings or quitting.',
    related: ['diegetic-ui', 'platform-certification-ui', 'in-fiction-device-framing', 'ftue'],
    tags: ['ui', 'narrative', 'meta', 'immersion', 'game design'],
  },

  {
    id: 'in-fiction-device-framing',
    name: 'In-Fiction Device Framing',
    aka: ['menu as device', 'PDA menu', 'wrist computer UI', 'in-world menu framing', 'diegetic menus'],
    origin: 'Game interface tradition of presenting menus, maps and logs as devices the character owns, such as a PDA, journal or wrist computer',
    domains: ['games', 'design'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Present menus and screens as an object the character uses, such as a phone, journal or wrist device, so navigating the interface is also an act inside the fiction.',
    useWhen: [
      'the pause menu breaks the mood of the game',
      'we want the map to feel like something the character carries',
      'the inventory should feel like part of the survival fiction',
      'the menu does not match the era of the setting',
      'we want opening the menu not to pause the world',
    ],
    prompt:
      'Decide which of this game\'s screens should be framed as an in-world device and specify how. For each candidate, such as map, inventory, quests, codex and messages, name the device and why the character would have it, and decide whether opening it pauses the world (safe, standard) or keeps time running (tense, immersive). Define the transition into and out of the device, how long it takes, and how it can be skipped or sped up for frequent use. Keep the device\'s screen content as readable as a flat menu: fill the screen enough, avoid viewing angles that distort text, and provide a full-screen fallback. Keep system functions, such as settings, save, quit and accessibility, outside the fiction in a standard menu. Cover how the device behaves with controller navigation and in different aspect ratios.',
    why:
      'Separating world-time decisions and system functions from the framing settles the two issues that make device menus annoying: unwanted danger and buried settings.',
    watchOut:
      'Device menus slow down frequent tasks; animation that charms the first time grates on the hundredth. Always offer fast paths.',
    related: ['diegetic-ui', 'skeuomorphic-game-ui', 'pause-menu-design', 'vr-ui-placement', 'fourth-wall-ui'],
    tags: ['ui', 'immersion', 'menus', 'narrative', 'diegetic'],
  },

  {
    id: 'ui-layering-and-draw-order',
    name: 'UI Layering and Draw Order',
    aka: ['UI z-order', 'sorting layers', 'UI versus VFX ordering', 'render order for UI'],
    origin: 'Real-time rendering and game engine practice for ordering screen-space UI, world-space UI and effects',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Define a fixed order of layers for world, world-space UI, screen effects, HUD, menus and system popups, so each kind of element reliably draws above or below the others and post-processing hits only what it should.',
    useWhen: [
      'explosion particles draw over the HUD',
      'the bloom and blur make the menu text glow',
      'nameplates show through walls when they should not',
      'a tooltip appears behind the panel it belongs to',
      'the depth of field blurs the health bar',
    ],
    prompt:
      'Define the layering and draw order for this game\'s UI and effects. Write the stack from bottom to top: world, world-space UI such as nameplates and markers, world effects, screen effects such as damage vignettes, the HUD, full-screen menus, tooltips and popups, system dialogues, and the debug overlay. For each layer, state whether it is depth tested against the world, whether post-processing (bloom, depth of field, motion blur, colour grading, tone mapping) applies to it, and which camera or canvas renders it. Specify sorting within a layer, such as tooltips always above their parent. Decide how world-space UI handles occlusion: hidden, shown through walls with an outline, or always on top. List current bugs this ordering would fix and how to enforce it in the engine, such as named sorting layers rather than ad hoc order numbers.',
    why:
      'A written bottom-to-top stack, with depth and post-processing per layer, gives one source of truth for bugs that are otherwise fixed by bumping magic numbers.',
    watchOut:
      'Some effects should deliberately cross layers, such as a hit flash over the HUD; make those explicit exceptions rather than letting them erode the order.',
    related: ['ui-atlasing-and-batching', 'world-space-ui-scaling', 'order-independent-transparency', 'screen-stack', 'nameplates'],
    tags: ['ui', 'rendering', 'vfx', 'post-processing', 'architecture'],
  },

  {
    id: 'platform-certification-ui',
    name: 'Platform Certification UI Requirements',
    aka: ['TRC', 'XR requirements', 'Lotcheck', 'console cert UI', 'first-party certification'],
    origin: 'Console and storefront submission processes, where platform holders check games against their own technical requirements before release; the detailed lists are confidential to licensed developers',
    domains: ['games', 'design', 'engineering'],
    intents: ['plan', 'critique'],
    oneLiner:
      'The platform holder\'s rules for how a game\'s interface must handle system events, terminology, button glyphs, user accounts, saving and errors, which must be designed in early because failures block release.',
    useWhen: [
      'our console submission failed on menu issues',
      'we use the wrong name for the controller buttons on one platform',
      'unplugging the controller during gameplay does nothing',
      'we do not know what the game must do when the user signs out',
      'the save icon and save warnings were added at the last minute',
    ],
    prompt:
      'Build a certification-readiness checklist for this game\'s UI, organised by the categories that platform holders commonly check, and mark where I must confirm details in each platform\'s confidential documentation. Cover: correct platform terminology and button glyphs per platform and region, including swapped confirm and cancel buttons where applicable; controller disconnect and reconnect, and pausing when it happens; user sign-in, sign-out and account switching at any point; save indicators and what happens if the player quits mid-save; network loss and error messages in approved wording; system overlays, suspend and resume; parental controls, age ratings and purchase flows; safe area and text legibility; and accessibility features required by some platforms. For each item, say which screen handles it, how to test it, and whether it is common to all platforms or platform specific. Do not invent requirement numbers.',
    why:
      'Organising by common categories, while sending the model back to the confidential documents for specifics, produces a useful checklist without fabricated rules. Linking each item to a screen and a test makes it actionable.',
    watchOut:
      'Requirements change between console generations and updates, and the authoritative lists are only available to licensed developers; treat any generic checklist as a starting point, not a pass guarantee.',
    related: ['safe-area', 'input-method-hot-swapping', 'save-system-ux', 'connection-error-ux', 'legibility-at-distance'],
    tags: ['certification', 'console', 'ui', 'compliance', 'release'],
  },

  {
    id: 'game-typography',
    name: 'Game Typography',
    aka: ['game font choice', 'type in games', 'HUD fonts', 'typeface selection for games'],
    origin: 'Typography and graphic design applied to the constraints of games: distance, motion, busy backgrounds, many languages and many screen sizes',
    domains: ['games', 'design'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Choose and set type for a game so it fits the world yet stays readable at small sizes, at a distance, in motion and over gameplay, across every language the game ships in.',
    useWhen: [
      'our fantasy font looks great in the logo but is unreadable in menus',
      'the numbers in the HUD are hard to read in the middle of a fight',
      'the font does not have Cyrillic or Asian characters',
      'players complain the subtitles are too small and thin',
      'menu text looks different sizes on every screen',
    ],
    prompt:
      'Review the typefaces in this game and recommend a type system. Separate display type, used for titles and logos where character matters, from text type, used for menus, HUD, subtitles and tooltips, where legibility wins. For text type, check large x-height, open shapes, distinct characters (1, l, I and 0, O), tabular figures for changing numbers so they do not jitter, and enough weight to survive on busy backgrounds. Confirm language coverage for every shipping language, or pair fonts with matching fallbacks. Define a type scale with a minimum size per platform, line spacing and line length for long text, and whether text uses outlines or backplates. Check licensing for embedding in a game and for every platform. Show the worst current examples and the fix for each.',
    why:
      'Splitting display from text type resolves the most common mistake, using a characterful font for everything. Tabular figures, language coverage and licensing are expert details that otherwise surface late.',
    watchOut:
      'Legibility guidance has limits: what reads well depends on rendering, size and screen, so test the shortlist in the game on target hardware rather than in a design tool.',
    related: ['legibility-at-distance', 'sdf-text-rendering', 'game-localisation', 'game-ui-style-guide', 'text-scrims-and-backplates'],
    tags: ['typography', 'fonts', 'ui', 'readability', 'localisation'],
  },
]
