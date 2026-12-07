import type { Concept } from '../types'

export const lighting: Concept[] = [
  {
    id: 'physically-based-rendering',
    name: 'Physically Based Rendering',
    aka: ['PBR', 'physically based shading', 'metallic roughness workflow', 'energy conservation'],
    origin:
      'Offline and film rendering; brought into real-time games around 2012 and 2013 through the SIGGRAPH Physically Based Shading courses, notably Burley\'s Disney BRDF and Karis\'s Unreal Engine 4 notes',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Shade surfaces with models that obey energy conservation and use measured-range material values, so assets look right under any lighting instead of only the scene they were tuned in.',
    useWhen: [
      'materials look great in one level and plastic or chalky in another',
      'artists keep retuning textures every time the lighting changes',
      'some surfaces glow brighter than the light hitting them',
      'metal looks like grey paint and everything has the same shine',
      'assets from different artists never sit together in the same scene',
    ],
    prompt:
      'Review this material and lighting setup against physically based rendering rules. Check that the shading model conserves energy, so diffuse plus specular never reflects more than arrives, and that specular uses a microfacet model with a Fresnel term. Then check the content, which is where most problems live: albedo in a plausible range, roughly 30 to 240 in sRGB for non-metals with no pure black or pure white; metalness treated as a mask that is 0 or 1 except at transitions; dielectric reflectance at normal incidence near 4 percent rather than painted into the texture; no lighting, shadow or ambient occlusion baked into albedo. Give me a validation pass the engine can run, such as a debug view that flags out-of-range albedo, and test assets under at least three reference lighting setups, not just the scene they were authored in.',
    variants: [
      {
        label: 'Migrating an older art pipeline',
        prompt:
          'Plan a migration from our hand-tuned specular workflow to metallic-roughness PBR. List which textures convert automatically, which need artist rework, what reference lighting rig artists should check against, and the albedo and metalness validation rules we should enforce at import.',
      },
    ],
    why:
      'Most PBR failures are content, not shader code. Asking for albedo ranges, a binary metalness rule and a debug view that flags violations turns "make it physically based" into checks that catch the assets that will break under new lighting.',
    watchOut:
      'Physically based does not mean photorealistic. Stylised games can use PBR for consistency, but a strict range check can fight a deliberate art direction, so agree the rules with the art lead.',
    related: ['linear-colour-space', 'image-based-lighting', 'hdr-rendering', 'specular-occlusion'],
    tags: ['rendering', 'materials', 'shading', 'pbr', 'art pipeline'],
  },

  {
    id: 'linear-colour-space',
    name: 'Linear Colour Space',
    aka: ['linear workflow', 'gamma correct rendering', 'sRGB vs linear', 'gamma correction', 'linear color space'],
    origin: 'Colour science and the sRGB standard; a long-standing real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Do all lighting maths on linear values and convert to the display\'s encoding only at the end, so adding light, blending and filtering behave the way physics says they should.',
    useWhen: [
      'the edges of soft lights look muddy or have dark fringes',
      'two lights overlapping do not look twice as bright',
      'fades and alpha blends look wrong in the middle',
      'colours look washed out or too contrasty after a texture change',
      'our mipmaps get darker at a distance',
    ],
    prompt:
      'Audit this rendering pipeline for gamma and colour space errors. Trace a colour texture, a non-colour texture such as a normal or roughness map, a vertex colour, a UI colour picked by an artist, and the final framebuffer. For each, say what encoding it is stored in, where it is decoded to linear, and where it is encoded for display. Flag the classic mistakes: colour textures sampled without sRGB decode, data textures wrongly marked sRGB, mipmaps or blur generated on encoded values, alpha blending done in the encoded space, and a conversion applied twice. Say where the hardware sRGB formats can do the conversion for free. Then give a single test scene, such as a 50 percent grey checkerboard against a solid grey, that shows at a glance whether the chain is correct.',
    why:
      'Tracing named inputs end to end finds the one texture or blend that was missed, rather than a general reminder to use linear. Calling out data textures marked as colour catches the error that silently breaks normal maps.',
    watchOut:
      'UI and 2D art are often authored to look right in encoded space. Converting them to linear can change how blends look, so decide per layer.',
    related: ['hdr-rendering', 'physically-based-rendering', 'image-based-lighting'],
    tags: ['rendering', 'colour', 'gamma', 'srgb', 'pipeline'],
  },

  {
    id: 'hdr-rendering',
    name: 'HDR Rendering',
    aka: ['high dynamic range rendering', 'exposure and tone mapping', 'scene-referred lighting', 'physical camera exposure'],
    origin: 'Real-time rendering practice, building on high dynamic range imaging in photography and film',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Light the scene in unbounded floating-point values with real brightness ratios, then apply exposure and a tone mapper to fit it to the display, instead of clamping everything to 0 to 1 as you go.',
    useWhen: [
      'bright lights clip to flat white and lose their colour',
      'walking from a dark interior to sunlight looks wrong',
      'bloom triggers on every white wall',
      'every light has to be fudged to look right in one room and wrong in the next',
      'the image looks flat even with strong lighting',
    ],
    prompt:
      'Set up this renderer for high dynamic range lighting. Store lighting in a floating-point format with enough range, say which format and why, such as R11G11B10F against RGBA16F, and what precision it loses. Define lights in consistent physical-ish units so the sun, a lamp and a candle keep their real ratios. Add exposure as an explicit camera parameter, with auto-exposure that meters a histogram, ignores the brightest and darkest few percent, and adapts at different speeds going brighter and darker. Then choose a tone mapper and say what it does to saturated highlights, since some curves shift hue as they compress. Keep bloom, fog and transparency in the HDR space before tone mapping. Finally list how the output changes for an HDR display versus SDR.',
    why:
      'Treating exposure as a camera setting with histogram metering is the step most setups skip, and without it physical light units are unusable. The hue-shift question forces a deliberate tone mapper choice instead of a default.',
    watchOut:
      'Auto-exposure that adapts too fast makes the image pump when bright objects cross the view. Give designers a way to lock or bias it per area.',
    related: ['linear-colour-space', 'physically-based-sun-and-sky', 'physically-based-rendering', 'tone-mapping', 'eye-adaptation'],
    tags: ['rendering', 'hdr', 'exposure', 'tone mapping', 'post-processing'],
  },

  {
    id: 'global-illumination',
    name: 'Global Illumination',
    aka: ['GI', 'multi-bounce GI', 'indirect lighting', 'bounce light', 'indirect diffuse'],
    origin: 'Computer graphics light transport research; the rendering equation (Kajiya, 1986) describes it formally',
    domains: ['games', 'engineering'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Account for light that reaches a surface after bouncing off other surfaces, not just light arriving straight from a source, so rooms fill with colour and shadowed areas are not flat.',
    useWhen: [
      'everything in shadow is the same flat ambient colour',
      'a red wall next to a white floor does not tint it at all',
      'interiors lit only by a window look pitch black away from the sunbeam',
      'moving a light changes the direct lighting but the room does not react',
      'we cannot decide between baked lighting and a real-time solution',
    ],
    prompt:
      'Help me choose a global illumination approach for this project. First pin down the constraints: target hardware and frame budget in milliseconds, whether lights move, whether geometry moves or is destroyed, time of day, indoor versus outdoor, and how much bake time the team will tolerate. Then compare the realistic options against those constraints: baked lightmaps, baked or dynamic probes, screen-space GI, voxel or surfel methods, and ray-traced GI with a cache. For each, state what it cannot do, such as baked lighting with a door that opens, screen-space methods with off-screen light, or probes with thin walls. Say how many bounces each gives and whether that matters for our scenes. Recommend one primary method and a fallback for low-end hardware, and list the content rules artists must follow for it to work.',
    variants: [
      {
        label: 'Debugging indirect lighting that looks wrong',
        prompt:
          'Our indirect lighting looks wrong. Give me a set of debug views to isolate the cause: indirect only, direct only, albedo, the cache or probe positions, and a single-bounce versus multi-bounce comparison. Then list the likely culprits for light leaking, missing bounce and over-bright interiors.',
      },
    ],
    why:
      'GI choices are dominated by what moves, so asking for constraints first and failure cases per method stops the answer from recommending the most impressive technique. The content rules matter because every GI method has geometry it handles badly.',
    watchOut:
      'Multi-bounce GI over-brightens scenes when albedo values are too high. Fix the materials before tuning the GI.',
    related: ['light-probes', 'ddgi', 'screen-space-gi', 'radiance-cache', 'path-tracing', 'voxel-gi'],
    tags: ['rendering', 'global illumination', 'lighting', 'indirect light', 'trade-offs'],
  },

  {
    id: 'path-tracing',
    name: 'Path Tracing',
    aka: ['Monte Carlo path tracing', 'unbiased rendering', 'reference renderer'],
    origin: 'Kajiya\'s rendering equation paper (1986); later the standard method in offline film rendering',
    domains: ['games', 'engineering'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'Render by tracing random light paths from the camera, bouncing them through the scene and averaging many samples, which converges to the physically correct image at the cost of noise.',
    useWhen: [
      'we have no ground truth to compare our real-time lighting against',
      'the image is full of speckled noise that only clears up after many frames',
      'our real-time lighting looks wrong but nobody can say how',
      'we want a photo mode that looks offline quality',
    ],
    prompt:
      'Help me use path tracing in this project. First decide the role: a reference renderer to judge our real-time techniques against, an offline lightmap baker, or a real-time mode with a few samples per pixel and a denoiser. For a reference, make it simple and slow but correct, render the same camera and lights as the game, and build a side-by-side comparison so artists can see where the real-time result diverges. For real-time, budget samples per pixel and bounces, describe the noise reduction stack, such as next-event estimation, resampling and a temporal denoiser, and list the artefacts each part introduces: smearing under motion, fireflies, lag when lights change. Say how we verify the path tracer itself, such as a white furnace test where a closed white environment must render uniformly.',
    why:
      'Separating reference, baker and real-time use stops the answer from mixing goals that need opposite trade-offs. The furnace test is an instruction most people would not think to ask for, and it catches energy bugs before anyone trusts the reference.',
    watchOut:
      'A denoised real-time path tracer is not a reference. Compare against a converged, undenoised image.',
    related: ['importance-sampling', 'next-event-estimation', 'russian-roulette', 'restir', 'hardware-ray-tracing'],
    tags: ['rendering', 'ray tracing', 'monte carlo', 'reference', 'denoising'],
  },

  {
    id: 'hardware-ray-tracing',
    name: 'Hardware Ray Tracing',
    aka: ['ray queries', 'inline ray tracing', 'DXR', 'RTX', 'Vulkan ray tracing', 'ray tracing pipeline'],
    origin: 'Ray tracing dates to Whitted (1980); dedicated GPU hardware and the DirectX Raytracing API arrived in 2018',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Use the GPU\'s ray tracing units to test rays against scene geometry, either through a full ray tracing pipeline with hit shaders or through inline ray queries from ordinary shaders.',
    useWhen: [
      'turning on the ray traced option halves the frame rate',
      'we cannot decide between the full pipeline and calling it from a compute shader',
      'reflections and shadows miss objects that are on screen',
      'foliage makes the ray traced effects far slower than the rest of the scene',
    ],
    prompt:
      'Plan how this renderer should use hardware ray tracing. For each effect, say whether to use the full pipeline with shader tables or inline ray queries from compute or pixel shaders: queries suit simple visibility like shadows and ambient occlusion, while the pipeline suits many material types at hit points. Budget rays per pixel per effect and the resolution each runs at. Then list the hidden costs: alpha-tested geometry that forces any-hit shaders, which is often the biggest slowdown with foliage; incoherent rays for rough reflections; and acceleration structure builds for skinned and moving meshes. Give rules for what goes into the ray tracing scene, such as simplified proxies or lower LODs, and how to keep it matched to the raster scene so effects do not reference missing objects. Define a profiling view that shows ray cost per pixel.',
    why:
      'Asking per effect whether to use queries or the full pipeline gets a reasoned split instead of one approach for everything. Naming alpha-tested foliage as a cost points straight at the usual cause of a sudden slowdown.',
    watchOut:
      'A mismatch between the ray traced scene and the rasterised one produces shadows or reflections of things that are not there, or missing ones. Treat the ray tracing scene as its own content to test.',
    related: ['bvh-acceleration-structure', 'ray-traced-shadows', 'path-tracing', 'profiling-before-optimizing'],
    tags: ['rendering', 'ray tracing', 'gpu', 'performance', 'dxr'],
  },

  {
    id: 'bvh-acceleration-structure',
    name: 'Bounding Volume Hierarchy',
    aka: ['BVH', 'BLAS', 'TLAS', 'acceleration structure', 'bottom-level and top-level acceleration structures'],
    origin: 'Ray tracing research from the 1980s; the BLAS and TLAS split comes from the modern GPU ray tracing APIs',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'plan'],
    oneLiner:
      'Organise geometry into a tree of nested bounding boxes so a ray can skip whole branches, split on GPUs into per-mesh bottom-level structures and a top-level structure of instances.',
    useWhen: [
      'rebuilding the ray tracing scene every frame takes several milliseconds',
      'ray tracing gets slower and slower the longer the level runs',
      'animated characters are missing from reflections',
      'a few big meshes make every ray expensive',
      'memory use jumped when we turned ray tracing on',
    ],
    prompt:
      'Review how this engine builds and updates its ray tracing acceleration structures. For each kind of geometry, static, rigid moving, skinned, procedural or destructible, say whether its bottom-level structure is built once, rebuilt, or refitted, and with which build flags, such as prefer fast trace versus fast build and allow update. Explain the refit trap: refitting is cheap but the tree degrades as vertices move far from where it was built, so schedule periodic full rebuilds. For the top level, say how instances are culled and how often it is rebuilt. Check for oversized or badly overlapping instances, like one mesh spanning a whole level, that make many rays test the same boxes. Use compaction for static geometry and report the memory saved. Budget build time per frame and spread rebuilds across frames.',
    why:
      'Sorting geometry by how it moves gives each its own update strategy. The refit degradation point explains the slow decline in performance that teams often blame on content.',
    watchOut:
      'Build flag defaults differ by API and vendor. Measure trace and build cost on each target rather than trusting one GPU.',
    related: ['hardware-ray-tracing', 'data-structure-selection', 'profiling-before-optimizing'],
    tags: ['rendering', 'ray tracing', 'data structures', 'gpu memory', 'performance'],
  },

  {
    id: 'radiance-cache',
    name: 'Radiance Caching',
    aka: ['radiance cache', 'irradiance cache', 'irradiance caching', 'world-space lighting cache'],
    origin: 'Irradiance caching from Ward, Rubinstein and Clear (1988); radiance caches are now common in real-time GI',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Store computed indirect lighting at sparse points in the world and reuse it across pixels and frames, so each frame needs far fewer rays than computing it from scratch.',
    useWhen: [
      'ray traced indirect lighting is too noisy at one ray per pixel',
      'the indirect lighting takes seconds to catch up after a light turns on',
      'GI looks blotchy with visible patches on flat walls',
      'second and third bounces are far too expensive to trace',
    ],
    prompt:
      'Design a lighting cache for this real-time GI system. Say where cache entries live: world-space grid, hash grid, probes or surface points, and how resolution scales with distance from the camera. Define how entries are updated, how many per frame, which first, and how quickly they blend toward new values, and give separate rates for gradual change versus a light switching on, since one blend rate gives either lag or flicker. Say how the cache gives multiple bounces, such as rays from cache entries reading the cache itself. Then list the artefacts and their causes: blotches from too few samples per entry, leaking through thin walls from entries placed inside geometry, and lag when lights change. Add debug views that show cache entries, their ages and their sample counts.',
    why:
      'Separating update rates for slow change and sudden change addresses the lag versus flicker trade-off directly. Debug views of entry age and sample counts make the cache inspectable instead of a black box.',
    watchOut:
      'Caches trade noise for lag. Fast-moving lights or gameplay that relies on sudden darkness can expose the delay.',
    related: ['global-illumination', 'ddgi', 'surfel-gi', 'restir', 'cache-invalidation-strategy'],
    tags: ['rendering', 'global illumination', 'caching', 'ray tracing', 'temporal'],
  },

  {
    id: 'ddgi',
    name: 'Dynamic Diffuse Global Illumination',
    aka: ['DDGI', 'ray traced irradiance probes', 'dynamic GI probes', 'RTXGI'],
    origin: 'Majercik et al., NVIDIA, 2019',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Update a grid of irradiance probes every frame by tracing rays from each one, and store depth statistics per probe so lighting does not leak through walls.',
    useWhen: [
      'we need bounce light that reacts when lights or doors move, without baking',
      'light bleeds through walls into the next room',
      'probes stuck inside geometry make dark blotches',
      'indirect lighting looks too smooth and misses small details',
    ],
    prompt:
      'Help me set up and tune a dynamic ray traced probe grid for diffuse GI. Choose probe spacing for our scenes and say what wall thickness that spacing can handle, since walls thinner than a fraction of the spacing will leak. Set rays per probe per frame and the hysteresis, how slowly probes blend toward new results, and say what lag that causes when a light turns off. Use the per-probe depth and squared-depth data to weight probes by visibility, and explain what it fixes. Add probe relocation to move probes out of geometry and probe classification to disable probes that are buried or in empty space. Use cascaded or scrolling grids for large worlds. Say what it does not cover, such as small-scale occlusion and glossy reflections, and what we pair it with.',
    why:
      'Tying probe spacing to the thinnest wall it can handle gives artists a concrete rule. Asking for relocation and classification addresses the two things that make probe grids look broken in practice.',
    watchOut:
      'Probes are coarse, so contact and crevice darkening still needs ambient occlusion or a finer method on top.',
    related: ['light-probes', 'global-illumination', 'radiance-cache', 'ambient-occlusion'],
    tags: ['rendering', 'global illumination', 'probes', 'ray tracing', 'light leaking'],
  },

  {
    id: 'surfel-gi',
    name: 'Surfel GI',
    aka: ['surfels', 'surface elements', 'surfel-based global illumination'],
    origin: 'Surfels as a rendering primitive come from Pfister et al. (2000); later adapted for real-time GI caches',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Scatter small oriented discs over visible surfaces, store and update lighting on them with rays, and gather from nearby discs to light each pixel.',
    useWhen: [
      'probe grids leak light and cannot follow detailed geometry',
      'our GI cache needs to follow surfaces instead of a box grid',
      'indirect lighting fades in slowly when the camera turns',
      'the GI gets patchy in areas the camera has just seen',
    ],
    prompt:
      'Review this surfel-based GI design. Describe how surfels are spawned from the screen, how coverage is measured so gaps get filled and dense areas are not over-filled, and how surfels are recycled when they leave view or the budget is reached. Say how they attach to moving geometry so lighting follows it. Define the spatial structure used to find surfels near a pixel and its cost. Set rays per surfel and the blending rate, and say how stale surfels are refreshed. List the artefacts: popping when new surfels appear, patchiness in newly revealed areas, and over-dense clusters on detailed meshes. Give a fixed memory budget for surfels and say what happens when it is hit.',
    why:
      'Spawning, coverage and recycling are where surfel systems break, so asking for each gets the lifecycle designed rather than just the shading. A hard memory budget with a stated behaviour at the limit stops silent quality loss.',
    watchOut:
      'Surfels are spawned from what the camera sees, so lighting in areas just revealed starts empty and needs time to converge.',
    related: ['radiance-cache', 'global-illumination', 'ddgi'],
    tags: ['rendering', 'global illumination', 'surfels', 'ray tracing', 'caching'],
  },

  {
    id: 'voxel-gi',
    name: 'Voxel GI',
    aka: ['voxel cone tracing', 'VXGI', 'voxel global illumination', 'SVOGI'],
    origin: 'Voxel cone tracing from Crassin et al. (2011)',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Convert the scene into a coarse 3D grid of voxels holding lighting and occlusion, then trace cones through that grid to gather indirect light without hardware ray tracing.',
    useWhen: [
      'we need dynamic bounce light on hardware without ray tracing',
      'indirect lighting leaks through thin walls and floors',
      'small objects flicker in and out of the bounce lighting as they move',
      'GI memory use is too high for large levels',
    ],
    prompt:
      'Assess voxel-based GI for this project. Give voxel size per cascade or clipmap level and the memory each costs, and say what that size means for walls and floors thinner than a voxel, which will leak. Describe how geometry is voxelised each frame or incrementally, and how emissive and directly lit surfaces are injected. Say how many cones are traced per pixel and their angles for diffuse and glossy. List artefacts and mitigations: leaking, flicker as objects cross voxel boundaries, and blockiness on glossy reflections. Compare it against probe-based and screen-space options for our target hardware and say plainly when voxels are the wrong choice.',
    why:
      'Tying voxel size to the thinnest wall turns resolution into an art rule. Asking when voxels are the wrong choice keeps the answer from defending a technique that ray tracing has displaced on many platforms.',
    watchOut:
      'Voxel resolution is a hard memory trade-off, and fine detail always loses. Plan for leaking in interiors.',
    related: ['global-illumination', 'screen-space-gi', 'ddgi'],
    tags: ['rendering', 'global illumination', 'voxels', 'cone tracing', 'memory'],
  },

  {
    id: 'screen-space-gi',
    name: 'Screen-Space Global Illumination',
    aka: ['SSGI', 'screen space indirect lighting', 'screen-space bounce'],
    origin: 'Real-time rendering practice, extending screen-space ambient occlusion and reflections',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Gather bounce light by marching rays through the depth buffer and sampling the lit colour of the current frame, which is cheap but only knows about what is on screen.',
    useWhen: [
      'bounce light disappears when the camera turns away from the bright wall',
      'colour bleeding flickers at the edge of the screen',
      'the indirect lighting pops as objects come in and out of view',
      'we want some bounce light without the cost of ray tracing',
    ],
    prompt:
      'Review this screen-space GI implementation. List its blind spots up front: surfaces off screen, behind other objects, or facing away from the camera contribute nothing, so bounce changes as the camera moves. For each, give a fallback such as probes or a sky term that it blends into rather than going black. Set ray count, march steps and the thickness assumed for depth buffer surfaces, and explain the artefacts each causes. Describe the denoise and temporal accumulation and how it handles disocclusion. Fade the effect near screen edges. Then give a test camera path that sweeps past a bright coloured wall so we can see the worst case.',
    why:
      'Naming the blind spots first and requiring a fallback for each turns a fragile effect into a supplement. The camera sweep test reproduces the failure players see.',
    watchOut:
      'It cannot be the only GI source. Without a fallback the lighting visibly changes as the player looks around.',
    related: ['global-illumination', 'ambient-occlusion', 'voxel-gi', 'screen-space-reflections'],
    tags: ['rendering', 'global illumination', 'screen space', 'temporal', 'artefacts'],
  },

  {
    id: 'restir',
    name: 'ReSTIR',
    aka: ['ReSTIR DI', 'ReSTIR GI', 'reservoir resampling', 'spatiotemporal reservoir resampling', 'many-light sampling'],
    origin: 'Bitterli et al., 2020 (direct lighting); extended to indirect lighting in later work',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Pick which light or path sample to shade by resampling candidates and sharing the best ones between neighbouring pixels and across frames, so millions of lights can be sampled with a few rays per pixel.',
    useWhen: [
      'thousands of small lights make the image impossibly noisy',
      'we can afford one shadow ray per pixel but have hundreds of lights',
      'the lighting has a blotchy, boiling look when the camera moves',
      'shading looks too dark or too bright near object edges after resampling',
    ],
    prompt:
      'Help me implement spatiotemporal reservoir resampling for this renderer. Define the candidate generation per pixel, how many and from what source distribution, and the target function used to weight them. Describe the temporal reuse, including how the previous pixel is found through motion vectors and the cap on history length to limit lag. Describe spatial reuse: how many neighbours, the radius, and the rejection tests on depth and normal so samples are not shared across edges. Explain where bias comes from when neighbours have different visibility, and whether we accept it or pay for unbiased weights. Say where the visibility ray is traced. List the artefacts to look for: correlated blotches, darkening at edges, and smearing on moving lights, and what each tuning parameter does to them.',
    why:
      'Asking for the history cap, the neighbour rejection tests and an explicit bias decision covers the three places implementations go wrong. Without them the result looks clean in stills and boils in motion.',
    watchOut:
      'Its output is still noisy and correlated, so it needs a denoiser designed for that. Tuning in still frames hides the worst artefacts.',
    related: ['importance-sampling', 'path-tracing', 'next-event-estimation', 'clustered-lighting'],
    tags: ['rendering', 'ray tracing', 'sampling', 'many lights', 'monte carlo'],
  },

  {
    id: 'importance-sampling',
    name: 'Importance Sampling',
    aka: ['multiple importance sampling', 'MIS', 'BRDF sampling', 'light sampling'],
    origin: 'Monte Carlo statistics; multiple importance sampling in graphics from Veach and Guibas (1995)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Send more samples where the result is likely to be large, such as towards bright lights or along the reflection lobe, and weight them to stay correct, so noise drops for the same ray count.',
    useWhen: [
      'shiny surfaces are full of fireflies',
      'small bright lights produce speckled noise no matter how many samples we take',
      'rough surfaces look fine but mirror-like ones never converge',
      'the denoiser is doing all the work and smearing detail',
    ],
    prompt:
      'Review the sampling strategy in this renderer for wasted samples. For each integral, direct light, glossy reflection, diffuse bounce, environment lighting, say which distribution the samples are drawn from and how closely it matches the true integrand. Use BRDF sampling for glossy lobes, light sampling for small or bright sources, and combine them with multiple importance sampling, giving the weighting heuristic. Check that every sample is divided by the correct probability and that probabilities are never zero where the integrand is not. For environment maps, sample in proportion to brightness. Then verify: render a converged reference, and compare noise at equal sample counts before and after. Flag any case where fireflies come from a probability mismatch rather than true variance.',
    why:
      'Asking for the source distribution per integral and a probability check catches both slow convergence and outright bias. The equal-sample comparison against a reference measures the improvement instead of eyeballing it.',
    watchOut:
      'A sampling probability that is zero where light exists produces a darker image that no amount of samples will fix. Check correctness before efficiency.',
    related: ['path-tracing', 'next-event-estimation', 'restir', 'russian-roulette'],
    tags: ['rendering', 'monte carlo', 'sampling', 'noise', 'ray tracing'],
  },

  {
    id: 'next-event-estimation',
    name: 'Next-Event Estimation',
    aka: ['NEE', 'explicit light sampling', 'direct light sampling', 'shadow rays'],
    origin: 'Monte Carlo light transport practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'At each bounce, send a ray straight toward a chosen light to collect its contribution directly, instead of hoping a randomly bounced ray happens to hit it.',
    useWhen: [
      'scenes lit by small lamps are almost pure noise',
      'a light only shows up after thousands of samples',
      'small lights are counted twice and look too bright',
      'indoor scenes converge far slower than outdoor ones',
    ],
    prompt:
      'Add explicit light sampling to this path tracer. At each surface hit, choose a light, and say how: uniformly, by power, or with a light hierarchy for many lights. Pick a point on it, trace a shadow ray and add its contribution weighted by the light selection and point probabilities. Then handle the double-counting trap: when a random bounce ray also hits a light, its contribution must be dropped or combined with multiple importance sampling, otherwise lights are counted twice. Say how emissive triangles, the sky and delta lights such as point lights are each handled, since a point light can only be reached this way. Verify with a scene lit by one small area light, comparing against a high-sample render without explicit sampling.',
    why:
      'The double-counting check is the bug most first implementations ship. Asking for how each light type is handled covers the cases where one strategy cannot reach a light at all.',
    watchOut:
      'With many lights, choosing the light well matters as much as the shadow ray. Uniform selection among thousands of lights is still noisy.',
    related: ['importance-sampling', 'path-tracing', 'restir', 'emissive-surfaces'],
    tags: ['rendering', 'path tracing', 'monte carlo', 'lights', 'sampling'],
  },

  {
    id: 'russian-roulette',
    name: 'Russian Roulette',
    aka: ['path termination', 'unbiased path termination', 'roulette termination'],
    origin: 'Monte Carlo particle transport methods, later adopted in path tracing',
    domains: ['games', 'engineering'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'End light paths randomly once they carry little energy, and scale up the ones that survive, so the renderer stops wasting rays on deep bounces without biasing the result.',
    useWhen: [
      'deep bounces cost a lot and add almost nothing',
      'capping the bounce count makes interiors darker than they should be',
      'some paths take far longer than others and stall the GPU',
      'the image got noisier after we added early path termination',
    ],
    prompt:
      'Review how this path tracer terminates paths. If it uses a hard bounce cap, say how much energy is lost in a bright white interior and whether that darkening is acceptable. Add random termination: after a minimum number of bounces, continue with a probability based on the path\'s throughput, clamped to a sensible range, and divide surviving paths by that probability. Explain why basing it on throughput rather than a fixed value matters for dark and bright materials. Keep a hard cap as a safety limit and say how often it triggers. Note the GPU side effect: random path lengths make threads in a group finish at different times, so measure occupancy and consider regrouping work. Check the result against a reference with no termination at equal render time.',
    why:
      'Asking how much energy a hard cap loses makes the bias visible. The GPU divergence note covers the real-time cost that the textbook version ignores.',
    watchOut:
      'Terminating too aggressively adds noise, because the surviving paths carry large weights. Compare at equal time, not equal samples.',
    related: ['path-tracing', 'importance-sampling', 'next-event-estimation'],
    tags: ['rendering', 'path tracing', 'monte carlo', 'performance', 'sampling'],
  },

  {
    id: 'light-probes',
    name: 'Light Probes',
    aka: ['irradiance probes', 'irradiance volumes', 'spherical harmonics lighting', 'SH probes', 'baked probes'],
    origin:
      'Real-time rendering practice; spherical harmonic irradiance from Ramamoorthi and Hanrahan (2001)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Sample indirect lighting at chosen points in space, store it compactly, often as spherical harmonics, and interpolate between points to light dynamic objects and areas without lightmaps.',
    useWhen: [
      'characters look too bright or too dark compared to the baked scenery',
      'a character walking past a wall suddenly picks up light from the other side',
      'moving objects pop in brightness as they cross the room',
      'we need bounce light on things that cannot have lightmaps',
    ],
    prompt:
      'Review the probe placement and sampling in this scene. Say how probes are placed: uniform grid, artist placed, or automatic, and give the density near lighting changes, such as doorways, shadow edges and under overhangs, where interpolation will be wrong if probes are sparse. Check for probes inside geometry and how they are detected and excluded. Explain how a dynamic object chooses and blends probes, and how leaks across walls are prevented, such as visibility or occlusion data per probe or volumes that do not cross walls. State the storage format, for example second-order spherical harmonics with nine coefficients per colour channel, and the ringing it can cause with strong directional light. Add a debug view that draws probes as lit spheres so artists can spot bad ones.',
    why:
      'Concentrating probes at lighting transitions, rather than evenly, is the placement rule most people miss. The ringing note explains a dark-side artefact that is otherwise hard to diagnose.',
    watchOut:
      'Probes are low frequency. They will not give a dynamic object a sharp shadow edge, so pair them with real shadows and occlusion.',
    related: ['ddgi', 'global-illumination', 'image-based-lighting', 'capsule-shadows', 'reflection-probes'],
    tags: ['rendering', 'probes', 'indirect lighting', 'spherical harmonics', 'baking'],
  },

  {
    id: 'image-based-lighting',
    name: 'Image-Based Lighting',
    aka: ['IBL', 'environment lighting', 'HDRI lighting', 'prefiltered environment map', 'split-sum approximation'],
    origin:
      'Debevec\'s work on lighting with captured high dynamic range images (1998); the split-sum real-time form popularised by Karis (2013)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Light objects with a captured or rendered panoramic image of their surroundings, prefiltered for diffuse and each level of roughness, so they pick up believable ambient light and reflections.',
    useWhen: [
      'objects look pasted in and do not match the environment they are in',
      'rough metal looks blurry in the wrong way or too bright at the edges',
      'the HDRI makes the scene look great but the sun has no shadow',
      'switching the sky texture changes the whole scene\'s brightness unpredictably',
    ],
    prompt:
      'Review this image-based lighting setup. Check the source image is high dynamic range and in linear space, and say what happens to the sun: if it is baked into the HDRI it gives light with no shadow, so either clamp or remove it and add a matching directional light with shadows. Describe the prefiltering, a diffuse irradiance term and a mip chain where each level corresponds to a roughness value, and say how many samples prefiltering uses and whether bright spots cause fireflies in the mips. Check that the specular uses a BRDF lookup table and that energy at grazing angles is correct. Then check placement: one global environment versus local captures, and how indoor objects avoid picking up bright sky light, which needs specular occlusion or local probes.',
    why:
      'The sun-in-the-HDRI point fixes the most common reason IBL scenes look right but have no shadows. Asking about indoor objects catches the glowing interiors that a single global environment causes.',
    watchOut:
      'A distant environment image assumes the surroundings are infinitely far away. Reflections of nearby walls will be misplaced without local captures and parallax correction.',
    related: ['physically-based-rendering', 'light-probes', 'specular-occlusion', 'hdr-rendering'],
    tags: ['rendering', 'environment lighting', 'hdri', 'reflections', 'pbr'],
  },

  {
    id: 'area-lights',
    name: 'Area Lights',
    aka: ['rectangle lights', 'sphere lights', 'tube lights', 'linearly transformed cosines', 'LTC'],
    origin: 'Real-time rendering practice; linearly transformed cosines from Heitz et al. (2016)',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Model lights as shapes with real size, such as spheres, tubes and rectangles, rather than infinitely small points, so highlights have shape and shadows soften with distance.',
    useWhen: [
      'every highlight is a tiny hard dot',
      'neon tubes and screens look like a row of point lights',
      'shiny floors reflect lamps as pinpricks instead of their shape',
      'lights blow out surfaces that are very close to them',
    ],
    prompt:
      'Add lights with physical size to this renderer. For each shape we need, sphere, tube, rectangle and disc, say how diffuse and specular are evaluated: a representative point approximation, linearly transformed cosines, or sampling. State the cost per light and the accuracy loss at grazing angles. Explain how the specular highlight changes with roughness and light size, and how the shape is normalised so making a light bigger does not make it brighter. Say how shadows are produced, since the lighting model and the shadow method must agree on the light\'s size, otherwise a soft highlight sits next to a hard shadow. Give guidance for artists on minimum sizes and how close a light can be to a surface.',
    why:
      'Asking for normalisation keeps light size and brightness independent, which artists expect. The requirement that shadows match the light\'s size catches a mismatch that looks wrong without anyone knowing why.',
    watchOut:
      'Analytic approximations can be off for very large or very close lights. Check against a reference before using them for hero lighting.',
    related: ['soft-shadows-pcf-pcss', 'photometric-light-profiles', 'emissive-surfaces', 'physically-based-rendering'],
    tags: ['rendering', 'lights', 'specular', 'shading', 'ltc'],
  },

  {
    id: 'photometric-light-profiles',
    name: 'IES Light Profiles',
    aka: ['photometric lights', 'IES profiles', 'light distribution files', 'photometric units', 'lumens and candela'],
    origin: 'Lighting engineering; the IES file format is defined by the Illuminating Engineering Society',
    domains: ['games', 'engineering'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Describe a light by its measured output in photometric units and a profile of how intensity varies with direction, so fixtures throw the patterns and brightness real lamps do.',
    useWhen: [
      'every lamp in the level throws the same plain cone',
      'artists set light intensity by guessing and nothing matches between rooms',
      'architectural visualisation lighting does not look like the real fixtures',
      'wall washers and downlights look identical',
    ],
    prompt:
      'Set up photometric lighting for this project. Define the units: lumens for total output, candela for intensity in a direction, lux for light arriving at a surface, and say which one each light type exposes to artists and how the engine converts it. Explain how an IES profile is loaded, how its peak or total output is scaled to the chosen intensity, and how it combines with the light\'s shape and cone. Say whether profiles are sampled per pixel from a texture and the cost. Then give a reference sheet of typical values from real fixtures, such as household bulbs and street lights, and require exposure to be set to match, since physical units only work with physical camera exposure. Flag profiles that should not be used with area lights.',
    why:
      'Separating lumens, candela and lux and saying which artists set stops the most common unit confusion. Linking units to camera exposure explains why physical values look black or blown out on their own.',
    watchOut:
      'IES profiles describe a fixture as if it were a point. Combining them with large area lights is an approximation.',
    related: ['area-lights', 'hdr-rendering', 'physically-based-sun-and-sky'],
    tags: ['rendering', 'lights', 'photometry', 'ies', 'units'],
  },

  {
    id: 'clustered-lighting',
    name: 'Clustered Lighting',
    aka: ['tiled lighting', 'clustered shading', 'Forward+', 'tiled deferred', 'light culling'],
    origin: 'Real-time rendering practice; clustered shading from Olsson, Billeter and Assarsson (2012)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Divide the view into screen tiles, or 3D clusters that also split by depth, and build a list of lights affecting each one, so every pixel only shades the lights that can reach it.',
    useWhen: [
      'the frame rate collapses when we add more than a handful of lights',
      'one area with many lights is far slower than the rest of the level',
      'lights far behind an object still cost time on the pixels in front',
      'the lighting cost changes wildly depending on where the camera looks',
    ],
    prompt:
      'Review this renderer\'s light culling. Say whether it uses 2D tiles or 3D clusters, the tile size and depth slicing, and why depth slicing matters for scenes with lights at very different distances behind each other. Describe how lights are assigned, the bounding shape used for each light type, and the cost of the assignment pass. Set a cap on lights per cluster and say what happens when it is exceeded, since silently dropping lights causes flicker. Add a heat map debug view of lights per cluster and use it to find hot spots. Then give content rules: light radius tight to its visible influence, few overlapping large lights, and shadowed lights budgeted separately because shadows cost more than shading.',
    why:
      'The overflow behaviour and the heat map are what turn culling from a black box into something artists can act on. Tight light radii are the content fix that matters most, and they are rarely enforced.',
    watchOut:
      'Culling reduces shading cost, not shadow cost. A scene with many shadowed lights stays expensive.',
    related: ['performance-budget', 'area-lights', 'restir', 'shadow-maps'],
    tags: ['rendering', 'lights', 'culling', 'performance', 'forward plus'],
  },

  {
    id: 'emissive-surfaces',
    name: 'Emissive Surfaces',
    aka: ['emissive materials', 'mesh lights', 'glowing materials', 'self-illumination'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Make materials that give off light, and decide whether they only glow on screen or actually light their surroundings through GI, ray traced sampling or a placed light.',
    useWhen: [
      'neon signs glow but light nothing around them',
      'screens and lava look bright but the walls next to them stay dark',
      'adding glowing materials made the ray traced image very noisy',
      'emissive objects bloom too much or not at all depending on exposure',
    ],
    prompt:
      'Review how emissive materials work in this renderer. For each emissive asset, say whether it only appears bright, contributes through GI or the radiance cache, is sampled as a light in ray tracing, or is paired with a placed light, and what each costs. Define emissive intensity in the same units as the other lights so it holds up under exposure changes, and give typical values for screens, signs and fire. For ray tracing, say how emissive triangles are chosen for sampling, since small bright triangles chosen uniformly cause heavy noise. For raster GI, say whether emission is injected into probes or voxels, and its latency. Flag cases where both a glowing mesh and a placed light double the brightness.',
    why:
      'Forcing a decision per asset on whether it lights the scene prevents the mismatch where things glow but cast no light. Same-unit intensity makes emission behave under exposure.',
    watchOut:
      'Small, very bright emissive triangles are the main source of fireflies in ray traced GI. Cap their intensity or sample them explicitly.',
    related: ['next-event-estimation', 'global-illumination', 'area-lights', 'hdr-rendering'],
    tags: ['rendering', 'materials', 'lights', 'emission', 'global illumination'],
  },

  {
    id: 'caustics',
    name: 'Caustics',
    aka: ['water caustics', 'light focusing through glass', 'refractive caustics', 'photon mapping'],
    origin: 'Optics; a long-standing offline rendering problem, typically solved with photon mapping or light tracing',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'The bright patterns made when light is focused by reflection or refraction, such as rippling light at the bottom of a pool, which ordinary camera-side sampling handles badly.',
    useWhen: [
      'the bottom of the pool looks dead with no rippling light',
      'a glass of water casts a plain dark shadow',
      'our path tracer shows bright speckles under glass and water',
      'we want the light patterns under the sea without real-time ray tracing',
    ],
    prompt:
      'Recommend how to get focused light patterns, such as underwater ripples or light through glass, in this game. First say how they matter to the art direction and where they will be seen. Then compare the options: a projected animated texture, which is cheap and good for water but does not respond to geometry; a screen-space or shadow-map-based method that refracts light toward receivers; and tracing from the light with photons or light paths, which is accurate but costly and needs its own denoising. Explain why tracing from the camera produces fireflies here. For the chosen approach, give the budget, how it is aligned with the real water or glass surface, and how it fades with depth and distance. Note any gameplay readability concerns, such as patterns that hide hazards.',
    why:
      'Asking where they are seen first stops the answer from building an expensive light tracer for something that a projected texture would sell. The explanation of camera-side fireflies helps teams stop trying to brute-force it.',
    watchOut:
      'Accurate focused light is expensive and noisy. Most games fake it, and players rarely notice.',
    related: ['path-tracing', 'importance-sampling', 'emissive-surfaces'],
    tags: ['rendering', 'water', 'refraction', 'light transport', 'vfx'],
  },

  {
    id: 'physically-based-sun-and-sky',
    name: 'Physically Based Sun and Sky',
    aka: ['physical sky model', 'atmospheric scattering', 'sun intensity in lux', 'time of day lighting', 'sky atmosphere'],
    origin:
      'Atmospheric scattering research, including the Preetham (1999), Bruneton (2008), Hosek-Wilkie (2012) and Hillaire (2020) sky models',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Derive sun and sky colour and brightness from an atmospheric scattering model with real light levels, so time of day, exposure and every other light stay consistent.',
    useWhen: [
      'the sunset is the wrong colour and the sky does not match the sunlight',
      'the scene is far too bright or dark when the time of day changes',
      'interior lights vanish in daylight and blind you at night',
      'the horizon looks like a flat gradient',
      'aerial distance haze does not match the sky colour',
    ],
    prompt:
      'Set up a physically based sun and sky for this game. Choose a sky model and say what it supports: sun near and below the horizon, aerial perspective, multiple scattering, and planet curvature for flight. Use real light levels as the reference, with direct midday sun on the order of 100,000 lux and moonlight a fraction of a lux, and say how sun colour and intensity come from the same scattering as the sky so they stay matched. Explain how the sky feeds the ambient lighting and environment probes and how often they update during a time-of-day cycle. Then handle the range: exposure must cover daylight to night, so define the exposure curve over the day and what artists can bias. List where the physical answer should be overridden for art direction, such as a brighter night.',
    why:
      'Anchoring light levels in real lux values and deriving sun colour from the same model as the sky prevents the mismatched sunset. Requiring an exposure curve over the day stops physical units from producing black nights.',
    watchOut:
      'Physically correct nights are nearly black. Most games deliberately lift night lighting, so plan that override from the start.',
    related: ['hdr-rendering', 'image-based-lighting', 'photometric-light-profiles', 'cascaded-shadow-maps'],
    tags: ['rendering', 'sky', 'atmosphere', 'time of day', 'exposure'],
  },

  {
    id: 'shadow-maps',
    name: 'Shadow Maps',
    aka: ['shadow mapping', 'depth map shadows', 'shadow resolution', 'shadow atlas'],
    origin: 'Lance Williams, 1978',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Render the scene\'s depth from the light\'s point of view and compare against it when shading, so any point farther than the stored depth is in shadow.',
    useWhen: [
      'shadows look jagged and blocky up close',
      'shadows shimmer and crawl when the camera moves',
      'adding shadow-casting lights makes the frame rate fall off a cliff',
      'thin objects lose their shadows entirely',
    ],
    prompt:
      'Review the shadow setup in this renderer. For each shadow-casting light, give the resolution, the volume it covers, and the resulting texels per metre at typical viewing distance, since that number explains blockiness better than resolution alone. Say how the shadow maps are packed into an atlas and how resolution is assigned per light by screen size or importance. Count shadow draw calls and triangles per light and identify what can be cached for static geometry. Check for shimmering on camera movement and fix it by snapping the shadow projection to texel increments. Then list the artefacts we should expect and the fix for each: acne, peter-panning, aliasing, and missing thin objects. Set a total shadow budget in milliseconds and say which lights lose shadows first when it is exceeded.',
    why:
      'Texels per metre turns a vague "shadows look blocky" into a number you can tune against. Texel snapping is the specific fix for shimmering that most people do not know to ask for.',
    watchOut:
      'Point lights need six faces or a dual-paraboloid map, so they cost several times what a spot light does. Limit them.',
    related: ['cascaded-shadow-maps', 'shadow-bias', 'soft-shadows-pcf-pcss', 'virtual-shadow-maps', 'clustered-lighting'],
    tags: ['rendering', 'shadows', 'shadow maps', 'performance', 'artefacts'],
  },

  {
    id: 'cascaded-shadow-maps',
    name: 'Cascaded Shadow Maps',
    aka: ['CSM', 'parallel-split shadow maps', 'PSSM', 'sun shadow cascades'],
    origin: 'Real-time rendering practice for directional lights, including parallel-split shadow maps (Zhang et al., 2006)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Split the view distance into several ranges and give each its own shadow map for the sun, so nearby shadows get high resolution and far shadows still exist.',
    useWhen: [
      'sun shadows are sharp at my feet and a blurry mess ten metres away',
      'there is a visible line on the ground where shadow quality changes',
      'distant mountains and buildings have no shadows at all',
      'sun shadows shimmer as the camera turns',
      'shadow rendering is the most expensive part of the frame outdoors',
    ],
    prompt:
      'Tune the sun shadow cascades in this game. Give the number of cascades, the split distances and the split scheme, such as a blend between logarithmic and linear, and the texels per metre in each cascade. Fit each cascade tightly to the visible range and stabilise it: use a bounding sphere so size does not change with rotation, and snap to texel increments so shadows do not shimmer. Blend between cascades over a short band to hide the seam. Say which cascades update every frame and which can update less often, and what is cached. Cull casters per cascade, including casters outside the view that throw shadows into it. Beyond the last cascade, say what takes over, such as a distance shadow or baked shadows, so far objects are not unshadowed.',
    why:
      'Stabilisation and the blend band address the shimmer and the visible seam, which are the complaints players actually notice. Asking what happens beyond the last cascade avoids unshadowed landscapes.',
    watchOut:
      'More cascades means more draw calls. Updating far cascades on alternate frames saves time but can lag behind fast camera movement.',
    related: ['shadow-maps', 'virtual-shadow-maps', 'shadow-bias', 'physically-based-sun-and-sky'],
    tags: ['rendering', 'shadows', 'directional light', 'open world', 'performance'],
  },

  {
    id: 'virtual-shadow-maps',
    name: 'Virtual Shadow Maps',
    aka: ['VSM', 'sparse shadow maps', 'virtual texturing for shadows', 'adaptive shadow maps'],
    origin: 'Real-time rendering practice building on adaptive shadow maps; popularised by Unreal Engine 5',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Treat the shadow map as a huge virtual texture split into pages, and render and cache only the pages that visible pixels need, at the resolution they need.',
    useWhen: [
      'we need sharp shadows on small details all the way into the distance',
      'shadow cost spikes whenever something moves',
      'shadows on foliage are slow and look noisy',
      'the shadow page pool keeps running out',
    ],
    prompt:
      'Review this virtual shadow map setup. Explain how pages are marked as needed from the depth buffer, how resolution per page is chosen from screen-space size, and how pages are cached between frames. Then focus on cache invalidation, since that drives cost: list what invalidates pages, such as moving objects, animated foliage, world position offset in materials, and the light itself moving, and give a strategy to keep moving things from invalidating static pages, such as separating static and dynamic layers. Set the physical page pool size and say what happens when it overflows. Add debug views for cached versus rendered pages and invalidation per object. Compare against cascades for our hardware and content.',
    why:
      'Cost in these systems is mostly about what invalidates the cache, so putting invalidation at the centre finds the asset that is redrawing half the map each frame. The overflow question covers the failure that shows up as missing shadows.',
    watchOut:
      'Animated vertex offsets on foliage invalidate pages every frame. One badly set up material can erase the caching benefit.',
    related: ['cascaded-shadow-maps', 'shadow-maps', 'cache-invalidation-strategy'],
    tags: ['rendering', 'shadows', 'virtual texturing', 'caching', 'performance'],
  },

  {
    id: 'ray-traced-shadows',
    name: 'Ray-Traced Shadows',
    aka: ['RT shadows', 'raytraced shadows', 'shadow rays', 'stochastic soft shadows'],
    origin: 'Ray tracing practice; made practical in real time by GPU ray tracing hardware',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Determine shadowing by tracing a ray from the shaded point toward the light, giving exact contact and physically correct softening with distance, at the cost of rays and denoising.',
    useWhen: [
      'shadow maps never look sharp enough where objects touch',
      'soft shadows from big lights look uniformly blurry instead of sharpening near contact',
      'ray traced shadows look noisy or smear when things move',
      'foliage shadows are much more expensive with ray tracing on',
    ],
    prompt:
      'Plan ray traced shadows for this renderer. Say which lights get them, how many rays per pixel, and at what resolution. For soft shadows, sample points over the light\'s area and say how the penumbra is denoised, ideally with a filter that knows the expected penumbra size so contact stays sharp. List the costs: alpha-tested foliage needing any-hit shaders, many lights, and acceleration structure mismatches with the raster scene. Give the bias and offset needed to avoid self-shadowing from triangle precision. Say how it falls back to shadow maps for low-end hardware or distant geometry, and how the two are blended without a visible change. Test with a thin pole on the ground under a large light.',
    why:
      'A denoiser that knows the penumbra size keeps contact sharp, which is the reason to use ray tracing at all. The fallback blend is where hybrid setups often show a visible seam.',
    watchOut:
      'Denoising soft shadows from many lights at once is hard. Ray tracing only the main lights is usually the better budget.',
    related: ['hardware-ray-tracing', 'shadow-maps', 'soft-shadows-pcf-pcss', 'area-lights'],
    tags: ['rendering', 'shadows', 'ray tracing', 'denoising', 'soft shadows'],
  },

  {
    id: 'soft-shadows-pcf-pcss',
    name: 'Soft Shadow Filtering',
    aka: ['PCF', 'PCSS', 'percentage-closer filtering', 'percentage-closer soft shadows', 'contact-hardening shadows'],
    origin:
      'Percentage-closer filtering from Reeves, Salesin and Cook (1987); percentage-closer soft shadows from Randima Fernando, NVIDIA, 2005',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Average several shadow-map comparisons around each pixel to soften edges, and with PCSS estimate the blocker distance first so shadows are sharp at contact and softer farther away.',
    useWhen: [
      'shadow edges have stair steps',
      'every shadow has the same blur whether the object touches the ground or not',
      'soft shadows have banding or visible noise patterns',
      'the soft shadow option costs far more than expected',
    ],
    prompt:
      'Improve the shadow filtering in this renderer. For basic filtering, say the kernel size and sample pattern, whether hardware comparison filtering is used, and whether a rotated or interleaved pattern plus temporal accumulation replaces a larger kernel. For variable softness, describe the blocker search: the search region, how many samples, and how average blocker depth gives penumbra size from light size. List the artefacts: banding from too few samples, light bleeding through overlapping blockers, and overlapping penumbras that look wrong because only one blocker depth is used. Give the cost per pixel and say where the search can be skipped, such as fully lit or fully shadowed areas. Tie the light size used for softening to the actual light so highlights and shadows agree.',
    why:
      'Calling out the blocker search region and its sample count addresses where the cost and the visible artefacts come from. Matching softening to the real light size keeps shadows consistent with highlights.',
    watchOut:
      'Contact hardening needs enough shadow-map resolution near contact. On low-resolution cascades it just becomes blur.',
    related: ['shadow-maps', 'ray-traced-shadows', 'area-lights', 'contact-shadows'],
    tags: ['rendering', 'shadows', 'filtering', 'soft shadows', 'pcss'],
  },

  {
    id: 'contact-shadows',
    name: 'Contact Shadows',
    aka: ['screen-space shadows', 'micro shadows', 'screen space contact shadows'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'March a short ray through the depth buffer toward the light to catch small shadows that the shadow map is too coarse to resolve, such as where feet meet the floor.',
    useWhen: [
      'characters look like they are floating above the ground',
      'small objects on tables cast no visible shadow',
      'wrinkles and facial details have no self-shadowing from the main light',
      'shadows have a gap right where the object touches the surface',
    ],
    prompt:
      'Add short-range screen-space shadows to fill in what our shadow maps miss. Set the ray length in world units, number of steps, and the thickness assumed for depth buffer surfaces, and explain how each affects artefacts: too long and shadows appear from things off screen or behind, too thin and objects fail to occlude. Say which lights use it, usually the main directional light and key character lights. Fade it with distance and near screen edges. List failure cases: anything off screen or hidden casts nothing, and thin geometry seen edge-on. Show how it combines with the main shadow so it does not double darken. Test on a character standing on flat ground and a cup on a table.',
    why:
      'Ray length and thickness are the two parameters behind nearly every artefact in this effect, so asking for both with world units gives settings that transfer between scenes. The test cases target the floating look it exists to fix.',
    watchOut:
      'It only knows about what is on screen, so shadows can appear and disappear as the camera moves. Keep it short range.',
    related: ['shadow-maps', 'shadow-bias', 'ambient-occlusion', 'capsule-shadows'],
    tags: ['rendering', 'shadows', 'screen space', 'grounding', 'detail'],
  },

  {
    id: 'shadow-bias',
    name: 'Shadow Bias',
    aka: ['shadow acne', 'peter-panning', 'normal offset', 'slope-scaled depth bias', 'self-shadowing artefacts'],
    origin: 'Real-time rendering practice; peter-panning is named after the character whose shadow came loose',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'Offset the depth comparison so surfaces do not shadow themselves, while keeping the offset small enough that shadows do not detach from the objects casting them.',
    useWhen: [
      'surfaces are covered in stripy or moire shadow patterns',
      'shadows start a little distance away from the base of objects',
      'objects look like they are floating because their shadow is detached',
      'fixing one shadow artefact causes the opposite one',
      'shadows on slopes and curved surfaces look dirty',
    ],
    prompt:
      'Fix the shadow self-shadowing and detachment in this renderer. Explain the cause: a shadow map texel covers an area of the surface, so parts of it test as behind themselves, especially at grazing angles to the light. Replace a single constant bias with a combination scaled to the shadow texel size in world units: slope-scaled depth bias when rendering the shadow, and a normal offset that moves the lookup position along the surface normal. Give starting values relative to texel size so they work across cascades and resolutions. Then check the opposite failure, detached shadows, especially on thin objects and at contact points, and say whether contact shadows should cover the remaining gap. Give a test scene with a sphere, a thin wall and a slope at grazing light angles.',
    why:
      'Expressing bias relative to texel size is the instruction that makes one setting work across all cascades instead of retuning each. The test scene covers both failures at once so a fix for one does not hide the other.',
    watchOut:
      'Normal offset can move the lookup through thin geometry. Two-sided or very thin casters may need their own handling.',
    related: ['shadow-maps', 'cascaded-shadow-maps', 'contact-shadows'],
    tags: ['rendering', 'shadows', 'artefacts', 'precision', 'debugging'],
  },

  {
    id: 'ambient-occlusion',
    name: 'Ambient Occlusion',
    aka: ['SSAO', 'GTAO', 'RTAO', 'HBAO', 'screen-space ambient occlusion', 'ground truth ambient occlusion'],
    origin:
      'Offline rendering practice; screen-space AO introduced in games by Crytek (2007), ground truth AO from Jimenez et al. (2016)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Darken ambient and indirect light in creases, corners and contact areas according to how much of the surrounding hemisphere is blocked by nearby geometry.',
    useWhen: [
      'objects look pasted on with no darkening where they meet the floor',
      'there are dark halos around characters against the background',
      'corners and crevices look flat and evenly lit',
      'the darkening effect looks dirty or applies to direct sunlight too',
      'the dark shading flickers or crawls on foliage',
    ],
    prompt:
      'Review the ambient occlusion in this renderer and choose the right method. Compare screen-space methods such as horizon-based or ground truth AO against ray traced AO for our hardware: radius in world units, rays or slices per pixel, resolution, and the denoise and temporal pass. Then check how it is applied, which is where most AO looks wrong: it should reduce only ambient and indirect lighting, not direct light from the sun or lamps, and it should not double up with occlusion already in the GI, the probes or baked textures. List artefacts and causes: halos at depth discontinuities, over-darkening from a radius too large, noise on foliage, and occlusion vanishing at screen edges. Give one debug view of AO alone and one of the final lighting with and without it.',
    why:
      'Asking where it is applied catches the common mistake of darkening direct light and stacking occlusion from several sources. A world-space radius makes settings hold across scenes.',
    watchOut:
      'Strong AO makes everything look dirty. It is a correction for missing occlusion in the ambient term, not a style filter.',
    related: ['specular-occlusion', 'bent-normals', 'contact-shadows', 'screen-space-gi', 'ddgi'],
    tags: ['rendering', 'ambient occlusion', 'screen space', 'ray tracing', 'lighting'],
  },

  {
    id: 'specular-occlusion',
    name: 'Specular Occlusion',
    aka: ['reflection occlusion', 'occluding reflections', 'glossy occlusion'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['diagnose'],
    oneLiner:
      'Reduce reflected environment light in places where nearby geometry would block the reflection, so crevices and interiors do not shine with sky reflections they could not see.',
    useWhen: [
      'objects inside a building have bright sky reflections',
      'the inside of a mouth or a crevice glows at grazing angles',
      'shiny objects in dark corners look lit from nowhere',
      'ambient occlusion fixed the diffuse but reflections still look wrong',
    ],
    prompt:
      'Add occlusion for reflections in this renderer. Explain why diffuse AO is not enough: reflections come from a narrow cone along the reflection direction, so occlusion depends on view angle and roughness. Choose an approach and state its inputs: an approximation from AO and roughness, a cone-cone intersection using bent normals, horizon information baked into normal maps, or ray traced or screen-space reflections where available. Say how it combines with reflection probes and environment lighting so reflections fade to something plausible rather than black. Test on a polished object inside a room and on the inside of a character\'s mouth, where the problem is most visible at grazing angles.',
    why:
      'Separating reflection occlusion from diffuse AO and making it depend on roughness and view angle addresses glowing crevices directly. The test cases point at where players notice the error.',
    watchOut:
      'Over-occluding reflections makes metals look dull and dark. Check against a reference before cranking it up.',
    related: ['ambient-occlusion', 'bent-normals', 'image-based-lighting', 'physically-based-rendering'],
    tags: ['rendering', 'reflections', 'occlusion', 'specular', 'artefacts'],
  },

  {
    id: 'bent-normals',
    name: 'Bent Normals',
    aka: ['bent normal maps', 'average unoccluded direction', 'directional occlusion'],
    origin: 'Offline and real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Store, per pixel, the average direction in which the surface can see out, and use it instead of the normal for ambient and indirect lookups so light comes from where it can actually arrive.',
    useWhen: [
      'crevices pick up light from directions that are blocked',
      'baked occlusion darkens the surface but the light direction still looks wrong',
      'folds in cloth and rock get sky light from inside the fold',
      'we want better reflection occlusion without ray tracing',
    ],
    prompt:
      'Add bent normals to this material and lighting pipeline. Say how they are produced: baked into a texture alongside AO, or computed at runtime by screen-space or ray traced occlusion, and how the baker\'s ray count and distance should match the AO bake. Say which lookups use them: diffuse irradiance from probes or spherical harmonics, and as input to reflection occlusion as a visibility cone. Keep the regular normal for direct lighting. Check the texture format and compression, since bent normals are often stored like normal maps and suffer the same artefacts. Show a before and after on a detailed rock or cloth asset under a single coloured sky so the difference in light direction is visible.',
    why:
      'Saying which lookups use bent normals and which keep the regular normal avoids applying them to direct light, which looks wrong. Linking them to reflection occlusion gets two uses from one bake.',
    watchOut:
      'The gain is subtle under flat ambient light. It is most worth it on detailed assets lit by strongly directional ambient, like a bright sky.',
    related: ['ambient-occlusion', 'specular-occlusion', 'light-probes'],
    tags: ['rendering', 'occlusion', 'normals', 'baking', 'materials'],
  },

  {
    id: 'capsule-shadows',
    name: 'Capsule Shadows',
    aka: ['character capsule occlusion', 'indirect character shadows', 'capsule ambient occlusion', 'blob shadows'],
    origin: 'Real-time character lighting practice; available in engines such as Unreal Engine',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Approximate a character with a few capsules attached to its skeleton and use them to cast cheap soft shadows and occlusion, especially from indirect light where real shadows do not exist.',
    useWhen: [
      'characters look like they are floating in baked or shaded areas',
      'there is no darkening under a character standing in an overcast scene',
      'our characters have no shadow from bounce or sky light',
      'real-time shadows for every crowd character are too expensive',
    ],
    prompt:
      'Add skeleton-driven capsule shadows to the characters in this game. Define the capsule set per character type, usually one per major bone segment, and say how artists fit them. Say which light they occlude: indirect and sky light, where they ground characters in shaded areas, and optionally the main light as a cheap soft shadow for distant or crowd characters. Explain how softness comes from the indirect light direction and spread, for example from probe data. Give the cost per capsule per pixel and a cap on capsules affecting each pixel. Check failure cases: hands and props outside the capsule set, prone or unusual poses, and double darkening with ambient occlusion or contact shadows. Test on a character standing in full shade.',
    why:
      'Targeting indirect light is the point, because that is where characters lose grounding and no other shadow exists. Asking about props and unusual poses catches what a capsule approximation misses.',
    watchOut:
      'Capsules are rough shapes, so the shadow will not match a cape or a large weapon. Keep it soft and subtle.',
    related: ['contact-shadows', 'ambient-occlusion', 'light-probes'],
    tags: ['rendering', 'shadows', 'characters', 'indirect lighting', 'performance'],
  },
]
