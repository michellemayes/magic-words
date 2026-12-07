import type { Concept } from '../types'

export const gameWorld: Concept[] = [
  {
    id: 'virtualized-geometry',
    name: 'Virtualized Geometry',
    aka: ['meshlets', 'Nanite', 'cluster LOD', 'cluster culling', 'virtual geometry'],
    origin: 'Real-time rendering; popularised by Nanite, Epic Games\' virtualized geometry system in Unreal Engine 5',
    domains: ['games', 'engineering'],
    intents: ['decide', 'plan'],
    oneLiner:
      'Split meshes into small clusters of triangles, build a hierarchy of simplified clusters, and let the GPU cull and choose detail per cluster each frame, so triangle cost follows the pixels on screen rather than the polygons in the scene.',
    useWhen: [
      'we spend weeks making LODs by hand and you can still see them pop',
      'the scene has millions of triangles and the GPU chokes on tiny ones',
      'artists want to drop film-quality scans straight into the game',
      'distant rocks still render every polygon even when they cover a few pixels',
      'vertex cost and draw calls blow up in dense environments',
    ],
    prompt:
      'Assess whether clustered, virtualized geometry fits this project and how to adopt it. Explain the pipeline in our terms: meshes split into clusters of roughly 64 to 128 triangles, a hierarchy of simplified cluster groups built offline, and per-frame selection on the GPU that culls clusters against the frustum and occlusion and picks the coarsest level whose error stays under about a pixel. Then list what it handles badly or not at all in our engine version, and check each against our real content: skinned and deforming meshes, alpha-tested foliage, translucent materials, vertex animation, and thin or aggregate geometry such as grass and hair, where simplification breaks down. Estimate the disk and streaming cost, since high-poly source data is large. Finish with what stays on traditional LODs and why, and how we will profile it: the cull and rasterisation passes, overdraw from overlapping clusters, and the streaming pool under fast camera movement.',
    why:
      'Asking for the list of what it does not handle, checked against real content, is the step that saves a failed migration: foliage, deforming meshes and aggregate geometry are where it breaks. The pixel-error target makes the selection criterion concrete rather than "automatic LOD".',
    watchOut:
      'It moves cost rather than removing it. Small scenes or stylised low-poly art may gain nothing and still pay the overhead, and source assets get much larger.',
    related: ['mesh-shaders', 'silhouette-detail', 'performance-budget', 'profiling-before-optimizing', 'level-of-detail'],
    tags: ['rendering', 'geometry', 'lod', 'gpu', 'performance'],
  },

  {
    id: 'mesh-shaders',
    name: 'Mesh Shaders',
    aka: ['task shaders', 'amplification shaders', 'meshlet rendering', 'GPU-driven geometry'],
    origin: 'GPU pipeline stage introduced with NVIDIA\'s Turing GPUs in 2018 and later exposed in DirectX 12 Ultimate and Vulkan',
    domains: ['games', 'engineering'],
    intents: ['plan', 'diagnose'],
    oneLiner:
      'Replace the fixed vertex and input-assembly stages with programmable, compute-like stages that emit small batches of vertices and triangles, so culling and detail decisions happen on the GPU per meshlet before anything is rasterised.',
    useWhen: [
      'the vertex stage is the bottleneck even though most triangles end up off screen',
      'we cull per object on the CPU and still send loads of hidden triangles',
      'the GPU sits idle waiting for the CPU to issue draw calls',
      'we want to generate grass or fur on the fly without a geometry shader',
      'backfacing and tiny triangles are eating raster time',
    ],
    prompt:
      'Plan a move from the traditional vertex pipeline to mesh shading for this renderer. Start with the data: how we build meshlets offline, the vertex and triangle limits per meshlet we target on our hardware, and the bounds stored with each one, a sphere and a normal cone for backface culling. Describe the task or amplification stage that culls meshlets against the frustum, the normal cone and the previous frame\'s depth, and the mesh stage that outputs what survives. Then be honest about the fallback: which of our target platforms lack support, and whether we keep the old path or emulate with compute. Give a measurement plan that compares against the current pipeline on our real scenes, since mesh shaders are not automatically faster for simple geometry, and name the numbers to watch: meshlets culled, triangles rasterised, and time in each stage.',
    why:
      'The per-meshlet bounds and normal cone are why the technique pays off, and people skip them and then see no gain. Requiring a fallback and a like-for-like measurement guards against adopting it because it is new.',
    watchOut:
      'Support is uneven across consoles, PCs and mobile, and meshlet sizes that are fast on one vendor can be slow on another.',
    related: ['virtualized-geometry', 'grass-blade-rendering', 'benchmark-methodology', 'hot-path-identification'],
    tags: ['rendering', 'gpu', 'geometry', 'culling', 'performance'],
  },

  {
    id: 'alpha-test-vs-blend',
    name: 'Alpha Testing versus Alpha Blending',
    aka: ['alpha to coverage', 'alpha clip', 'cutout versus transparent', 'masked materials', 'A2C'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Choose per material between discarding pixels below an alpha threshold, blending them over what is behind, or turning alpha into multisample coverage, because each fails differently: hard aliased edges, sorting errors, or a dependence on MSAA.',
    useWhen: [
      'leaves and fences shimmer and crawl when the camera moves',
      'foliage edges look jagged and lose their soft fringe',
      'see-through objects draw in the wrong order and pop through each other',
      'plants get thinner and go bald as they move away from the camera',
      'the chain-link fence vanishes into nothing at a distance',
    ],
    prompt:
      'Go through the materials in this scene that use alpha and choose a mode for each: alpha test (discard below a threshold), alpha blend (composite over the background, sorted back to front), or alpha to coverage (turn alpha into multisample coverage so edges are smoothed without sorting). For each choice, state the failure it accepts. Alpha test gives hard, aliased edges that shimmer in motion. Blending needs sorting, breaks inside a single mesh that overlaps itself, and usually skips the depth write, so depth-based effects miss it. Alpha to coverage needs MSAA, which a deferred or TAA-based renderer may not have. Fix the mipmap problem on every tested texture: averaged alpha falls under the threshold at distance and the object thins out, so rescale alpha per mip to preserve coverage. Where we rely on temporal anti-aliasing, consider dithered or hashed alpha instead. Note the cost: discarding pixels can disable early depth rejection, so dense foliage may need a depth prepass, and blended layers add overdraw.',
    why:
      'Naming the failure each mode accepts turns a default into a decision. The per-mip coverage fix is the one people do not know about, and it is the usual reason trees go bald at distance.',
    watchOut:
      'There is no free option. A material that mixes a cutout core with soft edges may need two passes, and every pass costs overdraw.',
    related: ['order-independent-transparency', 'foliage-translucency', 'hair-and-fur-strands', 'grass-blade-rendering'],
    tags: ['rendering', 'transparency', 'anti-aliasing', 'foliage', 'materials'],
  },

  {
    id: 'order-independent-transparency',
    name: 'Order-Independent Transparency',
    aka: ['OIT', 'weighted blended OIT', 'depth peeling', 'per-pixel linked lists', 'transparency sorting'],
    origin: 'Real-time rendering research; well-known approaches include depth peeling and weighted blended OIT (McGuire and Bavoil, 2013)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Composite overlapping transparent surfaces correctly without sorting them by depth first, by storing or approximating every layer per pixel instead of relying on draw order.',
    useWhen: [
      'glass and smoke flicker in and out of each other as the camera turns',
      'particles pop in front of each other in a way that looks wrong',
      'sorting by object centre fails when see-through meshes intersect',
      'a single glass mesh looks broken where it folds over itself',
      'the CPU spends ages sorting see-through objects every frame',
    ],
    prompt:
      'Diagnose the transparency artefacts in this scene and choose a fix. First confirm the cause: per-object sorting by centre fails for intersecting or large objects and for meshes that overlap themselves, and better sorting will not fix any of those. Then compare options against our renderer and budget. Exact methods: depth peeling, which costs a pass per layer, and per-pixel lists, which need memory that grows with depth complexity and a hard cap. Approximate methods: weighted blended transparency, cheap and single-pass, but ordering is only approximate and errors show most with high-opacity layers of contrasting colour, and moment-based or k-buffer methods in between. For the chosen method, state how many layers it resolves correctly, what happens past that, and how it interacts with fog, refraction and post-processing. Keep cases that already look right, such as a single water surface, on the ordinary sorted path.',
    why:
      'Confirming the cause first stops teams tuning a sort that cannot work. Asking how many layers resolve correctly, and what happens past that, exposes the limit every method has.',
    watchOut:
      'Exact methods can blow the memory or frame budget in a dense particle effect. Many games mix one approximate method for effects with sorting for everything else.',
    related: ['alpha-test-vs-blend', 'hair-and-fur-strands', 'performance-budget'],
    tags: ['rendering', 'transparency', 'sorting', 'particles', 'gpu'],
  },

  {
    id: 'hair-and-fur-strands',
    name: 'Hair and Fur Strands',
    aka: ['hair cards', 'shell fur', 'strand-based hair', 'groom', 'hair rendering'],
    origin: 'Real-time character rendering practice',
    domains: ['games', 'engineering'],
    intents: ['plan', 'decide'],
    oneLiner:
      'Represent hair and fur with the primitive the budget allows, from textured cards to stacked shells to individual strands, and shade it with a model built for thin fibres rather than surfaces.',
    useWhen: [
      'the character\'s hair looks like a plastic helmet',
      'the hair shimmers and aliases badly when the head turns',
      'the fur on our animal looks like a fuzzy texture painted on',
      'hair clips through the collar and shoulders',
      'hair is the most expensive thing on screen and still looks fake',
    ],
    prompt:
      'Plan the hair and fur for these characters at our target hardware and camera distance. Choose a representation per asset and per LOD: cards (textured strips, cheap, need careful alpha and sorting), shells (stacked offset layers, good for short fur, weak at silhouettes and grazing angles), or strands (lines or thin geometry, best quality, heaviest cost). Use a fibre shading model with two specular highlights, a sharp primary and a shifted, tinted secondary, rather than reusing the skin or cloth shader, and add self-shadowing so the volume reads. Cover anti-aliasing, since sub-pixel strands shimmer under temporal methods, and transparency at the fringe. For motion, say what is simulated and what is skinned, how collision with head and shoulders works, and the fallback at distance. Give a cost per character in milliseconds and the LOD switch distances.',
    why:
      'Naming the two highlights and self-shadowing is what fixes the helmet look, and people rarely ask for either. Choosing a representation per LOD stops strands being paid for at distances where cards look the same.',
    watchOut:
      'Strand systems are often tied to one engine\'s tools. Check the authoring and simulation pipeline before choosing, not after the groom is built.',
    related: ['alpha-test-vs-blend', 'order-independent-transparency', 'cloth-simulation', 'skinning-and-blend-shapes'],
    tags: ['rendering', 'characters', 'hair', 'shading', 'simulation'],
  },

  {
    id: 'cloth-simulation',
    name: 'Cloth Simulation',
    aka: ['cloth physics', 'position-based dynamics', 'verlet cloth', 'cape physics'],
    origin: 'Physics simulation for film and games; position-based dynamics is the common real-time method',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Simulate fabric as particles joined by stretch and bend constraints, colliding with simple shapes on the body, so capes, skirts and flags move with gravity and motion instead of being keyframed.',
    useWhen: [
      'the cape goes straight through the character\'s legs when running',
      'the skirt jitters and vibrates even when the character stands still',
      'flags look stiff and fake in the wind',
      'the coat stretches like rubber during fast moves',
      'fabric explodes after a teleport or a cut to a new camera',
    ],
    prompt:
      'Set up or fix the cloth on this asset. Describe the model: particles at the vertices of a low-resolution simulation mesh that drives the render mesh, stretch, shear and bend constraints with separate stiffness, solver iterations and substeps per frame, and damping. For collision, use capsules and spheres on the skeleton rather than the full body mesh, and add self-collision only where folds visibly pass through. Paint a per-vertex weight that blends from fully skinned at attachment points to fully simulated at free edges, and set a maximum distance from the skinned pose so the cloth cannot fly off. Handle the cases that break it: teleports and cutscene cuts, which need a reset to the animated pose; frame-rate dependence, which needs a fixed timestep; and extreme root motion, which may need inertia scaling. Give a cost per character and a plan for distant characters, usually skinned only.',
    why:
      'Teleport resets, a fixed timestep and a maximum distance from the skinned pose are the details that stop cloth exploding in shipped builds, and they are rarely in a first implementation. A separate simulation mesh keeps the cost bounded.',
    watchOut:
      'Stiff fabric like leather needs many iterations to avoid stretching, which gets expensive. Sometimes a few extra bones with spring dynamics look better for less.',
    related: ['skinning-and-blend-shapes', 'hair-and-fur-strands', 'wind-animation', 'performance-budget'],
    tags: ['physics', 'simulation', 'characters', 'animation', 'cloth'],
  },

  {
    id: 'skinning-and-blend-shapes',
    name: 'Skinning and Blend Shapes',
    aka: ['linear blend skinning', 'morph targets', 'shape keys', 'dual quaternion skinning', 'corrective shapes'],
    origin: 'Character animation practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Deform a character mesh by weighting each vertex to nearby bones, and add sculpted target shapes, blended in by weight, for what bones cannot do, such as faces and corrections at joints.',
    useWhen: [
      'the elbow collapses like a bent drinking straw when the arm bends',
      'the wrist twists into a thin ribbon when the forearm rotates',
      'facial expressions look stiff and rubbery',
      'the shoulder deforms horribly when the arm is raised',
      'animating lots of characters crushes the frame rate',
    ],
    prompt:
      'Review the deformation on this character. For bone skinning, check weights at every major joint: count influences per vertex against our engine limit, make sure they are normalised, and look for the known failures of linear blend skinning, volume loss at bends and the twisted-ribbon collapse under axial rotation. Fix them with twist and helper bones, or with dual quaternion skinning where the engine supports it, noting that it can bulge at bends instead. For blend shapes, list the facial and corrective targets, drive correctives from joint angles so they fire automatically at the poses that need them, and store only the vertices that move. State the runtime cost: where skinning runs, whether shapes are compressed, how many characters get full deformation, and which LODs drop shapes or bones. Then test with an extreme range-of-motion animation, not only the shipping animations.',
    why:
      'Naming the specific failures of linear blending, collapse at bends and candy-wrapper twisting, points at helper bones and correctives instead of endless weight painting. The range-of-motion test finds problems the shipping animations hide until someone adds a new move.',
    watchOut:
      'Correctives multiply quickly on a full body. Prioritise the joints the camera sees most.',
    related: ['cloth-simulation', 'hair-and-fur-strands', 'silhouette-detail', 'performance-budget'],
    tags: ['animation', 'characters', 'rigging', 'deformation', 'faces'],
  },

  {
    id: 'silhouette-detail',
    name: 'Silhouette Detail',
    aka: ['silhouette-first modelling', 'faceted silhouettes', 'outline readability', 'shape readability'],
    origin: 'Game art practice',
    domains: ['games', 'design'],
    intents: ['critique', 'prioritize'],
    oneLiner:
      'Spend real geometry where the outline of an object is, because normal maps and textures change shading inside the shape but never its edge, so a low-poly outline gives the model away.',
    useWhen: [
      'the round pillar looks octagonal at the edges even though the shading is smooth',
      'the model looks great face-on and cheap from the side',
      'characters are hard to tell apart at a distance',
      'the normal map looks detailed but the outline is a blocky polygon',
      'we cut polygons evenly and the wrong parts now look low-res',
    ],
    prompt:
      'Review this model\'s triangle budget with the outline in mind. Look at it from the angles and distances the game actually uses, and as a solid black shape against white, and list where the outline shows straight facets on curves, missing protrusions, or detail that only exists in the normal map. Move triangles from flat interior areas, where a normal map can do the work, to curved edges and profiles that form the outline from common views. For characters and key props, check that the shape is recognisable from its outline alone at gameplay distance, and suggest exaggerations of proportion or protrusion where two shapes are easily confused. Give the triangle count before and after for each LOD and say which outline features each LOD must keep.',
    why:
      'The black-on-white view and "from the angles the game uses" make the reviewer look at the edge rather than the shading. Moving triangles rather than adding them keeps the budget honest.',
    watchOut:
      'Some art styles want hard, angular outlines on purpose. Check the art direction before rounding everything off.',
    related: ['bevelled-edges-and-edge-wear', 'virtualized-geometry', 'visual-hierarchy', 'skinning-and-blend-shapes'],
    tags: ['game art', 'modelling', 'geometry', 'readability', 'lod'],
  },

  {
    id: 'bevelled-edges-and-edge-wear',
    name: 'Bevelled Edges and Edge Wear',
    aka: ['chamfered edges', 'weighted normals', 'edge highlights', 'curvature mask', 'edge damage'],
    origin: 'Game art practice',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Give hard edges a small bevel so they catch the light, and drive wear and grime from curvature and occlusion so damage appears where real objects get damaged.',
    useWhen: [
      'everything looks like it is made of perfect CG cubes',
      'corners disappear and objects look flat under the lighting',
      'the weathering looks like it was sprayed on evenly',
      'scratches show up in the middle of panels instead of on the corners',
      'props look brand new in a world that is supposed to be old',
    ],
    prompt:
      'Review this asset\'s edges and wear. Real objects have no perfectly sharp corners, so add bevels on hard edges sized to the object\'s scale and viewing distance, either as geometry with weighted or custom normals so flat faces stay flat, or baked into the normal map where triangles are tight. Check that bevels survive at each LOD or are carried by the normal map once the geometry is gone. For wear, build masks from baked curvature, ambient occlusion and the world up direction, and use each for the right effect: chipped paint and polish on convex edges and places people touch, dirt in cavities and crevices, dust and moss on upward faces. Break the masks up with noise so wear is not a uniform line. Then say where the asset should stay clean, because wear everywhere reads as a filter, not a history.',
    why:
      'Weighted normals are the detail that makes a low-poly bevel shade correctly. Asking where the asset should stay clean stops procedural wear from becoming uniform.',
    watchOut:
      'Generated masks are a starting point. Hand-painted touches on the hero areas are usually what sells it.',
    related: ['silhouette-detail', 'terrain-blending', 'visual-hierarchy'],
    tags: ['game art', 'materials', 'texturing', 'weathering', 'modelling'],
  },

  {
    id: 'foliage-translucency',
    name: 'Foliage Translucency',
    aka: ['two-sided foliage', 'leaf subsurface', 'backlit leaves', 'light transmission'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'design'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Let light pass through thin leaves and grass so they glow when lit from behind, using a cheap transmission term and a thickness mask instead of full subsurface scattering.',
    useWhen: [
      'trees look like dark cardboard cut-outs against the sun',
      'the forest looks dead and grey when you face the light',
      'leaves have no glow at sunset like they do in real life',
      'the backs of leaves render black',
      'vegetation looks like plastic in every lighting condition',
    ],
    prompt:
      'Add or fix light transmission on this foliage. Use a two-sided shading model, with normals flipped on back faces so their shading is not inverted. Add a transmission term that brightens the leaf when the light is behind it relative to the viewer, tinted by a transmission colour that is usually more yellow and saturated than the surface colour, and scaled by a thickness mask so veins and stems block more light than the thin blade. Make sure shadows attenuate it, or leaves deep inside a canopy will glow as if each one were lit from behind. Check the result in three setups: sun directly behind the tree, overcast, and at night under artificial light, since a term that is too strong makes foliage look emissive. Keep the cost to a few instructions in the main pass rather than a separate scattering pass.',
    why:
      'Shadowing the transmission and testing under sun, overcast and night keep it from looking like glowing paper. The flipped back-face normal fixes the common black-leaf bug.',
    watchOut:
      'Tuned under one time of day, it will be wrong under another. Lock the test setups before tuning.',
    related: ['alpha-test-vs-blend', 'wind-animation', 'grass-blade-rendering', 'procedural-scattering'],
    tags: ['rendering', 'foliage', 'shading', 'lighting', 'nature'],
  },

  {
    id: 'wind-animation',
    name: 'Hierarchical Wind Animation',
    aka: ['trunk branch leaf wind', 'vertex wind', 'foliage sway', 'pivot painting', 'wind animation'],
    origin: 'Real-time vegetation rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Animate vegetation in the vertex shader as a hierarchy, with the trunk swaying slowly, branches bending about their own pivots at their own frequency, and leaves fluttering fastest, all driven by one shared wind field.',
    useWhen: [
      'every tree in the forest sways in perfect sync',
      'the whole tree bends like a single rubber stick',
      'leaves stretch and warp instead of rotating',
      'the vegetation looks frozen even during a storm',
      'grass and trees react to the breeze in different directions',
    ],
    prompt:
      'Design wind animation for this vegetation as three layers. Trunk: a slow, low-amplitude bend that increases with height so the base stays planted. Branch: each branch rotates about its own attachment point with its own phase and a higher frequency, which needs per-vertex data such as pivot position, hierarchy level and a random phase baked into vertex colours or extra UV channels when the asset is authored. Leaf: a fast, small flutter with a per-leaf phase. Rotate vertices around pivots rather than translating them, or branches will stretch. Drive all layers from one world-space wind field, a direction and strength plus scrolling gust noise, so a gust visibly travels across the scene and grass and trees agree. Say how it scales: amplitude by wind strength and object size, fading to trunk-only at distance, and how it interacts with shadows, motion vectors for temporal anti-aliasing, and player or explosion interaction.',
    why:
      'Per-vertex pivot data and rotation instead of translation stop the stretching, and the shared wind field breaks the synchronised sway. Motion vectors are the item most people discover late, as smearing under temporal anti-aliasing.',
    watchOut:
      'Vertex animation can defeat caching of static shadows and some geometry systems. Check what it disables before applying it to every plant.',
    related: ['foliage-translucency', 'grass-blade-rendering', 'cloth-simulation', 'tree-growth-models'],
    tags: ['animation', 'foliage', 'shaders', 'nature', 'wind'],
  },

  {
    id: 'grass-blade-rendering',
    name: 'Grass Blade Rendering',
    aka: ['GPU grass', 'procedural grass', 'grass interaction', 'instanced grass blades'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['plan', 'diagnose'],
    oneLiner:
      'Draw fields of grass as many small instanced or GPU-generated blades, with density that falls off with distance, rather than as flat cards, so the field has volume, parallax and per-blade motion.',
    useWhen: [
      'the grass looks like flat cards stuck in the ground',
      'the field looks dense up close but bald further away',
      'there is a visible ring where the grass stops drawing',
      'walking through the meadow does not disturb it at all',
      'the meadow tanks the frame rate',
    ],
    prompt:
      'Design the grass rendering for this terrain. Generate blades on the GPU from a density map, in tiles around the camera, with several vertices per blade near the camera and fewer at distance. Fade density with distance by removing blades in a stable random order and widening the survivors so coverage stays constant, and blend the far field into a terrain texture tinted to match, so there is no visible edge where grass ends. Shade blades with a colour gradient from root to tip, darkening at the root as cheap occlusion, and normals bent toward the terrain normal so the field lights evenly instead of as noise. Add interaction with a small buffer around the player that pushes blades down and lets them recover over time. Give a budget in blades per square metre and in milliseconds, and say how wind and shadows are handled in each distance band.',
    why:
      'Widening the surviving blades as density drops, and blending into a tinted ground texture, are what remove the bald ring. The root-to-tip gradient and adjusted normals fix the noisy look most first attempts have.',
    watchOut:
      'Grass hides things. Check that pickups, hazards and enemies stay readable, or give the player a way to see through it.',
    related: ['wind-animation', 'procedural-scattering', 'mesh-shaders', 'foliage-translucency'],
    tags: ['rendering', 'foliage', 'gpu', 'nature', 'instancing'],
  },

  {
    id: 'procedural-scattering',
    name: 'Procedural Scattering',
    aka: ['procedural placement', 'foliage scattering', 'Poisson disc sampling', 'density masks', 'instance scattering'],
    origin: 'Procedural content generation practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Place rocks, plants and props by rules over masks and noise, with spacing that avoids both clumps and grids, so large areas are populated consistently and can be regenerated when the terrain changes.',
    useWhen: [
      'placing thousands of trees by hand is taking forever',
      'random placement leaves weird clumps and empty patches',
      'you can see a grid pattern in how the plants are spaced',
      'every time the terrain changes we have to redo all the props',
      'rocks float above slopes or sink into the ground',
    ],
    prompt:
      'Design a scattering system for this environment. Use spacing that looks natural: Poisson disc or blue-noise distributions with a minimum distance per asset type, not uniform random, which clumps, or jittered grids, which show their rows. Drive density and choice from layered masks (slope, height, curvature, distance to water or paths) plus painted overrides, so artists steer the rules rather than replace them. Place large objects first and let smaller ones respect their exclusion radii, and cluster species with ragged edges. Align to the surface with a tilt limit, sink objects slightly to hide their base, and randomise scale and rotation within ranges that suit each asset. Make it deterministic from a seed and region, so regenerating one area does not reshuffle the rest, and store hand-placed overrides separately so they survive a regenerate. Say whether results are baked or computed at runtime, and give the instance budget per tile.',
    why:
      'Determinism by region and protected overrides are what let artists trust the tool after the first regenerate. Naming the spacing distribution fixes the clumps and grids that pure random or jitter produce.',
    watchOut:
      'Rules produce plausible, not interesting. Landmarks, paths and sight lines still need a designer\'s hand.',
    related: ['biome-and-ecotope-rules', 'terrain-blending', 'grass-blade-rendering', 'leaf-litter'],
    tags: ['procedural generation', 'environment art', 'tools', 'nature', 'placement'],
  },

  {
    id: 'biome-and-ecotope-rules',
    name: 'Biome and Ecotope Rules',
    aka: ['ecotopes', 'biome rules', 'ecosystem placement', 'vegetation rules', 'biome blending'],
    origin: 'Ecology terms borrowed by procedural world building; an ecotope is the smallest ecologically distinct unit in a landscape',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Describe what grows where with ecological rules, such as altitude, moisture, slope, sun exposure and neighbours, grouped into biomes and smaller ecotopes, so vegetation and ground cover change believably across a landscape.',
    useWhen: [
      'the same trees grow everywhere from the beach to the mountain top',
      'the forest edge is a hard line across the hillside',
      'the world looks varied on the map but samey on the ground',
      'plants appear in places that make no sense, like cacti next to a lake',
      'level artists keep painting the same vegetation mix by hand',
    ],
    prompt:
      'Define biome and ecotope rules for this world. Start from the inputs that drive real vegetation: altitude, moisture or distance to water, slope, aspect relative to the sun, soil or rock type, and wind exposure. For each biome, list its ecotopes, smaller units such as riverbank, scree slope, forest edge and clearing, each with dominant species, understorey, ground cover and props in rough proportions. Specify transitions: blend zones with a width and noise, not hard lines, and edge ecotopes that only exist where two biomes meet. Add the effects of neighbours: shade-tolerant plants under canopy, nothing tall on exposed ridges, debris below cliffs. Keep it readable for players by giving each biome a few signature shapes and colours visible at distance. Output the rules as a table an artist could edit and a scattering tool could read.',
    why:
      'Ecotopes and edge zones are the level of detail that makes a landscape feel observed rather than painted. Asking for a table keeps the rules editable and testable instead of buried in a node graph.',
    watchOut:
      'Realism is not the goal in every game. Keep the rules that help navigation and mood, and break the ones that fight the design.',
    related: ['procedural-scattering', 'erosion-and-hydrology', 'leaf-litter', 'visual-hierarchy'],
    tags: ['procedural generation', 'world building', 'environment art', 'nature', 'ecology'],
  },

  {
    id: 'tree-growth-models',
    name: 'Tree Growth Models',
    aka: ['L-systems', 'Lindenmayer systems', 'space colonization', 'procedural trees', 'branching models'],
    origin: 'L-systems were introduced by Aristid Lindenmayer in 1968; the space colonization algorithm for trees by Runions et al. in 2007',
    domains: ['games', 'engineering'],
    intents: ['decide', 'explain'],
    oneLiner:
      'Generate branching plants from rules instead of modelling them by hand: rewriting grammars such as L-systems for structured growth, or space colonization, where branches grow toward attraction points that fill a crown shape.',
    useWhen: [
      'every generated tree looks like the same fractal',
      'hand-modelling each tree variant takes too long',
      'our generated trees look like neat diagrams, not real trees',
      'branches cross through each other and leave gaps in the canopy',
      'we need trees that grow over time or bend around obstacles',
    ],
    prompt:
      'Choose and design a procedural branching method for these trees. Compare two families. Rewriting grammars (L-systems), where symbols are replaced each step and then read as drawing commands, are compact and good for regular, species-like structure, but look symmetrical unless the rules are stochastic and respond to the environment. Space colonization scatters attraction points inside a crown volume, grows branches toward the nearest points and removes points once reached, which fills the crown naturally and keeps branches from crossing, but gives less control over species-specific branching. For the chosen method, list the parameters artists will tune and what each changes visually, how branch thickness is computed (for example a pipe model, where a parent\'s cross-section follows from its children\'s), how leaves are placed, and how growth responds to light, gravity and obstacles. Then cover the output: LODs, pivot data for wind animation, and collision.',
    why:
      'Stating what each method is bad at stops teams picking L-systems for natural crowns or space colonization for precise species. Asking for thickness rules and wind pivots ties the generator to the rest of the pipeline.',
    watchOut:
      'A generator nobody can art-direct gets abandoned. Expose a few meaningful controls rather than every rule.',
    related: ['wind-animation', 'procedural-scattering', 'biome-and-ecotope-rules', 'silhouette-detail'],
    tags: ['procedural generation', 'trees', 'nature', 'algorithms', 'modelling'],
  },

  {
    id: 'leaf-litter',
    name: 'Leaf Litter and Ground Clutter',
    aka: ['ground clutter', 'forest floor detail', 'ground debris', 'detail decals'],
    origin: 'Environment art practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Cover the ground with a layer of small detail, such as fallen leaves, twigs, pebbles and needles, placed where it would collect, so the space between large objects stops looking like bare texture.',
    useWhen: [
      'the forest floor looks like a flat painted texture',
      'trees look pasted onto the ground with nothing around their base',
      'the space between props feels empty and fake',
      'the ground looks fine from far away and terrible up close',
      'paths and clearings look identical to the rest of the woods',
    ],
    prompt:
      'Design the ground detail layer for this area. List the types: fallen leaves and needles that match the trees above, twigs, small stones, and decay around roots. Place them where they would collect rather than evenly: under the canopy of the species that drop them, in hollows, against the uphill side of rocks and logs, along walls, and thinned out on paths where people walk. Choose a representation by distance: small meshes or decals close up and a terrain material layer further out, with matching colours so the switch is not visible. Keep it flat and low so it does not affect movement or collision, or hide pickups and hazards. Give a density and draw budget, and say whether it reacts to the player, wind or seasons.',
    why:
      'Placing debris where it would collect, and thinning it on paths, is what makes it read as history rather than noise. Checking gameplay readability keeps clutter from hiding what the player needs to see.',
    watchOut:
      'Thousands of tiny meshes are expensive to draw and to shadow. Lean on decals and material layers past the first few metres.',
    related: ['procedural-scattering', 'biome-and-ecotope-rules', 'terrain-blending', 'visual-hierarchy'],
    tags: ['environment art', 'nature', 'detail', 'decals', 'set dressing'],
  },

  {
    id: 'terrain-blending',
    name: 'Terrain Blending',
    aka: ['object-terrain blending', 'mesh to landscape blending', 'ground contact blending', 'virtual texture blending'],
    origin: 'Real-time environment rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Hide the hard seam where rocks, walls and other meshes meet the ground by blending the terrain\'s material and normals onto the base of the object, or the object into the terrain.',
    useWhen: [
      'rocks look like they were dropped onto the ground from above',
      'there is a sharp line where the cliff mesh meets the landscape',
      'buildings look like they float above the dirt',
      'nothing creeps up the base of objects, no dirt, no moss, no grass',
      'the ground texture and the rock texture do not match at all',
    ],
    prompt:
      'Fix the contact between meshes and terrain in this scene, choosing a method per asset type. Material blending on the object: sample the terrain\'s colour and normal at the object\'s position, from a runtime virtual texture or a baked capture of the terrain, and blend it in near the base by height above the terrain, with noise so the edge is irregular. Depth-based blending: fade the object into the terrain using the difference between its depth and the scene depth, which needs care with sorting and temporal anti-aliasing. Geometric fixes: sink the base, add skirt geometry, or scatter debris and grass across the seam. Blend normals as well as colour, or lighting will still give the seam away. Make sure the blend updates when the terrain is edited and works at every LOD of both object and terrain. Give the per-pixel cost and which assets get the expensive method.',
    why:
      'Blending normals as well as colour is the step usually missed, and it is why many blends still show a line in raking light. Asking which assets get the expensive method keeps it inside the budget.',
    watchOut:
      'Blends that sample the terrain break when an object moves or the terrain is edited at runtime. Decide which objects are static before relying on it.',
    related: ['procedural-scattering', 'leaf-litter', 'bevelled-edges-and-edge-wear', 'erosion-and-hydrology'],
    tags: ['rendering', 'terrain', 'environment art', 'materials', 'nature'],
  },

  {
    id: 'erosion-and-hydrology',
    name: 'Erosion and Hydrology Simulation',
    aka: ['hydraulic erosion', 'thermal erosion', 'river networks', 'flow accumulation', 'terrain erosion'],
    origin: 'Geomorphology, adapted for procedural terrain generation',
    domains: ['games', 'engineering'],
    intents: ['plan', 'structure'],
    oneLiner:
      'Run simplified water and sediment simulation over a generated heightmap, so it gains valleys, ridges, river channels and deposits that look carved over time rather than shaped by noise.',
    useWhen: [
      'our noise terrain looks like blobby lumps with no valleys',
      'mountains look fake and lack the gullies of real ones',
      'rivers run uphill or stop in the middle of nowhere',
      'there is nowhere sensible for lakes to form',
      'the landscape has no sense of age or weathering',
    ],
    prompt:
      'Add erosion and drainage to this terrain generator. Run hydraulic erosion, either particle-based droplets that pick up sediment where they speed up and drop it where they slow down, or a grid-based water and sediment model, then thermal erosion that slumps slopes steeper than a talus angle. Tune it in world units so results do not change with heightmap resolution. Compute drainage: fill or breach depressions so water has a path, accumulate flow downhill, and place rivers where flow passes a threshold, with width and depth taken from the flow, so rivers always run downhill and end in a lake or the sea. Export the by-products as masks, such as flow, sediment deposition, wetness and erosion depth, for materials and vegetation. Keep it deterministic from a seed, give the run time at our map size, and say what runs offline and what at load.',
    why:
      'Exporting flow and deposition masks turns erosion from a one-off look into data that drives materials and plant placement. Breaching depressions and accumulating flow are what stop rivers running uphill.',
    watchOut:
      'Erosion over large maps is slow and hard to art-direct. Keep painted masks that can protect or boost areas.',
    related: ['biome-and-ecotope-rules', 'procedural-scattering', 'terrain-blending'],
    tags: ['procedural generation', 'terrain', 'simulation', 'nature', 'world building'],
  },
]
