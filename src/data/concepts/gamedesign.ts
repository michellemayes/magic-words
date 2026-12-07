import type { Concept } from '../types'

export const gameDesign: Concept[] = [
  {
    id: 'core-loop',
    name: 'Core Loop',
    aka: ['gameplay loop', 'compulsion loop', 'moment-to-moment loop', 'inner loop'],
    origin: 'Game design practice, especially free-to-play and live-service design',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'The short cycle of actions a player repeats most often, such as act, get a result, use the result to act again, which carries most of the time spent in the game.',
    useWhen: [
      'the game has lots of features but nobody can say what you actually do minute to minute',
      'players try it once and do not come back for a second session',
      'every playtest stalls at the same point after the first few minutes',
      'the pitch is full of systems but the first ten minutes are boring',
      'we keep adding content and the moment-to-moment play still feels thin',
    ],
    prompt:
      'Describe the core loop of this game as a cycle of three to five verbs, where the output of the last step feeds the first, and give how long one turn of the cycle takes in seconds. Then test it: is each step fun on its own if you strip away rewards and progression, or is a step only there to get to the next one? Mark any step that is pure waiting or menu work. Check that the loop produces something the player wants to spend, and that spending it changes how the next turn plays, not just a number. If a turn takes longer than a minute or two, find the smaller loop inside it, because that is the one that has to feel good. Finally, list which existing features sit outside the loop and do not feed it.',
    variants: [
      {
        label: 'Apps and products',
        prompt:
          'Map the core loop of this product as the short cycle a returning user repeats: trigger, action, result, and what brings them back. Say how long one cycle takes, which step adds value on its own, and which step exists only to get to the next.',
      },
    ],
    why:
      'Asking whether each step is fun with rewards stripped out separates a loop that plays well from one held together by progression. Timing a turn in seconds forces the real loop into view instead of a feature list.',
    watchOut:
      'Loop diagrams look tidy on any game, including bad ones. A diagram is a hypothesis about where time goes, so check it against playtest recordings.',
    related: ['meta-loop', 'variable-reward', 'flow-state', 'flywheel-effect'],
    tags: ['game design', 'loops', 'retention', 'structure', 'gameplay'],
  },

  {
    id: 'meta-loop',
    name: 'Meta Loop',
    aka: ['outer loop', 'metagame progression', 'meta progression', 'session loop'],
    origin: 'Game design practice, particularly live-service and roguelite design',
    domains: ['games', 'product'],
    intents: ['structure', 'plan'],
    oneLiner:
      'The slower cycle that wraps around the core loop, such as upgrades, unlocks, base building or season goals, giving each session a purpose beyond the moment.',
    useWhen: [
      'each run is fun but there is no reason to start another one',
      'players finish a session and feel like nothing carried over',
      'the progression system feels bolted on top of the actual game',
      'unlocks exist but nobody notices or cares when they get one',
      'long-term players run out of goals after the first week',
    ],
    prompt:
      'Lay out the loops of this game by timescale: the moment-to-moment loop in seconds, the session loop in minutes, and the long loop across days or weeks. For each outer loop, name what it consumes from the loop inside it and what it gives back that changes how the inner loop plays. Flag any progression that only raises numbers without opening new choices, because players stop noticing those. Check that a player can name their next goal at the end of any session. Then check the reverse dependency: if the outer loop rewards are removed, does the inner loop still stand up, or has the meta progression become the only reason to play? Point out where it does, and say what to strengthen in the core instead.',
    why:
      'Organising by timescale and asking what each loop feeds back stops the meta from becoming a separate game. The reverse check catches the case where progression papers over a weak core.',
    watchOut:
      'A strong meta loop can carry a weak core for a while and then collapse when the rewards run out. Permanent power progression also makes balance harder over time.',
    related: ['core-loop', 'collections-completionism', 'intrinsic-extrinsic-motivation', 'mastery-curve'],
    tags: ['game design', 'loops', 'progression', 'retention', 'live service'],
  },

  {
    id: 'flow-state',
    name: 'Flow',
    aka: ['flow state', 'flow channel', 'in the zone', 'optimal experience'],
    origin: 'Psychologist Mihaly Csikszentmihalyi\'s research on optimal experience; applied to games through the idea of a flow channel between boredom and anxiety',
    domains: ['games', 'design'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'The state of full absorption that happens when challenge matches skill, goals are clear and feedback is immediate, so attention narrows and time seems to pass differently.',
    useWhen: [
      'players say it is fun in bursts and then tedious for long stretches',
      'testers keep getting pulled out by menus and loading in the middle of play',
      'some players are bored while others in the same build are stressed',
      'people lose track of what they are supposed to be doing',
      'the game never gets anyone properly absorbed',
    ],
    prompt:
      'Assess this game, level or task against the conditions for absorbed play. For each, point to where it holds and where it breaks: a clear goal at every moment, feedback within a second of each action, challenge that sits just above the player\'s current skill, and a sense of control. List every interruption that breaks concentration during play, such as unskippable cutscenes, inventory juggling, loading or modal pop-ups, and say which can move to natural pauses. Do not aim for the player to be absorbed all the time: identify where the design deliberately lets tension drop so players can rest, and whether those rests are placed between challenges rather than in the middle of them. Then say how the design handles players whose skill is well above or below the target.',
    why:
      'Listing the conditions separately turns a vague "make it engaging" into checks a designer can act on. Asking for deliberate rests stops the advice from becoming constant intensity, which tires players out.',
    watchOut:
      'Flow is a state the player reaches, not a feature you can add. Different players need different challenge levels, so one tuned curve will miss some of them.',
    related: ['difficulty-curve-pacing', 'mastery-curve', 'rubber-banding-difficulty', 'desirable-difficulties'],
    tags: ['game design', 'psychology', 'engagement', 'challenge', 'pacing'],
  },

  {
    id: 'emergent-gameplay',
    name: 'Emergent Gameplay',
    aka: ['emergence', 'emergent behaviour', 'unscripted play', 'player-discovered solutions'],
    origin: 'Game design, drawing on the idea of emergence from complex systems: simple rules interacting to produce behaviour nobody wrote directly',
    domains: ['games', 'design'],
    intents: ['ideate', 'structure'],
    oneLiner:
      'Situations and solutions that arise from simple rules interacting, rather than from content the designers scripted one case at a time.',
    useWhen: [
      'every puzzle has exactly one solution and players find it boring',
      'we keep writing special cases and the content never feels like enough',
      'players do the same thing every time because nothing else works',
      'the game is predictable after the first hour',
      'we want stories players tell each other, not just the ones we wrote',
    ],
    prompt:
      'Look at the rules in this game and find where unscripted outcomes could come from. List the objects and systems, and for each, the properties other systems can read or change, such as flammable, conductive, heavy, noisy or visible. Build a matrix of which systems affect which, and point out the empty cells where an interaction would be cheap to add and would create new options. Prefer a few rules that apply everywhere over many that apply in one place, and flag any special-case scripting that breaks a general rule, because players will notice the exception. Then name the unwanted outcomes the interactions could produce, such as soft-locks, trivial solutions or runaway chain reactions, and say how to contain them without removing the interaction.',
    why:
      'The interaction matrix makes the source of emergence concrete and shows where it is cheap to add. Flagging exceptions to general rules matters because a single inconsistency teaches players to stop experimenting.',
    watchOut:
      'Emergence makes testing harder and can break intended challenges. Budget time for players finding solutions that skip whole sections.',
    related: ['systemic-design', 'sandbox-toybox', 'player-expression', 'second-order-thinking'],
    tags: ['game design', 'systems', 'emergence', 'simulation', 'creativity'],
  },

  {
    id: 'systemic-design',
    name: 'Systemic Design',
    aka: ['systemic games', 'immersive sim design', 'simulation-driven design', 'rules over scripts'],
    origin: 'Game design, associated with immersive sims and simulation-heavy games',
    domains: ['games', 'engineering'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Building game behaviour from general rules that apply consistently to everything, so objects and characters respond to the world rather than to scripted triggers.',
    useWhen: [
      'fire burns this crate but not the identical one next to it',
      'enemies only react to the player and ignore everything else happening around them',
      'every new feature needs bespoke scripting to work in each level',
      'players try something logical and the game just does not respond',
      'designers spend most of their time patching one-off interactions',
    ],
    prompt:
      'Review this game\'s architecture for consistent rules. Inventory the stimuli the world produces, such as sound, light, damage, fire and movement, and the receivers that respond to them, including the player, AI, objects and the environment. For each pair, say whether the response is driven by a shared rule or a scripted exception. Propose the shared data that would make it general: tags or properties on objects, and a messaging or event model that lets any system notify any other without knowing about it. Make AI react to the same stimuli the player can create, so the player can use the world against them. Then estimate the cost honestly: what extra testing, debugging tools and performance budget the general version needs compared with the scripted one.',
    variants: [
      {
        label: 'Existing scripted game',
        prompt:
          'Find the three scripted interactions in this game that players most often try to repeat elsewhere and fail. For each, describe the general rule that would make it work everywhere, what data it needs, and what it would break.',
      },
    ],
    why:
      'Separating stimuli from receivers turns "make it systemic" into a buildable model. Asking for the testing and performance cost keeps the advice honest, since systemic games are expensive to debug.',
    watchOut:
      'Systemic designs are harder to direct. Story beats and set pieces may need to opt out of the rules, and each opt-out should be visible to the team.',
    related: ['emergent-gameplay', 'affordance', 'observer-pattern', 'ambient-life'],
    tags: ['game design', 'systems', 'architecture', 'ai', 'simulation'],
  },

  {
    id: 'affordance',
    name: 'Affordance',
    aka: ['perceived affordance', 'action possibility', 'what an object invites you to do'],
    origin: 'Coined by psychologist James J. Gibson in ecological psychology; brought into design by Don Norman in The Design of Everyday Things',
    domains: ['games', 'design'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'The actions an object or space actually makes possible for a particular person, which design should make obvious from how the thing looks and behaves.',
    useWhen: [
      'players walk past the ledge they are meant to climb',
      'people try to open doors that are just decoration',
      'testers keep trying an action the game does not support',
      'an object looks interactive but nothing happens when you use it',
      'players never discover a mechanic unless someone tells them',
    ],
    prompt:
      'Audit the interactive objects in this scene or interface for what they let the player do and what they appear to let the player do. Make two lists: real actions that are not apparent from the object\'s shape, size or behaviour, and apparent actions that do not work, such as a ladder that cannot be climbed or a door that never opens. Treat the second list as the more urgent one, because each false promise teaches players to stop trying things. For each item, propose a fix to the object itself, its geometry, scale, material or animation, before reaching for a prompt or highlight. Check the actions are consistent: if one crate can be broken, every crate that looks the same must break. Note any affordances that depend on the player\'s body or controller, such as reach or input device.',
    why:
      'Separating hidden actions from false promises makes the audit useful, and ranking false promises higher reflects how quickly they kill experimentation. Fixing the object before adding a prompt avoids covering the screen in markers.',
    watchOut:
      'People often use "affordance" when they mean the visual cue for it. If the issue is the cue, signifiers is the sharper term.',
    related: ['signifiers', 'discoverability-secrets', 'principle-of-least-astonishment', 'systemic-design'],
    tags: ['game design', 'interaction design', 'usability', 'level design', 'perception'],
  },

  {
    id: 'signifiers',
    name: 'Signifiers',
    aka: ['visual cues', 'interaction cues', 'yellow paint', 'climbable marking', 'hint colour'],
    origin: 'Don Norman, who introduced the term in later writing to separate the perceivable cue from the affordance itself',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Perceivable cues, such as a colour, a mark, a sound or a shape, that tell the player where an action is possible and what it will do.',
    useWhen: [
      'players cannot tell which walls they can climb',
      'people complain the yellow paint everywhere is patronising',
      'every interactable has a different kind of marker',
      'testers miss the one grab point that matters in the scene',
      'the hint colour is also used on things you cannot use',
    ],
    prompt:
      'Write a cue language for this game. List each class of action the player can take in the world, such as climb, break, grab, open and talk, and assign each one a single consistent cue: a colour, a material, a shape, a sound or a light. Reserve each cue for its action alone, and find every place in the current art where that cue appears on something non-interactive, because one false positive undoes the rule. Prefer cues that belong in the world, such as worn handholds, scuff marks or a light source, over abstract outlines, and use louder cues only where players get stuck in testing. Say how the cues work for colour-blind players and in low light. Then state when each cue is introduced so players learn it before they need it.',
    why:
      'Assigning one cue per action and banning it everywhere else is the rule teams miss, and it is why some markings work and others get ignored. Starting with in-world cues and escalating only on evidence avoids the patronising-paint problem.',
    watchOut:
      'Strong cues reduce exploration and can make spaces feel like an obstacle course. Some players want them gone, so consider an option to tone them down.',
    related: ['affordance', 'breadcrumbing', 'visual-hierarchy', 'accessibility-audit'],
    tags: ['game design', 'level design', 'visual language', 'usability', 'readability'],
  },

  {
    id: 'discoverability-secrets',
    name: 'Discoverability and Secrets',
    aka: ['hidden content', 'secret areas', 'easter eggs', 'optional discovery', 'hidden depth'],
    origin: 'Game and level design practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Deciding deliberately what every player should find, what attentive players should find, and what only the most curious will find, then placing clues to match.',
    useWhen: [
      'nobody found the hidden area we spent weeks on',
      'the secrets are so obvious they do not feel like secrets',
      'players complain they missed an important upgrade they did not know existed',
      'there is no reward for poking around off the main route',
      'people only find the extras by looking up a guide',
    ],
    prompt:
      'Sort the content in this level or game into three tiers: what every player must find, what an attentive player should find, and what only a determined explorer will find. Put each piece in a tier and check that nothing required for progress or for a fair difficulty curve sits in the top tier. For each optional secret, describe the clue that hints at it: a crack in the wall, a ledge just out of reach, a sound, an odd shape on the map. Make sure a clue exists, because secrets with no hint feel arbitrary once found. Check that the reward fits the effort and is something the player can show or use, not just a number. Then say what the game teaches early about how secrets look, so later ones reward attention rather than wall-humping.',
    why:
      'The tiering stops essential items from being hidden by accident, which is the most common complaint. Requiring a clue for every secret is the difference between a satisfying find and a random one.',
    watchOut:
      'Data on how many players find a secret is the only real test. Designers always overestimate how obvious their clues are.',
    related: ['affordance', 'collections-completionism', 'points-of-interest-density', 'information-scent'],
    tags: ['game design', 'level design', 'exploration', 'secrets', 'rewards'],
  },

  {
    id: 'variable-reward',
    name: 'Variable Reward',
    aka: ['variable-ratio reinforcement', 'random rewards', 'loot drops', 'reward schedule', 'intermittent reinforcement'],
    origin: 'Behavioural psychology, from B. F. Skinner\'s work on reinforcement schedules; adopted in game and product design',
    domains: ['games', 'product'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Rewards that arrive unpredictably in size or timing, which sustain repeated behaviour more strongly than fixed rewards, for good and for ill.',
    useWhen: [
      'opening the chest feels the same every time',
      'loot never surprises anyone',
      'players stop playing once they know exactly what they will get',
      'we need to know if our drop rates are fun or just grindy',
      'someone asked whether our reward system is manipulative',
    ],
    prompt:
      'Review the reward structure of this game. For each reward source, describe what varies (amount, rarity, kind, timing) and what is fixed, and say whether the player can predict roughly what is coming. Recommend keeping a guaranteed floor so no session ends empty-handed, and a pity timer or bad-luck protection that caps the worst-case wait, stated in attempts. Make the odds visible to players. Then run an ethics check: flag any place where random rewards are bought with real money, where the next reward is always just out of reach, or where stopping play feels like losing something. For each flagged item, say whether it serves the player\'s enjoyment or only the time and money they spend, and propose a less compulsive alternative.',
    why:
      'Asking for a floor and a capped worst case turns randomness into surprise rather than frustration. Building the ethics check into the prompt stops the model from optimising engagement without asking whether the player benefits.',
    watchOut:
      'This is the mechanism behind compulsion loops and gambling-like loot boxes. Paid random rewards are regulated or restricted in some countries, and designs that work by making stopping uncomfortable harm players even when they are legal.',
    related: ['core-loop', 'intrinsic-extrinsic-motivation', 'risk-vs-reward', 'goodharts-law'],
    tags: ['game design', 'rewards', 'psychology', 'ethics', 'monetisation'],
  },

  {
    id: 'intrinsic-extrinsic-motivation',
    name: 'Intrinsic vs Extrinsic Motivation',
    aka: ['self-determination theory', 'overjustification effect', 'autonomy competence relatedness', 'player motivation'],
    origin: 'Self-determination theory, developed by psychologists Edward Deci and Richard Ryan; applied to games through player motivation research',
    domains: ['games', 'research'],
    intents: ['diagnose', 'reframe'],
    oneLiner:
      'The difference between doing something because the activity is satisfying in itself and doing it for an outside reward, and how outside rewards can crowd out the inner reasons.',
    useWhen: [
      'players only do the activity while it gives experience points',
      'adding achievements made people enjoy the game less',
      'engagement drops the moment the event rewards end',
      'people grind the optimal route even though they say it is boring',
      'we are not sure whether players actually like the thing or just the prize',
    ],
    prompt:
      'Separate the reasons players have for each main activity in this game into intrinsic ones, such as curiosity, mastery, creativity and play with others, and extrinsic ones, such as points, unlocks, ranks and timed rewards. Use the three needs from self-determination theory to check the intrinsic side: autonomy (real choice over what to do), competence (a felt sense of getting better) and relatedness (connection to other people). Then look for places where an extrinsic reward pushes players toward the most efficient option over the most enjoyable one, because players will optimise the fun out of a game if the rewards tell them to. For each, suggest changing the reward to follow the enjoyable behaviour, making it informational rather than controlling, or removing it.',
    why:
      'Naming the three needs gives concrete checks instead of a vague call for intrinsic motivation. The point about players optimising the fun away is the non-obvious failure that rewards create, and the prompt asks for fixes to it directly.',
    watchOut:
      'Extrinsic rewards are not bad in themselves. They help players start something unfamiliar. The problem is rewards that replace the reason to play rather than introducing it.',
    related: ['variable-reward', 'meta-loop', 'player-agency', 'goodharts-law'],
    tags: ['game design', 'psychology', 'motivation', 'rewards', 'player research'],
  },

  {
    id: 'mastery-curve',
    name: 'Mastery Curve',
    aka: ['skill ceiling', 'skill floor', 'easy to learn hard to master', 'Bushnell\'s law', 'depth'],
    origin: 'Game design; the ideal of a game being easy to learn and hard to master is often attributed to Atari founder Nolan Bushnell',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'How a player\'s skill grows over time, from the first moment it clicks to the furthest point of expertise, and whether the game keeps rewarding improvement all the way along.',
    useWhen: [
      'experienced players say there is nothing left to get better at',
      'new players bounce before they understand what is going on',
      'the best players and average players get the same results',
      'everyone settles on one strategy and stops improving',
      'the game is either trivial or impenetrable depending on who you ask',
    ],
    prompt:
      'Map the skill progression of this game. Describe the skill floor, the minimum a new player needs to have fun, and list what stands between a first-time player and that point. Then describe the stages of expertise above it, and for each, the specific technique or knowledge that separates it from the stage below, and how the game rewards the step. Mark places where improvement stops paying off, such as a dominant strategy, a mechanic with no execution depth, or randomness that swamps skill. Distinguish depth, meaningful decisions that keep revealing themselves, from complexity, rules the player has to learn; recommend adding depth without adding rules where possible. Finally, say how a player can see that they are improving.',
    why:
      'Listing the techniques that separate each stage turns "add depth" into design work. The depth versus complexity distinction stops the model from proposing more systems when the real need is more interesting decisions within existing ones.',
    watchOut:
      'A high skill ceiling can widen the gap between new and expert players in matchmaking. Plan how they will be kept apart, or how the gap will be narrowed.',
    related: ['difficulty-curve-pacing', 'flow-state', 'deliberate-practice', 'player-expression'],
    tags: ['game design', 'skill', 'depth', 'progression', 'competitive'],
  },

  {
    id: 'difficulty-curve-pacing',
    name: 'Difficulty Curve and Pacing',
    aka: ['difficulty curve', 'pacing', 'intensity curve', 'tension and release', 'sawtooth difficulty'],
    origin: 'Game and level design practice, borrowing tension and release from film and music',
    domains: ['games', 'design'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'How challenge and intensity rise and fall across a level or the whole game, shaped so the player is pushed, given relief, and pushed further.',
    useWhen: [
      'players quit at the same level every time',
      'the middle of the game drags',
      'it is exhausting with no breathing room',
      'the final boss is easier than the level before it',
      'people say the game got hard out of nowhere',
    ],
    prompt:
      'Plot the intensity of this level or game over time. List each section in order with an estimated duration and a rating from one to ten for challenge, and separately for emotional intensity. Look for a sawtooth shape: each peak followed by a drop to a lower point that still sits above the previous low, so the trend rises while the player gets rest. Flag flat stretches, sudden jumps where more than one new demand arrives at once, and peaks that come too early. Check each new mechanic is introduced in a low-pressure moment before it is tested under pressure. Then compare the plot with quit points or death counts from playtest data if we have it, and say where they disagree, since the data wins.',
    variants: [
      {
        label: 'Talks, courses and documents',
        prompt:
          'Plot the intensity of this talk, course or document section by section: how demanding each part is and how much energy it carries. Find flat stretches and sudden jumps, and reorder or add breathing room so demand rises in steps with rest between them.',
      },
    ],
    why:
      'Rating challenge and emotion separately catches levels that are hard but dull or easy but tense. The rising sawtooth gives a target shape, and checking against quit data stops the plot from being wishful.',
    watchOut:
      'Designers who have played a level hundreds of times rate it too easy. Get the ratings from fresh testers where possible.',
    related: ['flow-state', 'mastery-curve', 'rubber-banding-difficulty', 'teach-by-doing'],
    tags: ['game design', 'level design', 'pacing', 'difficulty', 'balance'],
  },

  {
    id: 'rubber-banding-difficulty',
    name: 'Rubber-Banding (Difficulty)',
    aka: ['dynamic difficulty adjustment', 'DDA', 'catch-up mechanics', 'adaptive difficulty', 'comeback mechanics'],
    origin: 'Racing and arcade game design; dynamic difficulty adjustment is the broader term',
    domains: ['games', 'design'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Adjusting difficulty, or the gap between players, while the game runs, so whoever is behind catches up and whoever is ahead is held back.',
    useWhen: [
      'the AI cars magically catch up no matter how well you drive',
      'once someone takes the lead the match is decided',
      'struggling players get stuck and give up',
      'the AI feels like it is cheating',
      'whoever is losing has no way back into the game',
    ],
    prompt:
      'Design a catch-up system for this game. First say what it is for: keeping a match close, keeping a single player from getting stuck, or keeping a group together. List the adjustment levers available, such as AI speed or accuracy, item drops, enemy count, resource rates or hints, and for each, whether a player is likely to notice it. Prefer levers that help the trailing player over ones that punish the leader, and avoid adjustments that make a skilled player\'s good play feel wasted. Specify the signal that triggers adjustment, how fast it reacts and how strong it can get, with a cap. Then say whether to tell players about it, offer it as an option, or keep it hidden, and what happens when a player discovers a hidden system.',
    why:
      'Starting with the purpose decides which levers fit. Sorting levers by whether players notice them, and preferring help to punishment, addresses the "AI is cheating" complaint, which is the main way these systems fail.',
    watchOut:
      'Players who find hidden adjustment often feel their wins were not earned. Some players also lose deliberately to trigger help, so test for that exploit.',
    related: ['difficulty-curve-pacing', 'flow-state', 'risk-vs-reward', 'feedback-loop-effects'],
    tags: ['game design', 'difficulty', 'balance', 'ai', 'multiplayer'],
  },

  {
    id: 'risk-vs-reward',
    name: 'Risk vs Reward',
    aka: ['risk-reward tradeoff', 'push your luck', 'high risk high reward', 'gamble mechanics'],
    origin: 'Game design practice, related to expected value in decision theory',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Offering options where the bigger payoff demands accepting a bigger chance of loss, so the player\'s appetite for danger becomes a real decision.',
    useWhen: [
      'there is always one obviously correct option',
      'players never take the dangerous path because it is not worth it',
      'playing safe is always optimal so nobody tries anything',
      'the game has no tense moments where something is on the line',
      'the optional challenges give rewards nobody wants',
    ],
    prompt:
      'Find the decisions in this game where the player could choose between a safe option and a risky one, and add them where they are missing. For each, state the reward, the risk and the probability or skill check involved, and work out roughly whether the expected value favours risk, safety or neither. Aim for close calls that depend on the player\'s situation, such as current health, resources or how far from a checkpoint they are. Make the risk readable before the choice, so a loss feels like the player\'s decision rather than a hidden penalty. Check the cost of failure: losing a few seconds is not much risk, while losing a whole hour of progress makes most players stop taking risks at all. Then say how to vary the balance across the game so the same choice does not always have the same answer.',
    why:
      'Working out the rough expected value exposes choices that are not really choices. Tying the answer to the player\'s current situation and checking the cost of failure are what keep the decision alive across a whole game.',
    watchOut:
      'If the cost of failure is too high, players will exploit save systems or avoid risk altogether. If it is too low, nothing feels at stake.',
    related: ['meaningful-choice', 'variable-reward', 'expected-value', 'rubber-banding-difficulty'],
    tags: ['game design', 'decisions', 'balance', 'tension', 'rewards'],
  },

  {
    id: 'meaningful-choice',
    name: 'Meaningful Choice',
    aka: ['interesting decisions', 'a series of interesting decisions', 'dominant strategy', 'false choice'],
    origin: 'Game design; often linked to Sid Meier\'s description of a game as a series of interesting decisions',
    domains: ['games', 'design'],
    intents: ['critique', 'decide'],
    oneLiner:
      'A decision where every option is viable, the outcome is noticeable, and the right answer depends on the situation, so choosing actually says something.',
    useWhen: [
      'everyone picks the same build',
      'the dialogue options all lead to the same place',
      'the upgrade menu has one clear best choice every time',
      'players skip through choices without thinking',
      'branching paths feel cosmetic',
    ],
    prompt:
      'Audit the decisions in this game. For each one, check four things. Does every option have a situation where it is the best pick? Does the player know enough to choose with intent, without knowing the outcome for certain? Is the result visible soon enough that the player connects it to the choice? Does it close off some possibilities, since a choice with no cost is not one? Flag dominant options, cosmetic branches and choices where the information needed is hidden. For each, propose a fix: change the tradeoff, add situational value, surface the consequences, or remove the choice if it is not worth having. Also suggest where to cut choices, because many trivial decisions dilute the important ones.',
    variants: [
      {
        label: 'Narrative branching',
        prompt:
          'Review the narrative choices in this script. For each, say what the player believes they are choosing between, what actually changes, and when they find out. Flag choices where the outcome is identical, and suggest which ones should change something visible later.',
      },
    ],
    why:
      'The four checks break a vague goal into tests a reviewer can apply option by option. Suggesting cuts as well as fixes is the instruction people leave out, and it keeps the remaining choices weighty.',
    watchOut:
      'Not every moment needs a choice. Players like stretches with no decisions to make, and too many options can stall them.',
    related: ['risk-vs-reward', 'player-agency', 'hicks-law', 'opportunity-cost'],
    tags: ['game design', 'decisions', 'balance', 'narrative', 'choice'],
  },

  {
    id: 'player-agency',
    name: 'Player Agency',
    aka: ['agency', 'sense of control', 'player intention', 'ownership of outcomes'],
    origin: 'Game design and interactive narrative theory',
    domains: ['games', 'design'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'The player\'s sense that their intentions shape what happens, which needs both real influence and outcomes they can see were caused by them.',
    useWhen: [
      'players say they feel like they are just watching',
      'the story happens to the player rather than with them',
      'nothing the player does seems to matter',
      'the cutscenes make the character do things the player would never choose',
      'people feel railroaded',
    ],
    prompt:
      'Assess how much this game lets the player\'s intentions shape outcomes. Walk through a typical session and mark each moment as player-driven, where the player decides and sees the result; scripted, where the outcome is fixed whatever they do; or illusory, where it looks like a choice but is not. For each scripted or illusory moment, say whether it feels earned or whether it undercuts something the player chose earlier. Check the cutscenes and dialogue for moments where the character acts against what the player has been doing, which damages agency more than a lack of choice. Then suggest where to give control back, and where to keep scripting but make it clear in advance so the player does not feel tricked.',
    why:
      'The three-way marking shows where agency is actually lost, and the point about characters acting against the player picks out a common and easily missed cause. Allowing scripted moments that are signalled keeps the advice practical.',
    watchOut:
      'More branching is not the only way to give agency. Players also feel it through how they play, and full branching gets very expensive.',
    related: ['meaningful-choice', 'player-expression', 'intrinsic-extrinsic-motivation', 'environmental-storytelling'],
    tags: ['game design', 'narrative', 'agency', 'player experience', 'interactivity'],
  },

  {
    id: 'player-expression',
    name: 'Player Expression',
    aka: ['self-expression', 'playstyle', 'build variety', 'customisation', 'personal style'],
    origin: 'Game design practice',
    domains: ['games', 'design'],
    intents: ['ideate', 'structure'],
    oneLiner:
      'Room in the game for players to show who they are or how they like to play, through style, builds, routes, creations or appearance.',
    useWhen: [
      'everyone\'s character ends up looking the same',
      'there is only one way to play well',
      'players do not share clips or screenshots because there is nothing personal to show',
      'two players describing their games would describe the same thing',
      'the customisation options are there but nobody uses them',
    ],
    prompt:
      'Find the ways players can make this game their own. Sort them into appearance (how things look), playstyle (how they approach challenges), creation (what they build or make) and performance (how they show skill). For each, say whether other players can see it and whether it changes how the game plays. Expression nobody sees and that does nothing tends to go unused. Look for places where the balance quietly forces one playstyle, and propose ways for several to stay viable. Suggest at least one form of expression that other players encounter in normal play, such as visible gear, a signature move, a shared creation or a recorded run. Then check it fits the game\'s tone and does not undercut readability, such as in competitive play.',
    why:
      'The four categories widen the search beyond cosmetics. Checking whether expression is seen by others identifies which options will actually be used, and the readability check prevents customisation that hurts competitive play.',
    watchOut:
      'Expression can conflict with readability. In competitive games, silhouettes and team colours have to stay clear whatever the player chooses.',
    related: ['player-agency', 'sandbox-toybox', 'photo-mode', 'social-presence'],
    tags: ['game design', 'customisation', 'creativity', 'playstyle', 'community'],
  },

  {
    id: 'sandbox-toybox',
    name: 'Sandbox and Toybox',
    aka: ['sandbox game', 'toybox', 'software toy', 'open-ended play', 'toy before game'],
    origin: 'Game design; Will Wright described SimCity as a software toy rather than a game',
    domains: ['games', 'design'],
    intents: ['ideate', 'structure'],
    oneLiner:
      'A design that gives players tools and a space to play with, rather than goals to complete, so the fun comes from the toys first and objectives are optional or added later.',
    useWhen: [
      'players do not know what to do when we take the objectives away',
      'the mechanics are only fun when there is a quest marker',
      'people ask for a creative mode',
      'testers have the most fun messing about between missions',
      'we want players to make their own goals',
    ],
    prompt:
      'Test whether this game\'s mechanics are fun as toys. For each main tool or system, describe what a player would do with it in an empty space with no objective, and how long that stays interesting. A good toy responds to input in ways that invite another try, and gives different results for different input. Mark tools that only make sense in the context of a goal. Then design the space: what materials, objects or creatures make the toys more interesting, and what boundaries keep play focused. Finally, suggest light goals that grow out of what players already try, rather than tasks that pull them away from it, and say how the game shows players the possibilities without dictating them.',
    why:
      'The empty-space test checks whether a mechanic is fun on its own, which is the foundation of a sandbox. Asking for goals that grow out of player behaviour stops objectives from crowding out the play that makes the sandbox worth having.',
    watchOut:
      'Pure sandboxes leave some players lost. Most successful ones offer optional goals or a starting direction for people who want one.',
    related: ['emergent-gameplay', 'player-expression', 'systemic-design', 'core-loop'],
    tags: ['game design', 'sandbox', 'open world', 'creativity', 'toys'],
  },

  {
    id: 'environmental-storytelling',
    name: 'Environmental Storytelling',
    aka: ['world storytelling', 'storytelling through space', 'implied narrative', 'set dressing story', 'mise-en-scène'],
    origin: 'Theme park design; discussed for games by Imagineer Don Carson, who wrote about applying theme park lessons to game worlds',
    domains: ['games', 'writing'],
    intents: ['structure', 'ideate'],
    oneLiner:
      'Telling story through the arrangement of the space itself, such as objects, damage, layout and traces of past events, so players piece it together by looking.',
    useWhen: [
      'all the story comes from cutscenes and audio logs',
      'the rooms look nice but say nothing about who lived there',
      'players skip the lore text',
      'the world feels like a set built for the player',
      'we want players to discover the story rather than be told it',
    ],
    prompt:
      'Add story to this space through what players see. Pick the events that happened here before the player arrived, and for each, describe the physical traces it would leave: objects moved, damage, wear, signs of a hurried exit, things left behind. Arrange them so the cause comes into view before the effect, or so the effect provokes a question the next room answers. Put the strongest scene where the player\'s view naturally falls on entering, then reward closer looking with smaller details. Avoid writing the meaning on a note next to it. Then check every element against the world\'s logic: who put it there, and why is it still there? Remove anything only placed for the player.',
    why:
      'Ordering traces so cause and effect create a question is what turns props into a story. The "who put it there" check strips out staged scenes that make a world feel artificial.',
    watchOut:
      'Subtle storytelling is missed by many players. Make sure nothing essential to the main story relies only on it.',
    related: ['ambient-life', 'show-dont-tell', 'world-bible', 'weenie-landmarks'],
    tags: ['game design', 'narrative', 'level design', 'worldbuilding', 'environment art'],
  },

  {
    id: 'ambient-life',
    name: 'Ambient Life',
    aka: ['living world', 'background NPCs', 'ambient behaviour', 'world simulation', 'crowd life'],
    origin: 'Open-world and simulation game design',
    domains: ['games', 'design'],
    intents: ['ideate', 'structure'],
    oneLiner:
      'Background activity, such as people, animals, weather and machines going about their business, that makes the world feel like it continues without the player.',
    useWhen: [
      'the town looks beautiful but feels dead',
      'NPCs just stand there waiting for the player',
      'nothing moves unless the player is involved',
      'the world feels like a stage set',
      'crowds all do the same three animations',
    ],
    prompt:
      'Design background life for this area. List the characters, creatures and objects that would plausibly be here, and give each a small set of behaviours driven by needs or schedules rather than idle loops, such as working, eating, sheltering from rain or avoiding danger. Make some of them react to the player and to each other in small ways, like stepping aside, glancing over or fleeing a fight. Vary timing and animation so repetition is not obvious, and say how many distinct behaviours are needed before patterns become visible. Then set the budget: how many agents run at full detail near the player, how behaviour simplifies at distance, and what happens off-screen so returning players see consequences.',
    why:
      'Driving behaviour from needs and schedules, and having agents react to each other, produces life rather than decoration. Setting the level-of-detail budget keeps the idea buildable.',
    watchOut:
      'Ambient life is expensive in performance and in bugs. A few well-chosen reactive details often beat a large crowd of mindless walkers.',
    related: ['daily-rhythm-routines', 'environmental-storytelling', 'systemic-design', 'social-presence'],
    tags: ['game design', 'open world', 'npc', 'ai', 'atmosphere'],
  },

  {
    id: 'points-of-interest-density',
    name: 'Points of Interest Density',
    aka: ['POI density', 'content density', 'something to do around every corner', 'open world spacing'],
    origin: 'Open-world level design practice',
    domains: ['games', 'design'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'How closely spaced the things worth stopping for are in an open space, measured in travel time, so the world is neither empty nor cluttered.',
    useWhen: [
      'the map is huge and empty',
      'there is a question mark every twenty metres and it feels like a checklist',
      'travelling between places is boring',
      'players fast travel everywhere',
      'open areas feel either barren or crowded',
    ],
    prompt:
      'Measure the spacing of interesting things in this map in travel time, not distance, at the player\'s normal movement speed. List the points of interest, classify them as major, minor or ambient, and give the typical time between each class. Look for dead zones where nothing new comes into view for too long, and clusters so dense that nothing feels special. Check that something interesting is visible on the horizon from most places, so the player always has a next thing to head for. Vary the kinds of content so neighbouring points are not the same activity. Then say how density should change with movement speed, since a mount or vehicle needs wider spacing, and where emptiness is deliberate, for mood or contrast.',
    why:
      'Measuring in travel time links density to how it feels to play and accounts for faster movement. Requiring something visible on the horizon addresses why players fast travel everywhere.',
    watchOut:
      'Filling space with repeated activities makes the world feel like a list of chores. Variety matters more than count.',
    related: ['weenie-landmarks', 'discoverability-secrets', 'difficulty-curve-pacing', 'golden-path-level-design'],
    tags: ['game design', 'open world', 'level design', 'exploration', 'pacing'],
  },

  {
    id: 'weenie-landmarks',
    name: 'Weenie (Visual Landmark)',
    aka: ['weenie', 'landmarks', 'navigation magnet', 'visual anchor', 'wayfinding landmark'],
    origin: 'Walt Disney and Imagineering; a weenie is a tall visual landmark, such as the castle at the end of Main Street, that draws visitors through a park',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'A large, distinctive landmark visible from afar that pulls the player towards it and helps them keep their bearings without a map.',
    useWhen: [
      'players stare at the minimap the whole time',
      'nobody knows where to go when they enter a new area',
      'every part of the level looks the same',
      'testers get lost and turn back the way they came',
      'we want people to head somewhere without a quest marker',
    ],
    prompt:
      'Design landmarks for this map or level. Choose one dominant landmark per region that is visible from most of it, with a unique silhouette that reads at distance and in any lighting. Place it where you want players to go, and frame it at key moments, such as when they first enter the region or crest a hill, using gaps in terrain, buildings or foliage. Add smaller secondary landmarks so players can orient themselves within the region. Check each landmark tells players where they are as well as where to go, so it works for returning players too. Then walk the route and note where the main landmark is hidden; decide whether that is deliberate or a gap that needs a closer guide.',
    why:
      'Framing a landmark at key moments is what makes it pull, and the requirement for a unique silhouette at distance is often missed. Checking landmarks work for orientation as well as attraction gives them a second job.',
    watchOut:
      'Too many landmarks compete and none of them pull. Keep one dominant landmark per area and make the others clearly smaller.',
    related: ['breadcrumbing', 'golden-path-level-design', 'points-of-interest-density', 'visual-hierarchy', 'wayfinding'],
    tags: ['game design', 'level design', 'navigation', 'wayfinding', 'open world'],
  },

  {
    id: 'golden-path-level-design',
    name: 'Golden Path (Level Design)',
    aka: ['main path', 'intended route', 'critical route through a level', 'happy path through the level'],
    origin: 'Level design practice',
    domains: ['games', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'The route through a level that the designer intends most players to take, built and tested first, with optional branches hung off it.',
    useWhen: [
      'nobody can agree what the intended route through this level is',
      'testers wander into optional areas and think they are lost',
      'the level was built from the outside in and does not flow',
      'we cannot tell whether players are taking the route we planned',
      'side areas are more interesting than the main route',
    ],
    prompt:
      'Define the intended route through this level. Write it as a sequence of beats, each with the location, what the player does, what they learn or feel, and roughly how long it takes. Build and test this route before the optional spaces. Make the way forward distinguishable from optional branches through light, width, landmarks or movement, so players know when they have left it. Check each optional branch returns to the main route or makes its dead end obvious, and that branches reward the detour. Then compare the planned route with heatmaps or recordings of real players, mark where they leave it unintentionally, and say whether to fix the level or accept the new route.',
    why:
      'Writing beats with timing turns the route into a plan the team can build and test. Making the main route distinguishable from branches, and comparing it with real paths, are the steps that stop the level from feeling either lost or linear.',
    watchOut:
      'An over-signposted main route makes a level feel linear. Leave space for players to choose, especially in exploration games.',
    related: ['breadcrumbing', 'weenie-landmarks', 'difficulty-curve-pacing', 'user-journey-mapping'],
    tags: ['game design', 'level design', 'navigation', 'planning', 'playtesting'],
  },

  {
    id: 'breadcrumbing',
    name: 'Breadcrumbing',
    aka: ['breadcrumbs', 'leading lines', 'guiding the player', 'pickup trail', 'path guidance'],
    origin: 'Level design practice',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Leading the player step by step with a chain of small cues, such as pickups, light, sound or shapes in the environment, each visible from the last.',
    useWhen: [
      'players miss the exit even though it is right there',
      'testers do not notice the vent they need to crawl through',
      'people get stuck in a room and backtrack',
      'we do not want a quest marker but players need guidance',
      'players overshoot the turn into the side path',
    ],
    prompt:
      'Add guidance to this route so a player can follow it without a marker. Walk the route and at each decision point, note where the player\'s eye falls and what they would see next. Place a cue so the next one is visible from it, using a sequence like collectibles, light pools, contrasting colour, lines in the architecture, sound sources, or characters moving the right way. Use stronger cues at points where testers got stuck, and lighter ones elsewhere. Check what pulls attention the wrong way, such as a bright light on a dead end, and fix it. Then say how the cues fade out as the player learns the game\'s visual language, so later areas need fewer of them.',
    why:
      'Requiring each cue to be visible from the last is the core of a working trail. Looking for things that pull attention the wrong way finds the cause of many navigation problems that more cues would not fix.',
    watchOut:
      'Obvious trails remove the satisfaction of finding the way. Use the lightest touch that works in playtesting.',
    related: ['weenie-landmarks', 'signifiers', 'golden-path-level-design', 'information-scent', 'wayfinding', 'waypoint-markers'],
    tags: ['game design', 'level design', 'navigation', 'guidance', 'wayfinding'],
  },

  {
    id: 'ftue',
    name: 'First-Time User Experience (FTUE)',
    aka: ['FTUE', 'new player experience', 'NPE', 'game onboarding', 'tutorial flow', 'first session'],
    origin: 'Game and product design practice, especially mobile and live-service games',
    domains: ['games', 'product'],
    intents: ['plan', 'diagnose'],
    oneLiner:
      'Everything a new player meets in the first minutes and sessions, designed so they understand the game, feel competent and want to come back.',
    useWhen: [
      'most players drop off before the end of the tutorial',
      'the first ten minutes are all text boxes',
      'new players do not understand what the game is about after the first session',
      'people quit before reaching the fun part',
      'returning after a break leaves players lost',
    ],
    prompt:
      'Review the first session of this game minute by minute. For each minute, note what the player does, what they are taught and what they feel. Mark where they first do something enjoyable, and aim to bring that earlier, ideally within the first minute or two of control. Count every screen of text, every forced stop and every system introduced, and move anything not needed for the first session later. Check that the first session ends with a hook: a goal, an unresolved question or a new unlock that gives a reason to return. Look at the drop-off data by step if we have it and rank the steps by loss. Also plan for returning players: what they need reminding of after a long break, and how to offer it without forcing a full tutorial again.',
    why:
      'Locating the first enjoyable moment and counting text screens gives concrete targets. The returning-player check is often forgotten and addresses a second group of players who struggle with the start.',
    watchOut:
      'Optimising the first session for retention metrics alone can front-load rewards and hollow out the rest of the game. Watch later retention too.',
    related: ['teach-by-doing', 'progressive-disclosure-ui', 'empty-state-design', 'difficulty-curve-pacing', 'contextual-prompts'],
    tags: ['game design', 'onboarding', 'tutorial', 'retention', 'new players'],
  },

  {
    id: 'teach-by-doing',
    name: 'Teach by Doing',
    aka: ['learning by playing', 'tutorial through level design', 'World 1-1 method', 'invisible tutorial', 'safe practice space'],
    origin: 'Level design practice, often illustrated by the opening level of Super Mario Bros.',
    domains: ['games', 'learning'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Teaching a mechanic by building a situation where the player discovers it through action, safely, before it is tested under pressure.',
    useWhen: [
      'players skip the tutorial text and then do not know how to play',
      'the tutorial is a list of instructions that nobody remembers',
      'people forget mechanics they were told about an hour ago',
      'testers get killed by a mechanic the first time they see it',
      'the game explains things the player has not needed yet',
    ],
    prompt:
      'Redesign how this game teaches its mechanics so players learn by doing. For each mechanic, design a four-step sequence: introduce it in a safe space where failure costs nothing; let the player use it in a simple situation where it is the obvious answer; combine it with something they already know; then test it under pressure. Use level layout, enemy placement and object design to make the right action the natural one, and only add a prompt where testers still miss it. Make the first encounter forgiving: no instant death and a fast retry. Space mechanics so only one new idea arrives at a time. Then check that each mechanic is used again soon after it is learnt, since one use is not enough to retain it.',
    variants: [
      {
        label: 'Software onboarding',
        prompt:
          'Redesign this product\'s onboarding so users learn by doing a real task. For each feature, set up a safe first use with sample data, where mistakes are easily undone, then a real use. Cut any instruction that the interface could show by itself.',
      },
    ],
    why:
      'The four-step sequence gives a structure for building tutorial spaces, and the instruction to reuse each mechanic soon after it is taught addresses the forgetting problem that one-off tutorials create.',
    watchOut:
      'Some mechanics, especially abstract systems or controls with no visual hint, need explanation. Do not hide essential information for the sake of purity.',
    related: ['ftue', 'difficulty-curve-pacing', 'worked-example-fading', 'scaffolding-zpd'],
    tags: ['game design', 'tutorial', 'level design', 'learning', 'onboarding'],
  },

  {
    id: 'diegetic-ui',
    name: 'Diegetic UI',
    aka: ['in-world UI', 'diegetic interface', 'non-diegetic HUD', 'spatial UI', 'HUD-less design'],
    origin: 'Film theory term diegesis, meaning what exists within the story world, applied to game interfaces',
    domains: ['games', 'design'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Interface elements that exist inside the game world, such as a health bar on the character\'s suit or a map the character holds, rather than drawn on top of the screen.',
    useWhen: [
      'the HUD is cluttered and breaks immersion',
      'we want to remove the HUD but players need the information',
      'the interface does not feel like part of the world',
      'the health bar covers the action',
      'players miss vital information because they are watching the world, not the corners of the screen',
    ],
    prompt:
      'Classify each piece of information this game shows the player as one of four types: diegetic (exists in the world and the character can see it), spatial (placed in the 3D world but not part of the story), meta (screen effects tied to the character\'s state, such as blood at the edges) or non-diegetic (a standard overlay). For each, say how often the player needs it and how urgently. Move information into the world only when it stays readable at a glance in every situation, including combat, low light and fast movement; keep critical, fast-changing values on screen if moving them would slow the player down. For anything moved into the world, say how it stays legible, and add an option to bring back a standard HUD for players who need it.',
    why:
      'The four-way classification gives a vocabulary to sort options beyond in-world or overlay. Tying the move to readability in the hardest conditions stops immersion winning at the expense of usability.',
    watchOut:
      'Diegetic interfaces can be harder to read and less accessible. They work best in slower, atmospheric games and when the information is simple.',
    related: ['signifiers', 'visual-hierarchy', 'accessibility-audit', 'environmental-storytelling', 'contextual-prompts'],
    tags: ['game design', 'ui', 'hud', 'immersion', 'interface'],
  },

  {
    id: 'social-presence',
    name: 'Social Presence',
    aka: ['asynchronous multiplayer', 'ambient multiplayer', 'sense of others', 'shared world feeling', 'player messages'],
    origin: 'Communication research on the sense of being with others in mediated interaction; applied to online game design',
    domains: ['games', 'design'],
    intents: ['ideate', 'structure'],
    oneLiner:
      'The feeling that other real people share the world, created through traces, signals and light interaction even when players never talk directly.',
    useWhen: [
      'the online mode feels like playing alone with extra lag',
      'players do not notice that others are in the same world',
      'we want community without voice chat and its moderation problems',
      'the game feels lonely',
      'players want to help each other but have no way to',
    ],
    prompt:
      'Design ways for players to feel each other\'s presence in this game without depending on open chat. Consider traces left behind (messages, markers, structures, ghosts of past runs), live signals (seeing others at a distance, shared events), and light interaction (gestures, helping, trading, cooperative actions). For each, say how strongly it signals a real person and how it could be abused. Prefer limited, structured communication, such as preset phrases, emotes or symbols, which convey a lot while making harassment hard. Make helping easy and visible, and let players see when something they left helped someone. Then outline the moderation, reporting and privacy settings each feature needs, including how players can turn it off.',
    why:
      'Separating traces, signals and interaction widens the options well beyond chat. Asking for abuse risks and structured communication up front builds safety into the design rather than adding it later.',
    watchOut:
      'Any channel between players will be abused by someone. Assume it, design for it, and give players control over what they see.',
    related: ['ambient-life', 'player-expression', 'intrinsic-extrinsic-motivation', 'photo-mode'],
    tags: ['game design', 'multiplayer', 'community', 'social', 'online'],
  },

  {
    id: 'collections-completionism',
    name: 'Collections and Completionism',
    aka: ['collectibles', 'completion percentage', '100 percent completion', 'achievement hunting', 'compendium'],
    origin: 'Game design practice',
    domains: ['games', 'product'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Sets of things to gather and track, with visible progress towards completion, which give some players a strong reason to explore and keep playing.',
    useWhen: [
      'players finish the story and stop playing',
      'there is a lot to find but no way to see what is left',
      'the collectibles are just scattered tokens',
      'some players love hunting everything and others resent it',
      'we want to reward exploration without changing the main game',
    ],
    prompt:
      'Design or review the collections in this game. For each set, say what it is, how many items it holds, where they come from, and what having it means beyond a number: lore, a cosmetic, a gameplay change, or a record of something the player did. Make progress visible with silhouettes or gaps that hint at what is missing and where to look. Make each item a reason to visit a place or try an activity, rather than a token placed along existing routes. Check the last few items are not gated behind luck, very rare drops or a short-lived event, since that turns completion into frustration. Then check the main game never requires completion, and say how the game tells completionists it is okay to stop.',
    why:
      'Asking what each item means beyond a number separates satisfying collections from filler. The rule about the last few items is what keeps completion achievable rather than a grind.',
    watchOut:
      'Time-limited collectibles create fear of missing out, which some players experience as pressure rather than fun. Be cautious about combining collections with paid random rewards.',
    related: ['discoverability-secrets', 'meta-loop', 'variable-reward', 'replayability'],
    tags: ['game design', 'collectibles', 'progression', 'rewards', 'exploration'],
  },

  {
    id: 'daily-rhythm-routines',
    name: 'Daily Rhythm and Day-Night Routines',
    aka: ['day-night cycle', 'NPC schedules', 'real-time clock', 'time of day systems', 'daily routines'],
    origin: 'Game design; real-time clocks and character schedules appear in life simulations and role-playing games such as Animal Crossing and The Legend of Zelda: Majora\'s Mask',
    domains: ['games', 'design'],
    intents: ['structure', 'ideate'],
    oneLiner:
      'Cycles of time in the game, such as day and night, daily routines or real-world clocks, that change what happens and when, giving the world a rhythm.',
    useWhen: [
      'the world looks the same at every hour',
      'NPCs are always in the same spot no matter when you visit',
      'there is no reason to come back to a place later',
      'players want things to look forward to each session',
      'the time of day is just a lighting change',
    ],
    prompt:
      'Design time cycles for this game. Decide the length of a day in real minutes, or whether it follows the real clock, and justify the choice. List what changes across the cycle beyond lighting: which characters are where and what they are doing, which creatures, events, shops or dangers appear, and what becomes possible or impossible. Give each major character a simple schedule so players can learn and plan around it. Make sure no essential progress depends on a narrow window the player can miss repeatedly, and give a way to wait or skip time. If tied to the real clock, plan for players who can only play at certain hours, and avoid punishing missed days, since that turns a rhythm into an obligation.',
    why:
      'Asking for changes beyond lighting makes time matter to play. The checks on narrow windows and missed days stop a routine that should be inviting from becoming a chore.',
    watchOut:
      'Daily login rewards and streaks that punish missing a day exploit loss aversion. They can raise short-term numbers while making the game feel like an obligation.',
    related: ['ambient-life', 'meta-loop', 'points-of-interest-density', 'collections-completionism'],
    tags: ['game design', 'time', 'simulation', 'npc', 'world'],
  },

  {
    id: 'photo-mode',
    name: 'Photo Mode',
    aka: ['virtual photography', 'screenshot mode', 'free camera mode', 'capture mode'],
    origin: 'Game feature design; common in console and PC games with a strong visual identity',
    domains: ['games', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'A paused or slowed state where players control a free camera and image settings to compose and capture shots of the game.',
    useWhen: [
      'players keep asking for a way to hide the HUD for screenshots',
      'our screenshots on social media all look the same',
      'people are using debug cameras and mods to take pictures',
      'we want players to share the game\'s look',
      'the world is beautiful but nobody stops to look at it',
    ],
    prompt:
      'Specify a photo capture feature for this game. Cover the camera (free movement within a radius of the player, collision, field of view, focal length, roll), image controls (exposure, depth of field with focus distance, filters, vignette, grain), subject controls (hide HUD, hide the player or companions, poses and expressions) and the output (resolution, aspect ratios including vertical for phones, and direct sharing). Define the limits that protect the game: the camera radius so it cannot reveal unfinished areas or spoilers, which moments it is disabled in, and how it behaves in multiplayer when time cannot pause. Add accessibility support for the controls, and list the engineering risks, such as streaming in detail for distant views.',
    why:
      'Listing camera, image, subject and output controls produces a complete spec. The limits on radius and disabled moments are the details teams miss until players show them unfinished geometry and spoilers.',
    watchOut:
      'Free cameras expose every shortcut in the art: missing backfaces, low-detail distant models, and areas never meant to be seen. Budget time for clean-up.',
    related: ['player-expression', 'social-presence', 'diegetic-ui', 'replayability'],
    tags: ['game design', 'camera', 'feature design', 'community', 'sharing'],
  },

  {
    id: 'replayability',
    name: 'Replayability',
    aka: ['replay value', 'run variety', 'new game plus', 'procedural variety', 'longevity'],
    origin: 'Game design practice',
    domains: ['games', 'design'],
    intents: ['diagnose', 'ideate'],
    oneLiner:
      'Reasons for a player to play again after finishing, from variation in content and outcomes to new goals, harder modes or different ways to play.',
    useWhen: [
      'nobody plays a second time after finishing',
      'every run plays out the same way',
      'players say the game is fun but once was enough',
      'the procedural generation does not make runs feel different',
      'we want the game to last longer without making more levels',
    ],
    prompt:
      'Assess why someone would play this game again. Sort the sources into variation (randomised layouts, items or encounters), choice (builds, characters, branches, playstyles), mastery (scores, speedruns, harder modes) and social (playing with or against others). For each, say whether it changes the decisions a player makes or only the surface, since a random layout that plays the same is not real variety. Find the strongest source and suggest how to deepen it rather than adding thin versions of all four. Check that a second play starts quickly, with a way to skip what has already been seen. Then say how the game shows a player who has finished what is still left to try.',
    why:
      'Asking whether variation changes decisions rather than surface filters out the procedural content that looks different and plays the same. Deepening the strongest source avoids spreading effort over shallow features.',
    watchOut:
      'Not every game needs to be replayed. A short game that is played once and remembered can be better than a long one stretched for the sake of hours played.',
    related: ['emergent-gameplay', 'mastery-curve', 'meaningful-choice', 'collections-completionism'],
    tags: ['game design', 'replay value', 'procedural generation', 'longevity', 'variety'],
  },
]
