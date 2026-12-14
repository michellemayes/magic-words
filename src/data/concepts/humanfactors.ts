import type { Concept } from '../types'

export const humanFactors: Concept[] = [
  {
    id: 'situation-awareness',
    name: 'Situation Awareness',
    aka: ['Endsley model', 'SA levels', 'perception comprehension projection', 'operator awareness'],
    origin: 'Mica Endsley, human factors research on pilots and operators, 1990s',
    domains: ['design', 'data', 'product'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Design displays so operators can perceive what is happening, understand what it means, and project what will happen next.',
    useWhen: [
      'the dashboard shows every number but nobody knows if things are fine',
      'operators keep missing that a problem is building until it is too late',
      'people can read the screen but cannot tell what it means for them',
      'the control room relies on one expert who just knows',
      'our monitoring tells us what happened, never what is about to happen',
    ],
    prompt:
      'Audit this display for situation awareness using Endsley\'s three levels. Level 1, perception: list the elements the operator must notice and say whether each is visible, salient and current, or buried, stale or off screen. Level 2, comprehension: for each element, does the display say what it means against a goal or threshold, or does the operator have to do the arithmetic in their head? Level 3, projection: what does the operator need to anticipate in the next few minutes, and does anything show trend, rate of change or time to limit? Map each operator goal to the information requirements at all three levels, then mark gaps. Flag classic demons: attention tunnelling, data overload, misplaced salience, complexity creep, errant mental models and out-of-the-loop syndrome. Finish with the five changes that most raise level 2 and level 3 awareness, not just level 1.',
    why:
      'Naming three levels stops the model treating awareness as "show more data". Most dashboards stop at perception, and asking explicitly for comprehension and projection exposes that.',
    watchOut:
      'It assumes you know the operator\'s goals. Without a goal-directed task analysis the information requirements are guesses, and the audit inherits them.',
    related: ['dashboard-design', 'ecological-interface-design', 'dark-cockpit', 'automation-surprise', 'preattentive-attributes'],
    tags: ['human factors', 'monitoring', 'control room', 'dashboards', 'operators'],
  },

  {
    id: 'signal-detection-theory',
    name: 'Signal Detection Theory',
    aka: ['SDT', 'd prime', 'hit rate and false alarm rate', 'response criterion', 'sensitivity and bias'],
    origin: 'Tanner, Swets and Green, psychophysics and radar research, 1950s and 1960s',
    domains: ['data', 'design', 'research'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Separate how well a detector can tell signal from noise from where it sets the threshold, so you tune the right thing.',
    useWhen: [
      'we keep arguing about where to set the threshold',
      'lowering the cutoff catches more problems but buries us in false positives',
      'the reviewers miss real issues and we cannot tell if they need training or a nudge',
      'our classifier looks good overall but the trade-off feels wrong',
      'people say the alerts are both too noisy and missing things',
    ],
    prompt:
      'Analyse this as a signal detection problem. First lay out the four outcomes: hits, misses, false alarms and correct rejections, with what each one costs in this context and who pays. Then separate the two quantities that people conflate: sensitivity (how well signal and noise can be told apart at all, d prime or the area under the ROC curve) and criterion (where the yes or no line sits). Say which one the current complaint is really about. If the distributions overlap badly, moving the threshold only trades misses for false alarms, so recommend ways to raise sensitivity: better features, more context, combining cues. If sensitivity is fine, set the criterion from base rates and the cost ratio of a miss to a false alarm, and show the expected outcome counts at two or three candidate thresholds. Note how a low base rate makes even a good detector produce mostly false alarms.',
    why:
      'The sensitivity versus criterion split is the expert move. Without it, a model treats every detection complaint as threshold tuning, which cannot fix overlapping distributions.',
    watchOut:
      'The costs of misses and false alarms are value judgements, not outputs of the maths, and base rates often shift. Revisit the criterion when either changes.',
    related: ['alert-fatigue', 'anomaly-detection-alerting', 'human-in-the-loop-review', 'calibrated-uncertainty'],
    tags: ['thresholds', 'false positives', 'detection', 'roc', 'base rates'],
  },

  {
    id: 'automation-surprise',
    name: 'Automation Surprise',
    aka: ['mode awareness', 'what is it doing now', 'mode confusion', 'automation transparency'],
    origin: 'Sarter and Woods, cockpit automation research, 1990s; Bainbridge, Ironies of Automation, 1983',
    domains: ['design', 'product', 'meta'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Find the moments when an automated system does something its user did not expect, because its mode, intent or limits were hidden.',
    useWhen: [
      'users ask why did it do that after the system acts on its own',
      'the agent changed something and nobody noticed until later',
      'people do not know which settings the autopilot is following',
      'the tool silently switches behaviour depending on conditions',
      'when the automation gives up, the human is suddenly left holding a mess',
    ],
    prompt:
      'Audit this automated system for automation surprise. List every mode, state or autonomy level it can be in, and for each: what triggers entry and exit, whether the change is commanded by the user or by the system, and how the user is told. Mark uncommanded mode transitions and silent ones first, because those produce surprise. For each action the system takes on its own, ask: can the user see what it is about to do, why, and how to stop it? Check the hand-back: when the automation reaches its limits, does it warn early, explain the state it is leaving, and give the human time to re-engage, or does it drop control at the worst moment? Give a table of surprise risks with the scenario, the user\'s likely mistaken belief, the consequence, and a fix: announce the transition, show intent ahead of action, reduce modes, or make limits visible.',
    why:
      'Framing it as "the user\'s mistaken belief" forces the model to reason from the human\'s mental model rather than the system spec, which is where surprises actually live.',
    watchOut:
      'Announcing every transition causes its own noise. Prioritise uncommanded and safety-relevant transitions over cosmetic ones.',
    related: ['mode-errors', 'trust-calibration', 'situation-awareness', 'human-in-the-loop-review', 'act-or-advise-dial'],
    tags: ['automation', 'ai agents', 'modes', 'transparency', 'handover'],
  },

  {
    id: 'trust-calibration',
    name: 'Trust Calibration',
    aka: ['appropriate reliance', 'overtrust and undertrust', 'automation bias', 'calibrated reliance'],
    origin: 'Lee and See, Trust in Automation, 2004; Parasuraman and Riley on use, misuse and disuse',
    domains: ['design', 'product', 'meta'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Design so people rely on an automated or AI system exactly as much as its real reliability deserves, case by case.',
    useWhen: [
      'users accept the AI suggestions without checking them',
      'nobody uses the recommendation feature because it got one thing wrong once',
      'people rubber-stamp the model output in review',
      'how do we show users when the assistant might be wrong',
      'the tool is right most of the time but the wrong cases are costly',
    ],
    prompt:
      'Assess trust calibration for this system. Start from where the system is actually reliable and where it is not: by input type, data quality, edge case or task. Then describe how much users currently rely on it in each of those regions, and mark overtrust (misuse, automation bias, rubber-stamping) and undertrust (disuse, redoing the work by hand). For each mismatch, propose design levers: showing uncertainty or confidence in a form users can act on, explaining the basis for an output, making verification cheap (sources, diffs, previews), adding friction only where error cost is high, and giving users feedback on past accuracy. Distinguish calibrating trust in the system overall from calibrating it per output, since the second is usually what matters. End with how you would measure calibration: agreement rates split by whether the system was right or wrong.',
    why:
      'Asking for overtrust and undertrust separately prevents the default answer of "build more trust", which makes overreliance worse in the regions where the system fails.',
    watchOut:
      'Confidence scores are only useful if they are themselves calibrated. A poorly calibrated percentage misleads users more than no number at all.',
    related: ['automation-surprise', 'calibrated-uncertainty', 'human-in-the-loop-review', 'intentional-friction', 'evidence-not-claims'],
    tags: ['ai ux', 'trust', 'automation bias', 'reliance', 'uncertainty'],
  },

  {
    id: 'interruption-timing',
    name: 'Interruption Timing',
    aka: ['breakpoint notification', 'notification deferral', 'notification bundling', 'attention-aware notifications'],
    origin: 'HCI research on interruption cost, notably Iqbal and Bailey, and Mark, Gudith and Klocke',
    domains: ['design', 'product'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Deliver notifications at natural task breakpoints, defer or bundle the rest, so interruptions cost less attention.',
    useWhen: [
      'our notifications arrive in the middle of whatever people are doing',
      'users turn off all notifications because there are too many',
      'people lose their place every time a message pops up',
      'we need to tell users something but not derail them',
      'everything we send is marked urgent',
    ],
    prompt:
      'Design an interruption timing policy for these notifications. First classify each type by urgency (must act now, should act today, informational) and by the cost of delay. Then identify the natural breakpoints in the user\'s tasks: finishing a step, saving, switching apps, closing a dialog, idle time. Specify which notifications interrupt immediately, which wait for the next coarse breakpoint, which are bundled into a digest at a set time, and which are only pulled when the user looks. For each immediate interruption, justify why waiting until a breakpoint is unacceptable. Add resumption support: how the user gets back to exactly where they were after being interrupted. Include user controls for quiet periods, and a rule for escalating a deferred item if it becomes urgent. Finish with what you would measure: dismissal rates, response latency and opt-out rates per notification type.',
    why:
      'Breakpoints, deferral and bundling give the model three concrete delivery options instead of the binary send or do not send, and the resumption step is often forgotten.',
    watchOut:
      'Detecting breakpoints automatically is imprecise. Start with coarse, reliable signals such as task completion rather than inferred mental state.',
    related: ['alert-fatigue', 'interrupt-management', 'calm-technology', 'zeigarnik-effect', 'locus-of-attention'],
    tags: ['notifications', 'attention', 'interruptions', 'focus', 'messaging'],
  },

  {
    id: 'jakobs-law',
    name: 'Jakob\'s Law',
    aka: ['users spend most time on other sites', 'convention over novelty', 'familiar patterns', 'design conventions'],
    origin: 'Jakob Nielsen, Nielsen Norman Group',
    domains: ['design', 'product'],
    intents: ['critique', 'decide'],
    oneLiner:
      'Users spend most of their time in other products, so they expect yours to work the way those already do.',
    useWhen: [
      'we invented our own way of doing navigation and people are confused',
      'the redesign is original but users hate it',
      'should we follow the standard pattern or do something different',
      'people keep looking for the settings in the wrong place',
      'our checkout works differently from every other shop',
    ],
    prompt:
      'Review this design against established conventions. List every interaction and layout pattern it uses: navigation, search, account menu, forms, checkout, tables, keyboard shortcuts, icons. For each, name the convention users will bring from the products they use most, and mark where this design departs from it. For every departure, ask what the novelty buys: is it a measurable improvement for this task, or just different? Recommend reverting departures that only add learning cost, and keep the ones that earn their place, with a note on how to teach them (affordance, onboarding hint, gradual migration). Be specific about which reference products the target users actually use, because conventions differ between, say, consumer apps and enterprise software. If a convention is genuinely poor, suggest migrating users gradually rather than breaking it outright.',
    why:
      'Asking what each departure buys turns a vague "follow conventions" into a cost-benefit check, so the model neither defends every novelty nor flattens genuine improvements.',
    watchOut:
      'Conventions vary by audience and platform. Following web conventions in a desktop power tool, or consumer conventions in a specialist domain, can be its own mistake.',
    related: ['heuristic-evaluation', 'interface-metaphor', 'gulfs-of-execution-and-evaluation', 'spatial-memory', 'think-aloud-usability-test'],
    tags: ['conventions', 'usability', 'ux laws', 'familiarity', 'redesign'],
  },

  {
    id: 'doherty-threshold',
    name: 'Doherty Threshold',
    aka: ['400 millisecond rule', 'sub-second response', 'interactive response time', 'system response time and productivity'],
    origin: 'Walter Doherty and Ahrvind Thadani, IBM Systems Journal, 1982',
    domains: ['design', 'product', 'engineering'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Keep system responses under roughly 400 milliseconds so users stay in flow instead of waiting on the machine.',
    useWhen: [
      'every click feels sluggish even though nothing is technically slow',
      'people lose their train of thought waiting for the tool',
      'users click twice because nothing seems to happen',
      'the product feels heavy compared to competitors',
      'how fast does this interaction actually need to be',
    ],
    prompt:
      'Audit the interaction latency of this product against the Doherty threshold. List the core interactions in a typical session (typing, filtering, navigating, saving, searching) and estimate or measure the time from input to useful response for each. Classify them against bands: under 100 milliseconds feels instantaneous, under about 400 keeps the user in flow, around one second is noticed, and beyond several seconds needs progress feedback and lets attention wander. For each interaction over the threshold, propose fixes in order of cost: optimistic updates, immediate acknowledgement while work continues, prefetching likely next steps, caching, doing the work in the background, and only then backend speedups. Separate acknowledgement latency from completion latency, because a fast acknowledgement often matters more. End with a short latency budget per interaction type.',
    why:
      'Separating acknowledgement from completion gives the model cheap design fixes to offer, rather than defaulting to "make the backend faster".',
    watchOut:
      'The 400 millisecond figure is a rule of thumb from mainframe-era work, not a hard law. Optimistic updates also need a clear failure path when the work later fails.',
    related: ['perceived-performance', 'skeleton-vs-spinner', 'performance-budget', 'core-web-vitals', 'microinteractions'],
    tags: ['latency', 'responsiveness', 'performance', 'flow', 'ux laws'],
  },

  {
    id: 'aesthetic-usability-effect',
    name: 'Aesthetic-Usability Effect',
    aka: ['attractive things work better', 'beauty bias in usability', 'visual polish halo'],
    origin: 'Kurosu and Kashimura, Hitachi Design Center, 1995; popularised by Don Norman',
    domains: ['design', 'research', 'product'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'People perceive attractive designs as easier to use and forgive their problems, which helps adoption and hides flaws in testing.',
    useWhen: [
      'users say they love it but they keep failing the tasks',
      'the ugly internal tool gets more complaints than the pretty one despite working better',
      'test participants rate it highly and then cannot complete checkout',
      'is visual polish worth the time before launch',
      'stakeholders judge the prototype on how it looks',
    ],
    prompt:
      'Apply the aesthetic-usability effect to this design and its research. First, separate stated satisfaction from observed performance: list where users rate the experience well but task success, time or error rates say otherwise, and treat those as problems the polish is masking. Second, look at the reverse: places where a plain or dated visual treatment is causing users to perceive a working feature as broken or untrustworthy. Recommend where visual polish will genuinely pay off (first impressions, trust-sensitive moments, conversion steps) and where it is lipstick on a usability problem. For research, suggest how to reduce the bias: test lower-fidelity versions for task flow, rely on behavioural measures over ratings, and ask about specific moments rather than overall liking.',
    why:
      'Pointing the model at the gap between ratings and behaviour turns a pop-psychology effect into a concrete test of whether your research is being fooled.',
    watchOut:
      'The effect is about perception. It does not mean beautiful designs are actually more usable, and it is a poor argument for polish over fixing real friction.',
    related: ['think-aloud-usability-test', 'heuristic-evaluation', 'peak-end-rule', 'design-critique'],
    tags: ['aesthetics', 'perception', 'usability testing', 'ux laws', 'visual design'],
  },

  {
    id: 'peak-end-rule',
    name: 'Peak-End Rule',
    aka: ['peak end effect', 'remembered experience', 'duration neglect', 'experiencing versus remembering self'],
    origin: 'Daniel Kahneman, Barbara Fredrickson and colleagues, 1990s',
    domains: ['design', 'product', 'research'],
    intents: ['prioritize', 'plan'],
    oneLiner:
      'People judge an experience mostly by its most intense moment and how it ended, not by the average or the duration.',
    useWhen: [
      'the onboarding is fine overall but people still describe it as painful',
      'which part of the flow should we polish first',
      'support calls end on a sour note even when solved',
      'our cancellation process leaves a bad taste',
      'people remember the one awful step and nothing else',
    ],
    prompt:
      'Map this experience using the peak-end rule. Walk through it step by step and mark the emotional intensity of each moment, positive and negative, based on what users actually say or do. Identify the negative peak (the single worst moment), any positive peak, and the ending. Recommend changes in this order: soften or remove the worst negative peak, deliberately design the ending (confirmation, summary of what was achieved, a clear next step, a graceful exit even when cancelling or failing), and create one positive peak if none exists. Note where shortening the experience would not help much because duration is largely neglected in memory. Be explicit about which endings matter: the end of a task, a session and a relationship can all be redesigned separately.',
    why:
      'It reorders priorities away from averaging everything. The model concentrates fixes on two specific moments instead of spreading polish thinly across the whole flow.',
    watchOut:
      'Remembered experience drives return intent, but bad middle steps still cause drop-off in the moment. Do not polish the ending while people abandon halfway.',
    related: ['user-journey-mapping', 'goal-gradient-effect', 'aesthetic-usability-effect', 'serial-position-effect'],
    tags: ['memory', 'experience design', 'onboarding', 'endings', 'behavioural psychology'],
  },

  {
    id: 'serial-position-effect',
    name: 'Serial Position Effect',
    aka: ['primacy and recency effect', 'first and last items remembered', 'list position bias'],
    origin: 'Hermann Ebbinghaus, memory research; later Murdock and others',
    domains: ['design', 'writing', 'product'],
    intents: ['structure', 'critique'],
    oneLiner:
      'People best remember the first and last items in a sequence, so put what matters at the ends and not in the middle.',
    useWhen: [
      'nobody notices the middle items in our navigation',
      'people only remember the first and last thing in the presentation',
      'the important option is buried in the middle of the list',
      'how should I order these menu items or bullet points',
      'users always pick the first or the last choice',
    ],
    prompt:
      'Reorder this sequence using the serial position effect. List the items as they stand, then rank them by how much it matters that users notice or remember each one. Place the most important items at the start (primacy) and the end (recency), and push routine or low-stakes items into the middle. Where the list is long, split it into shorter groups so each group gets its own beginning and end. For navigation, put key destinations at the outer positions of the bar. For a talk, report or onboarding sequence, make the opening and closing statements carry the one message to remember. Flag any case where order also implies ranking or recommendation, because position effects can bias choice in ways that are unfair to users, and say when a neutral or randomised order is more appropriate.',
    why:
      'Ranking by importance before reordering keeps the model from shuffling for its own sake, and the bias check stops it from turning a memory effect into a manipulation.',
    watchOut:
      'Position effects compete with grouping, visual emphasis and user expectations. A conventional order (alphabetical, chronological) often beats an importance order for lookup tasks.',
    related: ['von-restorff-effect', 'visual-hierarchy', 'hicks-law', 'scanning-patterns', 'pyramid-principle'],
    tags: ['memory', 'ordering', 'lists', 'navigation', 'ux laws'],
  },

  {
    id: 'von-restorff-effect',
    name: 'Von Restorff Effect',
    aka: ['isolation effect', 'distinctiveness effect', 'the odd one out is remembered'],
    origin: 'Hedwig von Restorff, 1933',
    domains: ['design', 'data', 'writing'],
    intents: ['critique', 'structure'],
    oneLiner:
      'An item that differs clearly from its surroundings is noticed and remembered, but only while it stays the exception.',
    useWhen: [
      'the main call to action does not stand out',
      'everything is highlighted so nothing is',
      'users miss the one warning that actually matters',
      'the key number in the chart gets lost',
      'every button on the page is the same bright colour',
    ],
    prompt:
      'Apply the isolation principle to this screen, chart or document. List everything that is currently emphasised: colour, weight, size, badges, icons, borders, animation. Count them, then decide the one or two things that genuinely need to stand out, given the user\'s main task. Strip emphasis from the rest so the chosen items are truly isolated. For each chosen item, specify how it differs (colour, size, shape, position or motion) and check that the difference survives colour blindness, greyscale printing and dark mode. Do not rely on colour alone. For charts, highlight the one series or data point that carries the message and grey the context. Watch for distinctiveness that becomes noise over time, such as a badge that is always present, and say how to keep the exception rare.',
    why:
      'Counting current emphasis before adding any makes the model confront over-highlighting, which is the usual reason something important fails to stand out.',
    watchOut:
      'Highly distinctive items can be skipped if they look like ads or decoration. Distinct does not mean loud, and accessibility contrast still applies.',
    related: ['visual-hierarchy', 'preattentive-attributes', 'banner-blindness', 'serial-position-effect', 'data-ink-ratio'],
    tags: ['emphasis', 'call to action', 'highlighting', 'attention', 'ux laws'],
  },

  {
    id: 'zeigarnik-effect',
    name: 'Zeigarnik Effect',
    aka: ['unfinished tasks are remembered', 'open loops', 'incompletion tension'],
    origin: 'Bluma Zeigarnik, Kurt Lewin\'s lab, 1927',
    domains: ['design', 'product'],
    intents: ['plan', 'critique'],
    oneLiner:
      'People remember and feel pulled back to unfinished tasks, which you can use to help them resume or abuse to nag them.',
    useWhen: [
      'people start setting up their account and never come back',
      'users lose their half-finished work and give up',
      'how do we get people to complete their profile without spamming them',
      'our product keeps showing incomplete badges and users find it stressful',
      'nobody remembers where they left off',
    ],
    prompt:
      'Use the Zeigarnik effect to design how this product handles unfinished work. First list the multi-step tasks users can abandon midway, and what is currently lost or kept when they do. Then specify: autosave and draft states so nothing is lost; a clear resume point that shows exactly what is done and what remains; reminders that name the specific next step rather than a generic nudge; and a way to dismiss or close a loop the user no longer wants. Separate helpful open loops (the user wants to finish, we make resuming easy) from manipulative ones (artificial incompleteness, nagging badges, streak pressure), and remove the latter. Finish with the reminder cadence and the stop rule: when the product should give up asking.',
    why:
      'Forcing the split between helpful and manipulative open loops stops the model reaching straight for completion badges and nag emails.',
    watchOut:
      'The original memory finding has replicated inconsistently. Use it as a design heuristic about resumption, not as a guarantee that open loops motivate.',
    related: ['goal-gradient-effect', 'interruption-timing', 'dark-patterns', 'empty-state-design'],
    tags: ['task completion', 'resumption', 'drafts', 'reminders', 'behavioural psychology'],
  },

  {
    id: 'goal-gradient-effect',
    name: 'Goal-Gradient Effect',
    aka: ['goal gradient hypothesis', 'progress acceleration', 'endowed progress', 'closer to the finish'],
    origin: 'Clark Hull, 1932; applied to loyalty programmes by Kivetz, Urminsky and Zheng, 2006',
    domains: ['design', 'product'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Effort and motivation rise as people get closer to a goal, so visible progress and a shorter apparent distance help completion.',
    useWhen: [
      'people drop out of the setup flow halfway',
      'users do not know how many steps are left',
      'the form feels endless',
      'how do we encourage people to finish onboarding',
      'our progress bar starts at zero and crawls',
    ],
    prompt:
      'Apply the goal-gradient effect to this multi-step flow. Identify the goal from the user\'s point of view, not ours. Show how progress is currently communicated and where people drop off. Then redesign: make the remaining distance visible and honest (steps left, time left), count genuinely completed work as progress so users do not start at zero (endowed progress, such as account creation counting as step one), chunk long flows so each chunk ends near a visible milestone, and move optional steps after the main goal. Put the hardest or most tedious steps early, while motivation is still building, or late, when it peaks, but not in the sagging middle. State where the effect could tip into manipulation, such as fake progress, and avoid it.',
    why:
      'Specifying honest remaining distance and endowed progress gives the model concrete levers beyond "add a progress bar".',
    watchOut:
      'Progress indicators that lie, or that jump backwards when steps appear, damage trust more than having no indicator at all.',
    related: ['zeigarnik-effect', 'peak-end-rule', 'form-ux-validation', 'progressive-disclosure-ui'],
    tags: ['progress', 'onboarding', 'motivation', 'completion', 'forms'],
  },

  {
    id: 'teslers-law',
    name: 'Tesler\'s Law',
    aka: ['law of conservation of complexity', 'irreducible complexity', 'who absorbs the complexity'],
    origin: 'Larry Tesler, Xerox PARC and Apple, 1980s',
    domains: ['design', 'product', 'engineering'],
    intents: ['reframe', 'decide'],
    oneLiner:
      'Every task has complexity that cannot be removed, only moved, so decide whether the system or the user carries it.',
    useWhen: [
      'we simplified the interface and now support tickets went up',
      'leadership wants it simpler but the domain is genuinely complicated',
      'we hid the options and power users are furious',
      'the settings page keeps growing',
      'simple to use but impossible to configure',
    ],
    prompt:
      'Apply Tesler\'s law to this product decision. List the inherent complexity of the task itself: the decisions, inputs and edge cases that exist whatever the interface looks like. Separate that from accidental complexity introduced by our design, which we should simply remove. For each piece of inherent complexity, say who currently carries it: the user (fields, settings, choices), the system (defaults, inference, automation), or a third party (support, admins, documentation). Recommend where each piece should live, based on who is best placed to resolve it and how often it varies by user. Call out complexity that a previous simplification merely pushed onto support or onto rare users. Finish with the trade-off: engineering cost of absorbing complexity versus repeated cost to every user of exposing it.',
    why:
      'Asking "who carries it" reframes simplification as relocation, which stops the model from proposing cuts that quietly move work elsewhere.',
    watchOut:
      'Absorbing complexity with smart defaults or inference can produce automation surprise. Hidden complexity still needs an escape hatch for when the system guesses wrong.',
    related: ['progressive-disclosure-ui', 'cognitive-load-types', 'automation-surprise', 'api-ergonomics', 'adaptive-vs-adaptable-ui'],
    tags: ['complexity', 'simplicity', 'trade-offs', 'defaults', 'ux laws'],
  },

  {
    id: 'scanning-patterns',
    name: 'Scanning Patterns',
    aka: ['Z-pattern layout', 'layer-cake scanning', 'eye-tracking reading patterns', 'how people scan web pages'],
    origin: 'Nielsen Norman Group eye-tracking studies, from Jakob Nielsen\'s 2006 work onwards',
    domains: ['design', 'writing'],
    intents: ['critique', 'structure'],
    oneLiner:
      'People scan rather than read, in predictable shapes driven by layout and headings, so design the page for the scan.',
    useWhen: [
      'nobody reads past the first paragraph',
      'people miss information that is clearly on the page',
      'the right-hand side of the page is ignored',
      'our help article is accurate but people still ask the question',
      'the landing page has a lot of text and low engagement',
    ],
    prompt:
      'Audit this page for how people will actually scan it. Identify which scanning pattern the current layout invites: the F-shape of dense unformatted text, the Z-shape of sparse marketing layouts, the layer-cake pattern of reading headings and skipping body, the spotted pattern of hunting for a specific word or number, or commitment reading for motivated users. Say whether that pattern matches the user\'s goal. Then restructure for the desired pattern: front-load the information-carrying words in headings, links and the first two words of each paragraph; make headings descriptive rather than clever; break long blocks so layer-cake scanning works; place the key action where the scan naturally ends. List the five things a scanning user currently misses, and what they would see first after your changes.',
    why:
      'Naming several patterns, not just the famous F, lets the model diagnose which one the layout is causing and pick the pattern that fits the task.',
    watchOut:
      'Patterns come from eye-tracking on specific content and devices. They describe tendencies, and a highly motivated user will read thoroughly regardless.',
    related: ['visual-hierarchy', 'information-scent', 'inverted-pyramid', 'banner-blindness', 'serial-position-effect'],
    tags: ['reading', 'layout', 'content design', 'eye tracking', 'web'],
  },

  {
    id: 'preattentive-attributes',
    name: 'Preattentive Attributes',
    aka: ['preattentive processing', 'pop-out effect', 'visual encoding channels', 'visual salience'],
    origin: 'Anne Treisman\'s feature integration work; applied to visualisation by Colin Ware and Stephen Few',
    domains: ['data', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Colour, size, position, orientation and motion are processed before conscious attention, so use them for what must be seen instantly.',
    useWhen: [
      'the dashboard takes ages to read',
      'people cannot spot the outlier in the chart',
      'the important status is shown only as a number in small text',
      'which colour or shape should I use to make this stand out',
      'operators have to read every row to find the problem',
    ],
    prompt:
      'Review this chart or display for its use of preattentive attributes. List what the viewer must notice within a glance (an outlier, a breached threshold, a change in state). For each, say which visual channel currently encodes it: hue, intensity, size, position, length, orientation, shape, enclosure or motion. Flag anything important that relies on reading text or numbers rather than a preattentive channel. Recommend one channel per message, giving the strongest channels (position and length) to the most important quantitative comparisons, and saving hue and motion for categorical alerts. Remove channels that compete with each other, because two pop-out cues at once cancel the effect. Check colour choices for colour-vision deficiency and pair them with a second channel. End with a before and after description of what the eye lands on first.',
    why:
      'Tying each must-see message to one named visual channel gives the model a precise encoding decision rather than a vague "make it stand out".',
    watchOut:
      'Preattentive pop-out works for one target at a time. Combinations of features (red and large) require serial search and are not instant.',
    related: ['von-restorff-effect', 'data-ink-ratio', 'dashboard-design', 'situation-awareness', 'accessibility-audit'],
    tags: ['data visualisation', 'perception', 'colour', 'charts', 'dashboards'],
  },

  {
    id: 'data-ink-ratio',
    name: 'Data-Ink Ratio',
    aka: ['chartjunk', 'Tufte minimalism', 'remove non-data ink', 'erase redundant ink'],
    origin: 'Edward Tufte, The Visual Display of Quantitative Information, 1983',
    domains: ['data', 'design'],
    intents: ['critique'],
    oneLiner:
      'Maximise the share of a chart\'s ink that represents data, and erase gridlines, borders and decoration that do not.',
    useWhen: [
      'the chart looks busy and the point is lost',
      'our report has 3D pie charts and gradient bars',
      'the gridlines are louder than the data',
      'someone said the slides look cluttered',
      'too many legends, labels and borders on one graph',
    ],
    prompt:
      'Critique this chart using the data-ink ratio. Inventory every visual element: axes, gridlines, tick marks, borders, backgrounds, legends, labels, shading, 3D effects, icons, and the data marks themselves. Classify each as data ink, supporting ink (helps read the data) or non-data ink. Recommend erasing non-data ink and lightening supporting ink, for example: remove the border and background, mute gridlines or drop them, label lines directly instead of using a legend, remove redundant axis labels, and replace 3D with flat marks. Keep anything that genuinely aids comparison or accuracy, even if it is not data. Then check the chart still answers its question at a glance. Give a numbered list of deletions and a sentence on what the reader now sees first.',
    why:
      'Classifying every element into three bins makes the model justify each piece of ink, rather than applying "minimal" as a style.',
    watchOut:
      'Taken to extremes it strips useful context and memorability. Research suggests some embellishment can help recall, so judge against the reader, not the ratio alone.',
    related: ['preattentive-attributes', 'small-multiples', 'sparklines', 'dashboard-design', 'von-restorff-effect'],
    tags: ['data visualisation', 'charts', 'clutter', 'tufte', 'reports'],
  },

  {
    id: 'small-multiples',
    name: 'Small Multiples',
    aka: ['trellis chart', 'lattice plot', 'faceted chart', 'panel chart', 'grid of charts'],
    origin: 'Edward Tufte, Envisioning Information, 1990; trellis displays by William Cleveland and colleagues',
    domains: ['data', 'design'],
    intents: ['structure', 'communicate'],
    oneLiner:
      'Repeat the same small chart across categories with shared scales, so comparison happens by eye instead of by legend.',
    useWhen: [
      'the line chart has twelve overlapping series and is unreadable',
      'I need to compare the same metric across regions or segments',
      'people keep toggling filters to compare one group against another',
      'the legend has more colours than anyone can tell apart',
      'spaghetti chart',
    ],
    prompt:
      'Redesign this as small multiples. Choose the dimension to split by (segment, region, product, time period) and the single chart type to repeat. Specify: a shared x and y scale across all panels, unless you justify independent scales and label them loudly; a consistent order for the panels (by value, by a meaningful sequence, or alphabetical for lookup); minimal per-panel ink with axes shown only on the outer edge; and the grid shape suited to the medium. Add a faint background copy of the overall total or of all series in each panel, if that aids comparison. State how many panels are practical before the grid stops working and how to handle a long tail (group into other, or page). Describe what comparison now pops out that the original chart hid.',
    why:
      'Specifying shared scales, ordering and edge-only axes covers the decisions that separate useful small multiples from a wall of unrelated tiny charts.',
    watchOut:
      'Shared scales can flatten small groups into nothing next to a large one. Sometimes an indexed or percentage view is needed to make the panels comparable.',
    related: ['data-ink-ratio', 'sparklines', 'cohort-analysis', 'dashboard-design', 'overview-zoom-filter'],
    tags: ['data visualisation', 'comparison', 'charts', 'faceting', 'tufte'],
  },

  {
    id: 'sparklines',
    name: 'Sparklines',
    aka: ['word-sized graphics', 'inline trend chart', 'micro chart', 'trend in a table cell'],
    origin: 'Edward Tufte, Beautiful Evidence, 2006',
    domains: ['data', 'design'],
    intents: ['structure', 'communicate'],
    oneLiner:
      'Put tiny, word-sized trend lines next to numbers so readers see the history and context without opening a chart.',
    useWhen: [
      'the table shows current values but not whether they are going up or down',
      'the KPI tile says 4.2 percent and I cannot tell if that is good',
      'we have too many charts on the dashboard and no space',
      'people want a trend for every row without clicking in',
      'a number without context is meaningless',
    ],
    prompt:
      'Design sparklines for this table or set of metrics. For each metric, decide the time window that shows meaningful context, and whether all sparklines share a y scale (for comparing magnitude) or each has its own (for comparing shape), and label that choice. Specify the mark: a thin line, with dots on the first, last, minimum and maximum points if useful, and an optional shaded band for the normal range or target. Place the current value as a number beside the line. Keep them the height of a line of text, with no axes or gridlines. Say which metrics benefit (trends, volatility, seasonality) and which do not (rare events, categorical states, very short histories). Describe what a reader can now answer from a glance at the table that they could not before.',
    why:
      'Forcing the shared-versus-independent scale decision and the normal-range band turns a decorative squiggle into a readable comparison.',
    watchOut:
      'Without a labelled scale, sparklines show shape, not magnitude. Readers will misjudge small changes that look dramatic on an autoscaled axis.',
    related: ['small-multiples', 'data-ink-ratio', 'dashboard-design', 'glanceable-interfaces'],
    tags: ['data visualisation', 'kpis', 'trends', 'tables', 'tufte'],
  },

  {
    id: 'overview-zoom-filter',
    name: 'Overview, Zoom and Filter',
    aka: ['Shneiderman mantra', 'visual information seeking mantra', 'details on demand', 'overview first'],
    origin: 'Ben Shneiderman, The Eyes Have It, 1996',
    domains: ['data', 'design', 'product'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Show the whole dataset first, let users zoom and filter to what interests them, then give details on demand.',
    useWhen: [
      'the analytics tool opens on a giant table and people get lost',
      'users cannot see the big picture before drilling in',
      'there is no way to narrow down thousands of records',
      'every detail is shown at once',
      'people export to a spreadsheet because the tool will not let them explore',
    ],
    prompt:
      'Design the exploration flow for this data interface using the visual information seeking mantra: overview first, zoom and filter, then details on demand. Overview: specify a single view that shows the whole collection at once, with its shape, distribution and outliers visible, and say what aggregation makes that possible. Zoom and filter: list the dimensions users need to narrow by, with the control for each (range slider, facet, search, brush on a chart), and make filtering fast enough to feel direct. Details on demand: define what appears when a user selects one item, and keep it beside the overview rather than replacing it. Also cover the remaining tasks Shneiderman listed: relate items, keep a history of steps so users can go back, and extract results. Note where the current design skips a stage.',
    why:
      'The three stages give the model a sequence to check the design against, and naming the extra tasks (relate, history, extract) covers what most exploratory tools forget.',
    watchOut:
      'An overview of truly massive or high-dimensional data needs aggregation that can hide important outliers. Say what the overview leaves out.',
    related: ['focus-plus-context', 'semantic-zoom', 'small-multiples', 'progressive-disclosure-ui', 'dashboard-design'],
    tags: ['data visualisation', 'exploration', 'analytics', 'filtering', 'shneiderman'],
  },

  {
    id: 'focus-plus-context',
    name: 'Focus Plus Context',
    aka: ['fisheye view', 'distortion display', 'detail in context', 'degree of interest'],
    origin: 'George Furnas, generalised fisheye views, 1986; Card, Mackinlay and Shneiderman readings in visualisation',
    domains: ['data', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Show the item of interest in full detail while keeping its surroundings visible in compressed form, so users never lose their place.',
    useWhen: [
      'when users open a detail they lose sight of where it sits in the whole',
      'zooming in on the timeline hides everything else',
      'people keep zooming in and out to stay oriented',
      'the large diagram is unreadable at full size and meaningless when zoomed',
      'I want detail and the big picture on one screen',
    ],
    prompt:
      'Design a focus plus context view for this interface. Identify the focus (what the user is working on in detail) and the context (what they need to keep in peripheral view to stay oriented, such as neighbours, hierarchy, time range or position in the whole). Choose a technique and justify it: an overview plus detail pair (minimap, linked panels), a distortion such as a fisheye lens, collapsing distant items into summaries, or degree-of-interest filtering that keeps important distant items visible. Specify how the transition between focus areas works and how the user always knows where the focus sits within the whole. Point out the costs: distortion breaks distance and size judgements, so avoid it where users must compare magnitudes. End with what users can now do without zooming back out.',
    why:
      'Listing the competing techniques with their costs stops the model defaulting to a fancy fisheye when a linked minimap would serve better.',
    watchOut:
      'Distortion techniques often test poorly with general users because they disturb spatial memory. Overview plus detail is usually the safer first choice.',
    related: ['overview-zoom-filter', 'semantic-zoom', 'spatial-memory', 'information-architecture'],
    tags: ['data visualisation', 'navigation', 'orientation', 'fisheye', 'detail'],
  },

  {
    id: 'semantic-zoom',
    name: 'Semantic Zoom',
    aka: ['level of detail by zoom', 'zoomable user interface', 'meaningful zoom levels', 'ZUI'],
    origin: 'Ken Perlin and colleagues, Pad zoomable interface, 1993; Bederson\'s Pad++ and later zoomable UIs',
    domains: ['design', 'data'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Change what is shown, not just its size, as users zoom, so each level displays the representation that suits it.',
    useWhen: [
      'zoomed out, the map is a blur of unreadable labels',
      'zoomed in, the diagram shows nothing more than a bigger version',
      'our canvas tool shows every detail at every scale',
      'how should the calendar look at year, month and day level',
      'the graph becomes a hairball when there are too many nodes',
    ],
    prompt:
      'Design semantic zoom levels for this interface. Define three to five scale levels that match real user tasks (for example, portfolio, project, task, detail). For each level, specify what objects are shown, how they are represented (dots, clusters, cards, full forms), which attributes are labelled, and which interactions are available. Make the representation change at each threshold rather than simply scaling: aggregate into clusters or counts when far out, reveal labels, then attributes, then editable fields as users come closer. Define the transitions so objects keep a stable identity and position across levels, which protects orientation. Specify what happens to search results and selections when the level changes. Finish with the one task that is now faster at each level.',
    why:
      'Defining levels from tasks and demanding a different representation at each stops the model from treating zoom as magnification.',
    watchOut:
      'Thresholds that switch representation abruptly can disorient. Users also need a way to jump to a level directly, not just scroll through every one.',
    related: ['focus-plus-context', 'overview-zoom-filter', 'progressive-disclosure-ui', 'spatial-memory'],
    tags: ['zoom', 'canvas', 'maps', 'data visualisation', 'level of detail'],
  },

  {
    id: 'isotype-pictograms',
    name: 'Isotype Pictograms',
    aka: ['Isotype', 'International System of Typographic Picture Education', 'pictorial statistics', 'icon arrays'],
    origin: 'Otto Neurath, Marie Neurath and Gerd Arntz, Vienna, 1920s and 1930s',
    domains: ['data', 'design', 'writing'],
    intents: ['communicate', 'explain'],
    oneLiner:
      'Show quantities as rows of repeated, identical symbols, each standing for a fixed amount, so non-experts can count and compare.',
    useWhen: [
      'the audience does not read charts',
      'I need to explain risk numbers to patients or the public',
      'one in a thousand means nothing to people',
      'our infographic scales up icons and looks misleading',
      'how do I make statistics in a public report understandable',
    ],
    prompt:
      'Design an Isotype-style pictogram chart for these figures. Choose one simple, recognisable symbol per category and fix what one symbol represents (for example, one figure equals 1,000 people), stating that unit clearly. Show larger quantities with more symbols, never with bigger symbols. Arrange symbols in rows of a consistent count, such as tens, so totals can be read without counting individually. Use partial symbols only when unavoidable and say how they are cut. For risk communication, use an icon array of 100 or 1,000 with affected cases highlighted, and give the matching natural frequency in words. Limit colours to a few meaningful categories. Check the symbols are culturally neutral for the audience. End with the one sentence the chart should let a reader say aloud.',
    why:
      'The "more symbols, never bigger symbols" rule is the core of Neurath\'s method, and stating it keeps the model from producing area-distorted infographics.',
    watchOut:
      'Pictograms do not scale to precise or many-category data, and a cute icon can trivialise serious numbers. Use them for a few big comparisons.',
    related: ['data-ink-ratio', 'audience-ladder', 'preattentive-attributes', 'small-multiples'],
    tags: ['data visualisation', 'infographics', 'risk communication', 'public audiences', 'icons'],
  },

  {
    id: 'desire-paths',
    name: 'Desire Paths',
    aka: ['desire lines', 'paving the cow paths', 'observed workarounds', 'emergent user behaviour'],
    origin: 'Urban planning and landscape architecture; adopted into product and UX design',
    domains: ['design', 'product', 'research'],
    intents: ['diagnose', 'ideate'],
    oneLiner:
      'Find the routes users create around your intended design, then pave the ones that reveal a real need.',
    useWhen: [
      'users keep using the product in a way we never intended',
      'people paste things into the notes field because there is no proper place',
      'everyone exports to a spreadsheet to do the real work',
      'support sees the same workaround over and over',
      'the hacky shortcut is more popular than the official feature',
    ],
    prompt:
      'Look for the user-made routes in this product. Gather evidence of workarounds: misused fields, repeated exports, copy-paste between screens, browser extensions, saved searches used as navigation, features used for an unintended purpose, and shadow spreadsheets. For each one, describe the path users take, the intended path they are avoiding, and the underlying need it reveals. Rate each by how many users take it and how much friction it costs them. Then decide: pave it (make the workaround an official, supported flow), redirect it (the need is real but the path is risky, so offer a better route), or leave it (niche and harmless). Be careful not to pave paths that exist only because the official design is broken elsewhere; fix the cause instead. End with the top three paths to pave and how you would confirm demand.',
    why:
      'The pave, redirect or leave decision turns an observation into an action, and the check on root cause stops the model enshrining symptoms of other bugs.',
    watchOut:
      'Visible workarounds come from your most engaged users. Silent users who gave up leave no path, so pair this with drop-off data.',
    related: ['think-aloud-usability-test', 'jobs-to-be-done', 'user-journey-mapping', 'forgiving-input-formats'],
    tags: ['user research', 'workarounds', 'behaviour', 'discovery', 'product'],
  },

  {
    id: 'cognitive-load-types',
    name: 'Cognitive Load Types',
    aka: ['cognitive load theory', 'intrinsic extraneous germane load', 'Sweller load types', 'mental effort in interfaces'],
    origin: 'John Sweller, cognitive load theory, 1988 onwards; applied to interface design',
    domains: ['design', 'learning', 'product'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Split mental effort into the task\'s own difficulty, effort wasted on the presentation, and effort that builds understanding, then cut the waste.',
    useWhen: [
      'users say the tool is overwhelming but every feature is needed',
      'people have to remember things from one screen on the next',
      'the setup is hard and we cannot tell if the problem is the domain or our design',
      'experts love it and newcomers drown',
      'the documentation is accurate but nobody can follow it',
    ],
    prompt:
      'Analyse this interface or material in terms of the three types of cognitive load. Intrinsic: what is genuinely hard about the task itself, given the user\'s expertise? Do not try to remove it; sequence it, chunk it, or offer worked examples. Extraneous: list everything that consumes effort without helping the task, such as remembering values across screens, split attention between a diagram and distant text, inconsistent terminology, decoding unclear icons, hunting for controls, and redundant information. Remove or redesign each item. Germane: where does effort build a useful mental model, such as seeing a consistent structure or a meaningful example? Protect and support that. Note how the balance differs for novices and experts, because guidance that helps novices can burden experts. Finish with a ranked list of extraneous load to cut first.',
    why:
      'Separating the three types stops the model from "simplifying" away the real task, and gives it named extraneous culprits like split attention to hunt for.',
    watchOut:
      'The germane load category is contested in the research and hard to measure. Use the split as a design lens, not as a precise metric.',
    related: ['teslers-law', 'progressive-disclosure-ui', 'worked-example-fading', 'hicks-law', 'information-density'],
    tags: ['cognitive load', 'complexity', 'learnability', 'onboarding', 'mental effort'],
  },
]
