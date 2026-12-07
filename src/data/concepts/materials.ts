import type { Concept } from '../types'

export const materials: Concept[] = [
  {
    id: 'brdf',
    name: 'BRDF',
    aka: ['bidirectional reflectance distribution function', 'shading model', 'reflectance model', 'physically based shading'],
    origin: 'Radiometry; defined by Fred Nicodemus in 1965 and adopted by computer graphics as the basis of physically based shading',
    domains: ['games', 'engineering'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'A function that says how much light arriving from one direction leaves a surface towards another, which is what a shading model is really computing for every pixel.',
    useWhen: [
      'our materials look right under one light and wrong under every other',
      'surfaces glow brighter than the light hitting them',
      'the shader is a pile of tweaks nobody can explain any more',
      'artists keep asking which shading model the engine actually uses',
      'two engines render the same textures completely differently',
    ],
    prompt:
      'Explain and audit the reflectance model in this shader. Split it into its parts: the diffuse term, the specular term with its normal distribution, geometry or shadowing term and Fresnel term, and how they are combined. For each part, name the model it uses and what physical behaviour it stands for. Then check the three properties a physically based model should keep: energy conservation, so a surface never reflects more light than it receives at any roughness; reciprocity, so swapping light and view directions gives the same answer; and positivity. Point out any term that breaks them, such as diffuse and specular added at full strength with no trade-off, or a hand-tuned multiplier. Finally test it with a white furnace test: a uniformly lit, fully white environment, where a correct material should not become brighter than the environment, and say what the result tells us.',
    why:
      'Breaking the model into named terms turns "the shader looks off" into a question about one term. The white furnace test is a cheap check most people have not heard of, and it catches energy gain and loss that eyeballing under a single light hides.',
    watchOut:
      'Physically plausible is not the same as correct for the art style. Stylised games can break energy conservation on purpose; the point is to break it knowingly.',
    related: ['ggx-microfacet-model', 'fresnel-effect', 'metalness-workflow', 'first-principles'],
    tags: ['rendering', 'shading', 'pbr', 'materials', 'graphics'],
  },

  {
    id: 'ggx-microfacet-model',
    name: 'GGX Microfacet Model',
    aka: ['GGX', 'Trowbridge-Reitz distribution', 'microfacet model', 'Cook-Torrance specular', 'specular highlight model'],
    origin: 'Walter, Marschner, Li and Torrance, "Microfacet Models for Refraction through Rough Surfaces" (2007); the same distribution was described by Trowbridge and Reitz in 1975',
    domains: ['games', 'engineering'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'Treat a surface as many tiny mirrors whose orientations follow a long-tailed distribution, giving specular highlights a bright core with a soft glow around them, as real materials have.',
    useWhen: [
      'highlights look like a hard plastic dot with no falloff',
      'rough metal looks like matte paint instead of metal',
      'the specular falloff looks wrong compared to photo reference',
      'changing roughness makes the highlight jump rather than spread smoothly',
      'our old Blinn-Phong highlights look dated next to other games',
    ],
    prompt:
      'Review the specular term in this shader against the microfacet model with a GGX normal distribution. Check each piece: the distribution term, a height-correlated Smith visibility term that matches it, the Fresnel term, and the normalisation that keeps the highlight\'s energy constant as it spreads. Check how artist roughness is mapped to the distribution\'s alpha: the common convention squares perceptual roughness, and mixing conventions between the shader and the texture tool is a frequent cause of materials looking glossier or rougher than authored. Flag numerical problems near roughness zero, where the highlight becomes a tiny, very bright spike that aliases and flickers, and suggest a minimum roughness clamp or specular anti-aliasing that widens roughness based on how fast the normal changes across a pixel. Finish with what the model does not cover: energy lost at high roughness, layered materials and cloth.',
    why:
      'The roughness remapping and the visibility term that has to match the distribution are the details that usually differ between an engine and a texturing tool. Asking about specular aliasing at low roughness catches the flicker that shows up in motion, not in screenshots.',
    watchOut:
      'GGX is a good default, not the only right answer. Cloth, hair and some stylised looks need other lobes.',
    related: ['brdf', 'multi-scatter-energy-compensation', 'fresnel-effect', 'anisotropy'],
    tags: ['rendering', 'shading', 'pbr', 'specular', 'graphics'],
  },

  {
    id: 'multi-scatter-energy-compensation',
    name: 'Multi-Scatter Energy Compensation',
    aka: ['multiple scattering', 'energy compensation', 'energy conservation at high roughness', 'Kulla-Conty'],
    origin: 'Physically based rendering research; widely cited from Kulla and Conty\'s 2017 Sony Pictures Imageworks course notes',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Add back the light a single-bounce microfacet model loses at high roughness, where light bounces between microfacets before escaping, so rough materials stop looking darker than they should.',
    useWhen: [
      'rough gold and copper look dull and darker than the reference',
      'materials lose brightness as roughness goes up',
      'the white furnace test shows rough surfaces going grey',
      'rough metals look desaturated compared to the texturing tool',
    ],
    prompt:
      'Check whether this specular model loses energy at high roughness and fix it with multi-scatter compensation. First demonstrate the loss: render a sphere row from smooth to fully rough in a uniform white environment and report how much darker the roughest one is. Then add a compensation term using a precomputed directional albedo lookup, ideally the same lookup table already used for split-sum environment lighting, so the cost is close to free. Scale the added energy by the specular colour so metals regain saturation, since in real metals the extra bounces make colour stronger, not just brighter. Apply it to both direct lights and environment lighting so they stay consistent. Show the before and after on rough gold and rough white plastic, and confirm the smoothest materials are unchanged.',
    why:
      'Reusing the existing lookup table makes the fix cheap enough to ship, and the colour-scaled term is what most quick fixes miss. Asking that smooth materials stay unchanged keeps the fix from becoming a general brightness boost.',
    watchOut:
      'If artists have already compensated by painting brighter albedo, turning this on will make their materials too bright. Retune content at the same time.',
    related: ['ggx-microfacet-model', 'brdf', 'metalness-workflow'],
    tags: ['rendering', 'pbr', 'specular', 'energy conservation', 'graphics'],
  },

  {
    id: 'clear-coat',
    name: 'Clear Coat',
    aka: ['clearcoat layer', 'car paint shader', 'lacquer layer', 'varnish layer'],
    origin: 'Physically based shading; a separate clearcoat lobe appears in Burley\'s Disney principled BRDF (2012)',
    domains: ['games', 'engineering'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Model a thin transparent layer on top of a base material, such as lacquer on car paint, with its own sharp specular highlight over the base\'s rougher one.',
    useWhen: [
      'the car paint looks like plastic instead of a polished finish',
      'varnished wood has only one highlight when the reference shows two',
      'we need a glossy shell over a rough or metallic base',
      'carbon fibre does not look like it is under resin',
    ],
    prompt:
      'Add a coating layer to this material model for surfaces like car paint, varnished wood and carbon fibre. Give the coat its own parameters: strength, its own roughness, and optionally its own normal so the coat can be smooth over a bumpy base or rippled over a smooth one. Evaluate a second specular lobe for the coat with a fixed index of refraction around 1.5. Then reduce the light reaching the base by what the coat reflected, using the coat\'s Fresnel, so the material does not gain energy where both layers are bright at grazing angles. Decide whether the coat should tint or darken the base. Finally state the cost: a second specular evaluation for every light and for environment lighting, so suggest a material flag that only pays for it where it is used.',
    why:
      'The separate coat normal is the parameter people forget, and it is what sells orange-peel paint or resin over weave. Darkening the base by the coat\'s Fresnel is the step that keeps a layered material physically plausible.',
    watchOut:
      'A coat on everything makes a scene look wet and plastic. Keep it for materials that actually have a finish.',
    related: ['material-layering', 'fresnel-effect', 'ggx-microfacet-model'],
    tags: ['rendering', 'pbr', 'materials', 'layered materials', 'shading'],
  },

  {
    id: 'sheen',
    name: 'Sheen',
    aka: ['cloth shading', 'fabric shader', 'velvet shading', 'fuzz lobe', 'Charlie sheen'],
    origin: 'Physically based shading; a sheen lobe for cloth appears in Burley\'s Disney principled BRDF (2012)',
    domains: ['games', 'engineering'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Add a soft rim of reflection at grazing angles to model the tiny fibres on cloth, which scatter light at the edges of a surface instead of forming a highlight in the middle.',
    useWhen: [
      'fabric looks like painted plastic or rubber',
      'velvet does not get that soft bright edge it has in real life',
      'clothing reads as the same material as the skin next to it',
      'the costume looks flat even with a detailed normal map',
    ],
    prompt:
      'Improve how this shader renders cloth. Add a separate fibre lobe that brightens surfaces at grazing angles, with its own colour and roughness, rather than reusing the standard specular lobe, which models a smooth surface and gives cloth a plastic highlight. Recommend a specific cloth distribution and visibility term and say what each controls. Explain how to keep energy plausible when this lobe sits on top of the base, and whether the base specular should be reduced for fabrics. Then cover the content side: which fabrics need it, such as velvet, felt and wool, and which do not, such as tight synthetic weaves, and the reference photos to compare against, which should include a backlit or rim-lit shot because that is where the effect shows. Note the cost and suggest a cloth material variant rather than a branch in the general shader.',
    why:
      'Saying that cloth needs its own lobe, not a retuned specular, avoids the most common mistake. Asking for rim-lit reference points the comparison at the angle where the difference is visible.',
    watchOut:
      'Sheen alone does not make cloth read. Weave detail, fuzz on silhouettes and how the fabric moves matter as much.',
    related: ['brdf', 'material-layering', 'detail-maps'],
    tags: ['rendering', 'cloth', 'materials', 'shading', 'pbr'],
  },

  {
    id: 'anisotropy',
    name: 'Anisotropy',
    aka: ['anisotropic specular', 'anisotropic reflection', 'brushed metal shader', 'hair highlight', 'flow map specular'],
    origin: 'Physically based shading; anisotropic microfacet distributions stretch the highlight along a tangent direction',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Let roughness differ along two directions on a surface, so highlights stretch into streaks the way they do on brushed metal, hair and some fabrics.',
    useWhen: [
      'brushed steel looks like plain rough steel',
      'the highlight on the pan should streak in circles and it is just a blob',
      'hair highlights look round instead of running across the strands',
      'the stretched highlight swims or breaks at UV seams',
    ],
    prompt:
      'Add direction-dependent roughness to this material model for brushed metal, hair and similar surfaces. Use a strength parameter that splits roughness into two values along the tangent and bitangent, and say how strength maps to those two values. Decide where the direction comes from: the mesh tangent, or a direction map so circular brushing on a pan can be authored. For direction maps, require that they be filtered and stored so that mip-mapping does not average opposite directions into nothing, and flag that tangent frames must match the baking tool or the streaks will rotate at UV seams. Handle environment lighting as well as direct lights, for example by bending the reflection vector, since a direct-light-only version looks wrong as soon as the light moves away. Give a cheaper fallback for low-end hardware.',
    why:
      'The mip-mapping warning on direction maps and the tangent frame mismatch at seams are the two practical failures that show up after the shader math works. Asking for environment lighting too avoids a version that only looks right under a single point light.',
    watchOut:
      'Hair usually needs a dedicated hair model with shifted highlights; generic anisotropic GGX gets you partway.',
    related: ['ggx-microfacet-model', 'normal-mapping', 'reflection-probes'],
    tags: ['rendering', 'specular', 'materials', 'shading', 'pbr'],
  },

  {
    id: 'subsurface-scattering',
    name: 'Subsurface Scattering',
    aka: ['SSS', 'skin shading', 'translucent skin', 'wax shading', 'diffusion profile'],
    origin: 'Rendering research on light transport inside translucent materials; real-time versions became common in games in the 2010s',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Simulate light entering a surface, scattering inside it and leaving somewhere else, which gives skin, wax, marble and leaves their soft, warm look.',
    useWhen: [
      'the characters\' skin looks like plastic or rubber',
      'faces look harsh and dead under direct light',
      'ears and fingers do not glow red when backlit',
      'candles and marble look like painted stone',
      'the shadow edge on the face is too sharp and grey',
    ],
    prompt:
      'Design how this renderer handles light that scatters beneath a surface, for skin first and then wax, marble, jade and foliage. Compare the options for our platform and budget: screen-space diffusion blur, pre-integrated lookup tables, and texture-space diffusion, with the cost and failure modes of each. Specify a per-material scatter colour and scatter distance in real-world units, so the effect looks the same regardless of model scale, and note that red light should travel further than blue in skin, which is what makes shadow edges warm. Separately handle light passing through thin parts, such as ears, nostrils and leaves, with a thickness map. List the artefacts to test for: blur bleeding across depth edges onto the background, the effect changing with screen resolution or distance, and loss of fine pore detail if the specular is blurred along with the diffuse.',
    why:
      'Scatter distance in world units and the warning not to blur specular are the details that separate convincing skin from waxy skin. Splitting through-transmission on thin parts from surface diffusion matches how most real-time implementations need to treat them.',
    watchOut:
      'Too much scattering makes characters look like wax figures. Calibrate against reference photos under the same lighting.',
    related: ['translucency-and-transmission', 'brdf', 'photogrammetry-materials'],
    tags: ['rendering', 'skin', 'characters', 'materials', 'shading'],
  },

  {
    id: 'translucency-and-transmission',
    name: 'Translucency and Transmission',
    aka: ['transmission', 'refraction shader', 'glass shading', 'thin translucency', 'foliage translucency'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Let light pass through a surface, either bending through a solid like glass or water or diffusing through a thin sheet like a leaf, paper or curtain.',
    useWhen: [
      'glass looks like a grey transparent sheet with no refraction',
      'leaves do not light up when the sun is behind them',
      'the curtain looks solid even with the window light behind it',
      'transparent objects sort wrongly and pop in front of each other',
      'the water surface looks like tinted plastic',
    ],
    prompt:
      'Decide how each transparent or translucent material in this game should transmit light, then specify the shading. Sort materials into three groups: thick refractive solids like glass, water and gems; thin translucent sheets like leaves, paper and cloth; and plain alpha-blended effects. For refractive materials, cover index of refraction, absorption by distance through the medium so thick glass tints more than thin glass, rough refraction, and Fresnel so edges reflect more and transmit less. For thin sheets, use a cheap back-lighting term with a thickness map instead of real refraction. Then deal with the rendering pipeline: transparency sorting, whether refraction samples a copy of the scene colour, what happens to objects behind the glass that are not in that copy, and how transparent surfaces interact with depth of field, fog and screen-space effects.',
    why:
      'Sorting materials into three groups first stops everything from being solved with one expensive refraction path. The pipeline questions at the end are where transparency usually breaks in production, not in the shading math.',
    watchOut:
      'Transparency is a common source of overdraw and sorting bugs. Keep it to the surfaces that need it.',
    related: ['subsurface-scattering', 'fresnel-effect', 'screen-space-reflections'],
    tags: ['rendering', 'transparency', 'glass', 'materials', 'shading'],
  },

  {
    id: 'thin-film-interference',
    name: 'Thin-Film Interference',
    aka: ['iridescence', 'soap bubble shader', 'oil slick shader', 'heat tint', 'rainbow sheen'],
    origin: 'Wave optics; adapted to real-time microfacet shading in graphics research during the 2010s',
    domains: ['games', 'engineering'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Model the colour shifts produced when light reflects off both sides of a very thin layer, as on soap bubbles, oil on water, beetle shells and heat-tinted metal.',
    useWhen: [
      'the oil puddle needs that rainbow swirl and a hue-shift texture looks fake',
      'bubbles look like clear spheres with no colour',
      'heat-tinted exhaust pipes need blue and gold bands',
      'the beetle shell colour should change as you rotate it',
    ],
    prompt:
      'Add a thin layer interference effect to this shader for soap bubbles, oil slicks, beetle shells and heat-tinted metal. Drive it with physical parameters, film thickness in nanometres and the film\'s index of refraction, instead of a hue ramp by viewing angle, because the physical version shifts colour correctly with both angle and thickness. Allow thickness to come from a texture or noise so bubbles and oil swirl. Explain how the result replaces or modulates the Fresnel term of the base specular, and how to do it affordably, for example with a precomputed lookup indexed by thickness and angle. Say which thickness range produces visible colours and what happens outside it. Show how artists control it without needing optics knowledge, such as a thickness range and a mask.',
    why:
      'Steering towards thickness and index of refraction rather than a view-angle hue ramp is what makes the colour move believably. Tying it to the Fresnel term keeps it inside the existing material model instead of becoming a bolted-on overlay.',
    watchOut:
      'It is a niche effect. A cheap hue ramp can be good enough for a background prop.',
    related: ['fresnel-effect', 'clear-coat', 'wetness-and-puddles'],
    tags: ['rendering', 'iridescence', 'materials', 'shading', 'optics'],
  },

  {
    id: 'fresnel-effect',
    name: 'Fresnel Effect',
    aka: ['Fresnel', 'Schlick approximation', 'F0', 'grazing angle reflection', 'rim reflection'],
    origin: 'Augustin-Jean Fresnel\'s optics equations; Christophe Schlick\'s approximation (1994) is the version most real-time shaders use',
    domains: ['games', 'engineering'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'Surfaces reflect more light the more steeply you look across them, so every material becomes close to a mirror at grazing angles.',
    useWhen: [
      'the floor does not get more reflective towards the horizon',
      'objects have glowing outlines that look like a bad rim light',
      'water looks equally reflective straight down and far away',
      'non-metals look too shiny face-on',
      'artists set reflectivity by eye per material and nothing matches',
    ],
    prompt:
      'Audit how this renderer handles the increase in reflection at grazing angles. Check that the specular reflectance at normal incidence, F0, comes from physical values: around 4 percent for most non-metals and taken from the base colour for metals, and that artists are not hand-painting it per material. Check the approximation used and that it is evaluated with the angle between the view and the half vector for direct lights, and the view and normal for environment lighting. Then look for the two classic failures. Bright halos on object edges, which usually mean grazing reflection is not being reduced by roughness or occlusion, so rough or occluded surfaces glow at their silhouettes. And grazing reflection that shows the wrong thing because the reflection source, such as a probe or screen-space trace, has no data there. Give specific fixes for each.',
    why:
      'Most people know surfaces get shinier at edges; fewer know that halos come from failing to dampen it with roughness and occlusion. Pinning F0 to physical values removes a parameter artists should not have to tune.',
    watchOut:
      'Some stylised art directions want a strong rim. That is a rim light, not Fresnel, and is better authored as its own term.',
    related: ['brdf', 'metalness-workflow', 'reflection-probes', 'clear-coat'],
    tags: ['rendering', 'pbr', 'reflections', 'specular', 'optics'],
  },

  {
    id: 'metalness-workflow',
    name: 'Metalness Workflow',
    aka: ['roughness/metalness workflow', 'metal/rough', 'PBR texturing workflow', 'specular/gloss workflow', 'principled BRDF'],
    origin: 'Brent Burley\'s Disney principled BRDF (2012), adopted widely by game engines from 2013 onwards',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Describe each surface with base colour, roughness and a metal mask instead of independent diffuse and specular colours, so materials stay physically plausible and look consistent across lighting.',
    useWhen: [
      'textures from the asset store look wrong in our engine',
      'materials look great in the texturing tool and washed out in game',
      'some props have shadows and highlights painted into the colour map',
      'metal looks like grey plastic',
      'artists cannot agree on what values to paint for rust or chrome',
    ],
    prompt:
      'Audit our materials and texture pipeline for the base colour, roughness and metal mask workflow. Check the content rules: metal mask values should be close to 0 or 1, with in-between values only for transitions such as rust or dirt edges; base colour must contain no baked lighting, shadow or highlight; non-metal base colours should avoid pure black and pure white; and metal base colours should come from measured reflectance values. Then check the import side, which is where most mismatches come from: base colour stored as sRGB, but roughness, metal, occlusion and normal maps imported as linear data, and channel packing matching what the shader reads. Check that the engine and the texturing tool agree on roughness remapping and normal map convention. Give a validation step that flags textures breaking these rules before they reach the build.',
    why:
      'The colour space rule for data textures is the one people miss: roughness imported as sRGB quietly shifts every material. An automated validation step turns the content rules into something enforced rather than a wiki page.',
    watchOut:
      'The metal mask cannot represent everything, such as layered or coated materials. Pair it with layering or extra lobes rather than abusing in-between metal values.',
    related: ['brdf', 'fresnel-effect', 'photogrammetry-materials', 'style-sheet'],
    tags: ['pbr', 'texturing', 'materials', 'pipeline', 'art direction'],
  },

  {
    id: 'normal-mapping',
    name: 'Normal Mapping',
    aka: ['normal maps', 'bump mapping', 'tangent-space normals', 'baked normals'],
    origin: 'Real-time rendering; grew out of James Blinn\'s bump mapping (1978)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Store surface direction per texel in a texture so a low-polygon mesh shades as if it had the detail of a high-polygon one.',
    useWhen: [
      'the baked detail looks inverted, like dents instead of bumps',
      'there are visible seams in the lighting along UV edges',
      'the model looks fine in the baking tool and faceted in the engine',
      'shading has strange smudges on smooth curved areas',
      'detail lighting gets weaker in the distance and surfaces look too shiny far away',
    ],
    prompt:
      'Debug and harden our normal map pipeline. Check the conventions first: green channel direction, since engines and tools differ and a flip makes bumps read as dents; the tangent basis, which must be the same in the baker and the engine, ideally a shared standard, or seams and smudges appear; and that normal maps are imported as linear data with a normal map compression format and their Z reconstructed correctly. Check smoothing groups and UV splits on the low-poly mesh, since hard edges need UV splits to bake cleanly. Then look at distance: mip-mapping averages normals, which shortens them and should make a surface rougher, so suggest folding that lost variance into roughness, for example with a roughness adjustment based on normal length or a precomputed variance map, so bumpy surfaces do not turn glossy and sparkly far away.',
    why:
      'The tangent basis mismatch and green channel flip explain most normal map bugs on their own. The distance fix, turning lost normal detail into roughness, is a step many pipelines skip, and it is the cause of shimmering, overly shiny distant surfaces.',
    watchOut:
      'Normal maps do not change silhouettes or self-occlusion. Large detail still needs geometry or parallax.',
    related: ['parallax-occlusion-mapping', 'detail-maps', 'displacement-mapping', 'metalness-workflow'],
    tags: ['texturing', 'normal maps', 'baking', 'rendering', 'pipeline'],
  },

  {
    id: 'parallax-occlusion-mapping',
    name: 'Parallax Occlusion Mapping',
    aka: ['POM', 'parallax mapping', 'relief mapping', 'steep parallax mapping', 'height map parallax'],
    origin: 'Real-time rendering, mid-2000s; a ray march through a height map in the pixel shader',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'March a ray through a height map in the pixel shader so flat surfaces appear to have depth that shifts and hides itself as the camera moves.',
    useWhen: [
      'the cobblestones look painted on when you walk past them',
      'bricks need depth but we cannot afford the geometry',
      'the depth effect on the wall breaks into stair-step layers at grazing angles',
      'the fake depth looks fine face-on but swims at the edges of the mesh',
    ],
    prompt:
      'Decide where height-map ray marching is worth it in this game and specify the implementation. Pick candidate surfaces where depth cues matter and silhouettes do not, such as floors, walls and paths seen from walking height. For the shader, specify step count that adapts to viewing angle, more steps at grazing angles and fewer face-on, a refinement step between the last two samples to remove stair-stepping, and fading the effect out with distance and at mip levels where it cannot be seen. Address the known limits: silhouettes stay flat, the effect stops at mesh edges and UV seams, and it fights with decals and other projected detail. Offer self-shadowing from the height map as an option and give its cost. Say how depth from this effect should feed into depth-based effects, or that it will not, and what that will look like.',
    why:
      'Adaptive step count and the refinement step are what make it usable at grazing angles. Listing where it should not be used, such as on surfaces with visible silhouettes, keeps it from being applied everywhere and blowing the pixel budget.',
    watchOut:
      'It is per-pixel cost on every covered pixel. Measure it on target hardware at full-screen coverage before approving it widely.',
    related: ['normal-mapping', 'displacement-mapping', 'decals', 'profiling-before-optimizing'],
    tags: ['rendering', 'height maps', 'texturing', 'shaders', 'performance'],
  },

  {
    id: 'displacement-mapping',
    name: 'Displacement Mapping',
    aka: ['displacement / tessellation', 'tessellation', 'hardware tessellation', 'vector displacement', 'height displacement'],
    origin: 'Offline rendering, brought to real time with GPU tessellation hardware in the Direct3D 11 generation',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Move actual vertices using a height or vector texture, usually after subdividing the mesh, so the surface detail changes the silhouette and the depth buffer, not just the shading.',
    useWhen: [
      'the rocks look flat at the silhouette even with good normal maps',
      'the ground needs real bumps that characters\' feet can sit in',
      'cracks open up between mesh pieces after displacing',
      'the subdivided terrain is killing performance at a distance',
    ],
    prompt:
      'Decide whether this content should use real displacement, and specify how. Compare the options for our engine and platform: hardware tessellation with displacement, pre-displaced dense meshes with level of detail, and parallax or normal-only approaches, with cost and quality for each. If we use runtime displacement, specify a tessellation factor based on screen-space edge length, not distance alone, so detail is spent where it is visible. Deal with cracks: shared edges must get the same tessellation factor and the same displacement on both sides, which means watching UV seams, hard edges and mesh boundaries. Say how collision, shadows and occlusion will relate to the displaced surface, since a character standing on undisplaced collision will float or sink. Give the budget in triangles and milliseconds.',
    why:
      'Screen-space edge length as the subdivision measure, and the crack rule at shared edges, are the two practical details. Asking about collision catches the gameplay consequence that a rendering-only view misses.',
    watchOut:
      'Hardware tessellation performance varies a lot across GPUs and is poor on some. Measure on every target before relying on it.',
    related: ['parallax-occlusion-mapping', 'normal-mapping', 'snow-and-dust-accumulation', 'performance-budget'],
    tags: ['rendering', 'geometry', 'tessellation', 'terrain', 'performance'],
  },

  {
    id: 'detail-maps',
    name: 'Detail Maps',
    aka: ['detail textures', 'detail normals', 'micro detail', 'secondary tiling textures'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Blend a small, tightly tiled texture over a material\'s main textures so surfaces keep fine detail up close without needing a huge unique texture.',
    useWhen: [
      'the wall looks blurry when the camera gets close',
      'surfaces fall apart into mush in close-up shots',
      'the hero texture would need to be enormous to look sharp up close',
      'combining two normal maps flattens the detail',
    ],
    prompt:
      'Add a second, tightly tiling layer of detail to these materials for close-up sharpness. Specify what the detail layer contains, usually a normal map and sometimes roughness or albedo variation, and how it is blended. For normals, use a blend designed for combining normal maps, such as reoriented normal mapping, rather than adding or averaging, which flattens both. For albedo, use an overlay-style blend centred on mid-grey so the detail varies colour without shifting the average. Fade the detail out with distance before it turns into noise and shimmer. Let artists mask where detail applies and pick from a small shared library, so dozens of materials reuse a handful of detail textures. Check the scale relationship between the detail and the base so the detail does not look like a different material laid on top.',
    why:
      'Naming a proper normal blend instead of averaging is the instruction that matters most; averaging is the default and visibly flattens the result. A shared detail library keeps memory and art consistency under control.',
    watchOut:
      'Detail at the wrong scale looks like a pattern printed on top. Match its scale to the real material.',
    related: ['normal-mapping', 'texel-density', 'texture-bombing', 'material-layering'],
    tags: ['texturing', 'materials', 'detail', 'normal maps', 'memory'],
  },

  {
    id: 'triplanar-mapping',
    name: 'Triplanar Mapping',
    aka: ['triplanar projection', 'world-space projection', 'box mapping', 'UV-free texturing'],
    origin: 'Real-time rendering practice, common for terrain and procedural geometry',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Project a texture from three axes in world or object space and blend by surface direction, so geometry without good UVs, such as cliffs and procedural meshes, can be textured without stretching.',
    useWhen: [
      'the terrain texture stretches into streaks on steep cliffs',
      'our procedural meshes have no usable UVs',
      'the rock texture smears where the mesh is vertical',
      'normals look wrong after projecting textures from the sides',
    ],
    prompt:
      'Implement three-axis projection texturing for these surfaces. Specify the blend weights from the surface normal, with a sharpness exponent so transitions stay narrow, and per-axis offsets so the same texture is not visibly mirrored across faces. For normal maps, explain that tangent-space normals sampled this way must be reoriented per projection axis, not used as if the mesh had UVs, and give a correct method. Decide between world space, which keeps detail fixed as objects move, and object space, which lets props move without the texture sliding. Reduce cost: three samples per texture per layer adds up, so suggest skipping projections whose weight is near zero, or a cheaper biplanar variant. Check mip selection at blend seams and how it interacts with terrain layer blending.',
    why:
      'The normal reorientation step is where most implementations go wrong, giving lighting that comes from the wrong side on two of the three faces. Calling out the sample cost and the world versus object space choice prevents two common late surprises.',
    watchOut:
      'Triplanar texturing on moving objects in world space makes the texture slide. Use object space for anything that moves.',
    related: ['texture-bombing', 'snow-and-dust-accumulation', 'material-layering', 'normal-mapping'],
    tags: ['texturing', 'terrain', 'procedural', 'shaders', 'materials'],
  },

  {
    id: 'texture-bombing',
    name: 'Texture Bombing',
    aka: ['anti-tiling', 'tiling repetition', 'stochastic texturing', 'hex tiling', 'texture variation'],
    origin: 'Real-time shading practice; the name comes from a chapter in GPU Gems (2004)',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Break up visible repetition in tiling textures by randomising placement, rotation or blending between tiles, so large surfaces stop showing a grid.',
    useWhen: [
      'you can see the grass texture repeat in a grid from a distance',
      'the same distinctive rock in the ground texture appears every few metres',
      'large floors show an obvious checkerboard of repeats',
      'the terrain looks like wallpaper from the air',
    ],
    prompt:
      'Reduce visible repetition on these tiling surfaces. First identify why the repetition is visible: a distinctive feature in the texture, a large-scale brightness gradient, or the tile size relative to the camera distance. Fix content first, since flattening low-frequency variation in the source often removes most of it. Then choose a runtime technique and give its cost: randomly offset and rotated tiles, hexagonal or stochastic tiling that blends several samples per pixel, or a large-scale variation mask. For techniques that blend samples, preserve contrast, because a naive blend of two or three samples washes the texture out. Watch normal maps, which must be rotated along with any rotated sample, and mip selection at tile boundaries. Note that rotation is wrong for textures with a direction, such as wood grain or stripes.',
    why:
      'Fixing low-frequency variation in the source first is often cheaper than any shader. The contrast warning on blended techniques catches the washed-out look that otherwise makes people give up on the technique.',
    watchOut:
      'Every extra sample costs. On wide surfaces like terrain, measure before applying to all layers.',
    related: ['triplanar-mapping', 'detail-maps', 'material-layering', 'texel-density'],
    tags: ['texturing', 'terrain', 'tiling', 'shaders', 'environment art'],
  },

  {
    id: 'decals',
    name: 'Decals',
    aka: ['deferred decals', 'projected decals', 'mesh decals', 'decal projection', 'bullet holes'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Project or place small textured patches onto existing surfaces to add unique detail such as stains, cracks, signs and bullet holes without changing the underlying material.',
    useWhen: [
      'every wall looks clean and identical',
      'bullet holes stretch into long streaks on angled surfaces',
      'the projected stain flickers or z-fights with the floor',
      'stickers and blood splats look flat because they ignore the surface lighting',
      'thousands of projected details are tanking performance',
    ],
    prompt:
      'Design how this game adds projected surface detail. Choose between projected volume decals, mesh decals that follow the surface, and baked-in variations, and say which content uses which. Specify which material channels a decal may write, such as colour, normal, roughness and metal mask, and how it blends with the surface underneath, since a decal that replaces the normal instead of blending loses the surface detail below it. Fix the common artefacts: stretching on surfaces at a steep angle to the projection, which needs an angle fade; bleeding onto objects that pass through the volume, which needs channel or layer masking; and sorting between overlapping decals. Set rules for runtime decals from gameplay: a cap on count, fading and recycling, and what happens on moving objects. Give a cost per decal and a screen-coverage budget.',
    why:
      'Blending rather than replacing normals, and angle fading, prevent the two most visible artefacts. The runtime cap and recycling rules keep gameplay decals from growing unbounded in a long fight.',
    watchOut:
      'Overlapping large decals are paid per pixel for every layer. A wall covered in stacked decals can cost more than the wall.',
    related: ['weathering-masks', 'material-layering', 'parallax-occlusion-mapping', 'performance-budget'],
    tags: ['rendering', 'environment art', 'texturing', 'materials', 'performance'],
  },

  {
    id: 'weathering-masks',
    name: 'Weathering Masks',
    aka: ['weathering / wear masks', 'edge wear', 'curvature mask', 'grime masks', 'procedural wear'],
    origin: 'Texturing and environment art practice; generator-based wear from baked curvature and occlusion maps',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Drive wear, dirt and rust from masks derived from the shape of the object, such as curvature, occlusion and height, so damage appears where it would happen in the real world.',
    useWhen: [
      'everything looks brand new and computer generated',
      'the rust is a texture slapped evenly over the whole object',
      'all our props have the exact same worn edges',
      'the scratches are in places nothing would ever touch',
      'the grime looks like noise rather than history',
    ],
    prompt:
      'Plan the wear and ageing on these assets so it tells a believable story. For each asset, write a sentence on its history: what it is made of, where it has been, what touches it and how often. Then derive wear from that and from the object\'s shape: edge wear on convex edges that get knocked, from curvature; dirt and grime in crevices, from ambient occlusion; drips and streaks running downwards from openings and joins, in world space; sun fading on upward faces; and contact wear where hands or feet go. Specify the masks, which are baked and which are procedural, and how they drive changes in colour, roughness, metal mask and normal, for example worn paint revealing bare metal beneath. Add variation so identical props do not wear identically. Then review the result for over-weathering, which is as unconvincing as none.',
    why:
      'Writing the object\'s history first anchors every mark to a cause, which is the difference between storytelling wear and generic grunge. Asking for gravity and contact wear, not just curvature, gets marks that procedural generators alone miss.',
    watchOut:
      'Curvature-only edge wear on every prop is a recognisable look. Use it as a base and art-direct on top.',
    related: ['material-layering', 'decals', 'wetness-and-puddles', 'style-sheet'],
    tags: ['environment art', 'texturing', 'materials', 'art direction', 'storytelling'],
  },

  {
    id: 'wetness-and-puddles',
    name: 'Wetness and Puddles',
    aka: ['wet surfaces', 'rain shader', 'puddle shader', 'wet roads', 'dynamic weather surfaces'],
    origin: 'Real-time rendering practice for dynamic weather',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Change material properties when surfaces get wet, darkening porous materials, smoothing roughness and pooling water in low spots, so rain changes how the world looks, not just what falls from the sky.',
    useWhen: [
      'it is raining but the streets look bone dry',
      'wet surfaces look like someone sprayed varnish everywhere',
      'every material gets equally shiny in the rain',
      'water pools on walls and slopes where it could never collect',
      'the road does not reflect the lights after a storm',
    ],
    prompt:
      'Design how surfaces respond to rain in this game. Treat wetness as stages: damp, where porous materials like soil, brick and fabric darken as they absorb water while staying fairly rough; wet, where a water film makes the surface smooth; and standing water, which pools in low areas and behaves like a flat mirror with ripples. Give each material a porosity value so non-porous materials such as metal and glass get a film without darkening. Drive puddle placement from a height map or a painted mask so water only collects in hollows, never on walls or slopes, and fade surfaces under cover using an occlusion or sky-visibility term. Add ripples from rain on puddles and drips or streaks on vertical surfaces. Specify how wetness rises during rain and dries afterwards, with porous surfaces drying slowest, and how puddles get their reflections.',
    why:
      'Porosity is the parameter most quick implementations lack, which is why everything looks varnished. Covered areas, drying over time and height-based pooling are what make it read as weather rather than a global shininess slider.',
    watchOut:
      'Puddles that reflect nothing look worse than no puddles. Plan the reflection source at the same time.',
    related: ['weathering-masks', 'snow-and-dust-accumulation', 'screen-space-reflections', 'material-layering'],
    tags: ['weather', 'materials', 'rendering', 'environment art', 'shaders'],
  },

  {
    id: 'snow-and-dust-accumulation',
    name: 'Snow and Dust Accumulation',
    aka: ['snow shader', 'dust layer', 'top-down coverage', 'world-up mask', 'dynamic snow'],
    origin: 'Real-time rendering practice for weather and environment variation',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Layer snow, dust, sand or ash onto upward-facing surfaces using a mask built from the surface direction and exposure, so coverage settles the way it would in the world.',
    useWhen: [
      'snow appears on the underside of ledges and inside caves',
      'the snow layer looks like a white paint overlay',
      'the dust ignores the shape of the rock it sits on',
      'every object in the scene gets the same coverage regardless of shelter',
      'the snow cuts off in a hard line where two meshes meet',
    ],
    prompt:
      'Design a coverage layer for snow, dust, sand or ash on this game\'s environment. Build the mask from several inputs: how much the surface faces up, using the detail normal map rather than only the mesh normal so coverage settles into the texture\'s crevices; whether the area is sheltered from the sky, from an overhead depth map or baked sky visibility; and an artist-painted mask for overrides. Use height-based blending against the base material\'s height map so coverage fills low spots first and rocks poke through rather than fading in uniformly. Specify the coverage material\'s own properties, and for deep snow say whether geometry is displaced and how footprints or tracks work. Make sure objects that touch, such as a rock sitting in terrain, get matching coverage at the seam. Say whether coverage animates with weather and how.',
    why:
      'Using the detail normal and height map makes coverage sit into the surface instead of looking painted on. The sky occlusion input stops snow appearing under bridges and in caves, the most noticeable failure.',
    watchOut:
      'World-up masks on rotated props can drift if they use object space by mistake. Test on rotated and scaled instances.',
    related: ['wetness-and-puddles', 'triplanar-mapping', 'material-layering', 'displacement-mapping'],
    tags: ['weather', 'materials', 'environment art', 'shaders', 'terrain'],
  },

  {
    id: 'texel-density',
    name: 'Texel Density',
    aka: ['pixels per metre', 'texture resolution consistency', 'UV scale consistency', 'texel ratio'],
    origin: 'Game art production practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Keep the number of texture pixels per unit of world space consistent across assets, so nothing looks blurry or overly crisp next to its neighbours.',
    useWhen: [
      'one prop is razor sharp and the crate next to it is blurry',
      'some assets look low resolution even with big textures',
      'texture memory is blown and we do not know which assets are wasteful',
      'outsourced assets never match the sharpness of in-house ones',
      'the character\'s face looks blurrier than their boots',
    ],
    prompt:
      'Set up and enforce a consistent texture resolution per world unit for this project. Propose target values in pixels per metre for each asset tier, such as hero props, characters, environment pieces and distant background, based on how close the camera gets to each in actual gameplay, not on how important the asset feels. Explain how artists check the value when unwrapping and which tools show it. Define the allowed deviations, such as more resolution on faces and hands and less on undersides nobody sees. Then design an audit: a debug view in the engine that colours surfaces by density relative to the target, and a report listing assets far above target, which are wasting memory, and far below, which will look blurry. Explain how this relates to the memory budget and streaming.',
    why:
      'Tying the target to camera distance in gameplay, rather than perceived importance, is the rule that keeps budgets honest. The in-engine debug view turns a texturing guideline into something visible and checkable during review.',
    watchOut:
      'Hitting the number exactly is not the goal. Spend extra density where the eye goes and save it where it does not.',
    related: ['detail-maps', 'virtual-texturing', 'style-sheet', 'performance-budget'],
    tags: ['texturing', 'art production', 'memory', 'uv mapping', 'art direction'],
  },

  {
    id: 'virtual-texturing',
    name: 'Virtual Texturing',
    aka: ['sparse virtual textures', 'MegaTexture', 'streaming virtual texturing', 'runtime virtual texturing', 'texture streaming'],
    origin: 'Popularised in games by id Software\'s MegaTexture technology in id Tech 5',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Split huge textures into tiles and stream in only the tiles currently needed at the resolution needed, using a page table, so the game can use far more texture data than fits in memory.',
    useWhen: [
      'textures look blurry for a second and then pop in sharp',
      'we want unique detail across the whole terrain without running out of memory',
      'texture memory is the limit and we cannot shrink any further',
      'terrain layers are too expensive to blend every frame',
    ],
    prompt:
      'Evaluate whether virtual texturing fits this project and specify how. Separate the two uses: streaming large authored textures from disk, and caching the result of expensive runtime material blending, such as terrain layers, into a virtual texture so it is not recomputed every frame. Describe the parts: the feedback pass that records which tiles are needed, the page table that maps virtual to physical tiles, the physical tile cache and its size, and tile borders for correct filtering. Name the failure modes and how to soften them: blurry tiles popping in when the camera turns or cuts, which needs prefetching around cuts and a low resolution fallback that is always resident; disk throughput and latency on each platform; and the extra indirection lookup cost in every shader that samples it. Say which content should stay as ordinary textures.',
    why:
      'Splitting streaming from runtime caching clarifies two different reasons to adopt it, with different costs. Asking about camera cuts and always-resident fallbacks targets the pop-in that players actually notice.',
    watchOut:
      'It adds complexity across tools, streaming and shaders. A modest texture budget problem is usually cheaper to solve with ordinary streaming and texel density discipline.',
    related: ['texel-density', 'material-layering', 'cache-hierarchy-locality', 'precomputation-materialization'],
    tags: ['texturing', 'streaming', 'memory', 'rendering', 'terrain'],
  },

  {
    id: 'photogrammetry-materials',
    name: 'Photogrammetry Materials',
    aka: ['scanned materials', 'material scanning', 'photoscanned textures', 'delighting', 'scanned assets'],
    origin: 'Photogrammetry and material capture, adopted widely in game art production',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Build materials from photographs or scans of real surfaces, removing the lighting captured in them so they behave correctly under the game\'s own lighting.',
    useWhen: [
      'the scanned rocks have shadows baked into them that do not match the scene',
      'our scanned textures look amazing alone and wrong in the level',
      'scanned assets look photoreal next to hand-made ones that now look fake',
      'the scan library looks like it came from five different places',
    ],
    prompt:
      'Set up a pipeline for materials captured from real surfaces. Cover the capture rules: overcast or controlled light, a colour chart in frame for calibration, and cross-polarised capture where possible so specular reflections are separated from colour. Then the processing: removing remaining lighting and ambient occlusion from the colour map, deriving roughness rather than guessing it, making the texture tile without obvious seams, and calibrating values against the project\'s material guidelines so a scanned brick and a hand-made brick land in the same range. Plan how scanned and hand-made assets will sit together in one scene, since a strong mismatch makes the hand-made assets look worse. Note what scanning does not give you, such as accurate roughness from photos alone, and which content suits scanning and which does not.',
    why:
      'Calibrating scanned values into the same range as hand-made content is the step that stops the mismatch problem. Asking about the colour chart and polarised capture moves the fix upstream, where it is cheapest.',
    watchOut:
      'Scans carry the style of the real world. A stylised game may need them heavily reworked or not at all.',
    related: ['metalness-workflow', 'texture-bombing', 'material-layering', 'style-sheet'],
    tags: ['photogrammetry', 'texturing', 'art production', 'materials', 'pipeline'],
  },

  {
    id: 'material-layering',
    name: 'Material Layering',
    aka: ['material blending', 'layered materials', 'height blending', 'vertex paint blending', 'material layers'],
    origin: 'Real-time rendering and environment art practice',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Combine several base materials on one surface, such as moss over stone or paint over metal, using masks and height-aware blending, instead of authoring a unique texture for every combination.',
    useWhen: [
      'the blend between grass and rock is a soft blurry smear',
      'artists make a new unique texture for every variation of the same wall',
      'the shader with all the blend layers is far too slow',
      'we need moss, dirt and paint variations without blowing memory',
      'vertex painted blends look smooth when they should look broken up',
    ],
    prompt:
      'Design how materials are layered in this project. Define the shared library of base materials and the masks that combine them: vertex colour, painted masks, world-space procedural masks and baked masks such as curvature. Use height-based blending, where each layer\'s height map decides which one shows through at the transition, so moss fills crevices and paint chips at edges instead of fading like a crossfade. Decide which material channels each layer blends and with which operation, since normals and roughness should not blend the same way as colour. Then manage cost: set a maximum number of layers per pixel, consider resolving layers once into a cached texture for static surfaces, and avoid sampling layers whose weight is zero. Specify how artists preview and author this and what they cannot do.',
    why:
      'Height-based blending is the instruction that changes the look most; without it transitions look like a crossfade. The per-pixel layer cap and caching keep a flexible system from turning into the most expensive shader in the game.',
    watchOut:
      'Unlimited layers give artists rope to hang the frame rate. Make the cap a tool rule, not a guideline.',
    related: ['weathering-masks', 'texture-bombing', 'virtual-texturing', 'clear-coat'],
    tags: ['materials', 'shaders', 'environment art', 'texturing', 'performance'],
  },

  {
    id: 'screen-space-reflections',
    name: 'Screen-Space Reflections',
    aka: ['SSR', 'screen space reflections', 'local reflections', 'depth buffer ray marching'],
    origin: 'Real-time rendering practice, common in games from the early 2010s',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'decide'],
    oneLiner:
      'Find reflections by marching rays through the depth buffer of the current frame, which is cheap and accurate for what is on screen but cannot reflect anything the camera does not see.',
    useWhen: [
      'reflections in the water disappear when the object goes off the edge of the screen',
      'the floor reflections cut off abruptly near the bottom of the screen',
      'when the character stands in front of a puddle their reflection has a hole in it',
      'the reflections shimmer and smear when the camera moves',
    ],
    prompt:
      'Review and tune the screen-based reflection pass in this renderer. Specify the ray march: hierarchical tracing through a depth pyramid, step limits, thickness assumptions for geometry behind the depth buffer, and jitter with temporal accumulation for rough surfaces. Then handle the inherent gaps, which tuning will not remove: rays leaving the screen, rays pointing back towards the camera, and surfaces hidden behind foreground objects. For each case, fade smoothly to a fallback such as reflection probes rather than cutting to black, with fades at screen edges and by ray direction. Check the temporal side for ghosting and smearing when the camera or objects move. Finally, set roughness limits for where this pass is used at all, and give its cost at our target resolution.',
    why:
      'Stating up front that the gaps are inherent stops time being spent on tuning that cannot fix them, and points the effort at fades and fallbacks. The temporal check catches the smearing that only shows in motion.',
    watchOut:
      'It is most noticeable exactly where it fails: on large flat floors and water seen at a low angle. Plan a fallback before relying on it.',
    related: ['hybrid-reflections', 'reflection-probes', 'planar-reflections', 'glossy-reflections', 'screen-space-gi'],
    tags: ['rendering', 'reflections', 'screen space', 'post-processing', 'graphics'],
  },

  {
    id: 'ray-traced-reflections',
    name: 'Ray-Traced Reflections',
    aka: ['RT reflections', 'hardware ray tracing reflections', 'DXR reflections', 'raytraced reflections'],
    origin: 'Real-time rendering with hardware ray tracing, available in games from 2018 with DirectX Raytracing',
    domains: ['games', 'engineering'],
    intents: ['decide', 'diagnose'],
    oneLiner:
      'Trace actual rays against the scene\'s geometry to find what a surface reflects, including things off screen, at a cost that has to be managed with scaled-down detail and denoising.',
    useWhen: [
      'we have ray tracing hardware and the reflections still look like screen-space ones',
      'reflections are correct but grainy and noisy',
      'the reflection pass costs far more than budgeted',
      'objects in reflections look different from the real ones or are missing',
      'the mirror reflections show low-detail meshes',
    ],
    prompt:
      'Plan ray traced reflections for this renderer within a fixed millisecond budget. Specify what goes into the ray tracing scene: which objects, at what level of detail, and with simplified materials for hit shading, since full material evaluation at every hit is usually too costly. Decide the ray budget: rays per pixel, tracing at reduced resolution, and a roughness cutoff above which rays are not traced and probes are used instead. Specify the denoiser and what it needs, such as hit distance, and the artefacts to watch for: blurred detail on smooth surfaces, ghosting in motion and noise in dark areas. List the mismatches between the main view and the reflected scene, such as culled objects, missing particles, animated vegetation and level of detail differences, and what to do about each. Give a scaled fallback for hardware without ray tracing.',
    why:
      'Simplified hit shading and a roughness cutoff are where most of the performance comes from. The mismatch list catches the subtle wrongness of reflections that show different things from the scene.',
    watchOut:
      'Ray tracing does not fix bad materials or a missing fallback. Most players may still run the non-ray-traced path, so it needs to look good too.',
    related: ['hybrid-reflections', 'glossy-reflections', 'screen-space-reflections', 'performance-budget'],
    tags: ['rendering', 'ray tracing', 'reflections', 'denoising', 'graphics'],
  },

  {
    id: 'planar-reflections',
    name: 'Planar Reflections',
    aka: ['mirror reflections', 'reflection camera', 'water reflections', 'oblique clip plane'],
    origin: 'Real-time rendering practice',
    domains: ['games', 'engineering'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Render the scene again from a camera mirrored across a flat surface, giving exact reflections for mirrors and still water at the cost of drawing the scene a second time.',
    useWhen: [
      'the bathroom mirror needs to show the player character',
      'the lake reflection is missing things that are off screen',
      'objects below the water poke through into the reflection',
      'the mirror reflection doubles our draw calls',
    ],
    prompt:
      'Specify mirrored-camera reflections for the flat reflective surfaces in this game, such as mirrors and calm water. Set up the mirrored view and use an oblique near clip plane aligned with the reflecting surface, so geometry below or behind it does not leak into the reflection. Reduce cost: render the reflection at lower resolution, with a simplified scene and cheaper lighting, skip expensive post-processing, and only render when the surface is visible and large on screen. Decide how many reflective planes can be active at once, since each one is another scene render. Handle distortion such as ripples by offsetting the lookup with a normal map, accepting small mismatches. Say how the player character appears, since first-person bodies are often missing or incomplete. Give the cost and when to fall back to screen-space reflections or probes.',
    why:
      'The oblique clip plane is the standard fix for objects poking through, and many people do not know it. Capping simultaneous planes and the first-person body question prevent a frame rate cliff and an embarrassing missing reflection.',
    watchOut:
      'It only works for flat surfaces. Curved or bumpy surfaces need another method.',
    related: ['screen-space-reflections', 'reflection-probes', 'hybrid-reflections'],
    tags: ['rendering', 'reflections', 'water', 'mirrors', 'performance'],
  },

  {
    id: 'reflection-probes',
    name: 'Reflection Probes',
    aka: ['reflection probes / box projection', 'cubemaps', 'environment maps', 'box projection', 'parallax-corrected cubemaps'],
    origin: 'Real-time image-based lighting; parallax-corrected cubemaps became common in games in the early 2010s',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Capture the surroundings into cube maps at chosen points and use them for reflections, correcting the lookup with a box or sphere shape so reflections line up with the room.',
    useWhen: [
      'indoor reflections show the sky',
      'reflections in the room float and slide as the camera moves',
      'shiny objects look wrong when moved into a different room',
      'there are visible seams where two reflection zones meet',
      'dark interiors have bright glowing reflections',
    ],
    prompt:
      'Plan reflection probe placement and setup for this level. Place probes where reflected surroundings change, such as each room, corridor and large outdoor area, rather than on a grid, and give each a box or sphere projection volume matched to the room\'s walls, so reflections line up instead of appearing infinitely far away. Define blend regions between overlapping probes, priority rules, and what happens at doorways. Prefilter each probe by roughness into its mip chain. Then fix the classic problem of probes captured in one place being used where lighting differs: normalise probe brightness by the local diffuse lighting or apply specular occlusion, so reflections in dark corners do not glow. Say which probes are baked and which update at runtime, and the cost and memory of each.',
    why:
      'Matching projection volumes to walls is the step that stops reflections sliding. The brightness normalisation and specular occlusion fix is what stops dark areas glowing, which is the most common complaint with probes.',
    watchOut:
      'Probes cannot reflect moving objects or local detail. They are a fallback and a base layer, not a full reflection solution.',
    related: ['hybrid-reflections', 'screen-space-reflections', 'glossy-reflections', 'fresnel-effect', 'light-probes', 'image-based-lighting'],
    tags: ['rendering', 'reflections', 'image-based lighting', 'level design', 'graphics'],
  },

  {
    id: 'glossy-reflections',
    name: 'Glossy Reflections',
    aka: ['rough reflections', 'blurry reflections', 'prefiltered environment maps', 'split-sum approximation'],
    origin: 'Real-time image-based lighting; the split-sum approximation was popularised by Brian Karis at Epic Games in 2013',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Reflections on rough surfaces must be blurred in a way that matches the material\'s highlight, stretching along the surface and getting blurrier with distance from the reflected object.',
    useWhen: [
      'reflections on rough floors look like a mirror image with a blur filter on top',
      'the reflection blur does not match the highlight on the same surface',
      'reflections are equally blurry right next to an object and far from it',
      'reflections on wet asphalt do not stretch vertically like in photos',
    ],
    prompt:
      'Make reflections on rough surfaces in this renderer consistent with the material model. Check that every reflection source, probes, screen-space and ray traced, uses the same roughness-to-blur mapping as the direct light specular, so a surface\'s reflections and highlights agree. For probes, use prefiltered mips with the split-sum approximation and say what it gets wrong, notably the lack of stretching at grazing angles. For traced reflections, sample rays from the material\'s distribution and denoise, preserving the effect that reflections are sharp where the reflected object touches the surface and blur with distance. Check that stretching along the view direction on rough surfaces, which makes reflections of lights streak on wet roads, survives the denoiser. Describe how to compare against a ground truth render.',
    why:
      'Matching blur to the specular lobe across every reflection source is what makes a material read as one surface. Contact sharpening and stretching are the two cues people notice in photos and most quick blurs remove.',
    watchOut:
      'Noise and blur trade against each other. Aggressive denoising often erases the very stretching and contact sharpening you wanted.',
    related: ['reflection-probes', 'ray-traced-reflections', 'ggx-microfacet-model', 'hybrid-reflections'],
    tags: ['rendering', 'reflections', 'roughness', 'denoising', 'graphics'],
  },

  {
    id: 'hybrid-reflections',
    name: 'Hybrid Reflections',
    aka: ['reflection fallback chain', 'screen-space plus ray traced reflections', 'probe fallback', 'layered reflections'],
    origin: 'Real-time rendering practice; combining screen-space, ray traced and probe reflections became common with hardware ray tracing',
    domains: ['games', 'engineering'],
    intents: ['structure', 'decide'],
    oneLiner:
      'Combine several reflection methods in a chain, using the cheapest one that can answer for each pixel and falling back to the next where it fails, so reflections are complete without paying full price everywhere.',
    useWhen: [
      'every reflection technique we try fails somewhere different',
      'we can see the switch between reflection methods as a pop or seam',
      'ray traced reflections are too expensive to use on every surface',
      'reflections look different on high and low graphics settings in confusing ways',
    ],
    prompt:
      'Design a reflection system for this renderer that combines methods into a fallback chain. Order the methods, for example screen-space first, then ray traced for rays that leave the screen or hit hidden geometry, then reflection probes for rough surfaces and anything still unresolved. Give the rule that decides per pixel or per ray which method answers, based on roughness, whether the screen trace succeeded and the ray budget. Specify how transitions between methods are blended so the switch is not visible, and how all methods are kept consistent in brightness, blur and specular occlusion, since a mismatch reads as a seam. Define what each quality setting turns off and make sure the lowest setting still looks finished. Include a debug view that colours pixels by which method produced them, and give the budget per stage.',
    why:
      'Defining the hand-off rule and requiring consistency in brightness and blur across methods is what stops a hybrid system from showing its seams. The debug view makes it possible to reason about which stage caused an artefact.',
    watchOut:
      'More stages means more ways to disagree. Fix consistency between stages before adding another one.',
    related: ['screen-space-reflections', 'ray-traced-reflections', 'reflection-probes', 'graceful-degradation'],
    tags: ['rendering', 'reflections', 'ray tracing', 'architecture', 'graphics'],
  },
]
