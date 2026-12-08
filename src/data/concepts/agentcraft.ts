import type { Concept } from '../types'

export const agentCraft: Concept[] = [
  {
    id: 'closed-loop-check',
    name: 'Closed-Loop Check',
    aka: ['give it a check to run', 'verification loop', 'pass/fail check', 'self-verifying agent', 'keep going until it passes'],
    origin: 'Feedback control; Anthropic\'s Claude Code best practices',
    domains: ['meta', 'engineering'],
    intents: ['steer', 'diagnose'],
    oneLiner:
      'Hand the agent something it can run that comes back pass or fail, so it can find and fix its own mistakes instead of stopping when the work merely looks done.',
    useWhen: [
      'it said it was finished and it was not',
      'I end up being the test suite for everything it writes',
      'the agent stops as soon as the code looks plausible',
      'every mistake sits there until I happen to notice it',
      'I want to leave it working without watching every step',
      'it says it is done but the feature is still broken',
    ],
    prompt:
      'Before you start, tell me the command you will use to check this work and what passing looks like. If no such check exists, write one first: a test, a script that diffs output against a fixture, or a build that must exit cleanly. Then make the change, run the check, read the output, and fix what broke. Repeat until the check passes. Do not tell me you are done until it has passed, and when you do, paste the command you ran and the last lines of its output.',
    variants: [
      {
        label: 'For visual or UI work',
        prompt:
          'After each change, take a screenshot of the page and compare it against the mockup I gave you. List every visible difference, fix them, and screenshot again. Stop when the differences that remain are ones you would defend to a designer, and show me the final screenshot beside the mockup.',
      },
    ],
    why:
      'Without an external signal the only stopping rule a model has is its own sense that the output looks finished, which is exactly the judgement that fails. A runnable check turns "looks done" into "is done" and lets the agent iterate on real error messages instead of guesses.',
    watchOut:
      'An agent told to make a check pass can make the check weaker. Say the check itself is off limits, or review any edit to it.',
    related: ['eval-set-first', 'definition-of-done', 'evidence-not-claims', 'headless-run', 'red-green-refactor'],
    tags: ['agents', 'verification', 'testing', 'autonomy', 'claude code'],
  },

  {
    id: 'evidence-not-claims',
    name: 'Evidence, Not Claims',
    aka: ['show me the output', 'proof of done', 'receipts', 'trust but verify the agent'],
    origin: 'Anthropic\'s Claude Code best practices',
    domains: ['meta', 'engineering'],
    intents: ['steer', 'critique'],
    oneLiner:
      'Ask for the artefact that proves a result (the command and its output, the screenshot, the quoted line) rather than a sentence saying it worked.',
    useWhen: [
      'it says all tests pass and I have no idea if that is true',
      'the summary at the end sounds confident but I cannot check it',
      'I came back to a run I was not watching and only have its word',
      'it claimed to fix the bug and the bug is still there',
      'I keep rerunning things myself to confirm what it told me',
    ],
    prompt:
      'For every claim in your final report, attach the evidence. Tests passing means the exact command and the summary lines of its output. A fix working means the reproduction before and after. A page looking right means a screenshot. A fact from a document means the quoted line and where it came from. If you could not produce evidence for something, list it under "Unverified" instead of stating it as done.',
    why:
      'A model\'s summary is written by the same process that did the work, so it inherits the work\'s blind spots. Asking for raw output moves the check to something you can read in seconds, and the "Unverified" bucket gives the model a respectable place to put gaps instead of papering over them.',
    related: ['closed-loop-check', 'quote-then-answer', 'calibrated-uncertainty', 'read-before-you-claim'],
    tags: ['agents', 'verification', 'reporting', 'trust', 'ai'],
  },

  {
    id: 'clean-context-reviewer',
    name: 'Clean-Context Reviewer',
    aka: ['fresh-eyes review', 'reviewer subagent', 'writer and reviewer', 'independent review agent'],
    origin: 'Separation of author and reviewer in code review; Anthropic\'s Claude Code best practices',
    domains: ['meta', 'engineering'],
    intents: ['critique', 'steer'],
    oneLiner:
      'Have work reviewed by a separate session or subagent that never saw the reasoning behind it, checking against the spec rather than hunting for anything it can find.',
    useWhen: [
      'it grades its own work and always likes it',
      'the same conversation that wrote the bug keeps defending it',
      'I want a second opinion that is not anchored on the first draft',
      'the review comes back with a pile of nitpicks and misses the real gap',
      'I need to check that every requirement in the spec actually got built',
      'the model reviews its own pull request and approves everything',
    ],
    prompt:
      'Start a fresh reviewer that has not seen this conversation. Give it only the spec and the diff. Ask it to check that every requirement in the spec is implemented and that the listed edge cases have tests, and to report only gaps that affect correctness. Tell it to skip style and naming. Bring its findings back here, and for each one either fix it or explain in a line why it does not apply.',
    why:
      'A reviewer that shares the author\'s context also shares its assumptions, so it rationalises the same mistakes. A clean context sees only what was actually built. Scoping it to the spec and excluding style matters as much as the fresh eyes: a reviewer asked to find problems always finds some, and fixing every nitpick adds abstraction nobody needed.',
    watchOut:
      'It costs tokens and time, since the reviewer has to rebuild context. Save it for work where a missed requirement is expensive.',
    related: ['self-critique-loop', 'red-teaming', 'code-review-checklist', 'subagent-delegation'],
    tags: ['agents', 'review', 'subagents', 'quality', 'claude code'],
  },

  {
    id: 'deterministic-guardrails',
    name: 'Deterministic Guardrails',
    aka: ['hooks over instructions', 'enforce, don\'t ask', 'harness enforcement', 'make it a hook'],
    origin: 'Anthropic\'s Claude Code best practices (hooks, deny rules, managed settings)',
    domains: ['meta', 'engineering', 'security'],
    intents: ['steer', 'structure'],
    oneLiner:
      'Move any rule that must hold every single time out of the prompt and into something the harness enforces, such as a hook, a deny rule or CI, and leave the prompt for judgement calls.',
    useWhen: [
      'I keep writing NEVER in capitals and it still does it sometimes',
      'it edited a generated file it was told not to touch',
      'the rule works nearly every time and nearly is not good enough',
      'it forgot to run the formatter again',
      'my instructions file is full of rules that cannot have exceptions',
    ],
    prompt:
      'Go through my instructions and sort every rule into two lists. Guidelines: things where an exception could be right and you should use judgement. Invariants: things that must happen or never happen no matter what, like never reading .env, always running the formatter, never touching generated code. For each invariant, propose how to enforce it outside the prompt (a pre-tool hook, a deny rule, a Stop hook, a CI check) with the exact config. Then rewrite the instructions to keep only the guidelines.',
    why:
      'However a line is worded, whether a model follows it on a given turn is still the model\'s call. Repeated emphasis is the signal that a rule belongs in configuration. The reverse is useful too: preferences enforced as hard rules stop the model making the right exception.',
    related: ['emphasis-inflation', 'headless-run', 'definition-of-done', 'constraint-stacking'],
    tags: ['agents', 'hooks', 'permissions', 'guardrails', 'claude code'],
  },

  {
    id: 'clear-and-reprompt',
    name: 'Clear and Reprompt',
    aka: ['two-strike reset', 'start a fresh session', 'clear the context', 'rewrite the prompt instead'],
    origin: 'Anthropic\'s Claude Code best practices',
    domains: ['meta'],
    intents: ['steer', 'reframe'],
    oneLiner:
      'After two failed corrections, stop correcting: start a fresh conversation with one better prompt that folds in what the failures taught you.',
    useWhen: [
      'I have told it the same thing three times and it is still wrong',
      'every correction makes the answer worse in a new way',
      'the conversation is full of its own failed attempts',
      'it keeps drifting back to the approach I already rejected',
      'I am arguing with it instead of getting work done',
      'it keeps making the same mistake no matter how often I correct it',
    ],
    prompt:
      'We are going to start over. Before I clear this conversation, write the prompt I should have given you at the start. Fold in everything we learned: what I actually want, the approaches that failed and why, the constraints I had to repeat, and what done looks like. Keep it self-contained and under 300 words, with no history of this conversation, only what the next attempt needs to know.',
    why:
      'Each failed attempt stays in context and gets re-read on every turn, so the model keeps anchoring on the very output you are trying to move it off. A fresh session with a better prompt removes the anchor. Having the model draft that prompt turns the failures into specifications.',
    watchOut:
      'Read the drafted prompt before using it. It describes what the model thinks went wrong, which may not be the real reason.',
    related: ['context-handoff-brief', 'interview-me-first', 'context-rot', 'negative-space-prompting'],
    tags: ['prompting', 'context', 'iteration', 'reset', 'ai'],
  },

  {
    id: 'context-rot',
    name: 'Context Rot',
    aka: ['attention budget', 'context pollution', 'lost in the middle', 'long-context degradation'],
    origin: 'Chroma\'s context rot research; Anthropic\'s "Effective context engineering for AI agents"',
    domains: ['meta', 'engineering'],
    intents: ['diagnose', 'steer'],
    oneLiner:
      'A model\'s recall of what is in its context falls as the context grows, so treat context as a budget and keep only the smallest set of high-signal tokens.',
    useWhen: [
      'it got worse the longer the conversation went on',
      'it forgot a decision we made an hour ago',
      'I pasted in everything just in case and the answer got vaguer',
      'the agent is drowning in old tool output',
      'it follows instructions at the start and ignores them later',
    ],
    prompt:
      'Before we continue, audit what is in this context. List what is still needed for the task (decisions, constraints, the files that matter) and what is now noise (old tool output, abandoned approaches, documents we finished with). Then write a compact working summary of only the first list, under 400 words, with exact names and values. From here on, treat that summary as the source of truth and pull in files or results only when a step needs them.',
    why:
      'More context is not free: every token competes for the same attention, and irrelevant material actively dilutes what matters. Naming the problem gets the model to prune rather than just summarise, and to separate what is still live from what is history.',
    related: ['just-in-time-context', 'context-handoff-brief', 'clear-and-reprompt', 'structured-note-taking'],
    tags: ['context', 'long conversations', 'agents', 'attention', 'context engineering'],
  },

  {
    id: 'just-in-time-context',
    name: 'Just-in-Time Context',
    aka: ['load on demand', 'lightweight identifiers', 'agentic search', 'pointers not payloads'],
    origin: 'Anthropic\'s "Effective context engineering for AI agents"',
    domains: ['meta', 'engineering'],
    intents: ['steer', 'structure'],
    oneLiner:
      'Give the agent pointers (file paths, queries, links) and the tools to follow them, instead of loading everything up front.',
    useWhen: [
      'I paste the whole codebase into the prompt and it still misses things',
      'the context is full before the real work even starts',
      'most of what I gave it turned out to be irrelevant',
      'I am not sure which files matter so I include them all',
      'the agent runs out of room halfway through a long task',
    ],
    prompt:
      'Do not read everything first. Here are pointers to what might matter: [paths, queries, links]. Start from the narrowest one, and open a file or run a query only when the current step needs it. Use names, folder structure and search results to decide what to read next. Keep a short running list of what you looked at and why, and tell me if you find you need something I did not point you to.',
    why:
      'Loading everything up front spends the context budget before the model knows what is relevant. Pointers plus tools let it discover what matters the way a person browses a codebase, guided by names, folders and timestamps, and keep the window free for the work itself.',
    watchOut:
      'Exploring at run time is slower than having the answer pre-loaded. For small, stable reference material, a hybrid that loads the essentials up front is often better.',
    related: ['context-rot', 'progressive-disclosure', 'retrieval-grounding', 'context-priming'],
    tags: ['context', 'agents', 'retrieval', 'tools', 'context engineering'],
  },

  {
    id: 'structured-note-taking',
    name: 'Structured Note-Taking',
    aka: ['agentic memory', 'progress file', 'NOTES.md', 'scratchpad outside the context', 'state file'],
    origin: 'Anthropic\'s "Effective context engineering for AI agents" and prompting best practices',
    domains: ['meta', 'engineering'],
    intents: ['steer', 'plan'],
    oneLiner:
      'Have a long-running agent keep its progress, decisions and open items in a file outside the context window, so it can pick up where it left off after a reset or compaction.',
    useWhen: [
      'it lost track of what it had already done after the context filled up',
      'a multi-hour task keeps redoing finished steps',
      'the next session starts from scratch every time',
      'I cannot tell where a long-running job is up to',
      'it forgets the plan halfway through',
    ],
    prompt:
      'Keep a progress file at [path] for the whole task. Use a structured part for state that has to be exact (for example a JSON list of tasks with status pending, in progress or done) and a free-text part for notes: decisions and why, dead ends, what to try next. Update it after every meaningful step and commit it with the code. If the conversation resets, read this file and the recent git log first, then carry on from the next open item without redoing finished work.',
    why:
      'Context windows end or get summarised, and summaries drop detail. A file the agent writes for its future self survives both, and splitting exact state from prose notes means the parts that must not drift, like which tests pass, stay machine-checkable.',
    related: ['context-handoff-brief', 'plan-then-execute', 'context-rot', 'headless-run'],
    tags: ['agents', 'memory', 'long running', 'state', 'context engineering'],
  },

  {
    id: 'subagent-delegation',
    name: 'Subagent Delegation',
    aka: ['subagent architecture', 'fan out to subagents', 'isolated context workers', 'orchestrator and workers'],
    origin: 'Anthropic\'s "Effective context engineering for AI agents" and Claude Code docs',
    domains: ['meta', 'engineering'],
    intents: ['steer', 'plan'],
    oneLiner:
      'Hand focused side tasks to subagents with clean context windows and get short summaries back, so the main conversation keeps only conclusions.',
    useWhen: [
      'one wide search filled the whole conversation with file dumps',
      'I have several independent pieces that could run at the same time',
      'the test output is huge and I only need to know what failed',
      'the main thread keeps losing the plot under all the detail',
      'I want a worker that can read but not edit anything',
      'search results and logs flooded the conversation',
    ],
    prompt:
      'Split off the parts of this task that are independent and self-contained. For each, write a brief a newcomer could follow: the goal, what is already ruled out, where to look, and exactly what to return. Ask each worker for a summary under 200 words with file paths and line numbers, not raw output. Run the independent ones in parallel. Keep the decisions and the integration here. Do not delegate anything you could do in a few tool calls yourself.',
    why:
      'A subagent can burn tens of thousands of tokens exploring and hand back a few hundred, which keeps the main context clean. The brief is the whole of what the worker knows, so asking for one that a newcomer could follow is what keeps delegated work from coming back confidently wrong.',
    watchOut:
      'Each subagent costs tokens and has to rebuild context the main thread already has, and it is the same model, not a smarter one. It buys parallelism and isolation, not better answers.',
    related: ['clean-context-reviewer', 'context-rot', 'prompt-chaining', 'plan-then-execute'],
    tags: ['agents', 'subagents', 'parallelism', 'delegation', 'claude code'],
  },

  {
    id: 'right-altitude-prompting',
    name: 'Right Altitude Prompting',
    aka: ['goldilocks system prompt', 'heuristics over rules', 'principles not if-else'],
    origin: 'Anthropic\'s "Effective context engineering for AI agents"',
    domains: ['meta'],
    intents: ['steer', 'structure'],
    oneLiner:
      'Write instructions at the height between brittle if-then rules and vague exhortations: concrete heuristics that let the model handle cases you did not list.',
    useWhen: [
      'my system prompt is a giant list of special cases and it still breaks on new ones',
      'the instructions are so general it does whatever it likes',
      'every bug report turns into another rule in the prompt',
      'it follows the letter of the rule and misses the point',
      'the prompt has grown too long for anyone to maintain',
    ],
    prompt:
      'Review this prompt for altitude. Flag lines that are too low: hard-coded if-then logic for specific cases, which will break on the next case nobody listed. Flag lines that are too high: vague guidance like "be helpful" that gives no signal. Rewrite each flagged line as a heuristic that names the goal and the trade-off, so it generalises. Keep a few concrete examples where they teach the pattern. Return the revised prompt and a list of what you removed and why.',
    why:
      'Rules written for specific cases are fragile and accumulate without end. Platitudes assume shared context the model does not have. A heuristic that states the goal gives the model enough to reason about cases nobody anticipated, which is what a capable model is good at.',
    related: ['instructions-with-reasons', 'few-shot-examples', 'constraint-stacking', 'emphasis-inflation'],
    tags: ['prompting', 'system prompt', 'instructions', 'maintenance', 'context engineering'],
  },

  {
    id: 'instructions-with-reasons',
    name: 'Instructions With Reasons',
    aka: ['explain the why', 'add motivation', 'say why, not just what'],
    origin: 'Anthropic\'s prompting best practices',
    domains: ['meta', 'writing'],
    intents: ['steer'],
    oneLiner:
      'Attach the reason to each instruction, so the model can generalise to cases the rule did not spell out.',
    useWhen: [
      'it follows my rule in the obvious case and breaks it in a slightly different one',
      'the output technically meets the instructions but misses why I wanted them',
      'it applies a constraint where it makes no sense',
      'I have to keep adding near-duplicate rules for edge cases',
      'it does not understand who the output is for',
      'it only obeys the rule in the exact case I wrote down',
    ],
    prompt:
      'For each instruction I gave you, here is why it matters: [reason per instruction, for example "no ellipses, because this will be read aloud by a speech engine that cannot pronounce them"]. Use the reasons to decide what to do in cases the instructions do not cover. If following an instruction literally would defeat its reason in some case, follow the reason and tell me you did.',
    why:
      'A bare rule gives one data point; a rule with its purpose gives the model the goal, from which it can infer the right behaviour in neighbouring cases. Anthropic\'s own example is that "never use ellipses" works better once the model knows the text goes to a speech engine.',
    related: ['right-altitude-prompting', 'context-priming', 'constraint-stacking', 'interview-me-first'],
    tags: ['prompting', 'instructions', 'context', 'generalisation', 'ai'],
  },

  {
    id: 'emphasis-inflation',
    name: 'Emphasis Inflation',
    aka: ['stop shouting at the model', 'CRITICAL MUST overuse', 'overtriggering', 'all-caps instructions'],
    origin: 'Anthropic\'s prompting best practices and Claude Code docs',
    domains: ['meta'],
    intents: ['diagnose', 'steer'],
    oneLiner:
      'Prompts full of CRITICAL, MUST and ALWAYS make current models overreact to those lines; calm, plain instructions work better, and a rule that truly cannot bend belongs in enforcement.',
    useWhen: [
      'it uses the tool on every request even when it obviously should not',
      'my prompt has IMPORTANT in it a dozen times',
      'one rule is being applied so hard it breaks everything else',
      'it got overly cautious after I strengthened the wording',
      'the old prompt worked on the previous model and overcorrects now',
    ],
    prompt:
      'Rewrite this prompt to remove emphasis inflation. Replace every CRITICAL, MUST, ALWAYS, NEVER and all-caps phrase with a plain statement of when to do the thing and why, such as "use this tool when" rather than "you MUST use this tool". Keep the meaning. Then list any rule that genuinely cannot have exceptions, so I can enforce it outside the prompt instead of shouting about it.',
    why:
      'Emphasis was a workaround for older models that under-attended to instructions. More responsive models take it at face value and over-apply the shouted rule at the expense of everything else. Plain conditions restore proportion, and separating the true invariants shows which rules need a hook rather than capitals.',
    related: ['deterministic-guardrails', 'right-altitude-prompting', 'instructions-with-reasons', 'negative-space-prompting'],
    tags: ['prompting', 'system prompt', 'overtriggering', 'migration', 'ai'],
  },

  {
    id: 'read-before-you-claim',
    name: 'Read Before You Claim',
    aka: ['no speculation about unopened code', 'investigate before answering', 'grounded code answers'],
    origin: 'Anthropic\'s prompting best practices (minimising hallucinations in agentic coding)',
    domains: ['meta', 'engineering'],
    intents: ['steer', 'diagnose'],
    oneLiner:
      'Require the agent to open and read the code it is talking about before making any claim about it, and to say so when it has not.',
    useWhen: [
      'it described a function that does not exist',
      'the explanation of our code sounds plausible and is wrong',
      'it guessed at what a file contains instead of opening it',
      'it invented an API that our library does not have',
      'I asked about a specific file and got a generic answer',
      'it made up a function or method that is not in our code',
    ],
    prompt:
      'Do not speculate about code you have not opened. If I mention a file, function or config, read it before answering. If answering needs code you have not looked at, look first or say plainly that you have not read it. When you explain behaviour, cite the file and line it comes from. If the code contradicts what I said, tell me rather than going along with my description.',
    why:
      'Models fill gaps with the most plausible code, which is often what similar projects do and not what yours does. Making "read first" an explicit rule, and requiring file and line citations, turns a recall task into a lookup and makes any remaining guesses visible.',
    related: ['quote-then-answer', 'evidence-not-claims', 'context-priming', 'calibrated-uncertainty'],
    tags: ['agents', 'hallucination', 'coding', 'grounding', 'ai'],
  },

  {
    id: 'act-or-advise-dial',
    name: 'Act or Advise Dial',
    aka: ['default to action', 'proactive versus conservative', 'do it or suggest it', 'autonomy setting'],
    origin: 'Anthropic\'s prompting best practices',
    domains: ['meta'],
    intents: ['steer'],
    oneLiner:
      'Say explicitly whether the agent should make changes or only recommend them, because a model read literally will "suggest some changes" when you meant "make them", and the reverse.',
    useWhen: [
      'I asked it to improve the function and it only told me how',
      'it went ahead and edited files when I just wanted an opinion',
      'it keeps asking permission for every small step',
      'I want it to just do the obvious thing without checking in',
      'it changed far more than I expected from a quick question',
    ],
    prompt:
      'Set your default for this session to [act / advise]. Act: when my intent is clear, make the change rather than describing it; if my request is ambiguous, pick the most useful reading, do it, and tell me which reading you chose. Advise: do not edit anything; give me the analysis and the recommended change, and wait for me to say go. In either mode, stop and ask before anything that is hard to undo.',
    why:
      'Current models follow the verb you used precisely, so "can you suggest" yields suggestions even when you wanted edits. Naming the default removes that guesswork in both directions, and keeping a fixed carve-out for irreversible actions makes a proactive setting safe to use.',
    related: ['minimal-diff-edits', 'plan-then-execute', 'headless-run', 'interview-me-first'],
    tags: ['agents', 'autonomy', 'tool use', 'proactivity', 'ai'],
  },
]
