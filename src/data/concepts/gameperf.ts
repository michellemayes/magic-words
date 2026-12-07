import type { Concept } from '../types'

export const gamePerf: Concept[] = [
  {
    id: 'frame-budget',
    name: 'Frame Budget',
    aka: ['frame time budget', 'millisecond budget', 'per-system frame allocation'],
    origin: 'Real-time game development practice',
    domains: ['games', 'engineering'],
    intents: ['plan', 'estimate'],
    oneLiner:
      'Treat the time available per frame, 16.67 ms at 60 fps, 33.3 ms at 30 and 8.33 ms at 120, as a fixed budget and divide it between systems before anyone writes the code that spends it.',
    useWhen: [
      'the game ran at 60 until we added the new feature and nobody knows whose fault it is',
      'every team thinks their system is cheap and the total is still too slow',
      'we talk about fps and cannot say how many milliseconds AI is allowed',
      'performance gets fixed in a panic right before every milestone',
      'adding one more effect pushed the whole game below target',
    ],
    prompt:
      'Build a frame budget for this game. Start from the target frame rate on the weakest platform we ship on and convert it to milliseconds: 16.67 ms at 60 fps, 33.3 ms at 30, 8.33 ms at 120. Hold back headroom for spikes, background OS work and content that has not been built yet, and say how much and why. Split the rest by system, separately for CPU (game logic, physics, animation, AI, rendering submission) and GPU (shadows, opaque, transparents, post-processing, UI), because they run in parallel and the frame costs the slower of the two, not the sum. For each line give an owner, the worst-case scene it must hold in, and how it is measured in a build that is not the editor. Then say what happens when a system goes over: it is flagged in automated captures, and it must pay back from its own line rather than borrowing from someone else\'s.',
    why:
      'Separating CPU and GPU budgets stops the common mistake of adding them together, and naming a worst-case scene per line forces the budget to be tested where it fails rather than in an empty level. The payback rule is what keeps it a budget instead of a wish.',
    watchOut:
      'Budgets set before content exists are guesses. Revisit them once real levels land, and expect the split to differ between platforms.',
    related: ['performance-budget', 'frame-pacing', 'cpu-vs-gpu-bound', 'gpu-profiling'],
    tags: ['game performance', 'frame time', 'budgeting', 'optimisation'],
  },

  {
    id: 'frame-pacing',
    name: 'Frame Pacing',
    aka: ['frame time consistency', 'uneven frame delivery', 'microstutter'],
    origin: 'Real-time rendering and display practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Deliver frames at even intervals that line up with the display\'s refresh, because a steady 30 fps feels smoother than an average of 45 that alternates between fast and slow frames.',
    useWhen: [
      'the counter says 30 fps but it feels worse than other 30 fps games',
      'motion looks juddery even though the average frame rate is fine',
      'panning the camera shows a subtle shake that does not show up in the numbers',
      'capping the frame rate made it feel smoother even though it is lower',
      'it feels fine on a variable refresh monitor and bad on the TV',
    ],
    prompt:
      'Diagnose frame pacing in this game. Plot individual frame times over a camera pan, not the average, and look for alternating patterns such as 16.7 and 50 ms where the target is a steady 33.3. Check how frames line up with display refresh: at 60 Hz a 30 fps target means every frame should be shown for exactly two refreshes, and a frame that misses by a fraction of a millisecond is held for a whole extra refresh. Then check the simulation side: is the delta time fed to movement and animation measured at the same point in the loop as presentation, or does it describe a different frame than the one being shown? A game can present evenly and still move objects unevenly. Recommend fixes in order: a frame rate cap that is a whole divisor of the refresh rate, present timing from the platform\'s pacing API where one exists, and smoothing or fixing the delta time. Say what changes on variable refresh rate displays.',
    why:
      'Asking for individual frame times rather than averages exposes the alternating pattern that averages hide, and the check on where delta time is measured catches the case where presentation is even and motion still is not.',
    watchOut:
      'Variable refresh rate displays hide many pacing problems, so test on a fixed-refresh screen as well, especially a TV.',
    related: ['frame-time-percentiles', 'hitches-and-stutter', 'frame-budget', 'percentile-latency'],
    tags: ['game performance', 'frame time', 'smoothness', 'display'],
  },

  {
    id: 'frame-time-percentiles',
    name: 'Frame-Time Percentiles',
    aka: ['1% lows', '0.1% lows', 'p99 frame time', 'percentile frame times'],
    origin: 'PC hardware benchmarking practice, adapted from latency percentile measurement',
    domains: ['games', 'data'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Report frame performance as a distribution of frame times with high percentiles, since the average frame rate hides exactly the slow frames players notice.',
    useWhen: [
      'the average fps looks great and players still say it feels choppy',
      'two builds have the same average frame rate and one obviously feels worse',
      'reviewers quote lows that we do not track at all',
      'our performance report is a single number per level',
    ],
    prompt:
      'Set up frame-time reporting for this game based on percentiles. Record every frame\'s time in milliseconds from a fixed, repeatable capture path, and report the median, the 99th and 99.9th percentile frame times, and the worst frame. If we also report 1% lows, state which definition we use, because tools differ: some take the 99th percentile frame time converted to fps, others average the slowest 1% of frames, and the two give different numbers. Then add a time-weighted view alongside the per-frame one: a single 200 ms hitch is one frame among thousands but a noticeable fraction of a second, so per-frame percentiles understate it. Finally, never average percentiles across runs or levels; keep the raw frame times and compute percentiles over the combined data.',
    why:
      'The definition check and the time-weighted view are the two things people get wrong when they copy "1% lows" from benchmarks. Forbidding averaged percentiles prevents a figure that looks rigorous and means nothing.',
    watchOut:
      'Percentiles from different capture paths are not comparable. A run through a quiet corridor will always beat a run through a fight, whatever the build.',
    related: ['percentile-latency', 'frame-pacing', 'hitches-and-stutter', 'benchmark-methodology'],
    tags: ['game performance', 'metrics', 'frame time', 'statistics'],
  },

  {
    id: 'hitches-and-stutter',
    name: 'Hitches and Stutter',
    aka: ['frame spikes', 'hitching', 'stutter diagnosis', 'long frames'],
    origin: 'Real-time game development practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'Treat isolated long frames as their own class of problem with their own causes, separate from steady-state cost, because they are caused by one-off work and fixed by moving or removing it.',
    useWhen: [
      'the game freezes for a split second when a new enemy appears',
      'it runs smoothly and then hiccups every time we enter a new area',
      'the first time an effect plays it drops a frame, and never again after',
      'there is a periodic jolt every few seconds with nothing happening on screen',
      'the profiler average looks fine and the game still jerks',
    ],
    prompt:
      'Diagnose the hitches in this game. Average profiles will not show them, so set up a capture that triggers automatically when a frame exceeds a threshold, such as twice the frame budget, and saves the CPU and GPU timeline for that frame and the few before it. Classify each spike by cause: shader or pipeline compilation on first use, synchronous file I/O or asset loading on the main or render thread, garbage collection or a large allocation, spawning or initialising many objects at once, a physics or navigation rebuild, or work that runs on a timer every N seconds. Note whether it happens only the first time or every time, since first-time spikes point to compilation and loading. For each, recommend whether to precompute it, move it to a worker thread, spread it over frames, or hide it behind a loading moment, and say what to measure to confirm it is gone.',
    why:
      'The automatic trigger on long frames is the step that makes hitches capturable at all, and asking whether a spike happens once or every time sorts most of them into the right cause straight away.',
    watchOut:
      'Some hitches only appear on a fresh install, a new driver, or slow storage. Test cold, not only on a developer machine with every cache warm.',
    related: ['shader-precompilation', 'asset-streaming', 'time-slicing', 'garbage-collection-tuning'],
    tags: ['game performance', 'hitches', 'frame time', 'debugging'],
  },

  {
    id: 'cpu-vs-gpu-bound',
    name: 'CPU-Bound versus GPU-Bound',
    aka: ['GPU bound', 'CPU bound', 'render thread bound', 'finding the bottleneck processor'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'Find out which processor is limiting the frame before optimising anything, because CPU and GPU work in parallel and speeding up the one that is waiting changes nothing.',
    useWhen: [
      'we halved the polygon count and the frame rate did not move',
      'lowering the graphics settings does nothing for performance',
      'the GPU shows low usage and the game is still slow',
      'we optimised the shaders for a week and gained nothing',
      'it runs badly on a fast graphics card with an older processor',
    ],
    prompt:
      'Determine whether this game is CPU-bound or GPU-bound, scene by scene. First compare total CPU frame time and GPU frame time from a profiler, and check which side waits on the other: a GPU that sits idle between frames means the CPU is the limit. Then confirm with a cheap experiment: drop the render resolution sharply. If frame time barely changes, pixel work on the GPU is not the limit. On the CPU side, split the work by thread, game thread, render or submission thread, and workers, because the limit is usually one thread rather than the whole processor, and a busy render thread points at draw call and driver cost rather than gameplay code. Report the result per scene, since it often flips between an empty landscape and a crowded fight, and only then recommend which optimisations are worth doing.',
    why:
      'The resolution test is a fast, decisive experiment, and splitting CPU time by thread prevents the common misreading where overall CPU usage looks low while one thread is saturated.',
    watchOut:
      'Frame rate caps and vsync make everything look bound by the display. Turn them off when measuring.',
    related: ['cpu-vs-io-bound', 'bandwidth-and-fill-rate', 'draw-calls-and-state-changes', 'gpu-profiling'],
    tags: ['game performance', 'gpu', 'cpu', 'bottleneck'],
  },

  {
    id: 'bandwidth-and-fill-rate',
    name: 'Bandwidth and Fill-Rate Limits',
    aka: ['bandwidth-bound', 'fill-rate-bound', 'memory bandwidth limited', 'ROP bound'],
    origin: 'GPU architecture and real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'A GPU can be limited by how fast it reads and writes memory, or by how many pixels it can write per second, rather than by shader arithmetic, and the fixes are different.',
    useWhen: [
      'simplifying the shader math did not speed anything up',
      'the game slows down badly at higher resolutions but not with more objects',
      'full-screen effects cost far more than their shaders suggest',
      'performance on the phone collapses when we add another render pass',
      'switching to a smaller render target format made a big difference',
    ],
    prompt:
      'Work out whether the expensive passes in this frame are limited by memory bandwidth, by pixel output, or by shader arithmetic. For each pass, list the render targets it reads and writes, their formats and resolutions, and estimate bytes moved per frame. Run experiments that change one thing: halve the render target format size, reduce resolution, or simplify the shader, and note which one moves the time. For bandwidth, look at wide formats used where narrower ones would do, full-screen passes that could be merged, and textures sampled without mipmaps. On tile-based mobile GPUs, check every render pass\'s load and store actions: loading or storing an attachment that is cleared or discarded anyway costs a full trip to memory, and depth that is not needed after the pass should never be stored. Recommend changes in order of bytes saved.',
    why:
      'Estimating bytes moved turns a vague "it is slow" into a number, and the load and store check on tile-based GPUs is a common, large saving that people miss because desktop GPUs are forgiving about it.',
    watchOut:
      'GPU hardware counters are the only reliable way to confirm the limit. Experiments suggest; counters confirm.',
    related: ['cpu-vs-gpu-bound', 'overdraw', 'gpu-asset-compression', 'gpu-profiling'],
    tags: ['game performance', 'gpu', 'bandwidth', 'rendering'],
  },

  {
    id: 'draw-calls-and-state-changes',
    name: 'Draw Calls and State Changes',
    aka: ['draw call count', 'state sorting', 'render state changes', 'submission cost'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Each draw and each change of shader, texture or render state costs CPU time in the engine and driver, so the number and order of draws can limit a frame long before the GPU is busy.',
    useWhen: [
      'the render thread is maxed out while the graphics card sits idle',
      'a scene with thousands of small props runs far worse than one big mesh',
      'performance drops in the market square with all the clutter',
      'the console port is fine on GPU and stuck on the CPU submitting work',
    ],
    prompt:
      'Analyse draw submission cost for this scene. Count draws per frame by pass, including shadow passes, which often submit more than the main view. Then count state changes between consecutive draws and rank them by cost: pipeline or shader changes are usually the most expensive, then material and texture bindings, then per-object constants. Propose a sort key for each pass that orders draws to minimise the expensive changes, while respecting the order constraints that matter: front to back for opaque geometry, back to front for transparency. Then list the content causes of high counts, such as meshes split into many materials or props that could share one, and say which to fix in art and which in code. State the graphics API in use, since per-draw cost is much lower on modern explicit APIs than on older ones.',
    why:
      'Counting shadow passes separately and ranking state changes by cost moves the effort to where it pays. The order constraints keep a state-sorting pass from breaking depth efficiency or transparency.',
    watchOut:
      'Draw count alone is a poor metric on modern APIs. Measure the submission thread\'s time, not just the number.',
    related: ['instancing-and-batching', 'gpu-driven-rendering', 'cpu-vs-gpu-bound', 'batching-amortization'],
    tags: ['game performance', 'rendering', 'draw calls', 'cpu'],
  },

  {
    id: 'instancing-and-batching',
    name: 'Instancing and Batching',
    aka: ['GPU instancing', 'static batching', 'dynamic batching', 'mesh merging'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Reduce draw calls by drawing many copies of a mesh in one call with per-instance data, or by merging different meshes that share a material into one, each with its own costs.',
    useWhen: [
      'we have a forest of identical trees and each one is its own draw',
      'the grass and rocks are killing the CPU side of rendering',
      'merging the level meshes helped draw calls and broke culling',
      'crowds of the same character are far slower than they should be',
    ],
    prompt:
      'Choose how to cut draw calls in this scene. Group objects by what they share: the same mesh and material, which suits instancing with per-instance transforms and parameters; or different meshes with the same material, which suits merging. For merging, state the trade-offs: a merged static mesh is culled as one unit, so it may draw far more than is visible, and it costs memory for each unique copy. Recommend a merge size that balances draw calls against culling granularity, typically by spatial cell rather than across the whole level. For instancing, say how per-instance data is stored and updated, and whether instances are culled individually before submission. Where materials differ only by texture, propose texture arrays or atlases so they can share one draw. Report the expected draw count before and after, per pass.',
    why:
      'The culling trade-off of merged meshes is the step most often missed, and asking for a merge size by spatial cell gives a concrete answer instead of "merge everything".',
    watchOut:
      'Dynamic batching that rebuilds vertex buffers every frame can cost more CPU than the draws it saves. Measure before relying on it.',
    related: ['draw-calls-and-state-changes', 'gpu-driven-rendering', 'visibility-culling', 'batching-amortization'],
    tags: ['game performance', 'rendering', 'draw calls', 'instancing'],
  },

  {
    id: 'gpu-driven-rendering',
    name: 'GPU-Driven Rendering',
    aka: ['indirect draws', 'multi-draw indirect', 'ExecuteIndirect', 'GPU culling'],
    origin: 'Real-time rendering practice; widely discussed after Ubisoft\'s SIGGRAPH 2015 talk on GPU-driven rendering pipelines',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Let the GPU decide what to draw by culling objects in compute shaders and writing draw arguments to a buffer that indirect draw commands consume, so the CPU no longer submits each object.',
    useWhen: [
      'the CPU cannot submit draws fast enough for scenes this dense',
      'we cull on the CPU, then the GPU throws half of it away anyway',
      'we want millions of objects and the per-object CPU cost will not scale',
      'the render thread is the bottleneck even after batching',
    ],
    prompt:
      'Plan a move to GPU-driven rendering for this renderer. Describe the pipeline: scene data uploaded once and updated incrementally in GPU buffers, a compute pass that culls instances or clusters against the frustum and occlusion, and a pass that writes indirect draw arguments and a draw count consumed by indirect draw calls. State the prerequisites: materials must be bindable without per-draw CPU work, usually through bindless resources or a small number of material buckets, and mesh data must live in shared buffers. Then cover what gets harder: debugging, since the CPU no longer knows what was drawn, so plan readback of draw counts and a debug view; shadow and secondary views, which need their own culling; and transparent objects, which still need sorting. Recommend which passes to convert first and how to measure the gain against the current path.',
    why:
      'Listing the prerequisites first exposes whether the material system can support it before anyone starts. The debugging plan addresses the main practical cost that tends to surprise teams after the switch.',
    watchOut:
      'This is an architectural change, not an optimisation pass. For scenes that are not CPU-bound on submission, the effort may never pay off.',
    related: ['draw-calls-and-state-changes', 'instancing-and-batching', 'hierarchical-z-buffer', 'visibility-culling'],
    tags: ['game performance', 'rendering', 'gpu', 'architecture'],
  },

  {
    id: 'level-of-detail',
    name: 'Level of Detail',
    aka: ['LOD', 'LOD chain', 'mesh LODs', 'LOD popping'],
    origin: 'Computer graphics; proposed in James Clark\'s 1976 paper on hierarchical geometric models',
    domains: ['games', 'engineering'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Swap in simpler versions of an object as it covers fewer pixels on screen, so cost tracks what the player can actually see rather than what was modelled.',
    useWhen: [
      'distant objects cost as much as the ones right in front of the camera',
      'a far-off building has more triangles than pixels',
      'objects visibly snap to a different shape as you walk towards them',
      'the frame rate drops when you look out over a wide view',
      'tiny triangles in the distance are wrecking GPU efficiency',
    ],
    prompt:
      'Design a level-of-detail scheme for these assets. Switch on projected screen size rather than raw distance, so it holds across field of view and resolution changes. For each asset class give the number of levels and the reduction per level; halving triangles per level is a common starting point. Apply detail reduction beyond meshes: cheaper materials, fewer bones and lower animation update rates, dropped shadow casting, and simpler physics at distance. Specify how transitions are hidden: hysteresis so an object near the threshold does not flicker between levels, and a dithered cross-fade or geometric morph where popping is noticeable. Then add a check that catches the opposite failure: levels whose triangles become smaller than a few pixels, which wastes GPU work because pixels are shaded in 2x2 blocks.',
    why:
      'Screen-size switching and hysteresis prevent the two most visible faults, and extending reduction to materials, animation and shadows usually saves more than triangle reduction alone.',
    watchOut:
      'Automatic mesh simplification breaks silhouettes and UV seams. Check the levels that will be seen most, such as characters at mid distance, by eye.',
    related: ['hierarchical-lod', 'impostors', 'visibility-culling', 'overdraw', 'virtualized-geometry'],
    tags: ['game performance', 'rendering', 'lod', 'content'],
  },

  {
    id: 'hierarchical-lod',
    name: 'Hierarchical LOD',
    aka: ['HLOD', 'proxy meshes', 'cluster LOD', 'merged distant geometry'],
    origin: 'Real-time rendering practice for large open worlds',
    domains: ['games', 'engineering'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Replace whole groups of distant objects with a single merged, simplified proxy mesh and texture, so far-away areas cost one draw instead of hundreds.',
    useWhen: [
      'the skyline of a distant town costs hundreds of draws',
      'individual props are already as simple as they can be and distance views are still slow',
      'the open world view from the hilltop tanks the frame rate',
      'far-away areas stay loaded just so they can be seen',
    ],
    prompt:
      'Design a hierarchical level-of-detail setup for this world. Choose how objects are grouped into clusters, usually by spatial cell, and at what distance each cluster is replaced by its proxy. For each proxy, specify how it is built: merged and simplified geometry, a baked texture atlas for the combined materials, and which object types are excluded because they move, change state or matter for gameplay. Describe the transition, where the individual objects unload or hide as the proxy appears, and how to avoid a visible seam or a frame where both or neither are drawn. Then cover the pipeline cost: build time, disk and memory for proxies, and what happens when a designer edits one object in a cluster, since stale proxies are a common bug. Recommend how proxies are rebuilt and validated in the content pipeline.',
    why:
      'Calling out excluded object types and stale proxies after edits targets the failures that appear in production, not in the first demo. The transition question catches the frame where nothing is drawn.',
    watchOut:
      'Proxies bake lighting and state. Anything that changes at runtime, like destructible walls or time of day, can make the distant version visibly wrong.',
    related: ['level-of-detail', 'impostors', 'asset-streaming', 'instancing-and-batching'],
    tags: ['game performance', 'open world', 'lod', 'rendering'],
  },

  {
    id: 'impostors',
    name: 'Impostors',
    aka: ['billboards', 'octahedral impostors', 'sprite LOD', 'baked view cards'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure'],
    oneLiner:
      'Render a distant 3D object as a flat card textured with pre-rendered views of it, chosen or blended by viewing angle, so a complex model costs two triangles.',
    useWhen: [
      'we need thousands of trees on the horizon and cannot afford their meshes',
      'the lowest mesh level is still too expensive for crowds in the distance',
      'distant flat cards look wrong when the camera moves around them',
      'far-off vegetation looks lit differently from the near version',
    ],
    prompt:
      'Design an image-based stand-in for these distant objects. Specify how the views are captured: how many angles, laid out on a hemisphere or full sphere depending on whether the camera can see the object from below, and the resolution per view. Store more than colour: normals and depth in the atlas allow the card to be relit with the scene\'s lights and to fake some parallax, which keeps it matching the near version when lighting changes. Describe how the shader selects and blends between neighbouring views as the camera moves, and how the transition from the last mesh level hides the switch. Then state where this fails: objects seen up close or at grazing angles, objects that animate, and silhouettes against the sky where blending artefacts show most. Give a memory estimate for the atlases.',
    why:
      'Storing normals and depth is the detail that keeps the stand-in consistent under dynamic lighting, which is the most common reason it looks wrong. Naming the failure cases sets the distance where it must hand over to a mesh.',
    watchOut:
      'Atlases for many unique objects add up quickly in memory. This works best for many copies of a few objects, such as tree species.',
    related: ['level-of-detail', 'hierarchical-lod', 'gpu-asset-compression'],
    tags: ['game performance', 'rendering', 'lod', 'vegetation'],
  },

  {
    id: 'visibility-culling',
    name: 'Visibility Culling',
    aka: ['frustum culling', 'occlusion culling', 'distance culling', 'small-object culling'],
    origin: 'Computer graphics and real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Skip work for objects the player cannot see, because they are off-screen, hidden behind something, too far away, or too small to matter, before they reach the GPU.',
    useWhen: [
      'the game renders the whole city even when we are indoors',
      'turning around to face a wall does not improve performance at all',
      'objects behind the camera still show up in the draw count',
      'tiny details far away are drawn even though they are a single pixel',
      'shadows pop in and out at the edge of the screen',
    ],
    prompt:
      'Review visibility culling in this renderer. For each kind, say whether it is in place, what data structure it uses, and what it costs per frame: frustum culling against the camera, occlusion culling against large blockers, distance culling with per-category ranges, and small-object culling by projected screen size. Then check shadow views separately. An object outside the camera frustum can still cast a shadow into view, so shadow casters must be culled against each light\'s volume extended towards the view, not against the camera; culling them by the camera is a common source of shadows that pop in at screen edges. Check that culling runs on bounding volumes that are correct for skinned and animated meshes. Finally, measure how many objects reach the GPU but produce no visible pixels, and recommend the cheapest culling stage that would remove them.',
    why:
      'The shadow caster rule is the instruction most likely to be missing and explains a whole class of popping bugs. Measuring submitted-but-invisible objects puts a number on how much more culling is worth.',
    watchOut:
      'Culling has its own cost. Fine-grained occlusion tests on cheap objects can take longer than drawing them.',
    related: ['hierarchical-z-buffer', 'level-of-detail', 'gpu-driven-rendering', 'instancing-and-batching'],
    tags: ['game performance', 'rendering', 'culling', 'visibility'],
  },

  {
    id: 'hierarchical-z-buffer',
    name: 'Hierarchical Z-Buffer',
    aka: ['HZB', 'Hi-Z occlusion culling', 'depth pyramid', 'two-phase occlusion culling'],
    origin: 'Computer graphics; described by Greene, Kass and Miller in 1993, now standard in GPU occlusion culling',
    domains: ['games', 'engineering'],
    intents: ['structure'],
    oneLiner:
      'Build a mip chain of the depth buffer that keeps the most conservative depth at each level, so an object\'s bounding box can be tested against a few texels to decide whether it is hidden.',
    useWhen: [
      'occlusion queries stall the CPU waiting on the GPU',
      'objects behind big walls are still being drawn',
      'objects flicker into view a frame late when the camera turns quickly',
      'we want to cull on the GPU without reading results back',
    ],
    prompt:
      'Design occlusion culling based on a depth pyramid for this renderer. Describe building the pyramid from the depth buffer, where each level keeps the farthest depth of the texels below it so tests are conservative; state which reduction that is for our depth convention, since with reversed depth the farthest value is the minimum, not the maximum. Describe the test: project each bounding box to the screen, pick the mip level where it covers a small number of texels, and compare its nearest depth against the stored farthest depth. Then handle the source of depth. Using last frame\'s depth makes objects appear a frame late when the view changes, so describe a two-phase approach: draw what was visible last frame, build the pyramid from that, test everything else against it, and draw the newly visible objects. Say what happens on camera cuts.',
    why:
      'The reversed depth reduction is a correctness detail that silently breaks culling when it is wrong. The two-phase approach fixes the late-appearing objects that single-phase reprojection produces.',
    watchOut:
      'Thin occluders and objects with poor bounding boxes cull badly. The method is only as good as the depth that has been drawn when it runs.',
    related: ['visibility-culling', 'gpu-driven-rendering', 'overdraw'],
    tags: ['game performance', 'rendering', 'culling', 'gpu'],
  },

  {
    id: 'asset-streaming',
    name: 'Asset Streaming',
    aka: ['texture streaming', 'level streaming', 'world streaming', 'mip streaming'],
    origin: 'Game engine practice for large worlds and limited memory',
    domains: ['games', 'engineering'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Load and unload assets continuously by priority while the game runs, within a fixed memory budget, so the world can be larger than memory and nothing waits on the disk.',
    useWhen: [
      'textures stay blurry for seconds after we arrive somewhere',
      'driving fast makes buildings pop in just ahead of the car',
      'the game runs out of memory in the biggest level',
      'fast travel hitches the whole game while things load',
      'everything is loaded at once because we never decided what could be dropped',
    ],
    prompt:
      'Design asset streaming for this game. Set a fixed memory budget per asset type, textures, meshes, audio, and keep a minimum always resident, such as the lowest mip of every texture, so nothing is ever missing, only blurry. Define the priority function: projected screen size and distance, with prediction along the camera\'s direction and speed so requests go out ahead of the player rather than when they arrive. Describe the request queue, how many requests run at once, how they are cancelled when priorities change, and how eviction picks victims when the budget is full. Make all I/O and decompression asynchronous, with nothing on the main or render thread waiting on a load. Then plan for the worst case explicitly: teleporting, fast vehicles and camera cuts, where prediction fails, and say what the game does then, such as a short fade or a hold on a loading moment.',
    why:
      'The always-resident fallback and the prediction along velocity are the two decisions that separate blurry-for-a-moment from missing or hitching. Naming teleports and fast travel stops the design from being tuned only for walking speed.',
    watchOut:
      'Streaming that keeps up on fast storage can fall behind badly on slower drives. Test on the slowest storage the game supports.',
    related: ['streaming-vs-buffering', 'gpu-asset-compression', 'hitches-and-stutter', 'lazy-vs-eager-loading', 'loading-masking'],
    tags: ['game performance', 'streaming', 'memory', 'open world'],
  },

  {
    id: 'gpu-asset-compression',
    name: 'GPU Asset Compression',
    aka: ['texture compression', 'block compression', 'BCn and ASTC', 'mesh compression', 'vertex quantisation'],
    origin: 'Real-time rendering and game content pipeline practice',
    domains: ['games', 'engineering'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Store textures in block-compressed formats the GPU samples directly, and quantise mesh data, so assets stay small in memory and bandwidth, not only on disk.',
    useWhen: [
      'video memory is full and most of it is textures',
      'we ship PNGs and decompress them at load time',
      'normal maps look blocky and wrong after compression',
      'the download is huge and the textures are the biggest part',
      'vertex buffers use full floats for everything',
    ],
    prompt:
      'Choose compression for this game\'s assets. For textures, pick a GPU block-compressed format per texture type and platform, since these stay compressed in video memory and are decoded by the sampler: on desktop and console the BC family, such as BC1 for simple colour, BC5 for two-channel normal maps with Z reconstructed in the shader, and BC7 for high-quality colour; on mobile, ASTC with a block size per texture. Flag every texture stored as PNG or JPEG at runtime, which must be fully decompressed into memory. Check that colour textures are marked as sRGB and data textures are not. Then add a second layer for disk and download size, a general-purpose or supercompression step over the block data. For meshes, quantise positions, normals and UVs to smaller types, and estimate memory saved per asset type in total.',
    why:
      'Separating GPU formats from disk compression avoids the common confusion where a file is small on disk and huge in memory. The normal map and sRGB checks catch the visible quality bugs compression introduces.',
    watchOut:
      'Block compression is lossy and some content, like UI text and gradients, shows artefacts. Judge quality at the size it is seen, not zoomed in.',
    related: ['compression-tradeoffs', 'asset-streaming', 'bandwidth-and-fill-rate'],
    tags: ['game performance', 'textures', 'memory', 'content pipeline'],
  },

  {
    id: 'shader-precompilation',
    name: 'Shader Precompilation',
    aka: ['pipeline cache', 'PSO caching', 'shader compilation stutter', 'shader warm-up'],
    origin: 'Real-time rendering practice on explicit graphics APIs',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Compile shaders and pipeline state objects before they are first needed, at build time, load time or behind a progress screen, rather than mid-gameplay when the first draw that uses them stalls.',
    useWhen: [
      'the first time each effect appears the game freezes, then it is fine',
      'the game stutters badly on the first play-through and is smooth on the second',
      'players report stutter after every driver update',
      'the PC version hitches where the console version never did',
    ],
    prompt:
      'Eliminate shader and pipeline compilation hitches in this game. Explain where compilation happens on our graphics API: on explicit APIs, a pipeline combines shaders with render state and is compiled by the driver, so a new combination of the same shaders still costs a compile. List every place pipelines are created at draw time. Then propose a strategy in layers: record the pipelines actually used during automated playthroughs and QA, and ship that list; compile them at startup or during loading, on worker threads, with progress shown; persist the driver\'s pipeline cache to disk between runs; and handle the cache being invalidated by a driver or game update, which means the first launch after an update needs the same treatment. For anything that still compiles at runtime, say how the game avoids stalling, such as drawing with a simpler fallback until it is ready, and add a telemetry counter for runtime compiles.',
    why:
      'The point that a new state combination needs its own compile explains why caching shaders alone does not fix the stutter. Planning for invalidation after driver updates covers the reports that arrive after launch.',
    watchOut:
      'Recorded pipeline lists go stale as content changes. Rebuild them as part of the release process, or new content will hitch.',
    related: ['hitches-and-stutter', 'shader-permutations', 'jit-warmup'],
    tags: ['game performance', 'shaders', 'stutter', 'rendering'],
  },

  {
    id: 'shader-permutations',
    name: 'Shader Permutations',
    aka: ['shader variants', 'permutation explosion', 'shader keywords', 'uber shader'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Every compile-time option in a shader doubles or multiplies the number of variants that must be compiled, stored and loaded, so feature flags in shaders need the same scrutiny as features.',
    useWhen: [
      'the shader build takes hours',
      'shader cache files are bigger than some of our levels',
      'adding one toggle to the material made build times jump',
      'we cannot precompile everything because there are too many variants',
      'memory is full of compiled shaders nobody uses',
    ],
    prompt:
      'Audit shader variants in this project. List every compile-time keyword or define, how many values each has, and the theoretical number of combinations, which grows multiplicatively: ten independent on-off options already give 1,024 variants. Then compare against the combinations actually used by shipping content, gathered from the materials and scenes. For each keyword, decide whether to keep it as compile-time, strip it because no content uses some values, or turn it into a runtime branch on a uniform, which is cheap on modern GPUs when every thread in a wave takes the same path. Keep compile-time variants for options that change register use or texture count a lot, since an unused branch can still raise register pressure. Report the variant count, build time and memory before and after, and add a build check that fails when the count grows past a set limit.',
    why:
      'Comparing theoretical with actually used combinations shows how much can be stripped. The note on uniform branches being cheap when coherent, but still affecting registers, gives a rule for each keyword instead of a blanket policy.',
    watchOut:
      'Variants stripped at build time and then requested at runtime cause missing or pink materials. Test every content path after stripping.',
    related: ['shader-precompilation', 'register-pressure-and-occupancy', 'hitches-and-stutter'],
    tags: ['game performance', 'shaders', 'build times', 'memory'],
  },

  {
    id: 'register-pressure-and-occupancy',
    name: 'Register Pressure and Occupancy',
    aka: ['GPU occupancy', 'VGPR pressure', 'waves in flight', 'latency hiding'],
    origin: 'GPU architecture and shader optimisation practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'A shader that uses more registers per thread lets fewer groups of threads run at once, leaving the GPU less work to switch to while it waits on memory.',
    useWhen: [
      'adding one more texture sample made the shader much slower than expected',
      'the shader does little arithmetic and is still slow',
      'the GPU profiler shows low occupancy and I do not know what that means',
      'a compute pass got slower after we added a few local arrays',
    ],
    prompt:
      'Analyse register use and occupancy for this shader. Report the registers it uses per thread and the resulting number of waves or warps that can be resident per unit, using the target GPU\'s limits, and say what limits it: registers, shared memory, or thread group size. Before recommending changes, establish whether the shader is actually limited by memory latency, from profiler data on stalls; occupancy only matters when the GPU needs other waves to switch to while it waits, and an arithmetic-bound shader will not speed up from higher occupancy. If it is latency-bound, find what keeps registers live: values computed early and used late, large local arrays, unrolled loops, and branches that keep both sides\' values alive. Propose restructuring, such as moving loads closer to use or recomputing cheap values, and estimate the new register count. Note any case where higher occupancy could hurt, such as cache thrashing.',
    why:
      'Checking for latency-bound behaviour first prevents the common mistake of chasing occupancy in a shader where it cannot help. Asking what keeps registers live points at specific lines rather than a general instruction to use fewer.',
    watchOut:
      'Register counts and limits differ across GPU vendors and generations. A fix measured on one card may do nothing on another.',
    related: ['shader-permutations', 'async-compute', 'gpu-profiling', 'bandwidth-and-fill-rate'],
    tags: ['game performance', 'shaders', 'gpu', 'optimisation'],
  },

  {
    id: 'async-compute',
    name: 'Async Compute',
    aka: ['asynchronous compute', 'compute queue overlap', 'multi-queue rendering'],
    origin: 'Real-time rendering practice on explicit graphics APIs and modern consoles',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Run compute work on a separate GPU queue so it overlaps with graphics passes that leave parts of the GPU idle, filling gaps instead of adding to the frame.',
    useWhen: [
      'the GPU is busy for the whole frame but its shader units are often idle',
      'shadow map rendering leaves most of the GPU doing nothing',
      'we have compute passes that do not depend on what is being drawn',
      'we moved work to async and the frame got slower',
    ],
    prompt:
      'Plan which work in this frame should move to an asynchronous compute queue. For each candidate compute pass, list its inputs and outputs and the graphics passes it could overlap with, given those dependencies. Pair workloads that use different parts of the GPU: compute-heavy work overlaps well with depth-only or shadow passes, which are limited by geometry and fixed-function hardware, while two bandwidth-heavy passes running together will only slow each other down. Specify the synchronisation points between queues and keep them few, since every wait can erase the gain. Then measure each move separately on every target platform, with and without overlap, because the benefit depends on the hardware and can be negative. Report which passes moved, the time saved, and any passes that got slower in exchange.',
    why:
      'Pairing workloads by the hardware they stress is what makes overlap pay, and measuring each move per platform catches the cases where async compute makes things worse, which is common.',
    watchOut:
      'Overlapping work makes per-pass timings misleading, since passes share the hardware. Judge by total frame time.',
    related: ['register-pressure-and-occupancy', 'gpu-profiling', 'bandwidth-and-fill-rate', 'job-system'],
    tags: ['game performance', 'gpu', 'compute', 'scheduling'],
  },

  {
    id: 'time-slicing',
    name: 'Time Slicing',
    aka: ['amortising work across frames', 'staggered updates', 'work spreading', 'update every N frames'],
    origin: 'Real-time game development practice',
    domains: ['games', 'engineering'],
    intents: ['structure'],
    oneLiner:
      'Spread expensive work across several frames, a slice at a time within a fixed time budget, so it never lands in one frame as a spike.',
    useWhen: [
      'pathfinding for every unit at once makes the game hitch',
      'we update all the AI every frame even the ones miles away',
      'a big recalculation runs every second and causes a visible jolt',
      'updating reflection probes in one go drops a frame',
    ],
    prompt:
      'Find work in this game that can be spread across frames and design the slicing. For each candidate, such as AI decisions for distant agents, pathfinding requests, probe or cache updates, and spatial structure rebuilds, state how stale its result can safely be, in frames and in milliseconds. Use that to choose the scheme: a fixed time budget per frame drained from a queue, or updating a fraction of items each frame. If items are updated every N frames, stagger them by index so a different subset runs each frame; updating them all on the same frame just moves the spike. Specify how results are consumed when they arrive mid-way, how priorities let urgent items, like an enemy near the player, jump the queue, and what happens when the queue grows faster than it drains. Give the expected per-frame cost before and after.',
    why:
      'The staleness bound decides how far work can be spread, and the staggering instruction prevents the mistake of every-N-frames updates that all fire together. Queue growth is the failure that appears under load.',
    watchOut:
      'Sliced work produces results that are a few frames old. Anything the player is reacting to directly needs to stay up to date every frame.',
    related: ['batching-amortization', 'hitches-and-stutter', 'job-system', 'frame-budget'],
    tags: ['game performance', 'scheduling', 'frame time', 'ai'],
  },

  {
    id: 'job-system',
    name: 'Job System',
    aka: ['task graph', 'fiber-based job system', 'game multithreading', 'parallel frame'],
    origin: 'Game engine architecture; Naughty Dog\'s 2015 GDC talk on fibers is a well-known example',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Break each frame\'s work into small jobs with explicit dependencies, run by worker threads across all cores, rather than giving each system its own thread.',
    useWhen: [
      'one core is maxed out and the rest sit idle',
      'we have a physics thread and an audio thread and it still does not scale',
      'adding more threads made the game slower',
      'workers spend most of the frame waiting on each other',
      'the console has eight cores and the game uses two',
    ],
    prompt:
      'Design or review the job system for this engine. Map one frame as a dependency graph of jobs and find its critical path, the longest chain of dependent work, since that bounds frame time however many cores we have. Size jobs so each is large enough to dwarf scheduling overhead but small enough to balance across workers, and say what size that means here in microseconds. Specify how jobs wait: a worker that blocks on a dependency wastes a core, so waiting threads should run other jobs instead, or use fibers. List shared data that jobs touch and how it is protected, preferring data that each job owns over locks. Make results deterministic when it matters, such as gameplay and replays, by not depending on job completion order. Then show the timeline from a profiler and point out idle gaps and the jobs that sit on the critical path.',
    why:
      'Finding the critical path tells you whether more parallelism can help at all, and the rule about not blocking on dependencies addresses the most common reason a job system fails to scale. The determinism requirement is easy to forget until replays diverge.',
    watchOut:
      'Platform threads, OS work and audio need cores too. Using every core for jobs can starve them and cause spikes.',
    related: ['work-stealing', 'amdahls-law', 'false-sharing', 'thread-pool-sizing'],
    tags: ['game performance', 'multithreading', 'engine architecture', 'cpu'],
  },

  {
    id: 'frame-allocators',
    name: 'Memory Pools and Frame Allocators',
    aka: ['allocation-free frames', 'linear allocator', 'arena allocator', 'per-frame scratch memory', 'memory pools'],
    origin: 'Game engine practice for consoles and fixed-memory platforms',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Avoid general-purpose heap allocation during gameplay by using pools for fixed-size objects and a scratch allocator that is reset every frame, so memory cost is predictable and fragmentation cannot build up.',
    useWhen: [
      'the game runs fine for an hour and then runs out of memory with plenty free',
      'malloc shows up in the profiler during gameplay',
      'threads are contending on the allocator lock',
      'temporary buffers are allocated and freed hundreds of times a frame',
    ],
    prompt:
      'Make gameplay frames free of general heap allocation. First measure: count allocations per frame in steady gameplay and list the sites. Then assign each a strategy by lifetime. Data that lives for one frame goes into a linear scratch allocator that is reset at frame end, with one per thread to avoid locks; if the GPU reads it, double or triple buffer it so it is not reset while still in use. Fixed-size objects that come and go, such as projectiles and particles, go into pools with a set capacity and a defined behaviour when full. Long-lived data is allocated at level load. Add a debug check that asserts on any general heap allocation during gameplay, and track the high-water mark of each pool and scratch buffer so budgets come from data. Then say how to catch the main bug this creates: a pointer to frame memory kept past the end of the frame.',
    why:
      'Assigning allocators by lifetime gives a rule for every site instead of case-by-case pooling. The debug assert keeps frames allocation-free after the cleanup, and naming the dangling scratch pointer gets a guard built in from the start.',
    watchOut:
      'Pools sized for the worst case waste memory most of the time, and pools sized for the average fail in the biggest fight. Size from measured high-water marks with margin.',
    related: ['allocation-reduction', 'garbage-collection-tuning', 'memory-leak-diagnosis', 'hitches-and-stutter'],
    tags: ['game performance', 'memory', 'allocation', 'engine architecture'],
  },

  {
    id: 'dynamic-resolution-upscaling',
    name: 'Dynamic Resolution and Upscaling',
    aka: ['dynamic resolution scaling', 'DRS', 'temporal upscaling', 'DLSS', 'FSR', 'XeSS'],
    origin: 'Console and PC rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Adjust the internal render resolution each frame to hold the GPU frame time, and reconstruct a full-resolution image with a temporal upscaler, so frame rate stays steady and quality degrades gracefully.',
    useWhen: [
      'the GPU is fine most of the time and drops frames in heavy scenes',
      'we lower settings for the whole game to survive one demanding area',
      'textures look blurrier with the upscaler turned on',
      'particles and transparent effects smear or ghost after upscaling',
      'the UI looks soft at lower settings',
    ],
    prompt:
      'Add dynamic resolution and upscaling to this renderer. Design the controller: it reads GPU frame time from timer queries, compares against the GPU budget, and adjusts render scale between a minimum and maximum, with smoothing and hysteresis so resolution does not oscillate. Render UI and text at output resolution, after upscaling. For the temporal upscaler, list what it needs: per-pixel motion vectors for everything that moves, including animated materials, a sub-pixel camera jitter sequence, and depth. Set a negative texture mip bias based on the ratio of render to output resolution, roughly log2 of render width over output width, or textures will look blurrier than at native resolution. Mark particles, transparencies and other surfaces without reliable motion vectors so the upscaler handles them differently, using the masks it accepts. Say how scene cuts reset history.',
    why:
      'The mip bias and the motion vectors for transparencies are the two details that decide whether upscaling looks sharp or smeared, and both are easy to miss. Rendering UI after upscaling keeps text crisp at any internal resolution.',
    watchOut:
      'Dynamic resolution only helps when the GPU is the limit and the cost scales with pixels. It does nothing for a CPU-bound frame.',
    related: ['cpu-vs-gpu-bound', 'variable-rate-shading', 'frame-budget', 'gpu-profiling', 'temporal-upscaling'],
    tags: ['game performance', 'rendering', 'resolution', 'upscaling'],
  },

  {
    id: 'variable-rate-shading',
    name: 'Variable Rate Shading',
    aka: ['VRS', 'coarse pixel shading', 'shading rate image', 'foveated rendering'],
    origin: 'Graphics API feature introduced in DirectX 12 and Vulkan, and used in foveated VR rendering',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Run the pixel shader once for a block of pixels, such as 2x2, in regions where the loss of detail will not be noticed, while keeping geometry edges at full resolution.',
    useWhen: [
      'pixel shading is the bottleneck and lowering resolution looks too soft',
      'we shade the sky and blurred background at full cost',
      'motion blur hides detail we are still paying for',
      'VR rendering spends as much on the edges of the lens as the centre',
    ],
    prompt:
      'Plan variable rate shading for this renderer. First confirm that the expensive passes are limited by pixel shading, since VRS saves nothing elsewhere. Then choose where coarse shading applies and how: per draw for whole objects like distant terrain or the sky, or with a screen-space shading rate image built each frame from content. Build the image from signals that predict where detail will not be seen: low local contrast in the previous frame, fast motion or motion blur, depth of field, areas under opaque UI, and the periphery in VR. Keep full rate on text, high-frequency textures, and anything the player is aiming at. Check the hardware tier on each target platform, since per-draw and screen-space modes are not available everywhere. Measure the saving per pass and compare image quality side by side in motion, where shimmering is most visible.',
    why:
      'Confirming the pass is pixel-shading bound first stops wasted effort, and building the rate image from contrast and motion puts coarse shading where it will not be noticed rather than in fixed regions.',
    watchOut:
      'Coarse shading can shimmer on high-contrast detail and fine lines. Test in motion and at the platform\'s real output resolution.',
    related: ['dynamic-resolution-upscaling', 'overdraw', 'bandwidth-and-fill-rate'],
    tags: ['game performance', 'rendering', 'shading', 'gpu'],
  },

  {
    id: 'gpu-profiling',
    name: 'GPU Profiling',
    aka: ['GPU timers', 'timestamp queries', 'frame capture', 'GPU timing'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'Measure GPU work with GPU-side timestamps and capture tools, because CPU timers around draw calls only measure how long it took to queue the work, not how long the GPU took to do it.',
    useWhen: [
      'our timers say the shadow pass takes 0.1 ms and the frame is still slow',
      'adding timing code made the frame rate drop',
      'profiling numbers jump around between runs on the same scene',
      'we do not know which render pass is the expensive one',
    ],
    prompt:
      'Set up GPU profiling for this renderer. Wrap each render pass in GPU timestamp queries and read the results back a few frames later from a ring of query buffers, never in the same frame, since waiting for them stalls the CPU and changes what you are measuring. Show GPU passes on the same timeline as CPU threads so stalls and bubbles between them are visible. For stable numbers, profile release builds on target hardware, with vsync and frame caps off, and lock GPU clocks where the platform allows it, since clocks that boost and throttle move results more than many optimisations do. Use a vendor or platform profiler for hardware counters when a pass is slow and the reason is unclear, and a frame capture tool to inspect what a pass actually draws. Finish with a per-pass table for a fixed set of scenes that can be compared across builds.',
    why:
      'Reading timestamps back with delay avoids the profiler causing the stall it is trying to measure, and locking clocks removes the largest source of noise in GPU timings, which most people never control for.',
    watchOut:
      'Overlapping work on the GPU, such as async compute, makes per-pass times add up to more than the frame. Treat them as indicators, not a breakdown.',
    related: ['profiling-before-optimizing', 'flame-graph-reading', 'cpu-vs-gpu-bound', 'benchmark-methodology'],
    tags: ['game performance', 'profiling', 'gpu', 'measurement'],
  },

  {
    id: 'overdraw',
    name: 'Overdraw',
    aka: ['pixel overdraw', 'quad overdraw', 'transparent overdraw', 'particle fill cost'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'The number of times each pixel is shaded per frame, which climbs with layered transparency, unsorted opaque geometry and very small triangles, and multiplies pixel cost.',
    useWhen: [
      'the frame rate dies when the camera is inside a cloud of smoke',
      'explosions are far more expensive close up than far away',
      'dense foliage costs much more than its triangle count suggests',
      'the game slows down whenever lots of particles overlap',
    ],
    prompt:
      'Find and reduce pixel overdraw in this scene. Use an overdraw visualisation to find the worst areas and report how many times the worst pixels are shaded. For opaque geometry, check that it is sorted roughly front to back or uses a depth prepass, so hidden pixels fail the depth test before shading. For transparent effects, which cannot use the depth buffer that way, reduce the area: trim particle quads to a mesh that follows the visible shape of the texture instead of a square with mostly empty corners, cap particle counts and sizes when close to the camera, and render expensive transparencies at reduced resolution. Then check quad overdraw from tiny triangles: GPUs shade pixels in 2x2 blocks, so triangles a few pixels wide waste much of that work, which points to missing level-of-detail. Rank fixes by pixels saved in the worst view.',
    why:
      'Trimming particle quads to their visible shape and capping size near the camera target the case where cost explodes. Quad overdraw from tiny triangles is a cause most people do not know to look for.',
    watchOut:
      'Depth prepasses cost geometry work twice. They help when pixel shading is expensive and can hurt in geometry-heavy scenes.',
    related: ['bandwidth-and-fill-rate', 'level-of-detail', 'variable-rate-shading', 'hierarchical-z-buffer'],
    tags: ['game performance', 'rendering', 'gpu', 'particles'],
  },

  {
    id: 'thermal-throttling',
    name: 'Thermal Throttling',
    aka: ['sustained performance', 'thermal headroom', 'device heat throttling', 'performance after warm-up'],
    origin: 'Mobile and handheld hardware practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Phones, handhelds and thin laptops slow their processors down as they heat up, so the performance a game can sustain over a session is lower than the performance in its first few minutes.',
    useWhen: [
      'the game runs at 60 for ten minutes and then drops to 40',
      'it benchmarks well and players say it gets choppy after a while',
      'the phone gets hot and the frame rate falls off',
      'performance is worse when the device is charging or in a case',
      'our test runs are short and the reviews talk about long sessions',
    ],
    prompt:
      'Plan for sustained performance on these devices. Change testing first: measure frame time, clock speeds and device temperature over a long session, at least 30 minutes of real gameplay, and include warm conditions such as charging, a case and a warm room, since short runs on a cool desk show performance the player never gets. Report the steady-state frame rate, not the first-minute one. Then set the target from that: cap the frame rate at a level the device can hold when warm, since a steady lower rate both feels better and generates less heat than an uncapped one that collapses. Use the platform\'s thermal signals, such as the thermal state or headroom APIs on iOS and Android, to lower resolution or effects before the system throttles hard. Finally, cut work that is invisible but heats the device, such as rendering menus at full frame rate.',
    why:
      'The long, warm test is the step that changes the conclusion, because it measures what players actually get. Capping below the peak rate is counter-intuitive and is usually the single most effective fix.',
    watchOut:
      'Thermal behaviour varies widely between device models and even units. Test on several popular devices, not one flagship.',
    related: ['frame-budget', 'dynamic-resolution-upscaling', 'benchmark-methodology'],
    tags: ['game performance', 'mobile', 'thermal', 'hardware'],
  },
]
