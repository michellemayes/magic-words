import type { Concept } from '../types'

export const netcode: Concept[] = [
  {
    id: 'client-side-prediction',
    name: 'Client-Side Prediction',
    aka: ['client prediction', 'local prediction', 'predicted movement', 'input prediction'],
    origin: 'Popularised by QuakeWorld in 1996; documented in Valve\'s Source multiplayer networking articles and Yahn Bernier\'s paper on latency compensating methods',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Run the local player\'s own inputs through the simulation immediately instead of waiting for the server, so movement responds at once while the server stays the authority.',
    useWhen: [
      'my character only moves after a delay that matches my ping',
      'online the controls feel like steering a boat',
      'everything is smooth on LAN and sluggish over the internet',
      'the player waits a round trip before seeing their own jump',
      'pressing fire does nothing for a moment when playing on a far server',
    ],
    prompt:
      'Add client-side prediction to this player controller. Split the simulation into the parts the client may predict (its own movement, its own firing animation and sound, cooldown display) and the parts it must not (damage, deaths, pickups, anything that changes another player), and say why for each. Tag every input with a sequence number and keep a ring buffer of inputs and the predicted state after each, sized for the worst round trip we support. The predicted step must call exactly the same movement code with the same inputs and fixed timestep as the server, so list everything that code reads which might differ on the client: the frame delta, random numbers, physics queries against objects the client sees in a different place. For each, say how it is made identical or excluded. Then say what the client shows when a predicted action turns out to be rejected, for example a shot that played its effect but did no damage.',
    why:
      'Requiring shared movement code and listing what it reads is the instruction most designs skip, and it is where mispredictions come from. Deciding up front what is never predicted keeps the client from showing kills or pickups the server then takes back.',
    watchOut:
      'Prediction makes your own actions immediate while everyone else is still late, so it moves the disagreement rather than removing it. It needs reconciliation to be correct and lag compensation for hits to feel fair.',
    related: ['server-reconciliation', 'authoritative-server', 'entity-interpolation', 'optimistic-ui', 'fixed-timestep'],
    tags: ['netcode', 'multiplayer', 'latency', 'prediction', 'game networking'],
  },

  {
    id: 'server-reconciliation',
    name: 'Server Reconciliation',
    aka: ['prediction correction', 'replay unacknowledged inputs', 'client reconciliation', 'rewind and replay'],
    origin: 'Client-server game networking practice; the name was popularised by Gabriel Gambetta\'s Fast-Paced Multiplayer articles',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'When an authoritative state arrives for an older input, reset the predicted player to it and replay every input the server has not yet processed, so corrections land without discarding recent input.',
    useWhen: [
      'my character snaps back a step every time a server update arrives',
      'the player jitters slightly even with no packet loss',
      'corrections from the server undo what I pressed in the last fraction of a second',
      'when the server disagrees the player teleports instead of settling',
    ],
    prompt:
      'Write the reconciliation step for this predicted client. Each server update must say the last input sequence number it applied and the authoritative state after it. On receipt: discard buffered inputs up to that number, compare the authoritative state with the predicted state we stored for that same input, and if they differ beyond a small tolerance, set the state to the authoritative one and replay the remaining inputs in order with the same fixed timestep. Then keep the correction off the screen where possible: apply it to the simulation at once but blend the rendered position towards it over a few frames, and snap only beyond a distance threshold. Give the tolerance and the blend duration with reasons. Add a counter of corrections per minute and the size of each, because a correction rate above near zero on a clean connection is a determinism bug, not a networking one.',
    why:
      'Comparing against the stored prediction for the same input, rather than the current state, is the detail that makes it correct. Separating the simulation correction from the visual blend, and counting corrections, turns snapping from a feeling into a number you can chase.',
    watchOut:
      'Replay costs a full simulation step per buffered input on every update, which adds up at high ping and high tick rates. Keep the player step cheap and isolated from the rest of the world.',
    related: ['client-side-prediction', 'network-rubber-banding', 'simulation-determinism', 'authoritative-server'],
    tags: ['netcode', 'multiplayer', 'prediction', 'correction', 'game networking'],
  },

  {
    id: 'network-rubber-banding',
    name: 'Rubber-Banding (Network)',
    aka: ['rubberbanding', 'warping', 'snapping back', 'network snap-back'],
    origin: 'Player term for the symptom in online games; also used, separately, for catch-up AI in racing games',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'A character is pulled back to an earlier position because client and server disagreed and the correction was shown raw; treat it as a symptom with several distinct causes.',
    useWhen: [
      'I keep getting pulled back to where I was a second ago',
      'other players skate forward and then jump back',
      'it only happens on wifi or when the connection hiccups',
      'running into a door or another player makes me snap backwards',
      'players complain about lag even though ping looks fine',
    ],
    prompt:
      'Diagnose the snap-backs in this game as a set of separate causes, not one. For each, say what evidence would confirm it and how to collect it: client prediction diverges from the server because movement code reads something non-deterministic; the server rejects moves through a speed or anti-cheat check the client does not run; packet loss or a burst of late packets leaves the server without inputs, so it simulates the player standing still; extrapolation of another player runs too far and is then corrected; collisions with moving objects the client sees in a different place from the server; and corrections applied to the rendered position with no smoothing. Ask me for, or add, logging that records each correction with its size, the input sequence number and which cause fired. Then propose fixes in order of how often each cause occurs in the logs, not in order of how easy they are.',
    why:
      'The word covers at least five unrelated faults. Forcing a cause-by-cause breakdown with evidence stops the usual move of adding smoothing, which hides the symptom and keeps the cause. The server running out of inputs is the cause people most often miss.',
    watchOut:
      'Smoothing every correction makes the game feel floaty and lets real desyncs grow. Fix the cause first and smooth only what remains.',
    related: ['server-reconciliation', 'client-side-prediction', 'jitter-buffer', 'differential-diagnosis'],
    tags: ['netcode', 'multiplayer', 'debugging', 'corrections', 'game networking'],
  },

  {
    id: 'entity-interpolation',
    name: 'Entity Interpolation',
    aka: ['snapshot interpolation', 'interpolation delay', 'remote entity smoothing', 'render in the past'],
    origin: 'Client-server shooter practice; described in Valve\'s Source multiplayer networking documentation, where the default interpolation delay is 100 ms',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Render other players slightly in the past, between two server snapshots already received, so their motion is smooth instead of jumping each time a packet arrives.',
    useWhen: [
      'other players stutter and teleport while my own character is smooth',
      'enemies move in little jumps that match the network update rate',
      'remote characters look fine until one packet is lost, then freeze and leap',
      'the opponents on screen are not where the server says they are',
    ],
    prompt:
      'Set up interpolation for remote entities in this client. Keep a buffer of timestamped server snapshots per entity and render each at the synchronised server clock minus a fixed delay, interpolating between the two snapshots that surround that time. Size the delay from data: at least two snapshot intervals plus typical jitter, so one lost packet still leaves a pair to interpolate between, and give the number for our send rate. Say what happens when the buffer runs dry: hold, extrapolate for a short capped time, then hold. Interpolate positions linearly and rotations by the shortest arc, and treat discrete state such as weapon switches and teleports as events applied at their tick rather than blended. Then state the cost: every remote entity is shown this far in the past, which the server must account for when it judges hits, so list what in our game that affects.',
    why:
      'Deriving the delay from send rate and jitter, rather than picking a number, is what keeps one lost packet from causing a freeze. Calling out teleports and discrete state avoids the classic bug of characters sliding across the map after a respawn.',
    watchOut:
      'The delay is real latency on everything you see of other players. Without lag compensation on the server, players learn to lead targets by their ping plus the interpolation delay.',
    related: ['dead-reckoning', 'lag-compensation', 'jitter-buffer', 'game-clock-synchronization'],
    tags: ['netcode', 'multiplayer', 'interpolation', 'smoothing', 'game networking'],
  },

  {
    id: 'dead-reckoning',
    name: 'Dead Reckoning',
    aka: ['extrapolation', 'motion extrapolation', 'projective velocity blending', 'predicting remote players'],
    origin: 'Navigation term for estimating position from a known position, speed and heading; adopted for networked simulation in SIMNET and the DIS protocol (IEEE 1278)',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Project where a remote entity is now from its last known position, velocity and acceleration, and correct smoothly when the next real update arrives.',
    useWhen: [
      'with interpolation the other cars are always visibly behind where they really are',
      'we cannot afford to send position updates every frame for every vehicle',
      'remote players freeze in place when packets stop arriving',
      'fast vehicles overshoot corners and then snap back',
    ],
    prompt:
      'Design extrapolation for remote entities in this game. Per entity type, say which state we extrapolate from (position, velocity, acceleration, turn rate) and the motion model, since vehicles, projectiles and walking characters need different ones. Set a maximum extrapolation time after which the entity stops and waits, and justify it from how far the entity can deviate in that time. When a new update arrives, do not snap: blend from the extrapolated path to the new one over a short time, keeping velocity continuous so it does not read as a jolt. Then use the same model on the sender to save bandwidth: the owner runs the receiver\'s extrapolation and sends an update only when the real state drifts from it by more than a threshold, plus a periodic heartbeat. Finish with where extrapolation is the wrong choice in our game, such as characters that can stop or turn instantly.',
    why:
      'The sender-side threshold is the half people forget, and it turns the motion model into a bandwidth saving as well as a smoothing method. Capping extrapolation time and naming entities that turn instantly prevents the overshoot the technique is known for.',
    watchOut:
      'People change direction faster than any physics model predicts, so extrapolated characters look wrong more often than extrapolated vehicles. Most shooters interpolate players and extrapolate only briefly as a fallback.',
    related: ['entity-interpolation', 'network-bandwidth-budget', 'network-rubber-banding', 'client-side-prediction'],
    tags: ['netcode', 'multiplayer', 'extrapolation', 'vehicles', 'game networking'],
  },

  {
    id: 'lag-compensation',
    name: 'Lag Compensation',
    aka: ['server-side rewind', 'backward reconciliation', 'hit registration rewind', 'favour the shooter', 'rewind'],
    origin: 'Yahn Bernier\'s paper on latency compensating methods in client/server game protocols (Valve, 2001) and Valve\'s Source multiplayer networking documentation',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'When the server checks a shot, rewind other players to where the shooter saw them, accounting for latency and interpolation delay, so aiming at what is on screen hits.',
    useWhen: [
      'I had the crosshair right on him and the shot did not count',
      'players have to aim ahead of moving targets by an amount that depends on ping',
      'I got killed after I was already behind the wall',
      'hit registration feels random in online matches',
    ],
    prompt:
      'Add lag compensation to hit detection on this server. Keep a history of every player\'s hitboxes per tick, long enough for the maximum latency we will compensate. When a shot arrives, work out the time the shooter saw: the tick of the command minus the shooter\'s interpolation delay, and say exactly how the client sends this so it cannot be forged to arbitrary values. Rewind the other players\' hitboxes to that time, test the shot, then restore them. Cap the rewind window and say what happens to players over the cap. Then address the cost the victim pays, being hit after reaching cover: state our policy on who is favoured and how we limit it, for example a lower cap or a smaller window for very high ping. Finish with a debug view that draws the server\'s rewound hitboxes beside the client\'s, since that is how we will tune it.',
    why:
      'Including the interpolation delay in the rewind time is the correctness detail most first versions miss. Making the shooter-versus-victim trade-off an explicit policy with a cap stops it being discovered as a flood of "died behind the wall" complaints.',
    watchOut:
      'Rewinding trusts a time from the client, so it is an attack surface. Check it against the server\'s own measurement of that player\'s latency and clamp it.',
    related: ['entity-interpolation', 'authoritative-server', 'cheat-resistance', 'tick-rate'],
    tags: ['netcode', 'multiplayer', 'hit detection', 'shooters', 'game networking'],
  },

  {
    id: 'rollback-netcode',
    name: 'Rollback Netcode',
    aka: ['GGPO', 'rollback networking', 'rollback and resimulate', 'speculative input prediction'],
    origin: 'GGPO, created by Tony Cannon and open-sourced in 2019; now widely used in online fighting games',
    domains: ['games', 'engineering'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Each peer predicts the remote player\'s input and simulates ahead without waiting; when the real input arrives and differs, it restores a saved state and resimulates the frames since, so local input is never delayed.',
    useWhen: [
      'online matches feel sluggish because the game waits for the other player\'s input',
      'we add input delay to hide lag and competitive players hate it',
      'the fighting game plays fine offline and falls apart online',
      'one player with a bad connection makes the match stutter for both',
    ],
    prompt:
      'Plan rollback networking for this game. Start with the prerequisites, which are most of the work: the simulation must be fully deterministic given inputs, separate from rendering and audio, and able to save and load its complete state many times per frame. List what in our code breaks each of those and the cost to fix it. Then the design: input prediction (usually repeat the last input), the maximum frames of rollback, and a small fixed input delay to cut rollbacks, with the trade-off stated in frames. Measure save, load and one simulation step, and show the budget: at maximum rollback we must resimulate that many frames inside one frame. Then presentation: effects and sounds started in predicted frames must be cancelled or kept when a rollback changes the outcome, so say how each is handled. Finish with desync detection: a checksum of game state exchanged periodically, and what we log when they differ.',
    why:
      'Leading with the prerequisites and the resimulation budget stops the plan starting with networking when the real cost is making the simulation saveable and deterministic. Handling effects and sounds in rolled-back frames is the polish problem teams meet late.',
    watchOut:
      'Rollback suits games with small state and few players. A world with thousands of objects may not save and resimulate fast enough, and long rollbacks still look like teleporting.',
    related: ['simulation-determinism', 'floating-point-determinism', 'fixed-timestep', 'client-side-prediction'],
    tags: ['netcode', 'multiplayer', 'fighting games', 'peer to peer', 'game networking'],
  },

  {
    id: 'authoritative-server',
    name: 'Authoritative Server',
    aka: ['server authority', 'never trust the client', 'server-authoritative', 'dumb client'],
    origin: 'Client-server multiplayer architecture',
    domains: ['games', 'engineering'],
    intents: ['critique', 'decide'],
    oneLiner:
      'The server runs the real simulation and owns every outcome; clients send inputs and display results, so no client can decide what happened by saying so.',
    useWhen: [
      'a modified client let someone teleport and the server accepted it',
      'two players saw different winners of the same fight',
      'the client tells the server how much damage it did',
      'we are deciding whether to go peer to peer or run servers',
      'we let clients report their own position because it was simpler',
    ],
    prompt:
      'Review the authority model of this multiplayer game. Make a table of every piece of state and every event that affects gameplay: positions, health, damage, inventory, currency, cooldowns, match results, physics objects. For each, say who decides it today, who should, and what the client is allowed to send instead, which should be intents such as inputs or requests, not outcomes. Flag every message where the client sends a result the server then trusts. For state we choose to leave with the client for responsiveness or cost, such as cosmetic physics, write the worst a malicious client could do with it and whether we accept that. Then cover the server side: CPU per match, hosting cost, and what happens when the server is slow, since authority moves the latency problem rather than removing it.',
    why:
      'The table with "what the client sends instead" turns a principle into a list of concrete message changes. Writing down the worst case for each deliberate exception makes it a decision rather than an accident.',
    watchOut:
      'An authoritative server on its own makes the game feel laggy. It needs prediction and interpolation to be playable, and it does nothing against cheats that only read information, such as wallhacks.',
    related: ['cheat-resistance', 'client-side-prediction', 'trust-boundary', 'input-validation-boundary'],
    tags: ['netcode', 'multiplayer', 'architecture', 'authority', 'game networking'],
  },

  {
    id: 'tick-rate',
    name: 'Tick Rate',
    aka: ['server tick rate', 'tickrate', 'simulation rate', 'send rate', 'update rate'],
    origin: 'Multiplayer server practice; Source engine servers expose it as a setting',
    domains: ['games', 'engineering'],
    intents: ['decide', 'estimate'],
    oneLiner:
      'How many times per second the server simulates the world and, separately, how often it sends updates; both set a floor on responsiveness and a ceiling on cost.',
    useWhen: [
      'shots that clearly hit sometimes do not register',
      'players argue that the servers are too slow',
      'our server CPU bill grows with every player we add',
      'fast movement looks steppy and collisions are missed at speed',
      'should the server run at 20, 30, 60 or 128 updates per second',
    ],
    prompt:
      'Choose the server simulation rate and the network send rate for this game, as two separate numbers. For the simulation rate: what it adds to worst-case latency (up to one interval before an input is processed), what it does to fast objects and collision, and CPU per tick per player, measured rather than guessed, with how that scales with player count. For the send rate: bandwidth per client, and how it interacts with the client interpolation delay, which must cover at least two send intervals. Show a small table of candidate pairs with latency added, CPU per match and bandwidth per client. Say which objects need a higher rate than the rest, since sending distant or idle objects less often is usually cheaper than raising the global rate. Finish with what the server does when a tick overruns its budget, because a server that silently drops ticks is worse than one at a lower, steady rate.',
    why:
      'Separating the simulation rate from the send rate is the key move, because they cost different things and are often conflated in arguments about servers. Asking for overrun behaviour catches a high nominal rate that is not actually being met.',
    watchOut:
      'Tick rate is easy to market and easy to over-weight. Interpolation delay, client frame rate and network latency often contribute more to felt latency than the gap between two server rates.',
    related: ['fixed-timestep', 'entity-interpolation', 'network-bandwidth-budget', 'input-to-photon-latency'],
    tags: ['netcode', 'multiplayer', 'servers', 'latency', 'game networking'],
  },

  {
    id: 'snapshot-delta-compression',
    name: 'Snapshot Delta Compression',
    aka: ['delta encoding', 'snapshot compression', 'delta snapshots', 'quantisation of network state'],
    origin: 'Popularised by the Quake III Arena network model, which delta-compressed each snapshot against the last one the client acknowledged',
    domains: ['games', 'engineering'],
    intents: ['structure', 'estimate'],
    oneLiner:
      'Send each client only what changed since a snapshot that client has confirmed receiving, with values quantised to the precision needed, instead of the full world state every update.',
    useWhen: [
      'our updates are too big and packets get split over the MTU',
      'bandwidth per player climbs with every object in the level',
      'we resend the whole world every tick even when almost nothing moved',
      'players on cellular connections cannot keep up with updates',
    ],
    prompt:
      'Design snapshot compression for this game\'s network updates. Encode each snapshot as a delta against a baseline the client has acknowledged, not the previous one sent, so packet loss never breaks decoding, and say how acknowledgements flow back and how long the server keeps old snapshots per client. Specify field-level encoding: a changed-field bitmask per entity, positions quantised to the precision the game needs (give the bounds and bits), angles in fewer bits, booleans packed. Say how entities entering and leaving are encoded. Give a worked size calculation in bytes for a typical and a worst-case snapshot against our packet size limit. Cover what happens when a client has acknowledged nothing for a while: fall back to a full snapshot, and how large that is. Finish with a test that encodes and decodes random states and checks the round trip within the quantisation error.',
    why:
      'Deltas against the last acknowledged state rather than the last sent state are what make the scheme survive packet loss. The worked byte count and the round-trip test keep the quantisation honest.',
    watchOut:
      'Quantisation changes values, so client and server can simulate from slightly different numbers. If the client predicts from received state, the server should simulate from the quantised values too.',
    related: ['network-bandwidth-budget', 'interest-management', 'payload-size-reduction', 'compression-tradeoffs'],
    tags: ['netcode', 'multiplayer', 'bandwidth', 'compression', 'game networking'],
  },

  {
    id: 'interest-management',
    name: 'Interest Management',
    aka: ['relevancy', 'network relevancy', 'area of interest', 'network culling', 'replication graph'],
    origin: 'Networked virtual environment and MMO practice; Unreal Engine calls it network relevancy',
    domains: ['games', 'engineering'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Send each client only the entities it could plausibly see or affect, and update distant or unimportant ones less often, so cost grows with what a player can perceive rather than with the size of the world.',
    useWhen: [
      'bandwidth goes up with total player count even when they are far apart',
      'the server spends most of its time deciding what to send',
      'cheaters can see players on the other side of the map',
      'big battles in one place bring the whole server down',
    ],
    prompt:
      'Design interest management for this game\'s replication. Define relevance per entity type: distance, line of sight, team, ownership, and game-specific rules such as sound carrying further than sight. Choose a spatial structure for the query (grid, cells, or the engine\'s own system) and give its cost per client per tick. Separate relevance from priority: relevant entities still compete for the bandwidth budget, so give each a priority that grows while it is not sent. Handle the edges: hysteresis so entities near the boundary do not flicker in and out, what the client does when an entity leaves relevance, and late joiners. Then treat it as a security feature: list information the client must never receive because a wallhack would read it, such as enemies behind walls, and say how far our rules achieve that. Finish with the worst case, everyone in one place.',
    why:
      'Splitting relevance from priority and adding hysteresis covers the two mistakes behind flicker and starved updates. Asking what the client must never receive ties bandwidth work to cheat resistance, which is often the bigger win.',
    watchOut:
      'Tight visibility culling can make enemies pop in late around corners. Leave a margin for latency and movement speed, and test with players moving fast.',
    related: ['network-bandwidth-budget', 'snapshot-delta-compression', 'cheat-resistance', 'data-minimization'],
    tags: ['netcode', 'multiplayer', 'replication', 'scalability', 'game networking'],
  },

  {
    id: 'jitter-buffer',
    name: 'Jitter Buffer',
    aka: ['de-jitter buffer', 'playout buffer', 'packet arrival smoothing', 'server input buffer'],
    origin: 'Voice over IP, where packets are held briefly so audio plays out at a steady rate; applied to game snapshots and inputs',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Hold incoming packets for a short, adaptive interval so they can be consumed at a steady rate, trading a little fixed delay for smooth playback despite uneven arrival.',
    useWhen: [
      'average ping is fine but the game hitches every few seconds',
      'packets arrive in bursts and movement speeds up and slows down',
      'it plays smoothly on cable and stutters on wifi with the same latency',
      'the server sometimes has no input for a player and sometimes has three at once',
    ],
    prompt:
      'Add jitter buffering to this game\'s packet handling. Identify every stream where uneven arrival causes visible problems: snapshots arriving at the client, inputs arriving at the server, and voice. For each, specify the buffer: target depth in milliseconds, how it adapts by measuring recent arrival variation (for example a high percentile of arrival deviation over a sliding window), and how fast it may grow or shrink. Shrinking must be gradual, by consuming slightly faster, never by dropping a chunk. Say what happens on underrun (repeat or extrapolate the last item) and on overrun (drop the oldest), and log both. For server-side input buffers, add a way to tell the client to send slightly earlier or later so the buffer stays near its target. Finish with the latency each buffer adds at typical and bad jitter, since this is delay we choose to add.',
    why:
      'Measuring variation with a percentile rather than an average, and adapting slowly, keeps the buffer both smooth and short. Feeding input buffer health back to the client keeps the server from running dry or building a backlog.',
    watchOut:
      'Every millisecond of buffer is a millisecond of latency. A buffer sized for the worst connection makes the game worse for everyone else, so size it per client.',
    related: ['entity-interpolation', 'game-clock-synchronization', 'percentile-latency', 'network-rubber-banding'],
    tags: ['netcode', 'multiplayer', 'jitter', 'buffering', 'game networking'],
  },

  {
    id: 'game-clock-synchronization',
    name: 'Game Clock Synchronization',
    aka: ['clock sync', 'clock synchronisation', 'server time estimation', 'time offset estimation', 'round-trip time estimation'],
    origin: 'Cristian\'s algorithm (1989) and NTP-style offset estimation, adapted for real-time games',
    domains: ['games', 'engineering'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Estimate the server\'s current time and the round-trip time from timestamped pings, filtered over many samples, so the client can schedule inputs, interpolation and prediction against a shared timeline.',
    useWhen: [
      'interpolation works for a while and then drifts and gets jumpy',
      'the client thinks it is on a different tick from the server',
      'match timers disagree between players by a fraction of a second',
      'our latency number jumps around and everything tuned from it misbehaves',
    ],
    prompt:
      'Design clock synchronisation between this game\'s client and server. Use timestamped exchanges: the client records send and receive times, the server records its own time, and each sample gives a round trip and an offset estimate. Keep a window of samples and prefer those with the lowest round trip, since they carry the least queueing error, and explain the filter. Never let the corrected clock jump: adjust it by slewing, running slightly fast or slow, unless the error is large. Base it on a monotonic local clock, not wall-clock time, which the system can change. Then state what each consumer needs: input scheduling needs the server tick an input will arrive on, interpolation needs estimated server time minus the delay, and lag compensation needs the server\'s own view of each client\'s latency rather than a number the client reports. Finish with how we detect and recover from a badly wrong estimate, for example after a laptop wakes from sleep.',
    why:
      'Preferring low round-trip samples and slewing rather than jumping separate a stable game clock from one that makes interpolation stutter. Listing what each consumer needs keeps a client-reported latency out of hit detection.',
    watchOut:
      'This is about two machines agreeing on real time. Ordering events across many machines without a shared clock is a different problem, covered by logical clocks.',
    related: ['logical-clocks', 'entity-interpolation', 'jitter-buffer', 'deterministic-clock', 'lag-compensation'],
    tags: ['netcode', 'multiplayer', 'time', 'synchronisation', 'game networking'],
  },

  {
    id: 'input-to-photon-latency',
    name: 'Input-to-Photon Latency',
    aka: ['input lag', 'motion-to-photon latency', 'click-to-photon', 'end-to-end input latency', 'button-to-pixel latency'],
    origin: 'Display and VR engineering, where motion-to-photon latency is the standard measure; applied to game input generally',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'estimate'],
    oneLiner:
      'Measure the full delay from a physical input to the resulting change of light on the screen, across every stage, because that total is what the player feels.',
    useWhen: [
      'the game runs at a high frame rate and still feels laggy',
      'turning on vsync made the controls feel heavy',
      'players say the controls are mushy and we cannot reproduce it on our machines',
      'the console version feels slower than the PC version at the same frame rate',
      'we optimised the frame time and the controls feel the same',
    ],
    prompt:
      'Break down the input latency of this game from button press to visible change, stage by stage: controller polling and transport, the OS and input API, when in the frame the game samples input, simulation, render thread, GPU, frames queued in the driver or swap chain, vsync or compositor wait, and display processing and scan-out. Give each stage a typical value for our setup in milliseconds or frames and mark which we control. Then propose a way to measure the total directly, such as a high-speed camera or a photodiode against an input that toggles a large on-screen change, since adding up per-stage figures misses queueing. Prioritise fixes by milliseconds saved: sampling input as late as possible, limiting frames queued ahead, pacing the CPU just ahead of the GPU, and the vsync mode. Finish with what we report to testers: a measured number per platform, not frame rate.',
    why:
      'Listing every stage, including frames queued between CPU and GPU, exposes delay that frame-rate numbers hide. Insisting on a direct measurement with a camera or photodiode catches stages no profiler shows.',
    watchOut:
      'Removing queued frames can lower throughput and cause stutter on uneven workloads. Watch frame pacing as you cut latency, not just the average.',
    related: ['perceived-performance', 'percentile-latency', 'tick-rate', 'hot-path-identification', 'frame-pacing', 'input-buffering'],
    tags: ['latency', 'input', 'rendering', 'game feel', 'measurement'],
  },

  {
    id: 'network-bandwidth-budget',
    name: 'Network Bandwidth Budget',
    aka: ['bandwidth budget', 'bytes per player', 'per-client send budget', 'priority accumulator'],
    origin: 'Multiplayer networking practice; the priority accumulator is described in Glenn Fiedler\'s networked physics articles',
    domains: ['games', 'engineering'],
    intents: ['estimate', 'prioritize'],
    oneLiner:
      'Set a fixed number of bytes per client per second, then fill each packet with the most important updates that fit, so the game degrades gracefully under load instead of flooding the connection.',
    useWhen: [
      'everything is fine with eight players and breaks with forty',
      'packets get fragmented and lost on some routers',
      'players on mobile data say the game uses too much of it',
      'a big explosion with lots of debris makes everyone lag',
    ],
    prompt:
      'Set a bandwidth budget for this game and design the sender around it. State the target per client in kilobits per second for our worst supported connection, and the maximum packet payload, kept under typical internet MTU to avoid fragmentation. Measure what we send today, broken down by message type and entity type, at typical and peak moments. Then design the sender as a fixed budget filled by priority: each entity accumulates priority every tick it goes unsent, scaled by its importance and relevance to this client; the highest are packed until the packet is full, and those sent reset to zero. Nothing is dropped outright, it is just sent less often. Reliable messages such as chat and game events need a reserved share so state updates cannot starve them. Finish with a debug overlay showing bytes per second per client and which entity types used them, so regressions are visible.',
    why:
      'A fixed budget filled by accumulated priority turns overload into slower updates for unimportant objects rather than packet loss for everyone. Reserving a share for reliable messages prevents a quiet starvation bug.',
    watchOut:
      'A tight budget spaces out updates for minor objects, which can make them look broken. Check how the least important objects look at peak load.',
    related: ['snapshot-delta-compression', 'interest-management', 'performance-budget', 'dead-reckoning', 'tick-rate'],
    tags: ['netcode', 'multiplayer', 'bandwidth', 'prioritisation', 'game networking'],
  },

  {
    id: 'cheat-resistance',
    name: 'Cheat Resistance',
    aka: ['anti-cheat by design', 'server-side validation', 'cheat mitigation', 'information hiding from clients'],
    origin: 'Online game security practice',
    domains: ['games', 'engineering'],
    intents: ['critique', 'prioritize'],
    oneLiner:
      'Design so that a fully compromised client can do as little as possible: the server validates every input, never sends what the player should not know, and detection covers what design cannot prevent.',
    useWhen: [
      'people are using aimbots and wallhacks and all we have is a ban list',
      'a speed hack works because the server trusts movement from the client',
      'players found they could buy items for free by editing a request',
      'we are relying on obfuscating the client to stop cheating',
      'the leaderboards are full of impossible scores',
    ],
    prompt:
      'Assess this game\'s resistance to cheating, assuming the attacker controls the client completely: memory, code and every packet. Sort cheats into three groups and handle each differently. Authority cheats, where the client sends outcomes or impossible inputs: list every message, what the server checks (rate, range, cooldown, physical possibility) and what it does on failure. Information cheats, such as seeing through walls or knowing enemy health: list what the server sends that the player could not legitimately know, and how relevance rules could withhold it. Skill-augmenting cheats such as aimbots, which send valid inputs: validation cannot stop these, so describe server-side statistical detection and replay review. Treat client-side anti-cheat and obfuscation as raising cost, not as protection. Finish with which cheats hurt other players most and where to spend effort first.',
    why:
      'Splitting cheats into authority, information and skill-augmenting groups puts each against the right defence, and assuming a fully controlled client stops reliance on obfuscation. Information leaks are the group teams most often forget, because nothing looks wrong on the server.',
    watchOut:
      'Over-strict validation punishes players with bad connections, whose legitimate inputs arrive late or bunched. Log and review before you kick or ban.',
    related: ['authoritative-server', 'interest-management', 'threat-modeling-stride', 'trust-boundary', 'input-validation-boundary'],
    tags: ['security', 'multiplayer', 'anti-cheat', 'validation', 'game networking'],
  },

  {
    id: 'serializability',
    name: 'Serializability',
    aka: ['serializable transactions', 'strict serializability', 'conflict serializability', 'item duplication bugs'],
    origin: 'Database concurrency theory; Papadimitriou\'s 1979 paper on the serializability of concurrent database updates is a standard reference',
    domains: ['games', 'engineering'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'Concurrent transactions are correct if the result equals running them one after another in some order; unlike linearizability, it covers multi-object transactions and says nothing about real-time order.',
    useWhen: [
      'two players traded the same item at the same moment and both ended up with it',
      'the auction house sold one item to two buyers',
      'each check passed on its own and together they broke a rule',
      'people are duplicating gold by doing two things at once',
      'can this sequence of operations be explained by some one-at-a-time order',
    ],
    prompt:
      'Check whether the concurrent operations in this system are serializable, using the game economy as the test case. Identify every operation that reads and writes more than one piece of state: trades, crafting that consumes and produces items, auctions, mail with attachments, purchases. For each pair that can run concurrently, construct the interleaving that would give a result no one-at-a-time order could produce, such as an item existing twice, and say whether our storage and isolation level actually prevent it, confirming the level rather than assuming the default. Note which operations also need strict serializability, where the order must match what players observed, for example a sale the player was already told had completed. Give remedies per case: a serializable transaction with retry, a conditional write on a version, a single owner process per item or account, or a ledger of moves instead of mutable counts. Finish with an invariant we can check offline, such as items created minus items destroyed equals items held.',
    why:
      'Duplication exploits are the game-economy symptom of non-serializable histories, and constructing the interleaving makes the risk concrete. The offline conservation check catches the cases the analysis missed.',
    watchOut:
      'Serializability alone lets the chosen order disagree with the order users saw things happen. If that matters, ask for strict serializability, which adds linearizability.',
    related: ['linearizability', 'transaction-isolation-levels', 'atomicity', 'optimistic-concurrency', 'reconciliation-jobs'],
    tags: ['correctness', 'transactions', 'concurrency', 'game economy', 'consistency'],
  },

  {
    id: 'atomicity',
    name: 'Atomicity',
    aka: ['all-or-nothing', 'atomic save', 'atomic file write', 'write then rename', 'corrupted save files'],
    origin: 'The A in ACID, named by Haerder and Reuter in 1983; the same idea applies to files and game state',
    domains: ['games', 'engineering'],
    intents: ['critique', 'diagnose'],
    oneLiner:
      'A change that touches several things either happens completely or not at all, with no state in between visible to anyone, including after a crash.',
    useWhen: [
      'the save file was corrupted when the console lost power',
      'a crash during a trade left one player with both items',
      'players lost their purchase when the game closed mid-transaction',
      'the game crashed while saving and the save slot is now empty',
      'half of a multi-step update went through and the rest did not',
    ],
    prompt:
      'Find the operations in this code that must be all or nothing and check that they are. List every change that touches more than one thing: saves, trades, purchases that take currency and grant an item, reward grants, profile migrations. For each, say what a crash, power loss, disconnect or exception at every step would leave behind. For files: write to a temporary file, flush it to disk, then rename it over the old one, keep the previous save as a backup, and check a checksum on load; say what each platform\'s file API guarantees, since console save systems often have their own commit step. For server state: one database transaction or a single write of a combined record, and for actions spanning services, an idempotent request plus a recovery step that finishes or undoes half-done work. Finish with a test that kills the process at each step and checks the result is either the old state or the new one, never a mix.',
    why:
      'Listing the crash point at every step, and the kill-at-each-step test, catch the half-written save and the half-completed trade. Write, flush, rename with a kept backup is the pattern hand-written save code most often gets wrong, usually by skipping the flush.',
    watchOut:
      'Rename is atomic on most local file systems but not on every platform or network store, and flushing has a cost. Check the guarantee on each target.',
    related: ['serializability', 'atomic-operations', 'compensating-transactions', 'idempotency-keys', 'transactional-outbox'],
    tags: ['correctness', 'transactions', 'save systems', 'crash safety', 'reliability'],
  },

  {
    id: 'simulation-determinism',
    name: 'Simulation Determinism',
    aka: ['determinism', 'deterministic lockstep', 'lockstep', 'replay determinism', 'desync'],
    origin: 'Lockstep networking in real-time strategy games, described in Bettner and Terrano\'s 1500 Archers on a 28.8 about Age of Empires; also the basis of replay systems',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Given the same starting state and the same inputs in the same order, the simulation produces bit-identical results on every run and machine, so you can send only inputs and replay anything.',
    useWhen: [
      'the two players\' games slowly drift apart until units are in different places',
      'our replays play back differently from the match that was recorded',
      'the bug happens once in a thousand runs and we cannot reproduce it',
      'we want to send only inputs because there are too many units to sync',
      'the match goes out of sync only between a PC and a console player',
    ],
    prompt:
      'Make this game simulation deterministic and keep it that way. Draw the boundary first: the simulation takes state and inputs and produces state, and nothing outside it may influence the result. Then audit every source of divergence inside it: a variable frame delta instead of a fixed step, random numbers not from a seeded generator owned by the simulation, iteration over hash maps or sets with unstable order, pointer addresses used as keys or sort tie-breakers, uninitialised memory, multithreaded jobs whose results combine in varying order, floating-point behaviour that differs across compilers or platforms, and reads of rendering, audio or the wall clock. Give the fix for each hit. Then build the safety net: a checksum of simulation state every tick, compared between peers or against a recorded replay, and on mismatch a state dump from both sides at that tick so the first differing field can be found. Run recorded replays in CI and fail the build on any checksum change not marked as intended.',
    why:
      'The audit list names the sources that slip past code review, especially hash map iteration order and pointer-based sorting. Per-tick checksums with a state dump turn "it desynced at some point" into the exact field and tick where it started.',
    watchOut:
      'Determinism is fragile and one innocent change breaks it, so without the replay check in CI it will be lost within weeks. This is lockstep and replay determinism; for testing distributed systems by controlling nondeterminism, see deterministic simulation testing.',
    related: ['floating-point-determinism', 'fixed-timestep', 'rollback-netcode', 'deterministic-simulation-testing', 'reproducible-builds'],
    tags: ['determinism', 'lockstep', 'replays', 'simulation', 'game networking'],
  },

  {
    id: 'fixed-timestep',
    name: 'Fixed Timestep',
    aka: ['fix your timestep', 'fixed update', 'accumulator loop', 'physics timestep', 'decoupled simulation rate'],
    origin: 'Glenn Fiedler\'s article Fix Your Timestep! on Gaffer on Games',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Advance the simulation in constant-size steps, accumulating real elapsed time and running as many steps as it covers, then interpolate the rendered state between steps.',
    useWhen: [
      'the physics behaves differently at 30 and 144 frames per second',
      'jumps go higher on faster machines',
      'objects pass through walls when the frame rate drops',
      'the game speeds up or slows down with the frame rate',
      'movement looks jittery on high refresh rate monitors even though the physics is stable',
    ],
    prompt:
      'Convert this game loop to a fixed simulation step. Pick the step size and justify it from the fastest object, the smallest collider and the cost of one step. Use an accumulator: add real elapsed time each frame, run whole steps while it covers one, and carry the remainder. Clamp the elapsed time per frame so a long hitch cannot trigger unbounded catch-up, the spiral where steps take longer to run than the time they simulate, and say what the game does when clamping happens. Render by interpolating between the previous and current simulation states, using the remainder as the blend factor, and list every visual that must be interpolated this way, including the camera, or it will judder. Move input handling and logic that affects the simulation into the fixed step, and keep purely visual effects in the per-frame update. Finish with how this interacts with networking and replays, which need the same step everywhere.',
    why:
      'The clamp on accumulated time and the interpolated render are the two parts most often left out. The first prevents the spiral after a hitch; the second removes the judder a fixed step otherwise causes on high refresh displays.',
    watchOut:
      'Interpolating the render adds up to one step of visual latency. Extrapolating instead removes it but can show states that never happen, so choose deliberately.',
    related: ['simulation-determinism', 'tick-rate', 'client-side-prediction', 'input-to-photon-latency', 'frame-pacing'],
    tags: ['game loop', 'physics', 'simulation', 'frame rate', 'determinism'],
  },

  {
    id: 'floating-point-determinism',
    name: 'Floating-Point Determinism',
    aka: ['cross-platform float determinism', 'bit-exact floating point', 'fixed-point simulation', 'FMA contraction'],
    origin: 'Lockstep and rollback game practice; IEEE 754 fixes the results of basic operations but not compiler, instruction set or maths library choices',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Bit-identical floating-point results across builds, compilers and CPUs need deliberate control, because the standard leaves room for different but valid results.',
    useWhen: [
      'the replay is fine on the machine that recorded it and drifts on another',
      'the debug and release builds simulate slightly differently',
      'PC and console players fall out of sync after a few minutes',
      'the same physics step gives a different result after a compiler update',
    ],
    prompt:
      'Audit this simulation code for floating-point results that can differ between builds or machines. Check compiler settings first: fast-math style flags, fused multiply-add contraction, x87 versus SSE on 32-bit x86, and denormal flushing, and state the settings we need on each compiler and platform. Then the code: transcendental functions such as sin, cos and pow from the platform library, which are not required to be bit-identical, so replace them with our own implementations compiled into the simulation; the order of operations in sums, including parallel reductions; SIMD paths that differ from scalar ones; and conversions between float and integer. Give a test that runs the same recorded inputs on every target platform and compiler configuration and compares state checksums every tick. Then weigh the alternative honestly: fixed-point or integer maths for the simulation, with its cost in range, precision and engine compatibility.',
    why:
      'Naming the specific mechanisms behind divergence, compiler contraction and platform maths libraries above all, replaces the folk belief that floats are simply random. The cross-platform checksum test is what tells you the fixes worked.',
    watchOut:
      'Middleware such as physics engines may not be deterministic across platforms at all. Check before committing to cross-platform lockstep on a third-party engine.',
    related: ['simulation-determinism', 'rollback-netcode', 'floating-point-money', 'reproducible-builds'],
    tags: ['determinism', 'floating point', 'cross-platform', 'compilers', 'simulation'],
  },

  {
    id: 'origin-rebasing',
    name: 'Origin Rebasing',
    aka: ['floating origin', 'large world coordinates', 'world origin shifting', 'camera-relative rendering', 'double-precision world positions'],
    origin: 'Large-world game and simulation practice, also called the floating origin; Unreal Engine 5 added double-precision large world coordinates',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Keep the coordinates the engine works with close to zero, by shifting the world origin to follow the player or storing positions in higher precision, because 32-bit floats lose precision far from the origin.',
    useWhen: [
      'far from the start of the map the character jitters and the camera shakes',
      'physics gets unstable and objects vibrate at the edge of our open world',
      'vertices wobble and textures swim after you travel a long way',
      'the space game breaks down once the ship is far from where it started',
    ],
    prompt:
      'Assess how this game handles large coordinates and fix the precision problems. First quantify: at our maximum distance from the origin, what is the gap between neighbouring 32-bit float values, compared with the smallest movement, collision tolerance and visual detail we need? Show the arithmetic. Then choose an approach per system. Origin rebasing: when the player passes a threshold, subtract an offset from every position in physics, rendering, audio, particles and AI in one frame, and list every system that stores world positions and must be shifted, including caches and anything networked. Double precision: store world positions as doubles and convert to camera-relative floats for rendering and local floats for physics. For multiplayer, the server cannot follow one player, so say how each client\'s local origin maps to the shared world frame. Finish with a test that teleports to the far edge and checks jitter and physics stability.',
    why:
      'Doing the precision arithmetic first replaces "it gets weird far away" with a distance where it breaks. Listing every system that holds world positions prevents the classic bug of particles or sounds left behind after a shift.',
    watchOut:
      'Rebasing moves positions under every system at once, which breaks anything that cached a world position. Physics middleware may need to be told explicitly.',
    related: ['floating-point-determinism', 'floating-point-money', 'simulation-determinism'],
    tags: ['open world', 'floating point', 'precision', 'physics', 'rendering'],
  },
]
