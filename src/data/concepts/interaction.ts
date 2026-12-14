import type { Concept } from '../types'

export const interactionDesign: Concept[] = [
  {
    id: 'direct-manipulation',
    name: 'Direct Manipulation',
    aka: ['manipulate the object itself', 'drag and drop interaction', 'WYSIWYG interaction', 'object-oriented interaction'],
    origin: 'Ben Shneiderman, early 1980s; later analysed by Hutchins, Hollan and Norman',
    domains: ['design', 'product'],
    intents: ['critique', 'ideate'],
    oneLiner:
      'Let people act on visible objects with continuous, reversible, immediately reflected actions instead of describing what they want through forms and commands.',
    useWhen: [
      'users have to fill in a form to change something they can already see on screen',
      'editing feels indirect, like filling in a request and waiting',
      'people cannot tell what changed until they press save',
      'resizing or reordering things takes several dialogs',
      'the tool feels like configuring rather than making',
    ],
    prompt:
      'Review this interface through the lens of direct manipulation as Shneiderman defined it: continuous representation of the objects of interest, physical actions or labelled buttons instead of typed syntax, and rapid, incremental, reversible operations whose effect is visible at once. List every place where the user edits an object indirectly (a settings form, a modal, a numeric field standing in for a drag, a save-then-see loop). For each, propose the direct version: what the user grabs, what handle or affordance shows it can be grabbed, what live preview appears during the action, and how they undo it. Then be honest about where direct manipulation is the wrong choice: bulk operations across many objects, precise numeric values, actions on things that are not visible, accessibility for keyboard and screen reader users. For those, specify the parallel command or field that must coexist with the direct path. Finish with the three conversions that would most change how the product feels.',
    why:
      'Naming the three properties (continuous representation, physical action, rapid reversible feedback) gives the model a test to apply to each screen, and the mandated counter-cases stop it from recommending drag and drop for everything.',
    watchOut:
      'Direct manipulation scales badly to bulk, abstract or precise operations, and drag interactions are often inaccessible unless a keyboard alternative is designed alongside.',
    related: ['affordance', 'gulfs-of-execution-and-evaluation', 'feedforward', 'keyboard-navigation', 'mental-model'],
    tags: ['interaction design', 'drag and drop', 'editing', 'feedback', 'shneiderman'],
  },

  {
    id: 'gulfs-of-execution-and-evaluation',
    name: 'Gulfs of Execution and Evaluation',
    aka: ['gulf of execution', 'gulf of evaluation', 'seven stages of action', 'Norman action cycle'],
    origin: 'Don Norman, The Design of Everyday Things, building on work with Hutchins and Hollan',
    domains: ['design', 'research'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Split usability failures into two gaps: not knowing how to do what you want, and not being able to tell whether it worked.',
    useWhen: [
      'users say they did not know how to do it even though the button is there',
      'people repeat an action because they could not tell it happened',
      'usability test notes are a pile of complaints with no pattern',
      'users get the outcome wrong and do not notice',
      'I want to know whether the problem is the controls or the feedback',
    ],
    prompt:
      'Analyse this flow using Norman\'s gulfs of execution and evaluation. Walk the seven stages of action for the main task: form the goal, plan, specify the action, perform it, perceive the state, interpret it, compare with the goal. For each step in the flow, mark whether the user is stuck crossing the gulf of execution (cannot work out what to do, which control maps to their intent, or how to phrase it) or the gulf of evaluation (cannot perceive what happened, cannot interpret the state, or cannot tell whether the goal is met). Cite the specific element causing each gap. Then propose fixes appropriate to the gulf: execution gaps need signifiers, constraints, mappings and better labels; evaluation gaps need visible state, feedback, confirmation and comparison with the intended outcome. Do not fix an evaluation gap with a tooltip on the button. End with a table: step, gulf, cause, fix, and which gulf dominates overall.',
    why:
      'Forcing every finding into one of two gulfs turns a list of complaints into a diagnosis with a matching class of fix, and the warning against tooltips blocks the most common lazy answer.',
    watchOut:
      'The model describes a single user task; it does not capture motivation, social context or whether the goal itself is worth pursuing.',
    related: ['mental-model', 'signifiers', 'heuristic-evaluation', 'think-aloud-usability-test', 'feedforward'],
    tags: ['usability', 'norman', 'feedback', 'diagnosis', 'action cycle'],
  },

  {
    id: 'feedforward',
    name: 'Feedforward',
    aka: ['preview before commit', 'action preview', 'what will happen if I click'],
    origin: 'Djajadiningrat, Overbeeke and Wensveen, early 2000s; popularised by Tom Djajadiningrat and Jo Vermeulen',
    domains: ['design', 'product'],
    intents: ['critique', 'ideate'],
    oneLiner:
      'Tell people what an action will do before they take it, as distinct from feedback, which tells them what it did afterwards.',
    useWhen: [
      'users are scared to click because they do not know what it will do',
      'the button label says Apply and nobody knows to what',
      'people only find out the consequence after it is too late',
      'hover states exist but say nothing useful',
      'users undo things constantly because the result surprised them',
    ],
    prompt:
      'Audit this interface for feedforward: information available before an action that predicts its outcome. For each consequential control, check what the user can know in advance about scope (what it affects, how many items), effect (what will change and how it will look), reversibility, and cost (time, money, notifications sent to others). Distinguish feedforward from affordance (that something can be acted on) and from feedback (what happened after). Flag controls with generic verbs like Apply, Submit, Continue or OK and rewrite them with outcome-specific labels. Propose concrete mechanisms where a label is not enough: hover or press previews, ghosted results, counts in the button (Delete 14 files), before-and-after thumbnails, dry-run summaries. Prioritise by how costly a surprise would be. List the five changes with the biggest reduction in unexpected outcomes.',
    why:
      'Separating feedforward from affordance and feedback stops the model from collapsing all three into "add better feedback", and the scope, effect, reversibility and cost checklist gives each control a concrete test.',
    watchOut:
      'Previews have a cost in latency and visual noise; reserve rich feedforward for consequential or unfamiliar actions rather than every button.',
    related: ['signifiers', 'affordance', 'destructive-confirmation', 'gulfs-of-execution-and-evaluation', 'microinteractions'],
    tags: ['feedback', 'previews', 'labels', 'interaction design', 'predictability'],
  },

  {
    id: 'natural-mapping',
    name: 'Natural Mapping',
    aka: ['control mapping', 'spatial correspondence', 'stove-top problem', 'control-display compatibility'],
    origin: 'Don Norman, The Design of Everyday Things; stimulus-response compatibility research in human factors',
    domains: ['design', 'engineering'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Arrange controls so their layout, direction and grouping correspond to the things they affect, making the relationship obvious without labels.',
    useWhen: [
      'people keep pressing the wrong switch or button for the thing they want',
      'the settings panel is laid out differently from the thing it controls',
      'users need a label to know which control does what',
      'slider direction or scroll direction confuses people',
      'a row of identical controls for different targets',
    ],
    prompt:
      'Evaluate the mapping between controls and their effects in this design. For each control or group, identify what it affects and test four kinds of correspondence: spatial (does the control sit in a layout that mirrors the target, like the classic stove-top arrangement), directional (up or right means more, clockwise means increase, drag follows the object), grouping (controls for the same object are together and separate from others), and cultural or platform convention (where reading direction, locale or platform overrides intuition). Flag every case where the user must read a label to work out which control drives which target, and every case where direction is ambiguous or inconsistent. Propose re-layouts that make the label redundant, not ones that add more labels. Note where no natural mapping exists and a clear, consistent arbitrary one is the honest answer.',
    why:
      'Breaking mapping into spatial, directional, grouping and convention gives the model four concrete checks, and banning "add a label" as the fix forces genuine layout changes.',
    watchOut:
      'Directional conventions differ by culture, platform and domain (for example scroll direction), so a mapping natural to the designer may not be natural to the user.',
    related: ['affordance', 'consistency-and-standards', 'gestalt-principles', 'mental-model'],
    tags: ['controls', 'layout', 'human factors', 'norman', 'mapping'],
  },

  {
    id: 'forcing-functions',
    name: 'Forcing Functions',
    aka: ['poka-yoke', 'interlocks', 'lock-ins and lockouts', 'mistake-proofing'],
    origin: 'Shigeo Shingo\'s poka-yoke in manufacturing; interlocks, lock-ins and lockouts described by Don Norman',
    domains: ['design', 'engineering', 'product'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Design the system so the wrong action cannot be taken, or the next step cannot happen until a required one is done, instead of warning about it.',
    useWhen: [
      'we keep adding warnings and people still make the same mistake',
      'users forget a required step and only find out later',
      'people can leave without saving and lose work',
      'a dangerous action can be triggered in the wrong state',
      'support tickets are all the same preventable error',
    ],
    prompt:
      'Identify where this product should use forcing functions instead of warnings. List the errors users actually make (from the flows or support issues given), and for each choose the right mechanism: an interlock (an action cannot proceed until a condition holds, such as payment details before submit), a lock-in (the user cannot leave a state until something is done, such as unsaved work prompts), a lockout (an unsafe action is blocked or delayed, such as disabling delete while syncing), or a constraint built into the input so the wrong value cannot be entered at all. For each, state what failure it prevents, how the user learns why they are blocked, and the legitimate override path for experts or emergencies. Flag any existing warnings that should be replaced by a forcing function, and any forcing functions that are too strict and will get worked around. Rank by severity of the error prevented.',
    why:
      'The interlock, lock-in, lockout taxonomy gives the model specific mechanisms rather than a vague "prevent errors", and demanding an override path keeps it from designing something people bypass.',
    watchOut:
      'Over-constrained flows provoke workarounds and frustration; forcing functions that block legitimate edge cases get disabled, and then protect nothing.',
    related: ['slips-vs-mistakes', 'destructive-confirmation', 'illegal-states-unrepresentable', 'intentional-friction', 'form-ux-validation'],
    tags: ['error prevention', 'poka-yoke', 'safety', 'constraints', 'human factors'],
  },

  {
    id: 'slips-vs-mistakes',
    name: 'Slips vs Mistakes',
    aka: ['human error taxonomy', 'slips lapses and mistakes', 'Reason error types', 'execution versus intention errors'],
    origin: 'James Reason, Human Error; Don Norman\'s analysis of slips and mistakes',
    domains: ['design', 'research', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Classify user errors as slips (right intention, wrong execution) or mistakes (wrong intention or plan), because each needs a different design fix.',
    useWhen: [
      'people keep doing the wrong thing and we just blame them',
      'we added training and the errors did not go down',
      'some users click the wrong item and others misunderstand the whole task',
      'we need to understand why errors happen, not just count them',
      'an incident review says user error and stops there',
    ],
    prompt:
      'Classify the errors in this product or incident using Reason and Norman\'s taxonomy. For each error, decide whether it is a slip (correct goal, wrong action: capture slips, description-similarity slips, mode errors, memory-lapse slips such as forgetting a step) or a mistake (wrong goal or plan: rule-based mistakes where a usually-correct rule was misapplied, knowledge-based mistakes where the user\'s mental model was wrong). Show the evidence for each classification. Then match fixes to class: slips need better layout, distinct controls, forcing functions, undo and confirmation of the right object; mistakes need clearer conceptual models, better feedback about system state, and explanations at the point of decision. Explicitly reject fixes that blame or retrain the user where the design caused the error. Summarise which class dominates and what that says about the design.',
    why:
      'The sub-types give the model precise categories with known remedies, so it stops recommending more training for errors that are really caused by similar-looking buttons.',
    watchOut:
      'Classification from logs alone is guesswork; distinguishing a slip from a mistake usually needs observation or asking what the person intended.',
    related: ['mode-errors', 'forcing-functions', 'mental-model', 'blameless-postmortem', 'error-message-design'],
    tags: ['human error', 'error prevention', 'diagnosis', 'human factors', 'incidents'],
  },

  {
    id: 'mode-errors',
    name: 'Mode Errors',
    aka: ['modal errors', 'mode confusion', 'wrong mode', 'caps lock problem'],
    origin: 'Larry Tesler\'s campaign against modes; Don Norman and Jef Raskin on mode errors',
    domains: ['design', 'engineering'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Errors where the same action does different things depending on a state the user has not noticed, so they do the right thing in the wrong mode.',
    useWhen: [
      'users typed into the wrong place because it was in a different state',
      'the same button does different things depending on some setting',
      'people did not realise they were editing the live version',
      'something got deleted because the app was in a selection state',
      'users keep getting confused about which state the tool is in',
    ],
    prompt:
      'Find the mode errors in this interface. List every mode: any state in which the same user action produces a different result (edit versus view, draft versus live, selection mode, tool modes, toggles like caps lock, test versus production environments, filtered versus unfiltered views). For each mode, assess how visible it is at the user\'s locus of attention (not just somewhere on screen), how long it persists, how the user entered it, and what the worst action in the wrong mode could do. Flag high-risk combinations: persistent, poorly signalled modes where a habitual action is destructive. Propose fixes in order of preference: remove the mode, make it quasi-modal (held, like a key held down, so it ends when released), make it visible where the user is looking, or make actions in that mode reversible. Finish with the single mode most likely to cause a serious error.',
    why:
      'Asking for visibility at the point of attention, persistence and worst-case action gives a real risk ranking, and the ordered fix list pushes toward removing modes rather than adding indicators.',
    watchOut:
      'Some modes are worth their cost because they make an expert workflow fast; the aim is to make them visible and safe, not to eliminate every mode.',
    related: ['modeless-design', 'slips-vs-mistakes', 'locus-of-attention', 'state-transition-testing'],
    tags: ['modes', 'human error', 'state', 'usability', 'raskin'],
  },

  {
    id: 'modeless-design',
    name: 'Modeless Design',
    aka: ['no modes', 'quasi-modes', 'spring-loaded modes', 'non-modal interaction'],
    origin: 'Larry Tesler at Xerox PARC and Apple; Jef Raskin, The Humane Interface',
    domains: ['design', 'product'],
    intents: ['plan', 'ideate'],
    oneLiner:
      'Design interfaces where actions mean the same thing everywhere, using quasi-modes and inline editing instead of persistent states that change behaviour.',
    useWhen: [
      'there is an edit button you must press before you can change anything',
      'popups block the rest of the screen for minor choices',
      'users must remember which state the tool is in',
      'we want the tool to feel faster and less fiddly',
      'too many dialogs interrupt the main flow',
    ],
    prompt:
      'Redesign this flow to be as modeless as is practical. Inventory every modal state: blocking dialogs, separate edit modes, tool selections that persist, wizards that lock the rest of the interface. For each, decide whether to eliminate it (inline editing, autosave, actions that are always available), convert it to a quasi-mode (active only while a key or gesture is held, ending automatically), convert a blocking modal to a non-blocking panel or popover, or keep it with justification (genuinely needing focused attention, such as authentication or irreversible confirmation). Spell out the replacement interaction for each, including how undo works once explicit save and cancel disappear. Note any risk the change introduces, such as accidental edits without an edit mode, and how the design catches them. End with a before and after count of modes and the user-facing benefit.',
    why:
      'The four outcomes for each mode (remove, quasi-mode, non-blocking, justify) give a structured redesign rather than a slogan, and requiring an undo story addresses the main risk of going modeless.',
    watchOut:
      'Removing an edit mode can increase accidental changes in content people mostly read; modeless works best when undo is robust.',
    related: ['mode-errors', 'direct-manipulation', 'locus-of-attention', 'command-pattern'],
    tags: ['modes', 'dialogs', 'interaction design', 'undo', 'tesler'],
  },

  {
    id: 'locus-of-attention',
    name: 'Locus of Attention',
    aka: ['point of attention', 'focus of attention', 'single locus of attention', 'where the user is looking'],
    origin: 'Jef Raskin, The Humane Interface',
    domains: ['design', 'product'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'People attend to one thing at a time, so status, warnings and feedback only work if they appear where the user is already looking.',
    useWhen: [
      'the error message is on screen but nobody sees it',
      'status is shown in a corner that people ignore',
      'users miss that something saved or failed',
      'warnings appear far from the thing being edited',
      'people say I never noticed that',
    ],
    prompt:
      'Audit this interface against Raskin\'s locus of attention. For each key task, trace where the user\'s attention is at each moment (the field they are typing in, the item they are dragging, the cursor, the thing they just clicked). Then list every piece of status, feedback, warning or error the system produces and record where it appears relative to that locus, how long it lasts and whether it changes anything the user is currently looking at. Flag information that appears outside the locus at the moment it matters: toasts in a far corner, banners at the top of a long page, status bars, icons that change silently. For each, propose moving the signal to the locus (inline next to the field, on the dragged object, in the button that was pressed) or making it persist until the user\'s attention naturally returns. Distinguish signals that must be noticed now from ones that can wait.',
    why:
      'Tracing the user\'s attention step by step gives the model a concrete position to compare each message against, which is far more actionable than "make errors more visible".',
    watchOut:
      'Attention is inferred, not observed; eye tracking or session recordings will reveal places where the assumed locus is wrong.',
    related: ['change-blindness', 'banner-blindness', 'mode-errors', 'visual-hierarchy', 'form-ux-validation'],
    tags: ['attention', 'feedback', 'status', 'raskin', 'errors'],
  },

  {
    id: 'microinteractions',
    name: 'Microinteractions',
    aka: ['micro-interactions', 'trigger rules feedback loops', 'small interaction details', 'interaction moments'],
    origin: 'Dan Saffer, Microinteractions: Designing with Details',
    domains: ['design', 'product', 'engineering'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Design each single-purpose moment, like a toggle, a like or a password field, as a small system of trigger, rules, feedback, and loops and modes.',
    useWhen: [
      'the big flows are fine but the small details feel cheap',
      'a toggle or like button behaves oddly in edge cases',
      'nobody specified what happens on the second click',
      'engineers are guessing at the details of a small interaction',
      'the product works but has no polish',
    ],
    prompt:
      'Specify this interaction using Saffer\'s microinteraction structure. Trigger: what starts it (user-initiated control or system condition), how it is discovered, and what it looks like at rest. Rules: exactly what happens, in what order, with what constraints, including the edge cases (pressed twice, pressed while loading, offline, no permission, empty input). Feedback: what the user sees, hears or feels at each rule step, using the least amount needed and reusing what is already on screen before adding new elements. Loops and modes: what changes on repeat use, over time or for returning users, and any mode the interaction introduces. Write it as a spec an engineer could build without guessing. Then identify one place the existing version could be made more humane: smart defaults, remembering the last choice, or bringing data the system already has into the interaction.',
    why:
      'Saffer\'s four parts turn a vague request for polish into a complete specification, and the explicit edge cases (double press, loading, offline) are exactly what models skip when asked to describe a button.',
    watchOut:
      'Polishing microinteractions cannot rescue a flow that is wrong at the macro level; check the journey first.',
    related: ['functional-motion', 'feedforward', 'instant-feedback', 'empty-state-design', 'user-journey-mapping'],
    tags: ['interaction design', 'details', 'polish', 'specification', 'saffer'],
  },

  {
    id: 'functional-motion',
    name: 'Functional Motion',
    aka: ['meaningful motion', 'motion design for UI', 'transition design', 'purposeful animation'],
    origin: 'Interface motion guidance in Material Design and Apple Human Interface Guidelines; Val Head and Rachel Nabors on UI animation',
    domains: ['design', 'engineering'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Use animation to explain what changed, where things came from and went, and how elements relate, rather than as decoration.',
    useWhen: [
      'content jumps around and users lose their place',
      'animations feel slow and decorative',
      'people do not notice that a list changed',
      'opening a panel feels disorienting',
      'we added animation and it made the product feel worse',
    ],
    prompt:
      'Audit the motion in this interface and propose a functional motion spec. For each state change (item added or removed, panel opened, view navigated, list reordered, content loaded), state what the user needs to understand: where it came from, where it went, what caused it, or what is related to what. Assign motion only where it serves that: spatial continuity (the element travels from source to destination), causality (the change originates from the control that triggered it), relationship (parent and child expand from each other), or attention (a single, brief cue to a change outside the locus of attention). Remove or shorten motion that serves none of these. Give durations (most interface transitions in roughly the 150 to 300 ms range, longer for larger distances), easing (decelerate into view, accelerate out), and interruptibility. Require a reduced-motion alternative that preserves meaning with cross-fades or instant changes.',
    why:
      'Tying every animation to a job (continuity, causality, relationship, attention) gives the model a reason to delete as well as add, and the reduced-motion requirement keeps accessibility in the spec.',
    watchOut:
      'Durations are rules of thumb, not laws; test on real devices, and remember vestibular disorders make some motion actively harmful.',
    related: ['easing-curves', 'change-blindness', 'microinteractions', 'perceived-performance', 'accessibility-audit'],
    tags: ['motion', 'animation', 'transitions', 'interface', 'reduced motion'],
  },

  {
    id: 'forgiving-input-formats',
    name: 'Forgiving Input Formats',
    aka: ['liberal input parsing', 'robustness principle for forms', 'accept any reasonable format', 'Postel\'s law for UX'],
    origin: 'Jon Postel\'s robustness principle applied to forms; Luke Wroblewski, Web Form Design; Patrick McKenzie, Falsehoods Programmers Believe About Names',
    domains: ['design', 'engineering'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Accept dates, phone numbers, names, card numbers and addresses the way people naturally type them, and normalise on your side instead of rejecting them.',
    useWhen: [
      'the form rejects the phone number because of a space or bracket',
      'people get errors for typing a date the way they normally write it',
      'our name field rejects real names with apostrophes or accents',
      'users paste a card number and it fails',
      'validation errors are mostly formatting complaints',
    ],
    prompt:
      'Review every input in this form and make it forgiving. For each field, list the formats real people will type or paste (spaces, dashes, brackets, leading zeros, country codes, different date orders, full-width digits, trailing whitespace, autofill output) and specify how the system will normalise them silently. Separate formatting from validity: strip and reformat what is unambiguous, ask only when the input is genuinely ambiguous (03/04 could be two dates) or genuinely invalid. Challenge assumptions about names (single names, apostrophes, hyphens, non-Latin scripts, very long or very short), addresses (no postcode, multiple lines) and phone numbers (international, extensions). Recommend input masks only where they do not block paste or editing. Give the user-visible format hint for each field and the error message for the residual invalid cases. List the current rejections that should become silent normalisation.',
    why:
      'Distinguishing formatting from validity is the key expert move; without it a model writes stricter regexes. The prompts about names and pasting bring in the well-known real-world failure cases.',
    watchOut:
      'Being liberal in what you accept can hide genuinely ambiguous input; normalising 03/04 silently to the wrong date is worse than asking.',
    related: ['form-ux-validation', 'internationalization', 'error-message-design', 'character-encoding-issues'],
    tags: ['forms', 'input', 'validation', 'robustness', 'usability'],
  },

  {
    id: 'intentional-friction',
    name: 'Intentional Friction',
    aka: ['positive friction', 'deliberate friction', 'speed bumps in UX', 'good friction'],
    origin: 'Design practice discussed by researchers and practitioners in responsible and behavioural design',
    domains: ['design', 'product'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Add deliberate effort at specific moments, like typing a name to delete or a pause before posting, where speed would cause harm or regret.',
    useWhen: [
      'everything is one click and people do irreversible things by accident',
      'users regret sending or posting things too fast',
      'we optimised the flow and now mistakes are more costly',
      'deleting the whole account is as easy as liking a post',
      'how do we slow people down only where it matters',
    ],
    prompt:
      'Decide where this product should add friction on purpose and where it should remove it. List the actions in the flow and score each on irreversibility, impact on others, financial or privacy cost, and likelihood of regret. For the high-scoring ones, choose the lightest friction that works: a confirmation naming the specific consequence, typing the resource name, a short delay or cooling-off period, an undo window instead of a prompt, a review step, a second person approving. Match the strength of friction to the stakes, and prefer reversibility over prompts where possible, because habitual confirmations get clicked through. For every friction point, say what behaviour it is meant to change and how we would measure whether it works. Separately list friction that exists today and serves no one, to remove. Be explicit about friction that would only serve the business at the user\'s expense, and reject it.',
    why:
      'Scoring actions on stakes and matching friction strength forces calibrated choices, and the rule to prefer undo over prompts reflects the expert finding that confirmations become habitual.',
    watchOut:
      'Friction is easy to justify and hard to remove; it can slide into obstruction or a retention trick if the user benefit is not explicit.',
    related: ['destructive-confirmation', 'forcing-functions', 'dark-patterns', 'hold-to-confirm'],
    tags: ['friction', 'confirmation', 'safety', 'behaviour', 'ethics'],
  },

  {
    id: 'dark-patterns',
    name: 'Dark Patterns',
    aka: ['deceptive design', 'deceptive patterns', 'manipulative UX', 'anti-patterns in consent'],
    origin: 'Harry Brignull, 2010; later academic taxonomies and regulator guidance on deceptive design',
    domains: ['design', 'product', 'writing'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Interface tricks that steer people into choices against their interests, such as hidden costs, confirmshaming, roach motels and pre-ticked boxes.',
    useWhen: [
      'cancelling is much harder than signing up',
      'the decline button says no thanks I do not want to save money',
      'extra items or charges appear at checkout',
      'the cookie banner makes accepting easy and refusing hard',
      'growth wants us to make unsubscribing harder',
    ],
    prompt:
      'Audit this flow for deceptive design. Check against the established patterns: sneaking (hidden costs, items added to basket, drip pricing), obstruction (roach motel cancellation, hard-to-find opt-outs), interface interference (visual hierarchy favouring the business choice, disguised ads, trick questions, double negatives, pre-ticked boxes), confirmshaming, forced action (account required, bundled consent), nagging, false urgency and scarcity, and asymmetric consent (accept in one click, reject in five). For each finding, quote the element, name the pattern, explain who it harms and how, and note regulatory exposure in general terms (consumer protection, data protection consent rules) without giving legal advice. Propose a fair alternative that still meets the legitimate business goal. Include a symmetry check: compare the effort to opt in with the effort to opt out, in clicks and screens.',
    why:
      'A named taxonomy makes the model check systematically instead of spotting only obvious tricks, and the symmetry check is a concrete, quantifiable test that is hard to argue with.',
    watchOut:
      'Not every persuasive design is deceptive; the line is whether the user would agree with the choice if they fully understood it. Legal standards vary by jurisdiction.',
    related: ['intentional-friction', 'visual-hierarchy', 'banner-blindness', 'consistency-and-standards'],
    tags: ['ethics', 'deceptive design', 'consent', 'conversion', 'trust'],
  },

  {
    id: 'command-palette',
    name: 'Command Palette',
    aka: ['command bar', 'command K menu', 'quick actions launcher', 'go to anything'],
    origin: 'Keyboard launchers and editor palettes such as Sublime Text and VS Code; later web apps adopting Cmd or Ctrl plus K',
    domains: ['design', 'product', 'engineering'],
    intents: ['plan', 'structure'],
    oneLiner:
      'A searchable, keyboard-invoked list of every action and destination, giving power users speed without cluttering the interface.',
    useWhen: [
      'power users dig through nested menus for actions they use daily',
      'power users want to do everything from the keyboard',
      'we keep adding toolbar buttons for rarely used actions',
      'people cannot remember where a setting lives',
      'we want a fast way to jump between records',
    ],
    prompt:
      'Design a command palette for this product. Specify: how it is invoked (shortcut and a visible entry point so it is discoverable), what it indexes (actions, navigation destinations, records, settings, recent items) and how results are grouped and ranked (fuzzy matching, synonyms and aliases for actions, recency and frequency, context of the current screen). Define how actions with parameters work (nested steps, inline arguments), how keyboard shortcuts are displayed beside each command so the palette teaches them, and what happens on empty query (recent and suggested actions). Cover permissions (do not list what the user cannot do), destructive commands (confirmation or undo), screen reader and focus behaviour, and performance with large datasets. Be explicit that the palette complements, not replaces, visible navigation for new users. End with a starting list of commands and aliases.',
    why:
      'Requiring discoverability, aliases and shortcut hints steers away from a bare search box toward a palette that actually teaches the product, which is the expert pattern.',
    watchOut:
      'A palette helps people who know what they want; it does nothing for those who do not know a capability exists, so visible navigation still matters.',
    related: ['keyboard-navigation', 'recognition-over-recall', 'information-architecture', 'hicks-law', 'spatial-memory'],
    tags: ['keyboard', 'search', 'power users', 'navigation', 'shortcuts'],
  },

  {
    id: 'spatial-memory',
    name: 'Spatial Memory',
    aka: ['stable layout', 'muscle memory', 'positional consistency', 'stable placement'],
    origin: 'HCI research on spatial memory and adaptive menus; widely cited in Raskin and in usability guidance on stable layouts',
    domains: ['design', 'product'],
    intents: ['critique', 'decide'],
    oneLiner:
      'People learn where things are, so keeping controls and content in stable positions lets them act from memory without reading.',
    useWhen: [
      'users hate that the menu reorders itself',
      'after the redesign experienced users are suddenly slow',
      'buttons move depending on what is selected',
      'the most-used items list keeps shuffling',
      'people miss-click because something moved under their cursor',
    ],
    prompt:
      'Assess this interface for spatial stability. Identify every element whose position changes: menus that reorder by recency or frequency, toolbars that change with selection, lists that re-sort when data updates, buttons that shift when content loads, responsive layouts that rearrange at common sizes, and items that move during a redesign. For each, judge how often users access it from memory and the cost when it moves (slower lookups, wrong clicks, lost trust). Recommend fixes: fixed positions with disabled rather than hidden states, separate stable areas from adaptive suggestion areas, reserve space for content that loads late to prevent layout shift, and only re-sort on explicit user action. For a redesign, propose how to preserve the positions of the most-used controls or offer a transition path. Note where motion can help users track an element that must move.',
    why:
      'Listing the specific sources of instability (recency menus, selection toolbars, late loading) gives the model a checklist, and the "disabled rather than hidden" rule is a precise, testable recommendation.',
    watchOut:
      'Stability can conflict with relevance and with small screens; some adaptation is worthwhile if it happens in a clearly separate area.',
    related: ['adaptive-vs-adaptable-ui', 'consistency-and-standards', 'core-web-vitals', 'recognition-over-recall'],
    tags: ['layout', 'memory', 'consistency', 'expert users', 'stability'],
  },

  {
    id: 'information-density',
    name: 'Information Density',
    aka: ['data density', 'compact versus comfortable', 'density modes', 'whitespace trade-off'],
    origin: 'Edward Tufte on data density; long-running practice in professional tools, trading terminals and dense dashboards',
    domains: ['design', 'product', 'data'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Decide how much information belongs on a screen based on the user\'s expertise, task and need to compare, rather than defaulting to airy or cramped.',
    useWhen: [
      'expert users say they have to scroll forever to see anything',
      'the new design looks clean but shows half as much',
      'the dashboard is a wall of numbers nobody can read',
      'should this table be compact or spacious',
      'we cannot compare things because they are on different screens',
    ],
    prompt:
      'Decide the right density for this screen. First describe the users and tasks: frequency of use, expertise, whether the task is scanning, comparing, monitoring or editing, and screen sizes. Then assess the current design: how many meaningful data points are visible at once, how much space is decorative padding, and whether comparisons the user needs are visible together or split across pages. Recommend a target density and how to achieve it legibly: tighter row heights with strong alignment, typographic hierarchy instead of boxes, grouping with whitespace rather than borders, tabular numerals, removing redundant labels and chrome. Where users vary, propose density settings (compact and comfortable) and which should be default. Identify the point beyond which more density hurts: touch target size, accessibility, unfamiliar users. Give specific measurements, not adjectives.',
    why:
      'Anchoring density to task and expertise stops the model defaulting to the fashionable spacious look, and demanding measurements forces a concrete answer.',
    watchOut:
      'Dense layouts can fail accessibility and touch-target requirements; density is a property of the task and user, not a universal good.',
    related: ['visual-hierarchy', 'data-ink-ratio', 'fitts-law', 'progressive-disclosure-ui', 'cognitive-load-types'],
    tags: ['layout', 'dashboards', 'tables', 'whitespace', 'expert users'],
  },

  {
    id: 'progressive-reduction',
    name: 'Progressive Reduction',
    aka: ['fading guidance', 'interface that simplifies as you learn', 'scaffolding removal', 'experience-based UI'],
    origin: 'Coined by Allan Grinshtein at LayerVault, around 2013',
    domains: ['design', 'product'],
    intents: ['plan', 'ideate'],
    oneLiner:
      'Gradually remove labels, hints and hand-holding as a person becomes proficient, so the interface gets lighter for experts without abandoning beginners.',
    useWhen: [
      'the tooltips and labels that help new users annoy experienced ones',
      'long-term users want a cleaner screen',
      'our onboarding hints never go away',
      'icons need labels for newcomers but take too much space',
      'we design for first use and forget the hundredth',
    ],
    prompt:
      'Design a progressive reduction plan for this interface. Identify the scaffolding that helps new users (text labels beside icons, coach marks, explanatory copy, confirmation steps, empty-state guidance). For each, define the proficiency signal that justifies reducing it (number of successful uses of that specific feature, not just account age), what the reduced state looks like (icon only, shorter label, hint on hover), and how it comes back after a long absence or when the user seems stuck. Keep reductions per feature rather than global, make them reversible in settings, and never remove information needed for accessibility, such as accessible names. Specify the instrumentation needed to measure proficiency and to check that reduction does not increase errors. Point out any scaffolding that should never be reduced because it carries safety or consent information.',
    why:
      'Requiring per-feature proficiency signals and a regression path stops the naive version where the interface strips itself after a fixed time and strands returning users.',
    watchOut:
      'Shifting interfaces can undermine spatial memory and confuse people who share accounts or return after a break; keep layout stable while reducing labels.',
    related: ['progressive-disclosure-ui', 'adaptive-vs-adaptable-ui', 'spatial-memory', 'empty-state-design'],
    tags: ['onboarding', 'expert users', 'labels', 'learnability', 'personalisation'],
  },

  {
    id: 'adaptive-vs-adaptable-ui',
    name: 'Adaptive vs Adaptable Interfaces',
    aka: ['adaptive interfaces', 'adaptable interfaces', 'automatic versus user customisation', 'personalisation control'],
    origin: 'HCI research on adaptive user interfaces and user-controlled customisation, including work by Findlater and McGrenere',
    domains: ['design', 'product'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Choose between the system changing itself for the user (adaptive) and giving users control to change it (adaptable), with predictability as the deciding factor.',
    useWhen: [
      'should the app personalise itself or let people customise it',
      'users complain the menus change on their own',
      'nobody uses our customisation settings',
      'the recommendations rearrange the screen unpredictably',
      'we want personalisation without confusing people',
    ],
    prompt:
      'Decide how this product should handle personalisation, distinguishing adaptive (system changes the interface automatically) from adaptable (user changes it explicitly). For each candidate area (navigation, toolbars, home screen, defaults, content ordering), assess predictability, the cost of a wrong adaptation, how much users would actually customise if given the option, and whether the signal for adaptation is reliable. Recommend one of: fixed, adaptable, adaptive in a separate clearly labelled area (such as a recent or suggested section beside a stable one), or mixed-initiative (the system suggests a change and the user accepts it). For every adaptive behaviour, specify how the user sees why it happened, how they undo or turn it off, and how it avoids moving things people rely on. Note that defaults chosen well are often worth more than any customisation feature.',
    why:
      'Forcing the choice per area with mixed-initiative as an option stops the model from treating personalisation as a single on-off decision, and the explain-and-undo requirement addresses the main failure of adaptive UIs.',
    watchOut:
      'Adaptivity depends on good data; with sparse or noisy signals it mostly produces unpredictability. Customisation features are often used by only a small minority.',
    related: ['spatial-memory', 'progressive-reduction', 'context-aware-interfaces', 'trust-calibration'],
    tags: ['personalisation', 'customisation', 'predictability', 'settings', 'adaptive ui'],
  },

  {
    id: 'context-aware-interfaces',
    name: 'Context-Aware Interfaces',
    aka: ['context-aware computing', 'situational awareness in apps', 'contextual UI', 'context sensing'],
    origin: 'Ubiquitous computing research, including Schilit, Adams and Want, and Anind Dey\'s definition of context',
    domains: ['design', 'product', 'engineering'],
    intents: ['ideate', 'critique'],
    oneLiner:
      'Interfaces that use location, time, activity, device and history to adjust what they show, while staying predictable and respecting privacy.',
    useWhen: [
      'the app shows the same thing whether I am at home or travelling',
      'we have location and calendar data but do nothing useful with it',
      'the phone version should behave differently in the car',
      'notifications arrive at the wrong moment',
      'personalisation feels creepy rather than helpful',
    ],
    prompt:
      'Design context-aware behaviour for this product. List the context signals available (location, time, motion and activity, device and screen, connectivity, calendar, recent actions, ambient conditions) and for each, the inference it supports, how reliable that inference is, and what the user would expect. Propose specific adaptations, ranked by benefit and risk. For each, specify: the trigger, what changes, how the user can see why (a visible reason, not silent magic), how they override it, and what happens when the inference is wrong. Classify each signal by sensitivity and state the consent, retention and on-device processing approach. Flag adaptations that would feel intrusive or reveal information to people nearby. Prefer suggestions the user confirms over automatic changes where confidence is low.',
    why:
      'Separating signal, inference and reliability makes the model reason about wrong guesses, and the explicit privacy and visibility requirements stop it proposing creepy, opaque automation.',
    watchOut:
      'Context inference is often wrong, and the cost of a wrong guess (hiding something the user needs) usually outweighs the convenience of a right one.',
    related: ['adaptive-vs-adaptable-ui', 'interruption-timing', 'calm-technology', 'trust-calibration', 'data-minimization'],
    tags: ['context', 'personalisation', 'privacy', 'mobile', 'ubiquitous computing'],
  },

  {
    id: 'interface-metaphor',
    name: 'Interface Metaphor',
    aka: ['desktop metaphor', 'UI metaphor', 'conceptual metaphor in design', 'metaphor mismatch'],
    origin: 'Xerox PARC desktop metaphor; critiques and analysis by Alan Cooper, Don Norman and others',
    domains: ['design', 'product', 'writing'],
    intents: ['reframe', 'critique'],
    oneLiner:
      'Borrow a familiar real-world concept to explain a new system, knowing that the metaphor sets expectations the software must then honour or break deliberately.',
    useWhen: [
      'people do not understand what our product is',
      'we call it a folder but it behaves like a tag',
      'users expect it to work like the physical thing it resembles',
      'the naming of core objects confuses newcomers',
      'we need a way to explain a new kind of tool',
    ],
    prompt:
      'Analyse the metaphors in this product. Identify the governing metaphor (explicit or implied by names and visuals: desktop, inbox, folder, cart, canvas, feed, workspace) and the local metaphors for key objects and actions. For each, list the expectations it imports from the real-world source, then check which ones the software honours, which it breaks and which it extends beyond the source (the power the metaphor cannot explain). Flag breaks that cause errors or confusion (a folder that is really a tag, a trash that deletes immediately, a cart that does not keep items). For each break, recommend: change the behaviour to match, change the name and visual to a better-fitting metaphor, or drop the metaphor for a plain idiom the product teaches. Propose alternative metaphors if the governing one is wrong, with what each would make easier and harder to understand.',
    why:
      'Mapping imported expectations against actual behaviour turns metaphor from a branding choice into a testable model, and the three repair options give concrete next steps.',
    watchOut:
      'Metaphors help early learning but can cap capability; Cooper argued many good interfaces rely on learned idioms rather than literal metaphor.',
    related: ['mental-model', 'skeuomorphism', 'naming-as-design', 'consistency-and-standards'],
    tags: ['metaphor', 'naming', 'mental models', 'onboarding', 'concepts'],
  },

  {
    id: 'skeuomorphism',
    name: 'Skeuomorphism',
    aka: ['skeuomorphic design', 'realistic UI', 'flat versus skeuomorphic', 'neumorphism and flat design'],
    origin: 'Term from material culture studies; associated with early Apple iOS design and the shift to flat design around iOS 7 and Windows Metro',
    domains: ['design', 'product'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Making digital elements imitate the look and behaviour of physical objects, a trade between instant familiarity and visual weight, constraint and dated imitation.',
    useWhen: [
      'should our controls look like real buttons or flat shapes',
      'people cannot tell what is clickable in the flat design',
      'the realistic textures feel dated',
      'older or less technical users struggle with the minimal style',
      'we are debating realism for a music or note-taking tool',
    ],
    prompt:
      'Help me decide how realistic or flat this interface should be. Separate three layers that are often conflated: visual realism (texture, lighting, materials), behavioural realism (controls that behave like physical ones, such as knobs, page turns, pull handles), and signifier clarity (whether interactive elements look interactive). For each key element, judge whether familiarity from a physical counterpart helps the target users, whether the physical behaviour is actually efficient on this input device (a rotary knob is poor for a mouse), and whether flatness has removed signifiers. Recommend a position on the spectrum per element, typically keeping signifiers clear and behaviour efficient while letting visual realism follow brand. Flag any imitation that brings physical constraints without benefit. Consider accessibility (contrast, legibility on textured backgrounds) and how the choice will age.',
    why:
      'Splitting visual realism, behavioural realism and signifier clarity is the expert distinction; without it, the debate collapses into taste and misses that flat design\'s real failure was lost clickability.',
    watchOut:
      'Visual trends swing; ground the decision in user familiarity and signifier clarity rather than what currently looks modern.',
    related: ['interface-metaphor', 'signifiers', 'affordance', 'depth-and-elevation', 'skeuomorphic-game-ui'],
    tags: ['visual design', 'realism', 'flat design', 'signifiers', 'ui style'],
  },

  {
    id: 'depth-and-elevation',
    name: 'Depth and Elevation',
    aka: ['elevation system', 'shadows and z-index', 'material metaphor', 'layering in UI'],
    origin: 'Google Material Design elevation and material metaphor; Apple Human Interface Guidelines on layering and materials',
    domains: ['design', 'engineering'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Use a consistent system of shadow, layering and z-order to show what sits above what, what is interactive, and what is temporary.',
    useWhen: [
      'dropdowns and dialogs overlap in weird ways',
      'everything has a drop shadow and nothing stands out',
      'z-index values are random numbers in the code',
      'people cannot tell a modal from the page beneath it',
      'shadows do not work in dark theme',
    ],
    prompt:
      'Define an elevation system for this interface. Establish a small, ordered set of layers (for example base surface, raised cards, sticky headers, dropdowns and popovers, dialogs, toasts, overlays and tooltips) and for each give its meaning, its visual treatment (shadow, border, tint, blur or backdrop) and its z-index token. Explain what elevation communicates: interactivity, temporariness, focus and stacking order, and audit where the current design uses shadow decoratively without that meaning. Specify how elevation renders in dark theme, where shadows are weak and surface lightness or borders must carry it, and in high-contrast modes. Cover stacking conflicts: what happens when a dropdown opens inside a dialog, scrim behaviour, focus trapping for modal layers. Give tokens an engineer can use, replacing arbitrary z-index values.',
    why:
      'Tying each layer to a meaning gives the model a reason to remove decorative shadows, and requiring dark-theme and stacking-conflict rules covers where elevation systems usually break.',
    watchOut:
      'Elevation is a signal, not a style; too many levels dilute it, and shadow alone fails in dark and high-contrast themes.',
    related: ['visual-hierarchy', 'theming-and-dark-mode', 'design-system-governance', 'skeuomorphism', 'screen-stack'],
    tags: ['visual design', 'design system', 'layering', 'shadows', 'tokens'],
  },

  {
    id: 'change-blindness',
    name: 'Change Blindness',
    aka: ['inattentional blindness', 'missed updates', 'unnoticed changes', 'invisible gorilla effect'],
    origin: 'Perception research by Rensink, Simons and Levin; inattentional blindness by Mack and Rock and by Simons and Chabris',
    domains: ['design', 'research'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'People routinely fail to notice changes on a screen, especially during a page reload, scroll or other visual disruption, or when attending to something else.',
    useWhen: [
      'users did not notice the total changed after they edited the basket',
      'the page reloads and people miss what is different',
      'a new item appeared in the list and nobody saw it',
      'the error appeared but people swear it was not there',
      'live data updates silently and users act on stale assumptions',
    ],
    prompt:
      'Find where users are likely to miss changes in this interface. List every change the system makes while the user is working: recalculated totals, inserted or removed items, validation states, live data refreshes, content replaced after navigation or reload, status changes. For each, ask whether it happens during a visual disruption (full reload, scroll, modal close, layout shift), outside the user\'s focus of attention, or gradually. Classify the risk: change blindness (the change occurs during a disruption and is not compared) or inattentional blindness (it is visible but the user is busy with something else). Propose specific fixes: avoid full reloads for small changes, use a brief functional animation to draw attention to the changed element, highlight the delta temporarily, show before and after values, keep a persistent marker for unseen updates, and move critical changes into the locus of attention. Rank by consequence of missing the change.',
    why:
      'Distinguishing disruption-driven change blindness from attention-driven inattentional blindness gives two different remedy sets, which steers the model past the generic "make it more prominent".',
    watchOut:
      'Highlighting every change creates noise and trains users to ignore highlights; reserve it for changes that matter to the task.',
    related: ['locus-of-attention', 'functional-motion', 'banner-blindness', 'preattentive-attributes'],
    tags: ['attention', 'perception', 'feedback', 'live data', 'psychology'],
  },

  {
    id: 'banner-blindness',
    name: 'Banner Blindness',
    aka: ['ad blindness', 'ignored banners', 'alert blindness', 'notification blindness'],
    origin: 'Benway and Lane, 1998; extended by Nielsen Norman Group eye-tracking research',
    domains: ['design', 'product', 'writing'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'People learn to ignore anything that looks like an advert or a generic announcement, including important messages styled that way.',
    useWhen: [
      'we put the announcement in a big coloured box and nobody read it',
      'users miss the important notice at the top of the page',
      'the alert bar is always there so people stopped noticing it',
      'our promo looks like an ad and gets zero clicks',
      'critical warnings are ignored because there are so many banners',
    ],
    prompt:
      'Audit this page for messages users will filter out. List every banner, alert, promo, callout and notice: its position, styling, persistence and how many others compete with it. Flag those that sit in ad-like positions (top strip, right rail, between content blocks), use ad-like styling (boxed, saturated, with stock imagery), are permanent, or are one of several. For each important message, propose how to make it read as content rather than advertising: place it inline at the point it is relevant to the task, use the product\'s own type and components, make it specific to this user and moment, make it dismissible and actually go away, and limit the number of simultaneous notices. Recommend a policy for severity levels so critical warnings never share styling with marketing. Remove or consolidate messages that are not earning attention.',
    why:
      'Separating position, styling and persistence explains why a message is ignored, and the policy on severity styling prevents the common cause: marketing and critical alerts looking the same.',
    watchOut:
      'Making messages look like content can slide into disguised advertising, which is itself a deceptive pattern.',
    related: ['locus-of-attention', 'change-blindness', 'dark-patterns', 'notification-queue', 'scanning-patterns'],
    tags: ['attention', 'alerts', 'messaging', 'eye tracking', 'content design'],
  },
]
