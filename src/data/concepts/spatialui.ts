import type { Concept } from '../types'

export const spatialUi: Concept[] = [
  {
    id: 'calm-technology',
    name: 'Calm Technology',
    aka: ['calm computing', 'calm design', 'technology that informs without demanding attention', 'periphery and centre'],
    origin: 'Mark Weiser and John Seely Brown, Xerox PARC, mid-1990s; later extended by Amber Case',
    domains: ['design', 'product'],
    intents: ['critique', 'reframe'],
    oneLiner:
      'Design technology to live mostly in the periphery of attention and move to the centre only when it genuinely needs the person.',
    useWhen: [
      'our device keeps demanding attention for things that do not matter',
      'people turn the notifications off within a week',
      'the smart home gadget feels needy and annoying',
      'everything lights up, beeps or buzzes at the same volume',
      'we want the product to feel quiet and trustworthy rather than busy',
    ],
    prompt:
      'Apply Calm Technology to this product. List every signal it emits (light, sound, vibration, notification, screen change) and for each one decide where it should live: in the periphery, where it can be ignored and picked up without effort, or at the centre, where it interrupts. Justify every centre-of-attention signal with what goes wrong if the person misses it for an hour. For peripheral signals, specify the encoding (a slow colour shift, a glow, a quiet tone, an object position) and how the person moves it to the centre when they want detail. Check the core principles: require the smallest possible amount of attention, inform and create calm, use the periphery, amplify the best of technology and of people, communicate without speaking where possible, work when it fails, and use the minimum technology needed. Flag any place the product talks when silence would do, and any failure state that is noisy rather than graceful. Finish with a redesigned signal inventory and the two changes that would most reduce how often it grabs attention.',
    why:
      'Forcing a periphery-or-centre decision per signal and a cost-of-missing justification turns a vibe ("make it calmer") into a concrete inventory that can be cut.',
    watchOut:
      'Calm can slide into invisible: safety-critical or time-sensitive events still need to interrupt, and some users rely on explicit alerts for accessibility reasons.',
    related: ['ambient-displays', 'zero-ui', 'alert-fatigue', 'interruption-timing', 'notification-queue'],
    tags: ['ubiquitous computing', 'attention', 'notifications', 'smart home', 'ambient'],
  },

  {
    id: 'ambient-displays',
    name: 'Ambient Displays',
    aka: ['peripheral display', 'ambient information display', 'ambient media', 'ambient orb'],
    origin: 'Hiroshi Ishii and colleagues at the MIT Media Lab (ambientROOM); Jennifer Mankoff and colleagues proposed heuristics for evaluating them',
    domains: ['design', 'product'],
    intents: ['ideate', 'critique'],
    oneLiner:
      'Show low-urgency, continuously changing information through light, motion, sound or objects in the environment so it can be absorbed at a glance without reading.',
    useWhen: [
      'people want to know the status without opening an app',
      'a dashboard on the wall nobody actually reads',
      'how do we show energy use or air quality in the home',
      'a status light that nobody understands',
      'we want awareness of something without constant alerts',
    ],
    prompt:
      'Design or critique this as an ambient display. First state exactly which piece of information it carries, how often it changes, and what decision a person makes from it; if there is no decision, question whether it should exist. Choose an encoding (colour, brightness, motion speed, position, sound texture, physical form) and write the mapping explicitly: which values map to which states, how many states a person can reliably tell apart from across a room, and how a change is noticed without being startling. Specify the transition rate so updates are perceived in the periphery rather than as alerts. Then evaluate it against the ambient display heuristics: useful and relevant information, peripherality, a match between design and the information, sufficient information without overload, consistent and intuitive mapping, easy transition to more in-depth information, visibility of state, and aesthetic fit with the space. Say how someone learns the mapping, what it looks like when the data source fails, and whether it is still legible to someone with colour vision deficiency.',
    why:
      'Naming the decision it supports and writing the value-to-state mapping exposes the commonest failure: a pretty light nobody can decode.',
    watchOut:
      'Ambient encodings have a learning cost and low precision; anything needing exact values or urgent action belongs on a focal display or an alert.',
    related: ['calm-technology', 'glanceable-interfaces', 'preattentive-attributes', 'redundant-encoding', 'sonification'],
    tags: ['peripheral', 'smart home', 'status', 'awareness', 'iot'],
  },

  {
    id: 'glanceable-interfaces',
    name: 'Glanceable Interfaces',
    aka: ['glanceability', 'at-a-glance design', 'watch complications', 'lock screen widgets'],
    origin: 'Smartwatch and mobile widget design practice, building on peripheral display research',
    domains: ['design', 'product'],
    intents: ['critique', 'prioritize'],
    oneLiner:
      'Design a surface so the one thing that matters can be read in a couple of seconds, with no interaction and no scrolling.',
    useWhen: [
      'the watch screen is a shrunk-down phone app',
      'users have to tap in to find out anything useful',
      'our widget has too much on it to read quickly',
      'designing a complication or lock screen card',
      'people check it while walking and cannot take it in',
    ],
    prompt:
      'Make this surface glanceable. Identify the single question a person is answering when they raise their wrist or look at the widget, and the one value or state that answers it. Rank every other element by whether it changes what they do next, and remove or demote anything that does not. Specify the hierarchy: the primary value at the largest size and highest contrast, at most one supporting line, and an icon or colour that encodes state redundantly. Check legibility at arm\'s length, in bright sunlight and in always-on dimmed mode, with the largest system text setting. Write how stale data is shown so a glance never presents an old number as current. Then list what moves to the tap-through view and what never belongs on the device at all. Give a before-and-after layout description and the number of seconds a person would need to extract the answer in each.',
    why:
      'Anchoring on one question per glance stops the default behaviour of porting a phone layout to a smaller screen, and the staleness rule catches a subtle trust-breaker.',
    watchOut:
      'Over-reducing can hide context people need to trust the number; test with real tasks, not just aesthetics.',
    related: ['ambient-displays', 'peripheral-glanceability', 'visual-hierarchy', 'five-second-test', 'calm-technology'],
    tags: ['wearables', 'smartwatch', 'widgets', 'mobile', 'legibility'],
  },

  {
    id: 'zero-ui',
    name: 'Zero UI',
    aka: ['screenless interface', 'invisible interface', 'no interface', 'the best interface is no interface'],
    origin: 'Term popularised by Andy Goodman at Fjord in the mid-2010s; related argument in Golden Krishna\'s The Best Interface Is No Interface',
    domains: ['design', 'product'],
    intents: ['reframe', 'ideate'],
    oneLiner:
      'Remove the screen from an interaction by relying on voice, sensors, context, automation or physical objects, so the task happens without a visible interface.',
    useWhen: [
      'we keep adding a screen to every device',
      'could this work without an app at all',
      'the setup flow is more effort than the task itself',
      'people forget to open the app so the feature goes unused',
      'designing for a product with no display',
    ],
    prompt:
      'Rethink this with a Zero UI lens. Describe the task as the person\'s goal, not as screens. For each step, ask whether it could be removed entirely by sensing context (location, time, presence, motion, device state), inferring intent from past behaviour, automating with a sensible default, or replacing with voice, a gesture or a physical control. For every screen you remove, specify what replaces three things the screen used to provide: feedback that the action happened, a way to see current state, and a way to undo or override. Identify where an invisible system would surprise or overstep, and where the person needs a fallback visual surface (a companion app, a status light, a summary). Cover privacy implications of the sensing you propose. End with a flow in which the common case needs no screen and the exceptions are handled explicitly.',
    why:
      'Requiring a replacement for feedback, state and undo for every removed screen stops "no UI" from turning into "no control", which is the usual failure.',
    watchOut:
      'Invisible interfaces are hard to discover, debug and trust, and sensing raises privacy concerns; many people prefer a visible control for anything consequential.',
    related: ['calm-technology', 'voice-user-interface', 'context-aware-interfaces', 'automation-surprise', 'tangible-user-interfaces'],
    tags: ['screenless', 'automation', 'voice', 'iot', 'reframe'],
  },

  {
    id: 'tangible-user-interfaces',
    name: 'Tangible User Interfaces',
    aka: ['TUI', 'tangible bits', 'tangible interaction', 'physical controls for digital information'],
    origin: 'Hiroshi Ishii and Brygg Ullmer, Tangible Bits, MIT Media Lab, 1997',
    domains: ['design', 'product', 'engineering'],
    intents: ['ideate', 'critique'],
    oneLiner:
      'Give digital information a physical form that people can grasp and manipulate, so the object is both the control and the display.',
    useWhen: [
      'everything is a touchscreen and it feels lifeless',
      'should this have a physical knob or button',
      'designing a device for children or older people',
      'people want to adjust it without looking',
      'collaborative tools where several people work around a table',
    ],
    prompt:
      'Design this as a tangible interface. Identify which digital state or parameter deserves a physical embodiment, and why touch, weight, position or resistance would help more than a screen. For each physical element, specify: what it represents, how manipulating it changes the digital state, how the digital state is reflected back (and whether the object can show it, for example a motorised slider, or whether it can drift out of sync), and what it feels like at limits and detents. Address the coupling problem: what happens when state changes from elsewhere (an app, another person, automation) and the physical object is now wrong. Consider eyes-free use, multi-person use, durability, cost and what is lost compared with a screen (undo, search, precision, remote access). Finish with a recommendation on which controls should be physical and which should stay digital.',
    why:
      'Focusing on the physical-digital coupling and what happens when state changes elsewhere surfaces the main engineering and UX risk that concept sketches skip.',
    watchOut:
      'Physical controls cost money, wear out and are hard to update after shipping; they suit a few high-frequency or high-feel parameters, not a whole feature set.',
    related: ['natural-mapping', 'direct-manipulation', 'embodied-interaction', 'affordance', 'haptic-patterns'],
    tags: ['physical', 'hardware', 'controls', 'industrial design', 'iot'],
  },

  {
    id: 'natural-user-interfaces',
    name: 'Natural User Interfaces',
    aka: ['NUI', 'natural interaction', 'intuitive input', 'post-WIMP interfaces'],
    origin: 'Popularised by Bill Buxton and Microsoft researchers, and Daniel Wigdor and Dennis Wixon\'s Brave NUI World; critiqued by Don Norman\'s essay that natural user interfaces are not natural',
    domains: ['design', 'research'],
    intents: ['critique', 'reframe'],
    oneLiner:
      'Build on skills people already have (touch, speech, gesture, gaze) while recognising that every such interface still has to be learned and needs clear feedback.',
    useWhen: [
      'we assumed gestures would be intuitive and nobody gets them',
      'people do not know what they can say to it',
      'the touch or motion input feels magical in demos and confusing in use',
      'moving from mouse and keyboard to touch, voice or hands',
      'stakeholders keep saying it should just feel intuitive',
    ],
    prompt:
      'Critique this as a natural user interface, taking Norman\'s warning seriously. For each input (touch, gesture, speech, gaze, body movement), state which existing human skill it borrows and where the borrowed skill breaks down: commands with no real-world equivalent, actions that are natural to perform but ambiguous to recognise, and actions that are easy to trigger by accident. Check for missing guidance: how does a first-time person discover what is possible, what feedback confirms the system understood, and how do they recover from a misrecognition? Separate the claims that depend on a mature recogniser from the ones that hold even with errors. Propose concrete fixes: visible signifiers, coaching overlays, constrained vocabularies, confirmation for destructive actions, and fallbacks to conventional controls. End with which interactions are genuinely easier this way and which should go back to buttons.',
    why:
      'Invoking the natural-is-not-natural critique stops a model from repeating marketing claims and makes it look for discoverability, recognition errors and accidental activation.',
    watchOut:
      'The term is fuzzy and used loosely in marketing; anchor any critique in specific tasks and measured error rates rather than the label.',
    related: ['gesture-vocabulary', 'affordance', 'signifiers', 'embodied-interaction', 'multimodal-interaction'],
    tags: ['touch', 'gesture', 'voice', 'discoverability', 'input'],
  },

  {
    id: 'embodied-interaction',
    name: 'Embodied Interaction',
    aka: ['embodiment in HCI', 'Where the Action Is', 'situated and social computing', 'phenomenology of interaction'],
    origin: 'Paul Dourish, Where the Action Is: The Foundations of Embodied Interaction, 2001',
    domains: ['design', 'research'],
    intents: ['reframe', 'explain'],
    oneLiner:
      'Treat interaction as something people do with their bodies, in physical and social settings, where meaning arises from use rather than from the interface alone.',
    useWhen: [
      'the product works in the lab but not in real homes or offices',
      'we designed for a person at a desk and they are moving around',
      'people use the device in ways we never planned for',
      'the social setting changes how people use it',
      'designing for shared spaces rather than one user',
    ],
    prompt:
      'Analyse this through embodied interaction. Describe the physical setting the product is used in, the posture and movement of the body, who else is present, and what they can see and hear. Identify where meaning is made in use: how people appropriate the device, coordinate with others around it, and signal to bystanders what they are doing. List the assumptions in the current design that only hold for a single, stationary, focused user, and show where they fail. Consider both tangible coupling (how actions on things map to effects) and social coupling (how use is visible and accountable to others). Propose design changes that let people adapt the system to their setting rather than forcing one way of use, and suggest a short contextual study (where to observe, what to watch for) to test your claims.',
    why:
      'Pointing the model at setting, body and bystanders breaks the default screen-centred analysis and surfaces failures that only appear in real environments.',
    watchOut:
      'It is a theoretical lens, not a checklist; without fieldwork its conclusions are informed guesses.',
    related: ['tangible-user-interfaces', 'proxemic-interaction', 'natural-user-interfaces', 'context-aware-interfaces', 'think-aloud-usability-test'],
    tags: ['hci theory', 'context', 'physical', 'social', 'fieldwork'],
  },

  {
    id: 'spatial-interface-design',
    name: 'Spatial Interface Design',
    aka: ['spatial computing UX', 'mixed reality interface design', 'XR app design', 'headset app UX', 'AR interface design'],
    origin: 'Mixed reality and headset platform design guidance and HCI research on 3D user interfaces',
    domains: ['design', 'product', 'engineering'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Design apps for headsets and AR glasses around depth, comfort, the person\'s real surroundings and body-based input rather than flat screens floating in space.',
    useWhen: [
      'we ported our tablet app to a headset and it feels wrong',
      'people get neck strain or tired arms using our app',
      'where should windows and panels go around the user',
      'designing a productivity app for a mixed reality headset',
      'text and buttons are hard to hit or read in the headset',
    ],
    prompt:
      'Review this headset or AR app using spatial interface design principles, for a general productivity or utility context. Cover: placement (content at a comfortable distance and slightly below eye level, a primary zone that needs no head turning, nothing pinned to the head unless it is brief), scale (angular size rather than pixels, so text and targets stay legible and hittable), depth (use it to separate layers and show focus, not for decoration; avoid conflicting depth cues), input (gaze, hand rays, direct touch, voice, controllers: which suits each task and how each gives hover and press feedback), ergonomics (arm fatigue for raised hands, seated versus standing, session length), and the real environment (lighting, furniture, other people, safe space). For each issue give the element, the problem, the person it affects and a fix. Finish with what should stay a familiar 2D window and what genuinely benefits from being spatial.',
    why:
      'Listing placement, angular scale, depth, input and ergonomics as separate axes stops the model from giving generic VR advice and makes it reason about the body.',
    watchOut:
      'Platform conventions differ and change quickly; check the current guidelines for the specific headset before committing to numbers.',
    related: ['vr-ui-placement', 'diegetic-ui', 'gaze-and-dwell-selection', 'spatial-anchoring', 'world-space-ui-scaling'],
    tags: ['ar', 'vr', 'mixed reality', 'headset', 'spatial computing'],
  },

  {
    id: 'reality-blending',
    name: 'Reality Blending',
    aka: ['reality-virtuality continuum', 'passthrough mixed reality', 'virtual and real mixing', 'immersion dial'],
    origin: 'Paul Milgram and Fumio Kishino\'s reality-virtuality continuum, 1994; current passthrough headset practice',
    domains: ['design', 'engineering'],
    intents: ['decide', 'plan'],
    oneLiner:
      'Decide deliberately how much of the real world a person sees versus virtual content, and how the two are lit, occluded and transitioned between.',
    useWhen: [
      'virtual objects look pasted on rather than in the room',
      'people feel cut off from their surroundings in the headset',
      'should this be fully immersive or show the room',
      'the transition into and out of the app is jarring',
      'virtual panels sit in front of real people and objects',
    ],
    prompt:
      'Plan the blend between real and virtual for this experience. Place each part of the experience on the reality-virtuality continuum and justify it by task and safety: what must the person keep seeing (people, obstacles, their hands, their keyboard), and what benefits from being replaced. For blended content, specify how it fits the room: lighting and shadows that match, occlusion by real objects and hands, scale against known references, and colour consistency against passthrough. Define the transitions: how immersion is dialled up and down, what brings the real world back automatically (someone approaching, the person standing up, a boundary), and how the person controls it. Flag passthrough limits that affect design: latency, distortion close up, low light, and colour shifts. End with a short table of states (mostly real, blended, mostly virtual) with what triggers each and what the person sees.',
    why:
      'Framing it as a continuum with explicit states and triggers turns a vague goal ("feel present but safe") into decisions engineers can implement.',
    watchOut:
      'Convincing blending depends heavily on hardware, scene understanding and lighting estimation; the design may need to degrade gracefully on weaker devices.',
    related: ['spatial-interface-design', 'spatial-anchoring', 'presence-and-plausibility', 'diegetic-ui', 'graceful-degradation'],
    tags: ['mixed reality', 'passthrough', 'ar', 'immersion', 'headset'],
  },

  {
    id: 'spatial-anchoring',
    name: 'Spatial Anchoring',
    aka: ['spatial anchors', 'AR anchors', 'persistent AR content', 'plane and image anchoring', 'world tracking'],
    origin: 'AR platform tracking and scene understanding practice',
    domains: ['design', 'engineering'],
    intents: ['plan', 'diagnose'],
    oneLiner:
      'Attach virtual content to real surfaces, objects or locations so it stays put, persists between sessions and recovers gracefully when tracking is lost.',
    useWhen: [
      'the AR content drifts or jumps around',
      'labels float in the wrong place after a while',
      'content does not reappear where we left it next time',
      'what happens when the camera loses track',
      'sharing the same virtual object between two devices',
    ],
    prompt:
      'Specify the anchoring strategy for this AR feature. For each piece of content, choose what it is attached to (a detected plane, a recognised image or object, a mesh point, a geo-location, the person\'s body, or the device) and justify the choice by how stable that reference is and how far the content sits from it, since error grows with distance from the anchor. Define persistence: what is saved, how it is relocalised on return, and what the person sees while relocalising. Define failure handling: what happens on tracking loss, low light, featureless surfaces or moved furniture, and how content fades, freezes or re-places itself rather than jumping. For shared experiences, describe how anchors are shared and how disagreement between devices is shown. Include the user-facing guidance (scan this area, point at a surface) and the diagnostics engineers should log to debug drift.',
    why:
      'Naming anchor type, distance from anchor, persistence and failure as separate decisions gets a model past "place the object on the table" to the parts that break in the field.',
    watchOut:
      'Tracking quality varies widely by device and environment; validate in real rooms, not only in the office where it was tuned.',
    related: ['spatial-interface-design', 'reality-blending', 'world-space-ui-scaling', 'diegetic-ui', 'connection-error-ux'],
    tags: ['ar', 'tracking', 'persistence', 'mixed reality', 'mobile ar'],
  },

  {
    id: 'proxemic-interaction',
    name: 'Proxemic Interaction',
    aka: ['proxemics in HCI', 'distance-aware interfaces', 'proximity-based interaction'],
    origin: 'Edward T. Hall\'s proxemics (1960s); applied to ubiquitous computing by Saul Greenberg, Nicolai Marquardt and colleagues',
    domains: ['design', 'product'],
    intents: ['ideate', 'plan'],
    oneLiner:
      'Let a device change what it shows and how it responds based on how near people are, which way they face, and who they are.',
    useWhen: [
      'the screen shows the same thing whether you are across the room or right in front of it',
      'the kiosk should react when someone approaches',
      'private information shows on a shared display',
      'designing a smart display, TV or signage',
      'multiple people stand around the device at once',
    ],
    prompt:
      'Design proxemic behaviour for this device. Define zones by distance and orientation (far and passing by, approaching and attending, near and interacting, and personal close range) and for each zone specify: what is displayed, at what size and density, what input is available, and what is hidden for privacy. Cover the five proxemic dimensions: distance, orientation, movement, identity and location, and say which the device can actually sense and how reliably. Handle transitions smoothly so content does not flicker as someone hovers at a boundary, and add hysteresis. Address multiple people: who gets control, what happens when a second person approaches, and how private content is protected from onlookers. Include how a person can tell the device is sensing them and how to opt out, and list misfires to test for (pets, people walking past, mirrors).',
    why:
      'Explicit zones with per-zone content, input and privacy rules, plus the hysteresis requirement, produce a buildable spec instead of a general "it reacts to you" idea.',
    watchOut:
      'Sensing people raises privacy and consent concerns, and over-eager reactions feel creepy; default to subtle responses.',
    related: ['context-aware-interfaces', 'embodied-interaction', 'calm-technology', 'legibility-at-distance', 'adaptive-vs-adaptable-ui'],
    tags: ['ubiquitous computing', 'sensing', 'smart display', 'privacy', 'context'],
  },

  {
    id: 'gaze-and-dwell-selection',
    name: 'Gaze and Dwell Selection',
    aka: ['Midas touch problem', 'eye-tracking selection', 'dwell-time selection', 'look and pinch', 'gaze input'],
    origin: 'Robert Jacob\'s work on eye-movement-based interaction, around 1990, which named the Midas touch problem',
    domains: ['design', 'engineering'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Use where people look as input while avoiding the Midas touch problem, where everything you look at gets activated.',
    useWhen: [
      'things activate just because I looked at them',
      'eye tracking selection is slow or tiring',
      'designing an eye-controlled interface for accessibility',
      'hover states flicker as the eyes move around',
      'how long should someone stare before it clicks',
    ],
    prompt:
      'Design or audit gaze input for this interface with the Midas touch problem in mind. Separate looking from committing: specify whether selection is confirmed by dwell, by a separate trigger (pinch, button, blink, voice), or by a gaze gesture, and justify the choice for this user group and task frequency. If dwell is used, make the dwell time adjustable, show progress so the person can look away to cancel, and prevent re-triggering. Set target sizes and spacing from eye-tracking accuracy rather than pixel size, and add snapping or magnification where precision matters. Make hover feedback subtle so it does not pull the eye and cause a loop. Handle tracking noise, calibration drift, glasses and drooping eyelids, and reading versus selecting (text should not become clickable just because it was read). Note privacy: gaze data reveals interest, so say what is processed on device and what is exposed to apps.',
    why:
      'Naming the Midas touch problem makes the model separate attention from intent first, which is the design decision everything else depends on.',
    watchOut:
      'Gaze accuracy and comfort vary a lot between people and devices; assistive-technology users may need very different settings from headset users.',
    related: ['spatial-interface-design', 'fitts-law', 'multimodal-interaction', 'accessibility-audit', 'intentional-friction'],
    tags: ['eye tracking', 'headset', 'accessibility', 'input', 'selection'],
  },

  {
    id: 'gesture-vocabulary',
    name: 'Gesture Vocabulary',
    aka: ['gesture set', 'gesture language', 'mid-air gestures', 'gesture elicitation'],
    origin: 'HCI research on gesture design, including Jacob Wobbrock and colleagues\' user-defined gesture studies, around 2009',
    domains: ['design', 'research'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Define a small, consistent, learnable set of gestures with clear meanings, so hand and touch input does not become an accidental, unmemorable grab bag.',
    useWhen: [
      'nobody remembers which swipe does what',
      'hand tracking keeps triggering commands by accident',
      'every feature team invents its own swipe or pinch',
      'how do we teach people the hand controls',
      'two motions are too similar and get confused',
    ],
    prompt:
      'Define the gesture vocabulary for this product. List every command that needs a gesture and every gesture currently in use, then build a mapping table: gesture, meaning, context where it is valid, feedback on recognition, and how to undo. Apply these tests: is each gesture physically distinct enough to be recognised reliably (and from what it might be confused with), does it map to a sensible metaphor, is the same gesture used for the same meaning everywhere, is it comfortable to repeat without fatigue, does it work for left-handed people and those with limited mobility, and can it be performed accidentally during normal movement? Keep the core set small and put rare commands behind menus or voice. Describe how gestures are discovered and taught (signifiers, coaching, cheat sheet) and how recognition confidence is shown. Recommend an elicitation study to check that the mappings match what people would guess.',
    why:
      'A mapping table with confusability, consistency, fatigue and accidental-trigger tests gives the model a structure that exposes collisions a feature-by-feature list hides.',
    watchOut:
      'Gestures elicited from users are not always the most recognisable or comfortable; balance guessability against recognition accuracy and ergonomics.',
    related: ['natural-user-interfaces', 'signifiers', 'multimodal-interaction', 'mode-errors', 'feedforward'],
    tags: ['gesture', 'hand tracking', 'touch', 'consistency', 'input'],
  },

  {
    id: 'multimodal-interaction',
    name: 'Multimodal Interaction',
    aka: ['multimodal interface', 'put that there', 'voice plus pointing', 'modality fusion'],
    origin: 'Richard Bolt\'s Put-That-There system at MIT, 1980; Sharon Oviatt\'s ten myths of multimodal interaction, 1999',
    domains: ['design', 'engineering', 'research'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Combine voice, touch, gaze, gesture and physical controls so each does what it is best at, and the system fuses them into one intent.',
    useWhen: [
      'voice works but saying where is awkward',
      'should this be voice, touch or both',
      'people want to switch between talking and tapping',
      'the car or headset has several input methods that fight each other',
      'designing input for people who cannot use one of the senses',
    ],
    prompt:
      'Design the multimodal input for this product. For each task, say which modality fits best and why: voice for naming and commands, pointing or gaze for location, touch for precise adjustment, physical controls for eyes-free repetition. Specify how modalities combine: complementary (say "move that" while pointing), redundant (either works), or sequential (start by voice, finish by touch), and define the fusion rules, including the time window in which a gesture and an utterance are treated as one command. Cover conflict resolution when inputs disagree, how the system shows what it understood, and how to correct one part without redoing everything. Address Oviatt\'s myths: people do not always use multiple modes, do not always combine them simultaneously, and speech is not always primary. Include accessibility: every task should be completable with at least two independent modalities.',
    why:
      'Asking for fusion rules, time windows and conflict handling pushes the model past "support voice and touch" into the integration problems that make multimodal systems fail.',
    watchOut:
      'Every added modality multiplies the test matrix and the chances of misrecognition; add one only when it clearly helps a real task.',
    related: ['voice-user-interface', 'gaze-and-dwell-selection', 'gesture-vocabulary', 'feedback-layering', 'accessibility-audit'],
    tags: ['input', 'voice', 'gesture', 'accessibility', 'automotive'],
  },

  {
    id: 'voice-user-interface',
    name: 'Voice User Interface',
    aka: ['VUI', 'voice interface design', 'voice assistant design', 'speech interface'],
    origin: 'Michael Cohen, James Giangola and Jennifer Balogh, Voice User Interface Design, 2004; Cathy Pearl, Designing Voice User Interfaces, 2016',
    domains: ['design', 'product'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Design spoken interactions around the limits of listening: no visible menu, short memory, recognition errors and the need for clear confirmation.',
    useWhen: [
      'the assistant keeps misunderstanding people',
      'users do not know what they can ask',
      'our voice prompts are long and people tune out',
      'designing a feature for a smart speaker or in-car assistant',
      'error handling just says sorry I did not get that',
    ],
    prompt:
      'Design or audit this voice interface. Write sample dialogues for the happy path and for at least three failure paths (no input, no match, partial match) before any flow diagram. Keep prompts short and put the most important information last where it is remembered; offer no more than a few options at a time. Design for discoverability without a screen: example phrasing, progressive help, and gentle hints after failure rather than repeating the same prompt. Choose confirmation by risk: implicit for low-stakes, explicit for anything costly or irreversible. Handle a wide range of phrasings for each intent and list the ones you expect. Define escalating error recovery that changes strategy rather than looping. Specify persona and tone consistently, and how the system handles interruptions, corrections ("no, I said Tuesday") and context carried between turns. Flag accessibility needs (speech differences, accents, hearing) and privacy around always-listening devices.',
    why:
      'Starting from sample dialogues and failure paths makes the model write for the ear and confront recognition errors, instead of designing a screen flow read aloud.',
    watchOut:
      'Voice is poor for browsing, comparing and private information in shared spaces; pair it with a screen when the task needs it.',
    related: ['conversational-turn-taking', 'multimodal-interaction', 'zero-ui', 'error-message-design', 'voice-profile'],
    tags: ['voice', 'conversation design', 'smart speaker', 'assistant', 'dialogue'],
  },

  {
    id: 'conversational-turn-taking',
    name: 'Conversational Turn-Taking',
    aka: ['turn-taking', 'barge-in', 'endpointing', 'floor management in dialogue'],
    origin: 'Harvey Sacks, Emanuel Schegloff and Gail Jefferson\'s conversation analysis of turn-taking, 1974; applied in voice interface design',
    domains: ['design', 'engineering'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Manage who speaks when in a voice exchange: detecting when the person has finished, allowing interruption, and handing the turn back clearly.',
    useWhen: [
      'the assistant cuts people off mid-sentence',
      'it waits awkwardly long before answering',
      'you cannot cut in once the voice assistant starts speaking',
      'people are not sure whether it is still listening',
      'the voice agent talks over the user on phone calls',
    ],
    prompt:
      'Audit and specify turn-taking for this voice system. Cover end-of-turn detection: how silence, intonation and incomplete grammar are used to decide the person has finished, and how this differs for long dictation versus short commands. Cover barge-in: when the person can interrupt, how quickly output stops, and how the system recovers what was being said. Cover the gap: acceptable response latency, and what fills it (a short acknowledgement, a sound) when processing takes longer. Cover signalling: how the system shows it is listening, thinking and speaking (light, sound, on-screen state), and how it hands the turn back. Address overlaps, backchannels ("mm-hm") that should not count as interruptions, and background speech. List the failure cases you expect (cutting off slow speakers, waiting forever on noisy lines) and the tuning or design change for each, noting the trade-off between responsiveness and cutting people off.',
    why:
      'Breaking turn-taking into endpointing, barge-in, gap and signalling gives the model concrete levers instead of vague advice to "sound more natural".',
    watchOut:
      'Turn-taking norms vary across cultures, ages and speech conditions; tune with diverse speakers, not just the team.',
    related: ['voice-user-interface', 'perceived-performance', 'doherty-threshold', 'multimodal-interaction', 'instant-feedback'],
    tags: ['voice', 'dialogue', 'latency', 'speech', 'conversation design'],
  },

  {
    id: 'driver-distraction-budget',
    name: 'Driver Distraction Budget',
    aka: ['glance time budget', 'eyes-off-road time', 'in-vehicle distraction', 'driver workload'],
    origin: 'Automotive human factors research and government and industry visual-manual distraction guidelines for in-vehicle systems',
    domains: ['design', 'product', 'research'],
    intents: ['critique', 'estimate'],
    oneLiner:
      'Treat a driver\'s attention as a strict budget of short glances and brief manual actions, and design in-car interfaces to fit within it.',
    useWhen: [
      'the infotainment screen needs too many taps while driving',
      'should this feature be locked out when the car is moving',
      'everything moved from buttons to the touchscreen',
      'drivers look down too long to adjust the climate',
      'reviewing a dashboard or car app for safety',
    ],
    prompt:
      'Review this in-vehicle interface against a driver distraction budget. Break each task into steps and estimate, for each step, the number of glances away from the road, the length of each glance, and whether a hand leaves the wheel. Flag any single glance or total task time that is long, and any task that cannot be paused and resumed safely. Distinguish visual, manual, auditory and cognitive demand, and do not assume voice is free: it still adds cognitive load. Recommend: which tasks to lock out or simplify while moving, which controls should be physical with tactile landmarks for eyes-free use, larger targets with fixed positions to build muscle memory, and information that belongs on a head-up or cluster display rather than the centre screen. Reference the relevant current guidelines and test methods for the target market rather than quoting thresholds from memory, and propose an occlusion or driving-simulator test to validate.',
    why:
      'Framing attention as a budget of glances and hands-off time makes the model count costs per step, which exposes tasks that look simple but need many long glances.',
    watchOut:
      'Estimates on paper are not a substitute for measured glance behaviour in a simulator or on road; regulations and thresholds differ by market and change over time.',
    related: ['heads-up-display', 'situation-awareness', 'multimodal-interaction', 'cognitive-load-types', 'locus-of-attention'],
    tags: ['automotive', 'safety', 'in-car', 'attention', 'human factors'],
  },

  {
    id: 'presence-and-plausibility',
    name: 'Presence and Plausibility',
    aka: ['place illusion', 'plausibility illusion', 'sense of presence', 'immersion versus presence'],
    origin: 'Mel Slater\'s distinction between place illusion and plausibility illusion in virtual reality, 2009',
    domains: ['design', 'research'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Separate feeling that you are in a place from believing that what happens there is really happening, and design for both in immersive experiences.',
    useWhen: [
      'the virtual training does not feel real enough to matter',
      'people feel like they are watching rather than being there',
      'the virtual meeting room feels hollow',
      'the simulation looks great but people do not react naturally',
      'one glitch and the whole experience falls apart',
    ],
    prompt:
      'Diagnose this immersive experience using Slater\'s distinction. For place illusion, check the sensorimotor contingencies: does the view, sound and touch respond correctly to head and body movement, are latency and tracking good enough, is the person\'s own body represented, and what breaks it (clipping, frame drops, lack of a body)? For plausibility illusion, check whether the environment responds to the person (others notice them, objects react, events are caused by their actions) and whether events are credible and consistent with expectations. List the breaks in presence you expect, ranked by how often they happen and how badly they undermine the purpose (training transfer, empathy, collaboration, therapy). Propose fixes for each and say how you would measure presence beyond a questionnaire, for example behavioural or physiological responses.',
    why:
      'The two-illusion split stops the model from equating presence with graphics fidelity and directs attention to responsiveness and credibility.',
    watchOut:
      'Presence is hard to measure and does not by itself mean the experience works; aim for the level of presence the purpose needs.',
    related: ['reality-blending', 'spatial-interface-design', 'input-to-photon-latency', 'diegetic-ui', 'social-presence'],
    tags: ['vr', 'immersion', 'simulation', 'training', 'research'],
  },

  {
    id: 'haptic-patterns',
    name: 'Haptic Patterns',
    aka: ['haptic language', 'vibration patterns', 'tactons', 'haptic design system', 'tactile vocabulary'],
    origin: 'Stephen Brewster and Lorna Brown\'s tactons research, early 2000s; mobile and wearable platform haptic guidelines',
    domains: ['design', 'product', 'engineering'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Build a small, consistent set of vibration patterns with distinct meanings, so touch feedback across a phone, watch or device is informative rather than random buzzing.',
    useWhen: [
      'every notification buzzes the same way',
      'the vibration feels cheap and rattly',
      'people cannot tell success from error by feel',
      'designers and engineers pick vibrations ad hoc',
      'the watch should tell me what happened without looking',
    ],
    prompt:
      'Create a haptic pattern library for this product. List every moment that currently vibrates or could, then group them into a small number of meanings (confirmation, warning, error, selection tick, incoming attention, progress) and design one pattern per meaning using the parameters available: intensity, sharpness, duration, rhythm and spatial location if there are several actuators. Make patterns distinguishable without looking, and keep subtle feedback (ticks, detents) clearly different from attention-grabbing alerts. Pair each haptic with its visual and sound counterpart and say when it should play alone. Specify rules: no haptic without a cause the person initiated or cares about, rate limits, respect for system settings and silent modes, and battery cost. Note hardware differences between actuators and how patterns degrade on weaker motors. Deliver a table of meaning, pattern description, trigger, and paired feedback.',
    why:
      'Treating haptics as a vocabulary of meanings rather than per-feature effects yields a consistent system and exposes overuse, which is the most common complaint.',
    watchOut:
      'Perception of vibration varies with how the device is held or worn and with the person; some people find haptics unpleasant and must be able to turn them off.',
    related: ['haptic-feedback', 'feedback-layering', 'microinteractions', 'sound-branding', 'tangible-user-interfaces'],
    tags: ['haptics', 'wearables', 'mobile', 'feedback', 'design system'],
  },

  {
    id: 'sonification',
    name: 'Sonification',
    aka: ['auditory display', 'data sonification', 'parameter mapping sonification', 'audification'],
    origin: 'The auditory display research community (ICAD), including Gregory Kramer; The Sonification Handbook edited by Thomas Hermann, Andy Hunt and John Neuhoff, 2011',
    domains: ['design', 'data', 'research'],
    intents: ['ideate', 'plan'],
    oneLiner:
      'Represent data or system state as non-speech sound, so people can monitor trends and changes with their ears while their eyes are busy or unavailable.',
    useWhen: [
      'operators cannot watch the screen all the time',
      'making a chart accessible to blind users',
      'we want to hear when something changes in a stream of data',
      'a monitoring room full of beeps nobody can tell apart',
      'could sound show the trend in this data',
    ],
    prompt:
      'Design a sonification for this data or system. State the listening task first: monitoring for change, spotting anomalies, comparing values, or following a trend. Choose the technique (parameter mapping, earcons for discrete events, auditory icons, model-based, or direct audification of a signal) and justify it. For parameter mapping, specify which data dimension maps to pitch, tempo, loudness, timbre or stereo position, the polarity (does higher pitch mean more?), the scaling, and why it is perceptually sensible. Provide a reference such as a baseline tone or tick so values can be judged, not just changes. Address masking by other sounds, listening fatigue over long periods, how to move from sound back to the exact value, and accessibility for people with hearing loss. Describe a quick test with listeners to check they can do the task.',
    why:
      'Starting from the listening task and making the model state mapping and polarity explicitly avoids the common outcome of pleasant but uninterpretable sound.',
    watchOut:
      'Sound is poor at precise values and can annoy people around the listener; it usually complements a visual display rather than replacing it.',
    related: ['ambient-displays', 'ui-sound-design', 'spatial-audio', 'accessibility-audit', 'alert-fatigue'],
    tags: ['audio', 'accessibility', 'data', 'monitoring', 'sound design'],
  },

  {
    id: 'sound-branding',
    name: 'Sound Branding',
    aka: ['sonic branding', 'sonic identity', 'audio logo', 'product sound language'],
    origin: 'Brand and product sound design practice',
    domains: ['design', 'product'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Create a coherent family of product sounds (start-up, alerts, confirmations) that share a recognisable character while each remains functional.',
    useWhen: [
      'our device sounds are a random mix from different suppliers',
      'the alert tones sound cheap or harsh',
      'people cannot tell our product sound from a phone notification',
      'designing the start-up chime and alerts for new hardware',
      'marketing wants an audio logo and the product team wants usable alerts',
    ],
    prompt:
      'Develop a sound identity for this product. Start with brand attributes and translate them into sonic qualities (timbre, tempo, key or mode, material feel, rhythm) and a small motif that can be varied. Then build the functional family: list every sound event, assign each a role (identity moment, confirmation, attention, warning, error, ambient state), and design them so the family feels related while each role stays unmistakable; urgency must come from function, not just from the brand. Check sounds against their environment: speaker quality, noise level, how often they play, and whether they clash with system or other device sounds. Define rules for loudness, duration, silence and repetition, and for accessibility (pair with visual and haptic cues, avoid relying on pitch alone). Deliver a sound map table and a short brief a sound designer could execute.',
    why:
      'Separating the identity motif from functional roles stops the model from making every sound a jingle and keeps warnings working as warnings.',
    watchOut:
      'Brand ambition can make sounds longer and more frequent than people tolerate; test in the real setting over days, not in a studio.',
    related: ['ui-sound-design', 'haptic-patterns', 'feedback-layering', 'calm-technology', 'voice-profile'],
    tags: ['sound design', 'branding', 'audio', 'hardware', 'identity'],
  },

  {
    id: 'see-through-display-legibility',
    name: 'See-Through Display Legibility',
    aka: ['AR text readability', 'optical see-through legibility', 'additive display contrast', 'text over the real world'],
    origin: 'AR human factors research, including Joseph Gabbard and J. Edward Swan\'s studies of text legibility on optical see-through displays',
    domains: ['design', 'engineering'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Keep text and symbols readable when they are drawn over a changing real-world background, especially on optical displays that can only add light.',
    useWhen: [
      'text on the AR glasses disappears against bright sky',
      'dark UI looks invisible on the smart glasses',
      'labels are readable indoors and unreadable outside',
      'the overlay clashes with whatever is behind it',
      'colours look washed out on the glasses',
    ],
    prompt:
      'Audit the legibility of this see-through display UI. First state the display type: optical see-through, which is additive and cannot show black or darken the world, or video passthrough, which can. For additive displays, remove reliance on dark colours and dark backgrounds, since black renders as transparent, and use brightness, weight and outlines for contrast instead. Evaluate against varied backgrounds: bright sky, snow, textured foliage, dark rooms and busy streets. Recommend techniques: placing text against stable or dimmer regions, billboard backing plates where the display supports them, heavier type weights and larger angular sizes, adaptive brightness and colour, outlines or drop shadows, and reducing text to short labels. Address colour shifts and how colour is used for meaning, and check readability for people with low vision. Specify a test matrix of backgrounds and lighting levels to validate.',
    why:
      'Forcing the model to name the display type first prevents the classic mistake of applying screen dark-mode advice to a display that cannot render black.',
    watchOut:
      'Hardware brightness and optics set hard limits; some content may not be legible in direct sunlight on any current optical display.',
    related: ['heads-up-display', 'spatial-interface-design', 'high-contrast-mode', 'legibility-at-distance', 'redundant-encoding'],
    tags: ['ar', 'smart glasses', 'legibility', 'contrast', 'typography'],
  },

  {
    id: 'heads-up-display',
    name: 'Heads-Up Display',
    aka: ['head-up display', 'windshield display', 'combiner display', 'conformal symbology'],
    origin: 'Military and civil aviation, later automotive and AR glasses; Christopher Wickens and colleagues on attention capture and cognitive tunnelling',
    domains: ['design', 'engineering', 'research'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Show essential information in the line of sight so people keep their eyes on the world, while guarding against clutter and attention capture.',
    useWhen: [
      'what should we project on the windscreen',
      'pilots or drivers stare at the overlay and miss what is outside',
      'the glasses show too much in the middle of the view',
      'the overlay distracts more than it helps',
      'should this information be on the dashboard or in front of the driver',
    ],
    prompt:
      'Design or review this head-up display. List candidate information and keep only what is needed often and quickly while looking outside; everything else stays on head-down displays. Distinguish conformal symbology, which is registered to the world (lane guidance, horizon lines), from non-conformal readouts, and check that conformal elements stay aligned under motion, latency and head movement. Specify optical distance so the eyes do not refocus between the display and the world, and placement that avoids blocking critical areas of the view. Review clutter and the risk of attention capture or cognitive tunnelling, where people fixate on the symbology and miss unexpected events in the world; propose decluttering modes and priority rules. Check legibility across lighting from night to direct sun. Finish with a prioritised content list and the events that should change what is shown.',
    why:
      'Naming conformal versus non-conformal symbology and the cognitive tunnelling risk pushes the model beyond "show speed on the windscreen" to the trade-offs aviation learned the hard way.',
    watchOut:
      'The right design depends heavily on optics, field of view and the vehicle; validate with simulator or flight-test data rather than mockups.',
    related: ['driver-distraction-budget', 'see-through-display-legibility', 'situation-awareness', 'dark-cockpit', 'dynamic-hud'],
    tags: ['aviation', 'automotive', 'ar', 'displays', 'human factors'],
  },

  {
    id: 'dark-cockpit',
    name: 'Dark Cockpit',
    aka: ['quiet dark cockpit', 'lights-out philosophy', 'annunciate by exception', 'quiet when normal'],
    origin: 'Civil flight deck design philosophy, notably at Airbus; also used in control rooms and process industries',
    domains: ['design', 'engineering'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Keep displays and indicators dark and quiet when everything is normal, so anything that lights up or sounds is by definition worth attention.',
    useWhen: [
      'the control panel is a wall of green lights',
      'nobody notices the one indicator that matters',
      'every status shows something even when nothing is wrong',
      'operators ignore the dashboard because it is always busy',
      'redesigning a monitoring or control room display',
    ],
    prompt:
      'Apply the dark cockpit philosophy to this interface. Inventory every indicator, light, badge, sound and status message, and classify each as normal state, advisory, caution or warning. Remove or dim indications that merely confirm normal operation, unless the person needs to verify state on demand, in which case make them available but quiet. For abnormal states, define a clear hierarchy: colour, position, sound and persistence for each level, and the rule for what is shown when several fire at once. Check that a dark indicator cannot be confused with a failed or unpowered one, and provide a lamp test or self-check. Make sure the person can still build situation awareness during normal operation, without relying on lights to confirm everything. Deliver the before and after indicator list and the alerting hierarchy.',
    why:
      'Classifying every indicator by state and stripping the normal ones makes the model act on signal-to-noise rather than adding yet another warning colour.',
    watchOut:
      'Dark is ambiguous if a failed indicator looks the same as a normal one, and some operators rely on positive confirmation; provide self-tests and state on demand.',
    related: ['alert-fatigue', 'calm-technology', 'situation-awareness', 'signal-detection-theory', 'heads-up-display'],
    tags: ['aviation', 'alerts', 'control room', 'monitoring', 'human factors'],
  },

  {
    id: 'ecological-interface-design',
    name: 'Ecological Interface Design',
    aka: ['EID', 'abstraction hierarchy', 'work domain analysis', 'skills rules knowledge framework'],
    origin: 'Kim Vicente and Jens Rasmussen, early 1990s, building on Rasmussen\'s abstraction hierarchy and skills-rules-knowledge framework',
    domains: ['design', 'engineering', 'research'],
    intents: ['structure', 'reframe'],
    oneLiner:
      'Design displays for complex systems that make the underlying constraints and relationships visible, so operators can handle situations nobody anticipated.',
    useWhen: [
      'the operators cope with routine cases but freeze in unusual ones',
      'the screen shows hundreds of numbers and none of the relationships',
      'our process control or energy dashboard is just a list of sensors',
      'we cannot write procedures for every possible failure',
      'designing for engineers monitoring a complex physical system',
    ],
    prompt:
      'Apply ecological interface design to this system. Start with a work domain analysis using the abstraction hierarchy: functional purpose, abstract function (mass, energy, information balances), generalised functions, physical functions, and physical form. Identify the key constraints and relationships that govern the system, independent of any particular task or procedure. Then design displays that make those constraints directly perceivable: show relationships and limits graphically so violations are visible, support skill-based behaviour through direct manipulation and perception, rule-based behaviour through consistent signs, and knowledge-based problem solving through a faithful representation of the domain. Compare with the current display and point out where operators must compute or remember relationships in their head. Highlight how the design supports novel, unanticipated faults. Deliver the abstraction hierarchy, a list of display elements, and the constraint each one reveals.',
    why:
      'Requiring the abstraction hierarchy first makes the model represent the domain rather than the current procedures, which is what makes EID robust to unforeseen events.',
    watchOut:
      'Work domain analysis takes real expertise and time, and the resulting displays need training; it pays off for complex, safety-critical systems, not simple apps.',
    related: ['situation-awareness', 'abstraction-laddering', 'direct-manipulation', 'mental-model', 'dark-cockpit'],
    tags: ['human factors', 'process control', 'complex systems', 'displays', 'safety'],
  },
]
