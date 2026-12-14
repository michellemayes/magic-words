import type { Concept } from '../types'

export const narrativeCraft: Concept[] = [
  {
    id: 'diegetic-sound',
    name: 'Diegetic Sound',
    aka: ['source sound', 'actual sound', 'non-diegetic sound', 'source music versus score', 'trans-diegetic sound'],
    origin: 'Film sound theory; the diegesis term comes from narratology (Genette, Souriau), applied to sound by film scholars such as Claudia Gorbman and Michel Chion',
    domains: ['writing', 'design'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Sort every sound by whether the characters in the world can hear it or only the audience can, and use the line between the two deliberately.',
    useWhen: [
      'the music in my video feels like it is telling people what to feel',
      'should this song be playing on the radio in the scene or over the top',
      'the sound mix feels flat and generic',
      'my product video has music wall to wall and nothing else',
      'I want a moment where the soundtrack becomes real',
    ],
    prompt:
      'Do a diegetic sound pass on this script, cut or storyboard. List every sound cue and label it diegetic (the characters can hear it: dialogue, room tone, a radio, footsteps), non-diegetic (only the audience hears it: score, narration, stingers) or deliberately ambiguous. For each, say what job it is doing: building place, carrying information, setting emotion or covering a cut. Flag score that is doing emotional work the images and performances should be doing, and stretches with no in-world sound at all, which usually feel weightless. Suggest at least one crossing: a source cue that swells into score, score that turns out to be playing in the room, or a hard drop to silence. Also check sound perspective: does the volume and colour of each diegetic sound match where the camera or listener is? Return a cue sheet with timing, category, purpose and the change you recommend.',
    why:
      'Forcing a label on every cue exposes the default habit of laying generic score over everything, and asking for the purpose of each cue makes the model reason about sound as storytelling rather than decoration.',
    watchOut:
      'The categories blur on purpose in good work, and some forms (music videos, explainers) are rightly non-diegetic throughout. Use the split to make choices visible, not to police them.',
    related: ['diegetic-ui', 'adaptive-music', 'ui-sound-design', 'breaking-the-fourth-wall'],
    tags: ['film', 'sound design', 'video', 'music', 'editing'],
  },

  {
    id: 'breaking-the-fourth-wall',
    name: 'Breaking the Fourth Wall',
    aka: ['direct address', 'aside to camera', 'metafiction', 'talking to the audience'],
    origin: 'Theatre term from the imagined wall between stage and audience, associated with Diderot; direct address runs from Shakespearean asides to Brecht and modern television',
    domains: ['writing', 'design'],
    intents: ['critique', 'ideate'],
    oneLiner:
      'Have a character or the work itself acknowledge the audience directly, which buys intimacy or comedy at the cost of immersion.',
    useWhen: [
      'should my narrator talk directly to the viewer',
      'the host looking into camera feels cheesy',
      'I want the brand video to wink at the audience',
      'the self-aware joke landed once and then got annoying',
      'how do I make the presenter feel like they are in on it with us',
    ],
    prompt:
      'Review every moment in this piece where it addresses the audience directly or acknowledges that it is a story, a video or an advert. For each one, say what it buys (complicity, a laugh, a confession, a shortcut through exposition, credibility through candour) and what it costs (immersion, stakes, the sense that the world continues without us). Distinguish a convention the form already permits, such as a presenter speaking to camera, from a true break that violates a frame the piece set up earlier; only the second carries real charge. Check that the rules are established early: if the narrator will turn to us, do it in the first minute. Flag breaks that are repeated so often they stop being breaks, and any that undercut an emotional beat that needed belief. Recommend which to keep, which to cut, and one place where a single well-timed break would do more work.',
    why:
      'Separating conventional direct address from a genuine frame violation stops the model treating every look to camera as daring, and the buys and costs framing produces a decision instead of a list of examples.',
    watchOut:
      'Audiences raised on knowing comedy are tired of the self-aware wink; for sincere material the cost is usually higher than it looks on the page.',
    related: ['alienation-effect', 'fourth-wall-ui', 'narrative-transportation', 'unreliable-narrator'],
    tags: ['direct address', 'film', 'theatre', 'presenting', 'tone'],
  },

  {
    id: 'montage',
    name: 'Montage',
    aka: ['montage sequence', 'Soviet montage', 'training montage', 'intellectual montage', 'time compression edit'],
    origin: 'Soviet film theory of the 1920s (Eisenstein, Kuleshov, Pudovkin); the Hollywood montage sequence is the later compression usage',
    domains: ['writing', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Cut a sequence of shots so that their juxtaposition creates a meaning or a passage of time that no single shot contains.',
    useWhen: [
      'I need to show months of progress in thirty seconds',
      'how do I cut a sequence that shows the team building the thing',
      'my sizzle reel is just a pile of nice shots',
      'the sequence has no shape, it just goes on',
      'I want two images side by side to say something neither says alone',
    ],
    prompt:
      'Plan this as a montage and say which kind it is: compression (time passes, a process completes), collision (two shots in sequence produce an idea, as in Eisenstein), or rhythmic (cutting to music or movement). For a compression montage, define the start state and end state and make every shot show measurable change between them; cut any shot that could sit anywhere in the order. For a collision montage, write each pair as A plus B equals idea and check the idea is legible without narration. Give the sequence an internal arc with a turn or setback two thirds through, otherwise it reads as a slideshow. Specify shot length trend (accelerating or slowing), the visual or sonic through-line that holds it together, and the image it lands on. Return a numbered shot list with duration, content and the change or idea each shot contributes.',
    why:
      'Naming the three kinds of montage forces a decision about what the sequence is for, and the A plus B test catches the commonest failure: a reel of attractive shots that add up to nothing.',
    watchOut:
      'Montage summarises, so it distances the audience from experience; if the struggle is the point, play it as a scene instead.',
    related: ['kuleshov-effect', 'eye-trace', 'show-dont-tell', 'story-spine'],
    tags: ['editing', 'film', 'video', 'pacing', 'sequence'],
  },

  {
    id: 'chekhovs-gun',
    name: 'Chekhov\'s Gun',
    aka: ['setup and payoff', 'planting and payoff', 'narrative economy', 'plant and pay off'],
    origin: 'Advice attributed to Anton Chekhov in letters and recollections: an element prominently introduced should be used',
    domains: ['writing'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Anything given prominence early creates a promise, so either pay it off later or stop drawing attention to it.',
    useWhen: [
      'readers keep asking what happened to that thing from chapter one',
      'my ending feels like it came out of nowhere',
      'there is a detail I lingered on and never used',
      'the twist feels unearned',
      'my talk introduces things it never comes back to',
    ],
    prompt:
      'Audit this draft for setups and payoffs. List every element given emphasis (a lingering description, an object handled, a skill mentioned, a line repeated, a question raised) and find where, if anywhere, it pays off. Produce three lists: orphan setups that promise and never deliver; unplanted payoffs that arrive without preparation and so feel like convenience; and good pairs. For orphans, recommend either a payoff or reducing the emphasis so no promise is made. For unplanted payoffs, propose where to plant the element earlier, in a way that serves a different purpose in its own scene so the plant does not announce itself. Note the distance between plant and payoff; too close and it is obvious, too far and the reader has forgotten. Apply the same audit to a presentation or essay if that is what this is.',
    why:
      'Asking for both directions, orphan setups and unplanted payoffs, catches the twin failures; most prompts only look for loose threads. The instruction that a plant should do a second job is the craft distinction that stops payoffs being telegraphed.',
    watchOut:
      'Strict economy makes fiction feel engineered. Red herrings and texture are legitimate, as long as they are weighted as texture rather than as promises.',
    related: ['foreshadowing', 'dramatic-irony', 'story-spine', 'hero-props'],
    tags: ['setup', 'payoff', 'plot', 'fiction', 'editing'],
  },

  {
    id: 'foreshadowing',
    name: 'Foreshadowing',
    aka: ['prefiguring', 'planting clues', 'narrative hints', 'advance mention'],
    origin: 'Long-standing literary device, discussed by narratologists such as Gérard Genette under prolepsis and advance mention',
    domains: ['writing'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Hint at what is coming early enough that the later event feels inevitable in hindsight without being predictable in advance.',
    useWhen: [
      'the ending feels random',
      'everyone guesses the twist by page ten',
      'how do I prepare the reader for a dark turn without spoiling it',
      'the tone shift in act three feels jarring',
      'I want the second viewing to reward people',
    ],
    prompt:
      'Plan the hints for the key turn in this story. First state the turn in one line. Then design three to five hints across the work at different registers: a thematic echo, an image or motif, a line of dialogue that reads one way now and another way later, a structural mirror, and a tonal tremor that prepares the audience emotionally. Each hint must have a plausible surface reason to exist so it hides in plain sight. Calibrate: say which hints a first-time reader should half-notice and which only a re-reader will catch. Flag any existing hint that is so heavy it gives the game away, and any turn that has no preparation at all. Distinguish this from setup and payoff of a specific object: here the aim is for the audience to feel the shape of the future, not to find the key. Return the hints in story order with placement and intended effect.',
    why:
      'Asking for hints at different registers and calibrating first-read versus re-read visibility moves the model past the clumsy ominous-line approach it defaults to.',
    watchOut:
      'Over-foreshadowing is more common than under; genre-savvy audiences read every lingering shot as a clue.',
    related: ['chekhovs-gun', 'dramatic-irony', 'in-medias-res', 'story-spine'],
    tags: ['plot', 'fiction', 'twist', 'structure', 'screenwriting'],
  },

  {
    id: 'dramatic-irony',
    name: 'Dramatic Irony',
    aka: ['suspense through knowledge', 'Hitchcock bomb under the table', 'audience knows more', 'tragic irony'],
    origin: 'Greek tragedy (Sophocles\' Oedipus is the classic case); Alfred Hitchcock\'s bomb-under-the-table explanation of suspense versus surprise',
    domains: ['writing', 'design'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Let the audience know something a character does not, so tension comes from watching them walk towards it.',
    useWhen: [
      'my scene has no tension until the reveal',
      'should I tell the audience the secret now or save it',
      'the surprise only works once',
      'I want people to shout at the screen',
      'my case study is boring because the outcome is hidden till the end',
    ],
    prompt:
      'Look at where information sits in this story and whether dramatic irony would serve it better than surprise. Map, scene by scene, what the audience knows against what each character knows. For each key secret, compare two versions: hidden until the reveal (a jolt of surprise, lasting seconds) versus disclosed early to the audience only (sustained suspense for the whole stretch in between). Recommend which, and if disclosing, where and how the audience learns it. Then build the scenes that exploit the gap: moments where a character says something with a double meaning, nearly discovers the truth, or acts confidently on a false belief. Make sure the audience\'s knowledge is unambiguous; irony fails if viewers are unsure what they know. Return the knowledge map and revised scene beats.',
    why:
      'The knowledge map is a concrete artefact the model can build and check, and the explicit surprise versus suspense trade forces a structural recommendation instead of generic tension tips.',
    watchOut:
      'Disclosing early sacrifices the twist entirely; mysteries and some reveals genuinely need withholding. It also fails if the character\'s ignorance looks like stupidity.',
    related: ['foreshadowing', 'unreliable-narrator', 'narrative-point-of-view', 'chekhovs-gun'],
    tags: ['suspense', 'plot', 'screenwriting', 'information', 'tension'],
  },

  {
    id: 'suspension-of-disbelief',
    name: 'Suspension of Disbelief',
    aka: ['willing suspension of disbelief', 'internal consistency', 'plausibility', 'buying the premise'],
    origin: 'Samuel Taylor Coleridge, Biographia Literaria (1817); Tolkien later reframed it as secondary belief in On Fairy-Stories',
    domains: ['writing', 'design'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Audiences will accept a large impossible premise but reject small inconsistencies within it, so spend credibility on the premise and keep everything else true to its rules.',
    useWhen: [
      'people accept the dragons but complained about the train timetable',
      'readers say it broke the spell',
      'the future scenario feels fake',
      'my concept video makes people roll their eyes',
      'a plot hole is getting all the comments',
    ],
    prompt:
      'Diagnose where this piece loses the audience\'s belief. First write down the premise the audience is being asked to grant, the one big impossible or unproven thing. Then list everything else that asks for credit: coincidences, convenient technology, out-of-character choices, implausible logistics, glossy demo moments where nothing goes wrong, details that contradict the rules set up earlier. Rate each by how much belief it costs. Distinguish what the audience will grant freely (the premise, genre conventions) from what they will not (inconsistency with established rules, characters behaving stupidly to serve the plot, real-world details any expert would catch). For each costly item, propose a fix: plant it earlier, give it a price, show friction, or cut it. Keep one large ask; remove the small ones.',
    why:
      'The one large ask principle gives the model a decision rule, and listing glossy frictionless moments makes it useful for product films and speculative pieces as well as fiction.',
    watchOut:
      'Some forms run on stylisation (farce, musicals, fable) where realism checks miss the point; judge consistency against the work\'s own rules, not against reality.',
    related: ['narrative-transportation', 'world-bible', 'design-fiction', 'iceberg-theory'],
    tags: ['plausibility', 'worldbuilding', 'fiction', 'consistency', 'immersion'],
  },

  {
    id: 'narrative-transportation',
    name: 'Narrative Transportation',
    aka: ['transportation theory', 'being absorbed in a story', 'immersion in narrative', 'lost in a book'],
    origin: 'Melanie Green and Timothy Brock\'s transportation-imagery model in persuasion research, building on Richard Gerrig\'s work on narrative experience',
    domains: ['writing', 'research', 'strategy'],
    intents: ['explain', 'communicate'],
    oneLiner:
      'People absorbed in a story scrutinise its claims less and are more changed by it, so persuasion through narrative depends on absorption more than argument.',
    useWhen: [
      'facts are not changing anyone\'s mind',
      'my case study reads like a report not a story',
      'why do anecdotes beat statistics with this audience',
      'the campaign keeps breaking its own spell to make a point',
      'how do I get people to actually feel the problem',
    ],
    prompt:
      'Rewrite this so the audience is absorbed in it rather than evaluating it. Anchor it in one specific person in a specific situation with a concrete want and an obstacle. Build vivid imagery the reader can picture and keep the scene continuous; every aside, statistic or caveat dropped into the middle pulls them out. Move the explicit argument and data to after the story or before it, not inside. Identify the moments where the current draft breaks absorption (jargon, hedging, a sudden pitch, a change of voice) and remove or relocate them. Then state honestly what the story asks the reader to believe and check that the evidence elsewhere actually supports it, since absorbed readers check less and that is a responsibility. Return the rewrite plus a short list of what was moved and why.',
    why:
      'Telling the model that interruptions break absorption gives it a concrete edit rule, and the closing honesty check stops a persuasion technique becoming manipulation.',
    watchOut:
      'Effects in research vary with audience and topic, and sceptical or expert readers often resent being storied at. Do not cite it as a guaranteed persuasion boost.',
    related: ['suspension-of-disbelief', 'show-dont-tell', 'story-spine', 'and-but-therefore'],
    tags: ['persuasion', 'storytelling', 'psychology', 'immersion', 'communication'],
  },

  {
    id: 'frame-narrative',
    name: 'Frame Narrative',
    aka: ['frame story', 'story within a story', 'nested narrative', 'embedded narrative'],
    origin: 'Ancient form seen in One Thousand and One Nights, the Decameron and The Canterbury Tales; later Frankenstein, Heart of Darkness, Wuthering Heights',
    domains: ['writing'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Wrap the main story in an outer story about who is telling it and why, so the act of telling becomes part of the meaning.',
    useWhen: [
      'I need a reason the story is being told at all',
      'my flashback-heavy plot feels disjointed',
      'I want to bring several short stories together into one piece',
      'the old character remembering their youth feels like a cliché',
      'how do I tell a story from the past with a present-day hook',
    ],
    prompt:
      'Design a frame for this story and test whether it earns its place. Specify the teller, the listener and the occasion: why is this story being told now, to this person, and what does the teller want from telling it? The frame must have its own small arc that the inner story changes; if the frame ends exactly as it began, cut it. Decide how often to return to the frame (bookends only, or interruptions) and what each return adds: a reaction, a correction, a doubt about the teller. Consider whether the teller is reliable and whether the listener\'s response reframes the inner tale. For a collection, make the frame the thing that connects and orders the pieces. Return the frame\'s beats, the points where it interrupts, and the line or image that closes it.',
    why:
      'Most frames are inert bookends; requiring the frame to have its own arc that the inner story alters is the test that separates Heart of Darkness from a narrator clearing their throat.',
    watchOut:
      'A frame adds distance, which cools emotion. If the inner story needs immediacy, a frame may be the wrong choice.',
    related: ['unreliable-narrator', 'epistolary-form', 'in-medias-res', 'narrative-point-of-view'],
    tags: ['structure', 'fiction', 'framing', 'narrator', 'form'],
  },

  {
    id: 'unreliable-narrator',
    name: 'Unreliable Narrator',
    aka: ['untrustworthy narrator', 'fallible narrator', 'naive narrator', 'biased narrator'],
    origin: 'Term coined by Wayne C. Booth in The Rhetoric of Fiction (1961)',
    domains: ['writing'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Tell the story through a narrator whose account the reader gradually learns not to trust, so the gap between what is said and what happened becomes the story.',
    useWhen: [
      'I want readers to realise the narrator is lying',
      'my twist relies on the narrator hiding things and it feels like cheating',
      'how do I write a character who is deluded about themselves',
      'the reader should see through the voice before the character does',
      'a first person voice that is not quite telling the truth',
    ],
    prompt:
      'Help me build an unreliable narrator that plays fair. First decide the kind: lying (deliberate deception), self-deceived (believes their own account), naive (lacks understanding, as a child narrator might), or compromised (drunk, ill, biased by interest). Define the true events and the narrator\'s version side by side. Then plant the tells that let an alert reader see the gap: contradictions between statements, other characters reacting oddly, details the narrator reports without grasping their meaning, over-insistence, conspicuous omissions. Pace them so suspicion grows rather than arriving all at once. Check that the revelation, if any, recontextualises earlier scenes rather than simply negating them. Flag places where the narrator withholds something they would naturally think about, which reads as authorial cheating rather than character. Return the true and told timelines and a list of tells by chapter.',
    why:
      'Distinguishing kinds of unreliability and asking for both timelines gives the model the structure it needs to keep the deception consistent, and the fair-play tells requirement stops the cheap twist.',
    watchOut:
      'Readers who feel tricked rather than enlightened turn against the book; unreliability also needs a strong voice to be worth the reader\'s distrust.',
    related: ['narrative-point-of-view', 'dramatic-irony', 'frame-narrative', 'epistolary-form'],
    tags: ['narrator', 'voice', 'fiction', 'twist', 'first person'],
  },

  {
    id: 'in-medias-res',
    name: 'In Medias Res',
    aka: ['start in the middle', 'cold open', 'start with action', 'begin late'],
    origin: 'Horace, Ars Poetica, describing Homer\'s method of starting in the midst of things',
    domains: ['writing', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Open in the middle of the action and supply the backstory later, so the audience is pulled in before they are told why to care.',
    useWhen: [
      'my opening is all backstory',
      'the first ten minutes are set up and people drop off',
      'how do I start this talk without a boring agenda slide',
      'chapter one is the character waking up',
      'readers say it only gets good on page forty',
    ],
    prompt:
      'Find the true starting point of this piece. Identify the first moment of real change or conflict and show me what would happen if we opened there or just before it. List everything currently placed before that point and sort it: what the audience must know to follow the opening scene (keep, compressed to a line or two), what can be revealed later when it becomes relevant, and what is not needed at all. Make sure the opening is disorienting in a productive way: the audience should have questions, not confusion, so ground them with a clear who, where and want even while withholding why. Plan how and when backstory enters afterwards, preferably through conflict rather than flashback. If this is a talk or a pitch, open on the most vivid moment of the problem, not the agenda. Return a new opening and the redistribution plan.',
    why:
      'Asking for the first moment of change and a triage of everything before it is more actionable than "start with action", which models interpret as adding an explosion.',
    watchOut:
      'Starting too late can leave the audience with no baseline to measure change against; some stories need the ordinary world first.',
    related: ['frame-narrative', 'foreshadowing', 'story-spine', 'and-but-therefore'],
    tags: ['openings', 'structure', 'hook', 'pacing', 'backstory'],
  },

  {
    id: 'narrative-point-of-view',
    name: 'Narrative Point of View',
    aka: ['POV', 'narrative perspective', 'close third person', 'free indirect discourse', 'narrative distance'],
    origin: 'Long-studied in narratology; Henry James and Percy Lubbock on point of view, Gérard Genette on focalisation',
    domains: ['writing'],
    intents: ['decide', 'critique'],
    oneLiner:
      'Choose whose eyes and mind the story comes through and at what distance, then hold it consistently, because that choice controls what the reader can know and feel.',
    useWhen: [
      'should I write this in first or third person',
      'my editor says I am head hopping',
      'the reader does not feel close to the character',
      'I cannot decide whose story this is',
      'the voice keeps drifting between characters within a scene',
    ],
    prompt:
      'Review the point of view in this draft. Identify the person (first, second, third), the focal character for each scene, and the narrative distance, from distant omniscient to close third or free indirect style where the narration takes on the character\'s vocabulary. Flag every slip: knowledge the viewpoint character could not have, unexplained shifts into another head mid-scene, narration that sounds like the author rather than the character at a close distance. Then assess the choice itself: which character has the most at stake, the most to learn, or the most interesting gap between what they see and what is true? Compare two candidate POVs for one key scene by rewriting a short paragraph in each. Recommend the rules for this work (one or several viewpoints, how scene breaks mark changes, how close) and list the passages that break them.',
    why:
      'Naming narrative distance and focalisation, not just person, gives the model the finer controls editors actually use, and the side-by-side paragraph makes the choice concrete.',
    watchOut:
      'Omniscience and roving viewpoints are legitimate when done with control; flag inconsistency, not multiplicity.',
    related: ['unreliable-narrator', 'dramatic-irony', 'frame-narrative', 'show-dont-tell'],
    tags: ['pov', 'voice', 'fiction', 'perspective', 'editing'],
  },

  {
    id: 'one-eighty-degree-rule',
    name: '180-Degree Rule',
    aka: ['axis of action', 'the line', 'crossing the line', 'screen direction', 'continuity of direction'],
    origin: 'Classical continuity editing convention of the Hollywood studio era',
    domains: ['design', 'writing'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Keep the camera on one side of an imaginary line between subjects so their screen positions and directions stay consistent across cuts.',
    useWhen: [
      'in the edit the two people suddenly seem to be facing the same way',
      'viewers get confused about who is where in the conversation',
      'the car seems to reverse direction between shots',
      'my interview two-camera setup looks wrong when cut together',
      'storyboarding a conversation and the shots do not join up',
    ],
    prompt:
      'Check the coverage of this scene against the axis of action. For each beat, identify the line (between two speakers, or along a direction of travel) and mark which side each planned or captured shot sits on. Flag every cut that crosses the line and what it will do to the viewer: swapped screen positions, eyelines that no longer meet, movement that appears to reverse. For each crossing, offer the standard fixes: a shot on the line itself, visible camera movement across it, a cutaway or neutral shot, or a character move that redraws the line. Note where crossing is deliberate and earns its disorientation, such as a power shift or a breakdown, and keep those. For multi-camera interviews or presentations, specify camera placement and the side each camera must stay on. Return an annotated shot list or overhead diagram description.',
    why:
      'Asking for side-of-line labels per shot turns a vague "continuity looks off" into a checkable list, and listing the standard fixes keeps the model from simply saying "reshoot".',
    watchOut:
      'It is a convention, not a law; many directors cross it on purpose, and in fast handheld or documentary work audiences tolerate more.',
    related: ['eye-trace', 'establishing-shot', 'kuleshov-effect', 'montage'],
    tags: ['cinematography', 'editing', 'continuity', 'video', 'storyboard'],
  },

  {
    id: 'eye-trace',
    name: 'Eye Trace',
    aka: ['cutting on the point of interest', 'eye tracing', 'eye-trace editing', 'visual continuity across cuts'],
    origin: 'Walter Murch, In the Blink of an Eye; one of the criteria in his rule of six for choosing a cut',
    domains: ['design', 'writing'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Place the point of interest in the incoming shot where the viewer\'s eye already is at the end of the outgoing shot, so cuts feel smooth or deliberately jolting.',
    useWhen: [
      'the edit feels choppy even though the shots are fine',
      'viewers miss the key detail after a cut',
      'my motion graphics transitions feel jarring',
      'people do not know where to look in this video',
      'fast cutting is giving people a headache',
    ],
    prompt:
      'Review the cuts in this sequence for eye trace. For each cut, note where the viewer\'s attention is at the end of the outgoing shot (face, moving object, bright area, text) and where the point of interest lies in the first frames of the incoming shot. Classify each as matched (the eye lands right on it), short travel, or long jump across the frame. Matched cuts feel invisible; long jumps cost the viewer a beat to re-find the subject, which hurts fast sequences and text-heavy motion graphics. Recommend fixes: reframe or reposition the element, slip the cut to a frame where the subject has moved, add a lead-in movement. Keep deliberate jumps where the jolt serves the moment. Also note Murch\'s other priorities so eye trace is not optimised at the expense of emotion or story. Return a cut-by-cut table with recommended adjustments.',
    why:
      'Asking for a classification per cut makes an editor\'s intuition explicit and auditable, and the reminder about Murch\'s ordering stops the model over-indexing on smoothness.',
    watchOut:
      'Murch ranks emotion and story above eye trace; a technically smooth cut at the wrong moment is still the wrong cut.',
    related: ['montage', 'one-eighty-degree-rule', 'kinetic-typography', 'visual-hierarchy'],
    tags: ['editing', 'motion design', 'attention', 'video', 'cuts'],
  },

  {
    id: 'establishing-shot',
    name: 'Establishing Shot',
    aka: ['master shot', 'wide shot to set the scene', 'scene-setting shot', 'opening wide'],
    origin: 'Classical continuity filmmaking convention',
    domains: ['design', 'writing'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Open a scene or section with a view that tells the audience where they are and how the space and people relate before going close.',
    useWhen: [
      'viewers do not know where this scene is taking place',
      'the video jumps straight into close-ups and people feel lost',
      'my slide deck dives into detail without showing the big picture',
      'readers cannot picture the room',
      'how do I orient people at the start of a new section',
    ],
    prompt:
      'Check whether each scene or section in this piece orients the audience before going into detail. For each one, ask: does the audience know where they are, when they are, who is present, and how things are arranged in space? Where the answer is no, propose an establishing beat: a wide shot, a sentence of setting, an overview diagram, a map, a title card. Make it do more than geography by setting mood or a small piece of story at the same time. Then identify places where withholding orientation is a better choice, such as opening tight for mystery and revealing the space later, and mark those as deliberate. Flag repetitive establishing beats that waste time once the location is known. Return a list of sections with current orientation, a recommendation, and the specific shot or line.',
    why:
      'Breaking orientation into where, when, who and arrangement gives the model a checklist it can apply equally to film, prose and decks, and the deliberate-withholding option keeps it from adding wide shots everywhere.',
    watchOut:
      'Conventional establishing shots can feel stock and slow; modern editing often establishes through detail and sound instead.',
    related: ['one-eighty-degree-rule', 'eye-trace', 'in-medias-res', 'environmental-storytelling'],
    tags: ['orientation', 'cinematography', 'scene', 'video', 'context'],
  },

  {
    id: 'kuleshov-effect',
    name: 'Kuleshov Effect',
    aka: ['context editing', 'juxtaposition effect', 'editing creates meaning', 'Mosjoukine experiment'],
    origin: 'Lev Kuleshov\'s editing experiments in 1910s and 1920s Soviet cinema, intercutting an actor\'s neutral face with different images',
    domains: ['design', 'writing'],
    intents: ['explain', 'critique'],
    oneLiner:
      'Viewers read the meaning of a shot from what is cut next to it, so the same image can be made to signify very different things.',
    useWhen: [
      'the same footage feels different depending on what follows it',
      'my product shot looks cold in one edit and warm in another',
      'the reaction shot is saying something I did not intend',
      'can I change what this scene means without reshooting',
      'why does this testimonial feel sarcastic in context',
    ],
    prompt:
      'Analyse this sequence for meaning created by juxtaposition. For each pair of adjacent shots, images or slides, state what the audience is likely to infer from the combination that neither element says alone: an emotion read into a face, a cause and effect, an association between a product and a feeling. Flag unintended inferences, such as a neutral face next to something tragic reading as callousness, or a chart followed by a smiling executive reading as complacency. Then show how reordering or swapping one element would change the reading, using the existing material where possible. Recommend the sequence that produces the intended meaning, and note where an inference is doing persuasive work the audience did not consent to, so we can decide if that is fair. Return pairs, inferred meanings, and the recommended order.',
    why:
      'Asking for the inference each pair creates makes a model surface implied meanings it would otherwise ignore, which is where accidental tone problems in edits come from.',
    watchOut:
      'The original experiment is poorly documented and later replications show the effect is real but modest and context-dependent; treat it as a principle, not a precise law.',
    related: ['montage', 'eye-trace', 'show-dont-tell', 'iceberg-theory'],
    tags: ['editing', 'context', 'meaning', 'film', 'juxtaposition'],
  },

  {
    id: 'iceberg-theory',
    name: 'Iceberg Theory',
    aka: ['theory of omission', 'subtext', 'leave it unsaid', 'Hemingway iceberg'],
    origin: 'Ernest Hemingway, Death in the Afternoon (1932)',
    domains: ['writing'],
    intents: ['critique', 'steer'],
    oneLiner:
      'Know far more than you put on the page and leave most of it out, so the reader feels the weight of what is omitted.',
    useWhen: [
      'my dialogue says exactly what everyone feels',
      'the writing explains itself to death',
      'there is no subtext',
      'the worldbuilding is all exposition dumps',
      'the story feels thin even though it has lots of detail',
    ],
    prompt:
      'Edit this for omission. First, write out in a few lines the submerged material: what the characters feel but do not say, the history behind the scene, the rules of the world. Then go through the draft and cut or convert every sentence that states that material outright: named emotions, explained motives, characters telling each other what they both know, lore paragraphs. Replace with what remains visible above the waterline: an action, a choice of words that avoids the subject, a detail that implies a history. Keep enough that an attentive reader can infer the submerged part; omission only works if the author knows what was cut and it leaves a shape. Flag any place where cutting would leave genuine confusion rather than resonance. Return the edited passage and the list of what is now implied rather than stated.',
    why:
      'Making the model write the submerged material first is the key step: it can only leave things out meaningfully if it has decided what they are. Otherwise "add subtext" produces vagueness.',
    watchOut:
      'Omission can tip into obscurity; readers need enough signal to infer what is missing, and some genres and audiences want things said plainly.',
    related: ['show-dont-tell', 'kuleshov-effect', 'world-bible', 'environmental-storytelling'],
    tags: ['subtext', 'omission', 'editing', 'dialogue', 'prose'],
  },

  {
    id: 'epistolary-form',
    name: 'Epistolary Form',
    aka: ['epistolary novel', 'found document narrative', 'story in letters', 'found footage', 'documents novel'],
    origin: 'Novel in letters tradition: Richardson\'s Pamela and Clarissa, Laclos\' Les Liaisons dangereuses, Stoker\'s Dracula; modern forms use emails, texts and logs',
    domains: ['writing', 'design'],
    intents: ['structure', 'ideate'],
    oneLiner:
      'Tell a story entirely through documents written within the world, such as letters, emails, logs, transcripts or screenshots, so the reader assembles it themselves.',
    useWhen: [
      'I want to tell the story through emails and chat logs',
      'how do I make a fictional scenario feel like real evidence',
      'my story needs several unreliable voices',
      'a future scenario told through the documents people would leave behind',
      'the narrator voice is getting in the way',
    ],
    prompt:
      'Restructure this story as a sequence of in-world documents. Choose the document types and justify each by who would write it, to whom, and why (a letter, an incident report, a text thread, a receipt, a meeting transcript, a support ticket). Every document must have a plausible in-world reason to exist and to be written that way; nobody narrates their own feelings in a delivery note. Use the gaps between documents to carry action the reader infers, and contradictions between authors to create tension. Give each writer a distinct register and set of blind spots. Decide who assembled the collection and why, since that is an implied frame. Plan pacing by document length and type, short and urgent for climaxes. Return the document list in order with author, recipient, format, purpose and what the reader learns from each.',
    why:
      'Requiring an in-world reason for every document blocks the commonest failure, letters that read as disguised narration, and asking for authors\' blind spots builds in the gaps that make the form work.',
    watchOut:
      'The form struggles with immediate action and climaxes; writers often cheat with impossibly detailed letters written mid-crisis.',
    related: ['frame-narrative', 'unreliable-narrator', 'hero-props', 'design-fiction'],
    tags: ['form', 'documents', 'fiction', 'found footage', 'structure'],
  },

  {
    id: 'alienation-effect',
    name: 'Alienation Effect',
    aka: ['Verfremdungseffekt', 'distancing effect', 'estrangement effect', 'V-effekt', 'epic theatre'],
    origin: 'Bertolt Brecht, epic theatre, from the 1930s onwards',
    domains: ['writing', 'design'],
    intents: ['reframe', 'critique'],
    oneLiner:
      'Deliberately prevent the audience from losing themselves in the story so they think critically about what they are shown.',
    useWhen: [
      'I want people to think about the issue not just feel sad',
      'the audience cries and then forgets the message',
      'how do I make a familiar situation look strange',
      'my piece is too comfortable and nobody questions it',
      'I want viewers to notice the system not just the characters',
    ],
    prompt:
      'Apply Brechtian distancing to this piece. State the social or systemic point you want the audience to examine, separate from the characters\' feelings. Then propose devices that interrupt absorption at chosen moments: titles or captions that announce what will happen so attention shifts from what to why; an actor stepping out to comment; visible machinery of production; songs or interludes that contrast with the scene; showing an everyday action as if it were strange or historical. For each device, name the moment, what it interrupts, and what question it should provoke. Keep enough empathy that the audience cares what happens; the aim is critical engagement, not boredom. Flag places where the current draft offers catharsis that lets the audience off the hook. Return the devices in sequence with their intended effect.',
    why:
      'Separating the systemic point from the characters\' feelings tells the model what the interruptions are for; otherwise it produces arbitrary gimmicks.',
    watchOut:
      'Distancing done badly is just alienating; and it can feel dated or preachy. It is a political tool and the audience should be able to see the argument.',
    related: ['breaking-the-fourth-wall', 'narrative-transportation', 'speculative-design', 'design-fiction'],
    tags: ['theatre', 'brecht', 'critical thinking', 'distance', 'political'],
  },

  {
    id: 'fictional-user-interfaces',
    name: 'Fictional User Interfaces',
    aka: ['FUI', 'screen graphics', 'movie UI', 'playback graphics', 'sci-fi interfaces'],
    origin: 'Film and television screen graphics practice; studied in Nathan Shedroff and Christopher Noessel\'s Make It So (2012)',
    domains: ['design', 'writing'],
    intents: ['critique', 'plan'],
    oneLiner:
      'Design on-screen interfaces seen in films and videos to communicate story and character at a glance rather than to be usable.',
    useWhen: [
      'the screens in my short film look like generic hacker graphics',
      'I need a computer interface for a scene that reads in two seconds',
      'how do I show a futuristic app in a concept video',
      'the phone screen in the scene is unreadable',
      'the sci-fi interface looks cool but tells us nothing',
    ],
    prompt:
      'Design or critique the screen graphics for this scene. Start from the story beat: what must the audience understand from this screen, and in how many seconds of screen time? Make that one piece of information dominate through scale, colour, motion and position, readable at the shot\'s framing and resolution. Everything else is texture that sets the world, the era, the institution and the character (a messy desktop, a corporate system, a cheap device). Make it plausible enough that domain experts do not wince, but prioritise legibility over usability. Match the interface\'s style to the world\'s technology level and the user\'s competence. Animate state changes so they read as events. Flag clichés like spinning globes, scrolling code and giant ACCESS DENIED unless the tone wants them. Return a screen-by-screen spec with the beat, hero information, texture elements and motion.',
    why:
      'Starting from the beat and the seconds of screen time sets the real constraint, and separating hero information from texture prevents the over-busy screens models usually describe.',
    watchOut:
      'FUI is not real UX; ideas that read well on screen often make terrible real products, and borrowing them back into product design needs scepticism.',
    related: ['diegetic-ui', 'hero-props', 'kinetic-typography', 'design-fiction'],
    tags: ['screen graphics', 'film', 'motion design', 'interfaces', 'sci-fi'],
  },

  {
    id: 'design-fiction',
    name: 'Design Fiction',
    aka: ['diegetic prototype', 'future artefacts', 'speculative prototype', 'near future laboratory'],
    origin: 'Term coined by Bruce Sterling (Shaping Things, 2005); developed by Julian Bleecker; diegetic prototype from David Kirby',
    domains: ['design', 'strategy', 'research', 'writing'],
    intents: ['ideate', 'reframe', 'communicate'],
    oneLiner:
      'Make tangible artefacts from a possible future, such as products, adverts, manuals or news stories, so people can react to that future as if it already exists.',
    useWhen: [
      'our future vision deck is abstract and nobody engages with it',
      'I want stakeholders to feel what this technology would be like day to day',
      'how do I make a strategy scenario concrete',
      'the workshop keeps discussing the future in buzzwords',
      'what would the instruction manual for this look like in ten years',
    ],
    prompt:
      'Create a design fiction for this possible future. State the premise in one line and the date. Then design three to five artefacts that would exist in that world and imply it without explaining it: a product packaging label, a terms of service clause, a classified advert, a customer complaint, a user manual page, a news headline. Choose mundane artefacts over hero gadgets; the ordinary details of a future make it believable and reveal its consequences. Each artefact should imply who benefits, who is left out, what broke, and what new habits formed. Include at least one artefact that shows friction or unintended use. Make them specific enough to provoke a reaction and plausible enough not to be dismissed. Finish with three questions the artefacts should provoke in the audience and how to use them in a discussion.',
    why:
      'Steering towards mundane artefacts and friction, a lesson from the Near Future Laboratory\'s work, keeps the model away from the shiny gadget utopia it defaults to.',
    watchOut:
      'Polished fictions can be mistaken for plans or real products; label them clearly, and remember they provoke discussion rather than predict.',
    related: ['speculative-design', 'hero-props', 'epistolary-form', 'backcasting', 'fictional-user-interfaces'],
    tags: ['futures', 'speculative', 'prototyping', 'strategy', 'artefacts'],
  },

  {
    id: 'speculative-design',
    name: 'Speculative Design',
    aka: ['critical design', 'speculative and critical design', 'SCD', 'futures cone', 'what if design'],
    origin: 'Anthony Dunne and Fiona Raby, Speculative Everything (2013) and their critical design work; futures cone from futures studies (Joseph Voros and others)',
    domains: ['design', 'strategy', 'research'],
    intents: ['reframe', 'ideate', 'critique'],
    oneLiner:
      'Design for possible futures rather than present problems, using objects and scenarios to question assumptions instead of to solve them.',
    useWhen: [
      'all our ideas are incremental',
      'we need to question what we should be building, not just how',
      'how do I run a workshop about possible futures without it being sci-fi fluff',
      'the roadmap assumes the world stays the same',
      'I want a project that provokes debate rather than sells something',
    ],
    prompt:
      'Run a speculative design exercise on this topic. Map the futures cone: probable, plausible, possible and preferable futures, with one short scenario for each. Pick the scenario most likely to challenge our assumptions, not the most likely one. Identify the current assumption it questions (about ownership, privacy, labour, care, value). Propose one or two speculative objects or services from that world that make the assumption visible, designed to be ambiguous rather than either utopian or dystopian, so audiences argue about them. For each, write the what if question it embodies and who in today\'s world would react strongly. Close by bringing it back: which present-day decisions does this speculation inform, and what would we do differently? Return scenarios, chosen object concepts and implications.',
    why:
      'The futures cone forces a spread beyond the probable, and asking for ambiguity rather than utopia or dystopia is the Dunne and Raby distinction that keeps the work provocative instead of preachy.',
    watchOut:
      'Speculative design has been criticised for coming from a narrow, privileged perspective and for staying in galleries; involve the people affected and tie it to decisions.',
    related: ['design-fiction', 'alienation-effect', 'backcasting', 'pre-mortem'],
    tags: ['futures', 'critical design', 'speculative', 'strategy', 'provocation'],
  },

  {
    id: 'transmedia-storytelling',
    name: 'Transmedia Storytelling',
    aka: ['cross-media storytelling', 'storyworld', 'multiplatform narrative', 'franchise storytelling'],
    origin: 'Henry Jenkins, Convergence Culture (2006), building on Marsha Kinder\'s transmedia intertextuality',
    domains: ['writing', 'strategy', 'design'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Spread a single story world across several media where each piece contributes something distinct, rather than retelling the same story in every channel.',
    useWhen: [
      'our campaign just posts the same thing on every channel',
      'how do the podcast, the newsletter and the video fit together',
      'we have a world big enough for more than one story',
      'fans want more but a sequel is not the answer',
      'every platform gets a cut-down version of the same content',
    ],
    prompt:
      'Plan this as transmedia storytelling. Start with the story world: its rules, places, characters and unresolved questions. For each medium or channel, assign a distinct contribution that plays to its strengths: a video for a key emotional moment, a podcast for intimate voices, documents or a site for exploration, social posts for a character\'s live perspective, an event for participation. Each piece must stand alone for a newcomer and reward someone who has seen the others. Specify entry points, how audiences move between pieces, and what each adds to the whole. Keep a canon reference so details stay consistent. Distinguish this from adaptation (same story, new medium) and from simple cross-posting. Return a map of pieces with medium, audience, contribution and connections.',
    why:
      'Jenkins\'s distinction between transmedia and adaptation gives the model a clear test, and the stand-alone plus reward requirement covers both newcomers and fans.',
    watchOut:
      'It is expensive and coordination-heavy; most audiences only see one piece, so no essential information should live only in an obscure channel.',
    related: ['world-bible', 'epistolary-form', 'design-fiction', 'narrative-transportation'],
    tags: ['multiplatform', 'storyworld', 'campaign', 'content strategy', 'media'],
  },

  {
    id: 'kinetic-typography',
    name: 'Kinetic Typography',
    aka: ['moving type', 'animated text', 'type in motion', 'lyric video', 'motion typography'],
    origin: 'Film title design (Saul Bass and others) and later motion graphics practice',
    domains: ['design', 'writing'],
    intents: ['plan', 'critique'],
    oneLiner:
      'Animate words so that their motion, timing and scale carry tone and emphasis like a voice does, not just display text.',
    useWhen: [
      'my animated text video is hard to read',
      'the words fly around for no reason',
      'how do I make a quote video feel like someone speaking',
      'text on screen goes by too fast',
      'the explainer video needs more energy without footage',
    ],
    prompt:
      'Plan or critique the animated type in this piece. Script it by phrase, and for each phrase decide the emphasis word, the emotional tone and the timing, using spoken delivery as the reference: what would a voice stress, slow down or pause on? Map that to motion: scale and weight for emphasis, speed and easing for tone, holds for pauses. Keep reading time realistic, allowing time for every line to be read comfortably after it settles, and never move text while it should be read. Limit the motion vocabulary to a few consistent behaviours so that changes signal meaning. Check hierarchy and contrast for legibility on small screens and with sound off. Flag gratuitous motion that competes with the words. Return a phrase-by-phrase timing sheet with emphasis, motion behaviour and hold duration.',
    why:
      'Using a spoken reading as the reference grounds motion choices in meaning, and the readable hold rule fixes the commonest failure, text that moves while people try to read it.',
    watchOut:
      'Heavy motion causes accessibility problems for people with vestibular disorders or reading difficulties; provide reduced-motion versions and captions.',
    related: ['ui-motion-timing', 'easing-curves', 'eye-trace', 'visual-hierarchy'],
    tags: ['motion design', 'typography', 'animation', 'video', 'text'],
  },

  {
    id: 'hero-props',
    name: 'Hero Props',
    aka: ['hero prop', 'story objects', 'key props', 'MacGuffin', 'in-world artefacts'],
    origin: 'Film and theatre production practice: the hero prop is the detailed version made for close-ups and story-critical moments',
    domains: ['design', 'writing'],
    intents: ['plan', 'ideate'],
    oneLiner:
      'Choose a few objects in the world to carry story, character and history, and design them in detail because the camera and the audience will look closely.',
    useWhen: [
      'I need an object that tells you who this character is',
      'the key object in the story feels generic',
      'what should be on the table in this scene',
      'our concept video needs something people can hold',
      'the object that matters in the plot looks like everything else',
    ],
    prompt:
      'Identify and design the key story objects for this piece. Pick two to four objects that recur or matter in key moments, and for each, write a brief: what story job it does (reveal character, carry history, drive the plot, embody the theme), who made and owned it, how old it is and how it has been used, and what it looks like up close: wear, repairs, labels, personalisation. The object should carry information the audience can read without exposition, such as a cracked phone case with a child\'s sticker. Plan how it changes across the story, since an object that is damaged, given away or transformed marks an arc. Distinguish story objects from set dressing so effort goes where the camera goes. For a speculative piece, make the object imply its world through mundane details like packaging or instructions. Return the object briefs and the scenes where each appears.',
    why:
      'Asking who made, owned and used the object produces specific, readable wear and history, which is where props carry story; a generic "design a cool prop" prompt yields aesthetics without meaning.',
    watchOut:
      'Too many meaningful objects dilute each other, and a heavily emphasised object creates a promise that has to be paid off.',
    related: ['chekhovs-gun', 'environmental-storytelling', 'design-fiction', 'fictional-user-interfaces'],
    tags: ['props', 'production design', 'objects', 'character', 'film'],
  },
]
