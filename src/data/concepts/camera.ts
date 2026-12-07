import type { Concept } from '../types'

export const camera: Concept[] = [
  {
    id: 'physically-based-sky',
    name: 'Physically Based Sky',
    aka: ['atmospheric scattering', 'Rayleigh and Mie scattering', 'sky atmosphere', 'precomputed atmospheric scattering'],
    origin: 'Atmospheric physics (Rayleigh and Mie scattering), brought to real time by precomputed approaches such as Bruneton and Neyret\'s 2008 paper and later Hillaire\'s 2020 sky and atmosphere technique',
    domains: ['games', 'engineering'],
    intents: ['explain', 'structure'],
    oneLiner:
      'Render the sky by simulating how sunlight scatters through air molecules and aerosols in a spherical atmosphere, so colour, sunsets and haze come out of the physics instead of a painted gradient.',
    useWhen: [
      'the sky gradient looks fine at noon and wrong at sunset',
      'the sky and the lighting on the ground disagree about what colour the sun is',
      'our time of day cycle needs a hand-painted skybox for every hour',
      'the horizon looks like a flat band of colour instead of depth',
      'flying high above the clouds the sky looks exactly the same as on the ground',
    ],
    prompt:
      'Design a physically based sky for this game. Model a spherical planet with an atmosphere of a given height, and list the three ingredients separately: Rayleigh scattering from air molecules, which is strongly wavelength dependent and makes the sky blue and sunsets red; Mie scattering from aerosols, which is mostly forward and makes the bright halo around the sun; and ozone absorption, which keeps the twilight sky blue rather than grey. Say which parts are precomputed into lookup tables (transmittance, multiple scattering, sky view) and what each table costs to rebuild when the sun moves or the weather changes. Use the same transmittance to colour the sun\'s light on the ground, so the sky and the scene can never disagree. Then expose a small set of artist parameters in physical terms, such as aerosol density and planet radius, rather than colour pickers, and describe what happens to the image at night, in heavy haze and when the camera rises above the atmosphere.',
    why:
      'Separating Rayleigh, Mie and ozone gets three tunable causes instead of one gradient. Feeding the same transmittance to the sun light is the instruction most often missed, and it is what makes the ground and sky agree at every hour.',
    watchOut:
      'Physical parameters are not the same as art direction. Keep an override layer for stylised looks, and test the darkest hours, where small errors in the multiple scattering term show up as a muddy sky.',
    related: ['aerial-perspective', 'participating-media', 'height-fog', 'tone-mapping'],
    tags: ['rendering', 'sky', 'atmosphere', 'lighting', 'time of day'],
  },

  {
    id: 'aerial-perspective',
    name: 'Aerial Perspective',
    aka: ['atmospheric perspective', 'distance haze', 'atmospheric depth cue'],
    origin: 'Landscape painting term for the way distance lowers contrast and shifts colour towards the sky; reproduced in rendering by applying atmospheric scattering to scene geometry',
    domains: ['games', 'design'],
    intents: ['explain', 'critique'],
    oneLiner:
      'Fade distant objects towards the colour of the sky and lower their contrast, using the same atmosphere that lights the sky, so the eye reads distance and scale.',
    useWhen: [
      'distant mountains look like they are pasted on just behind the player',
      'the world feels small even though the map is huge',
      'far away objects are as crisp and saturated as the ones next to me',
      'the horizon and the terrain meet in a hard visible line',
    ],
    prompt:
      'Add distance haze to this scene that is driven by the sky model rather than a separate fog colour. For each pixel, compute the light scattered into the view ray and the transmittance along it between the camera and the surface, and apply both: dim the surface by the transmittance and add the in-scattered light. Precompute this into a low-resolution volume aligned to the camera view so the cost is a lookup per pixel. Check that a distant mountain fades towards exactly the sky colour behind it, so the horizon line disappears. Then describe the art controls: a multiplier on distance to exaggerate scale for gameplay readability, and a way to keep important landmarks or enemies legible through the haze, since depth cues must not hide things the player needs to see.',
    why:
      'Driving haze from the sky model, rather than a fog colour, is what removes the visible seam at the horizon. The readability control stops a physically correct effect from hiding gameplay targets.',
    watchOut:
      'Exaggerated distance makes worlds feel bigger but can make long-range combat unfair. Check visibility at the ranges your weapons and objectives use.',
    related: ['physically-based-sky', 'height-fog', 'visual-hierarchy'],
    tags: ['rendering', 'atmosphere', 'depth cues', 'art direction', 'fog'],
  },

  {
    id: 'volumetric-fog',
    name: 'Volumetric Fog',
    aka: ['froxels', 'frustum-aligned voxel fog', 'volumetric lighting', 'clustered volumetric fog'],
    origin: 'Real-time rendering practice; popularised in games by Bart Wronski\'s 2014 talk on the compute shader fog in Assassin\'s Creed IV',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Store fog density and lighting in a low-resolution 3D grid aligned with the camera frustum, light every cell, and integrate along each view ray so lights and shadows show up in the air itself.',
    useWhen: [
      'torches and spotlights light the walls but not the dusty air around them',
      'our fog is a flat colour that ignores every light in the scene',
      'the fog flickers and swims when the camera moves',
      'small lights inside the fog leave blocky stair-step artefacts',
      'adding more lights to the hazy room tanks the frame rate',
    ],
    prompt:
      'Design a volumetric fog system using a camera-aligned grid of cells, often called froxels. State the grid resolution, for example 160 by 90 by 64, and the depth distribution, which should be exponential so near cells are thin and far cells are long. Describe the passes: write density and albedo from fog volumes into the grid, light each cell from the sun with shadows, local lights and ambient, then integrate front to back into accumulated scattering and transmittance that any shader can sample with one lookup. Jitter the sample position inside each cell every frame with a blue noise sequence and reproject the previous frame\'s result, otherwise the coarse grid shows as banding and stepping. Explain how transparent surfaces and particles sample the same volume so they sit inside the fog. Then list the failure cases: thin bright lights smaller than a cell, light leaking through walls thinner than a cell, and ghosting when the temporal filter keeps history after a fast move.',
    why:
      'Giving a grid size and an exponential depth split turns an effect into a budget. The jitter plus reprojection instruction is what makes a coarse grid look smooth, and it is the step people skip and then blame the grid for.',
    watchOut:
      'The grid is coarse by design, so it cannot carry sharp detail. Use it for broad atmosphere and pair it with screen-space or analytic effects for crisp shafts close to the camera.',
    related: ['participating-media', 'god-rays', 'height-fog', 'blue-noise-dithering', 'taa'],
    tags: ['rendering', 'fog', 'volumetrics', 'lighting', 'compute'],
  },

  {
    id: 'god-rays',
    name: 'God Rays',
    aka: ['light shafts', 'crepuscular rays', 'volumetric light scattering', 'sun shafts'],
    origin: 'Named after the crepuscular rays seen when sunlight breaks through clouds; real-time versions range from screen-space radial blur to ray-marched shadowed volumes',
    domains: ['games', 'design'],
    intents: ['decide', 'structure'],
    oneLiner:
      'Show beams of light through haze where shadowing objects break up the light, either faked as a radial blur from the light\'s screen position or computed by marching through shadowed fog.',
    useWhen: [
      'the forest canopy should have beams of sunlight and it just looks flat',
      'light through a window does not show up in the dusty air',
      'our light beams vanish the moment the sun goes off screen',
      'the beams streak across the whole screen and look like a filter',
    ],
    prompt:
      'Choose and design a light shaft technique for this scene. Compare two approaches and pick one with reasons: a screen-space radial blur of an occlusion mask from the light\'s projected position, which is cheap but fails when the light leaves the screen or is behind the camera, and ray marching through the shadow map in a fog volume, which works from any angle but costs more. For the chosen approach, give the sample count, the step jitter used to hide banding, and how the result is filtered over time. Fade the effect by the angle between the view and the light so it does not appear when it should not, and tie its intensity to the actual fog density so beams only appear where there is something in the air to scatter light. Then say how it behaves on HDR displays and when the sun is near the horizon.',
    why:
      'Forcing the choice between screen-space and ray-marched shafts surfaces the off-screen failure before it ships. Tying intensity to fog density keeps the shafts consistent with the rest of the atmosphere rather than reading as a filter.',
    watchOut:
      'Shafts are easy to overdo. Strong beams wash out contrast and can hide enemies; keep them a supporting effect and check readability with them on.',
    related: ['volumetric-fog', 'participating-media', 'bloom'],
    tags: ['rendering', 'lighting', 'volumetrics', 'atmosphere', 'vfx'],
  },

  {
    id: 'volumetric-clouds',
    name: 'Volumetric Clouds',
    aka: ['ray-marched clouds', 'cloudscapes', 'real-time clouds'],
    origin: 'Real-time rendering practice; Andrew Schneider\'s 2015 SIGGRAPH talk on the cloudscapes of Horizon Zero Dawn is a widely cited reference',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Render clouds as a density field shaped by noise and weather maps, ray marched with light marching towards the sun, so they have real volume, self-shadowing and correct parallax as the camera moves.',
    useWhen: [
      'the skybox clouds look painted and never change as I fly through them',
      'our clouds are bright on the sunny side and the dark side looks flat',
      'the clouds cost more than the rest of the frame put together',
      'there are visible layers or rings in the clouds when I look up',
      'weather changes need a whole new sky texture',
    ],
    prompt:
      'Design a real-time volumetric cloud renderer. Define the density field: a weather map giving coverage and type across the sky, a height gradient per cloud type, and layered 3D noise for shape and erosion detail. Describe the lighting: Beer-Lambert transmittance from a short march towards the sun, a two-lobe phase function so clouds glow when you look towards the sun, and an approximation for multiple scattering so thick clouds are not too dark. State the performance plan in numbers: render at a fraction of resolution, march only every few pixels per frame and reconstruct with temporal reprojection, skip empty space using the weather map, and stop early once transmittance is near zero. Jitter the ray start with blue noise to hide banding. Then explain how the clouds feed the rest of the frame: shadows on the ground, contribution to sky lighting and occlusion of the sun for lens effects.',
    why:
      'Splitting density, lighting and performance into separate lists stops the model from producing a shader that looks right and runs at a few frames per second. The feeding-back step keeps the ground lighting consistent with the sky.',
    watchOut:
      'Temporal reconstruction smears fast-moving clouds and flying cameras. Test with rapid camera turns and time-lapse weather, not only a slowly drifting sky.',
    related: ['participating-media', 'physically-based-sky', 'blue-noise-dithering', 'taa'],
    tags: ['rendering', 'clouds', 'volumetrics', 'sky', 'ray marching'],
  },

  {
    id: 'participating-media',
    name: 'Participating Media',
    aka: ['volume rendering', 'absorption and scattering', 'extinction coefficient', 'phase function', 'Beer-Lambert law'],
    origin: 'Radiative transfer theory, used throughout physically based rendering for smoke, fog, water, skin and clouds',
    domains: ['games', 'engineering'],
    intents: ['explain', 'structure'],
    oneLiner:
      'Treat fog, smoke, water and clouds as a medium that absorbs, scatters and sometimes emits light along every ray, described by a few coefficients and a phase function, so every volumetric effect shares one model.',
    useWhen: [
      'our fog, smoke and underwater effects all use different hacks and never match',
      'smoke looks like a flat card no matter how we light it',
      'I do not understand why the thick clouds come out pitch black',
      'artists keep asking what the density slider actually means',
    ],
    prompt:
      'Explain and apply the participating media model to this engine\'s volumetric effects. Define the terms with units: absorption and scattering coefficients per metre, extinction as their sum, single scattering albedo as scattering over extinction, and the phase function that says which direction scattered light goes. Show how transmittance follows the Beer-Lambert law and how in-scattered light accumulates along a ray. Then audit our existing effects, such as fog, smoke particles, clouds and water, and express each one in these terms, noting where a hack breaks energy conservation, such as fog that adds light without dimming the background. Propose one shared set of material parameters that artists can use across all of them, with an albedo and a density in metres rather than an unnamed slider, and say what multiple scattering approximation you would use where single scattering looks too dark.',
    why:
      'Asking for units and for each existing effect to be restated in the shared terms turns a theory lecture into an audit. The energy conservation check catches the most common visual bug in hand-made fog.',
    watchOut:
      'The full model is expensive. Its value is a shared vocabulary and correct limits; most real-time effects still approximate it heavily.',
    related: ['volumetric-fog', 'volumetric-clouds', 'underwater-scattering', 'physically-based-sky'],
    tags: ['rendering', 'volumetrics', 'physics', 'fog', 'theory'],
  },

  {
    id: 'height-fog',
    name: 'Height Fog',
    aka: ['exponential height fog', 'ground fog', 'altitude fog', 'valley mist'],
    origin: 'Real-time rendering practice; game engines ship analytic exponential height fog as a standard component',
    domains: ['games', 'engineering'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Make fog density fall off exponentially with altitude and integrate it analytically along each view ray, so valleys fill with mist and mountaintops stay clear for almost no cost.',
    useWhen: [
      'the fog is equally thick on the mountain top and in the valley',
      'I want mist sitting in the low ground without paying for full volumetrics',
      'looking down from a cliff the fog looks the same as looking across',
      'our distance fog makes the sky disappear',
    ],
    prompt:
      'Implement fog whose density decreases exponentially with height. Give the density formula with a base density, a reference height and a falloff rate, and derive the closed-form integral of density along a view ray between two heights, including the special case of a nearly horizontal ray where the formula divides by a value close to zero. Say how to handle a camera that is inside the fog and one that is above it. Add a directional inscattering lobe so the fog brightens towards the sun, and take the fog colour from the sky model rather than a fixed constant. Then list where to stop using it: local fog banks, fog that should react to lights and shadows, and places where volumetric fog takes over, with a plan to blend the two so there is no visible seam.',
    why:
      'Asking for the near-horizontal special case prevents the classic division by zero that shows as a bright line at eye level. Linking the colour to the sky stops the fog from washing the sky into a flat band.',
    watchOut:
      'Analytic height fog cannot be shadowed or lit by local lights. It is a cheap base layer, not a replacement for volumetrics where light shafts matter.',
    related: ['volumetric-fog', 'aerial-perspective', 'physically-based-sky'],
    tags: ['rendering', 'fog', 'atmosphere', 'performance', 'analytic'],
  },

  {
    id: 'rain-rendering',
    name: 'Rain Rendering',
    aka: ['rain streaks', 'rain splashes', 'rain particles', 'wet weather effects'],
    origin: 'Real-time rendering and visual effects practice',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Sell rain with several layers working together: motion-stretched streaks near the camera, a distant rain haze, splashes and ripples where drops land, and wet surfaces, all occluded so it does not fall indoors.',
    useWhen: [
      'our rain looks like a curtain of white lines hanging in front of the camera',
      'it is raining inside the building and under the bridge',
      'the storm has drops falling but the ground still looks bone dry',
      'the downpour costs a huge number of particles and still looks thin',
      'raindrops look frozen in the air when the game runs at high frame rate',
    ],
    prompt:
      'Design a rain system as a set of layers and say what each one costs. Near the camera, particles drawn as streaks stretched along their velocity relative to the camera, with length tied to exposure time so they look right at any frame rate. In the middle distance, a cylinder or volume of scrolling rain texture around the camera instead of individual particles. Far away, rain as an increase in fog density and a darkening of the sky. On surfaces, splash particles and ripple normals where drops land, and a wetness value that darkens and smooths materials. Make every layer respect an occlusion map rendered from above, so no rain falls under roofs, trees or vehicles. Light the streaks from local light sources so they glint near street lamps. Then give a quality scale for lower platforms and say which layers to drop first.',
    why:
      'Breaking rain into near, mid and far layers gets density without millions of particles, and the top-down occlusion map is the instruction that stops rain falling indoors. Tying streak length to exposure keeps the look stable across frame rates.',
    watchOut:
      'Heavy near-camera streaks reduce visibility and can be tiring to look at. Keep the densest layer thin and offer a reduced weather effects option.',
    related: ['shoreline-wetness', 'motion-blur', 'volumetric-fog'],
    tags: ['vfx', 'weather', 'rain', 'particles', 'rendering'],
  },

  {
    id: 'fft-ocean',
    name: 'FFT Ocean',
    aka: ['Tessendorf waves', 'spectral ocean', 'Phillips spectrum', 'ocean wave simulation'],
    origin: 'Jerry Tessendorf\'s SIGGRAPH course notes "Simulating Ocean Water", which brought the statistical, FFT-based ocean from offline film work to real time',
    domains: ['games', 'engineering'],
    intents: ['explain', 'structure'],
    oneLiner:
      'Generate an ocean surface by filling a frequency grid from a statistical wave spectrum, advancing each wave in time and running an inverse FFT, so thousands of waves combine into a tileable, animated heightfield.',
    useWhen: [
      'our ocean is a few sine waves and the repetition is obvious',
      'the sea looks like a rubbery sheet with no sharp wave crests',
      'the water does not react to wind speed or direction',
      'from a plane you can see the same wave patch repeated to the horizon',
      'boats bob in a way that does not match the waves under them',
    ],
    prompt:
      'Design an FFT ocean following Tessendorf\'s approach. Fill a grid of wave vectors with random amplitudes shaped by a wind-driven spectrum, naming which spectrum you use, such as Phillips or JONSWAP, and how wind speed, direction and fetch change it. Advance each wave with the deep water dispersion relation and run inverse FFTs for height, horizontal displacement and slope. Use the horizontal displacement, scaled by a choppiness factor, to sharpen crests, and explain why the displacement can fold the surface over itself. Hide tiling by layering several cascades with different patch sizes and keep each cascade\'s wave range from overlapping. Then explain how gameplay reads the surface: buoyancy and boats need the height at a world position, which means either a CPU copy of the displacement or an iterative lookup, because the displaced surface no longer sits above its original grid point.',
    why:
      'Naming the spectrum and the cascades turns "make a nice ocean" into specific parameters. The buoyancy instruction catches a bug almost every first implementation has: sampling height at the undisplaced position so boats float off the waves.',
    watchOut:
      'A single spectrum gives open-sea waves only. Shorelines, wakes and breaking waves need other techniques layered on top, and very high choppiness creates visible self-intersections.',
    related: ['foam-whitecaps', 'refraction', 'underwater-scattering'],
    tags: ['rendering', 'water', 'ocean', 'simulation', 'fft'],
  },

  {
    id: 'foam-whitecaps',
    name: 'Foam and Whitecaps',
    aka: ['ocean foam', 'wave foam', 'whitewater', 'Jacobian foam'],
    origin: 'Real-time water rendering practice built on spectral ocean simulation',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Place foam where waves crest and fold, detected from the compression of the displaced surface, and let it accumulate and fade over time so it trails behind the waves instead of flickering on and off.',
    useWhen: [
      'the ocean looks clean and glassy even in a storm',
      'white patches pop on and off the wave tops every frame',
      'foam is painted in a fixed texture that ignores the waves',
      'the sea looks the same in light wind and gale force',
    ],
    prompt:
      'Add foam to this ocean that follows the simulation. Compute the Jacobian determinant of the horizontal displacement for each cascade, and treat values below a threshold as compressed or folding water where foam forms. Write this into a foam texture that persists between frames: add foam where the surface folds, and let existing foam decay over a few seconds so it leaves streaks behind crests. Scale the threshold and amount with wind speed so calm water has almost none. Shade foam as a rough, bright, diffuse layer that blends with the water by coverage, and break it up with a detail texture so the edges are not soft blobs. Then cover the other sources of foam that the spectrum cannot produce, such as shorelines, boat wakes and objects in the water, and say how they write into the same texture.',
    why:
      'Using the Jacobian ties foam to actual wave behaviour, and the persistent texture with decay is what turns flicker into trailing streaks. Linking to wind gives weather changes a visible result.',
    watchOut:
      'Foam that follows the simulation can still look uniform. Art-directed masks for gameplay areas and distance are usually needed on top.',
    related: ['fft-ocean', 'shoreline-wetness'],
    tags: ['rendering', 'water', 'ocean', 'foam', 'vfx'],
  },

  {
    id: 'shoreline-wetness',
    name: 'Shoreline Wetness',
    aka: ['wet surfaces', 'wetness shading', 'puddles', 'wet sand', 'surface wetness'],
    origin: 'Physically based rendering practice for wet materials: water filling pores darkens a surface and a water film makes it glossier',
    domains: ['games', 'design'],
    intents: ['structure', 'explain'],
    oneLiner:
      'Make surfaces near water, or after rain, darker and glossier in a physically plausible way, with porous materials darkening more and standing water forming smooth puddles, so the world looks wet rather than oiled.',
    useWhen: [
      'the beach sand looks equally dry right up to the waterline',
      'after rain everything looks shiny like it was coated in plastic',
      'our wet rocks are just the dry rocks with the gloss turned up',
      'puddles look like mirrors pasted onto the road',
      'the tide comes in but the sand never changes colour',
    ],
    prompt:
      'Design a wetness system for this game\'s materials. Model two stages: damp, where water fills the pores, which darkens the albedo and slightly lowers roughness, with the darkening scaled by a porosity value per material so sand and soil darken a lot while metal and glazed tile barely change; and soaked or flooded, where a water film sits on top, giving low roughness, a flatter normal and finally a puddle with its own reflections and ripples. Drive wetness from sources: distance above the waterline with a band that moves with the tide and waves, rain accumulation over time, and drying back once the source stops. Store it so it can vary across a surface, for example in vertex colours or a world-space mask, and let height maps fill low points first so puddles form in cracks. Then list the materials that should not darken, and how to keep wet surfaces readable in dim light.',
    why:
      'Separating damp from flooded and scaling by porosity is what avoids the plastic look. Driving the effect from tide and rain sources, with drying, makes it respond to the world instead of being painted on.',
    watchOut:
      'Very glossy wet surfaces reflect bright lights strongly and can alias or flicker. Check specular stability in motion once wetness is on.',
    related: ['rain-rendering', 'foam-whitecaps', 'specular-aliasing'],
    tags: ['rendering', 'materials', 'water', 'weather', 'pbr'],
  },

  {
    id: 'underwater-scattering',
    name: 'Underwater Scattering and Absorption',
    aka: ['underwater rendering', 'water colour absorption', 'underwater fog', 'Snell\'s window'],
    origin: 'Optics of water: light is absorbed per wavelength, with red lost first, and scattered by particles; rendered with the participating media model',
    domains: ['games', 'engineering'],
    intents: ['explain', 'structure'],
    oneLiner:
      'Render underwater views by absorbing light per colour channel with distance, so reds vanish first, and adding scattered light from the water itself, instead of a single blue fog tint.',
    useWhen: [
      'going underwater just tints the screen blue',
      'red objects look just as red at the bottom of the sea as at the surface',
      'clear tropical water and a murky lake look the same in our game',
      'the water surface seen from below looks like the one from above',
    ],
    prompt:
      'Design the underwater look as a participating medium. Give separate absorption coefficients for red, green and blue so red disappears within a few metres and blue travels furthest, and a scattering coefficient that controls murkiness. Apply absorption twice: along the path from the surface down to the object, which sets how much light reaches it, and from the object to the camera. Add in-scattered light from the water so distant objects fade to the water colour, not to black. Provide presets for clear ocean, coastal green water and a muddy river in terms of these coefficients. Then handle the surface seen from below: total internal reflection beyond the critical angle of roughly 49 degrees for water, so the sky is only visible through a circular window overhead, and caustics on the sea floor. Say how the transition works when the camera crosses the waterline.',
    why:
      'Per-channel absorption applied on both legs of the light path is what gives the real colour shift. Mentioning Snell\'s window and the waterline crossing catches two details that make underwater scenes look fake when skipped.',
    watchOut:
      'Physically correct murk can make navigation hard. Keep visibility tuned for gameplay and make important objects stay readable at the distances players need.',
    related: ['participating-media', 'refraction', 'fft-ocean'],
    tags: ['rendering', 'water', 'volumetrics', 'optics', 'underwater'],
  },

  {
    id: 'refraction',
    name: 'Refraction',
    aka: ['Snell\'s law', 'screen-space refraction', 'index of refraction', 'IOR'],
    origin: 'Optics; Snell\'s law describes how light bends at the boundary between two media',
    domains: ['games', 'engineering'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'Bend the view through glass and water according to the index of refraction, and balance it against reflection with the Fresnel term, so transparent surfaces distort what is behind them believably.',
    useWhen: [
      'the glass and water look like transparent plastic sheets',
      'objects in front of the water show up distorted inside it',
      'the distortion through the window stops at the edge of the screen',
      'looking across the lake at a low angle it should be all reflection and it is see-through',
    ],
    prompt:
      'Implement and audit refraction for this game\'s transparent surfaces. Use real indices of refraction, about 1.33 for water and about 1.5 for glass, and combine refraction with reflection using the Fresnel term so grazing angles become mostly reflective. For screen-space refraction, sample the scene behind the surface with an offset from the surface normal and thickness, and handle the two artefacts it always has: objects in front of the surface leaking into the refracted image, fixed by rejecting samples whose depth is closer than the surface, and the missing data at screen edges, fixed by fading or clamping. Tint and darken the refracted image by absorption along the path through the medium, using depth difference as thickness. Then say where screen space is not enough, such as thick lenses or looking through several layers of glass, and what fallback, such as a reflection probe or ray tracing, you would use.',
    why:
      'Naming the foreground leak and the screen edge problem forces fixes for the two artefacts that give screen-space refraction away. Pairing it with Fresnel and absorption makes the surface read as a material rather than a distortion filter.',
    watchOut:
      'Screen-space refraction is a convincing cheat, not optics. Strong distortion near the camera will expose its limits, so keep offsets modest.',
    related: ['underwater-scattering', 'fft-ocean', 'participating-media'],
    tags: ['rendering', 'optics', 'water', 'glass', 'transparency'],
  },

  {
    id: 'tone-mapping',
    name: 'Tone Mapping',
    aka: ['ACES', 'AgX', 'filmic tone mapping', 'display transform', 'HDR to SDR'],
    origin: 'Image reproduction and film practice; ACES is the Academy of Motion Picture Arts and Sciences colour system, and AgX is the view transform Blender adopted as its default in version 4.0',
    domains: ['games', 'design'],
    intents: ['explain', 'decide'],
    oneLiner:
      'Compress the scene\'s high dynamic range into what a display can show with a smooth curve, deciding how highlights roll off and how bright colours desaturate, so bright light looks bright instead of clipped.',
    useWhen: [
      'bright lights clip into flat white blobs',
      'the sunset turns into neon yellow and cyan when it gets bright',
      'the image looks washed out and grey when I reduce exposure',
      'our blue fire turns purple when it gets intense',
      'the game looks different on an HDR television',
    ],
    prompt:
      'Choose and configure a tone mapping operator for this game. Compare at least a simple per-channel curve, an ACES-style filmic curve and AgX on three test images: a saturated light source pushed several stops over, a skin tone in shade, and a neutral grey ramp. For each, describe what happens to highlights, how saturated colours shift in hue as they brighten, and how much contrast is added in the mid-tones. Pick one with reasons, and state where it sits in the pipeline: after exposure and bloom, before colour grading or with grading baked into it, and before UI, which is composited in display space. Then design the HDR display path separately, since an HDR output needs a different curve with the display\'s peak brightness as a parameter, and say how artists check that SDR and HDR versions match in intent.',
    why:
      'Testing on a saturated over-exposed light is the step that exposes hue shifts, which is the main practical difference between operators. Separating the HDR output path stops a single curve from being stretched to a job it cannot do.',
    watchOut:
      'Changing the tone mapper late changes every asset\'s look. Choose early and lock it, or plan time for a lighting and material pass afterwards.',
    related: ['eye-adaptation', 'colour-grading-lut', 'bloom', 'physical-camera', 'hdr-rendering'],
    tags: ['rendering', 'colour', 'hdr', 'post processing', 'look development'],
  },

  {
    id: 'eye-adaptation',
    name: 'Eye Adaptation',
    aka: ['auto exposure', 'automatic exposure', 'exposure adaptation', 'histogram metering'],
    origin: 'Real-time rendering practice modelled on the human visual system and camera auto exposure',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Meter the brightness of the rendered image and adjust exposure gradually over time, as eyes and cameras do, so walking from a dark cave into sunlight briefly dazzles and then settles.',
    useWhen: [
      'walking from indoors to outdoors is either blinding or pitch black',
      'the brightness pumps up and down when a bright light crosses the screen',
      'a muzzle flash makes the whole scene go dark for a moment',
      'the cave is so bright with auto exposure that it no longer feels dark',
      'the same room looks different depending on where I point the camera',
    ],
    prompt:
      'Design the automatic exposure for this game. Build a luminance histogram of the frame in log space and meter from a percentile range, for example ignoring the darkest and brightest few percent, so a small bright light or a black UI region does not swing the result. Weight the centre of the screen more than the edges. Adapt over time with different speeds for getting brighter and darker, and say why they differ. Clamp exposure between a minimum and maximum so dark places stay dark and bright places do not get artificially dimmed, and let designers override these limits per area. Add an exposure compensation value for art direction. Then list events that should not trigger adaptation, such as muzzle flashes, explosions and UI overlays, and how to exclude them, and describe a debug view showing the histogram and current exposure.',
    why:
      'Percentile metering and clamped limits are the two instructions that stop pumping and keep darkness dark. Listing events to exclude prevents the familiar flash-then-dark artefact in combat.',
    watchOut:
      'Auto exposure fights deliberate lighting. Cinematics and horror spaces often need fixed exposure, so make the system easy to lock.',
    related: ['physical-camera', 'tone-mapping', 'temporal-stability'],
    tags: ['rendering', 'exposure', 'hdr', 'post processing', 'camera'],
  },

  {
    id: 'colour-grading-lut',
    name: 'Colour Grading LUT',
    aka: ['color grading', 'colour grading', 'lookup table', '3D LUT', 'colour correction'],
    origin: 'Film and video post-production practice, adopted by games as a 3D lookup texture applied in a single pass',
    domains: ['games', 'design'],
    intents: ['structure', 'plan'],
    oneLiner:
      'Bake all colour adjustments into a small 3D lookup table that maps every input colour to an output colour, so artists can grade the game in familiar tools and the GPU applies it in one texture fetch.',
    useWhen: [
      'artists want the game to look like their reference grade from the photo editor',
      'every area needs its own mood and we keep adding shader parameters',
      'the colour adjustments cost several passes per frame',
      'the grade looks right in screenshots and banded in the game',
      'night and day need different colour treatments that blend smoothly',
    ],
    prompt:
      'Set up a colour grading pipeline using a 3D lookup table. Say what size you use, such as 32 cubed, and which colour space the table is indexed in, preferring a log or tone-mapped space so the whole range is covered with even precision. Give the artist workflow: render a screenshot with a neutral identity table embedded in it, grade the screenshot in an external tool, then extract the table from the graded image so whatever the tool did is captured exactly. Say how tables blend between areas, times of day and gameplay states, and how to avoid banding with too small a table or with 8-bit storage. Then state the order relative to exposure, tone mapping and UI, and what must not be graded, such as UI colours that carry meaning and colour-blind palettes, which a strong grade can break.',
    why:
      'The embedded identity table trick lets artists use any grading tool without anyone reimplementing its maths. Calling out UI and colour-blind palettes stops a mood grade from breaking information that relies on colour.',
    watchOut:
      'A table cannot react to local context; it applies the same mapping everywhere. Strong grades can crush shadows or push skin tones, so review on calibrated and uncalibrated screens.',
    related: ['tone-mapping', 'white-balance', 'blue-noise-dithering', 'accessibility-audit'],
    tags: ['colour', 'post processing', 'look development', 'art pipeline', 'lut'],
  },

  {
    id: 'white-balance',
    name: 'White Balance',
    aka: ['colour temperature', 'chromatic adaptation', 'colour balance', 'temperature and tint'],
    origin: 'Photography and colour science; the eye adapts to the colour of the light source, and cameras imitate this with white balance',
    domains: ['games', 'design'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'Shift the image so that the dominant light reads as neutral, set as a colour temperature and tint and applied as a chromatic adaptation, so warm interiors and blue shade look natural instead of strongly tinted.',
    useWhen: [
      'indoor scenes under lamps look orange like an old photo',
      'everything in the shade looks strongly blue',
      'artists keep tinting textures to compensate for the lighting colour',
      'whites never look white in our scenes',
    ],
    prompt:
      'Add white balance to this game\'s camera. Express it as a colour temperature in Kelvin plus a green to magenta tint, and apply it as a chromatic adaptation in a cone response space such as with the Bradford or von Kries method, in linear light before tone mapping, rather than as an RGB multiply after it. Decide whether the balance is fixed per scene by artists, driven automatically from the dominant light, or a mix with limits. Explain why full automatic correction is usually wrong for games: a candlelit room should still feel warm and a moonlit night should still feel cool, so correct only part of the way. Then check that materials are authored under neutral light so artists stop baking compensation into textures, and describe a test with a grey card under each light type.',
    why:
      'Specifying chromatic adaptation in linear light, rather than an RGB tint, gives correct results across the range. The partial correction instruction keeps the mood of warm and cool lighting instead of flattening it.',
    watchOut:
      'White balance and colour grading overlap. Decide which one owns the overall tint, or artists will fight each other\'s changes.',
    related: ['colour-grading-lut', 'tone-mapping', 'physical-camera'],
    tags: ['colour', 'camera', 'post processing', 'lighting', 'colour science'],
  },

  {
    id: 'physical-camera',
    name: 'Physical Camera',
    aka: ['aperture shutter ISO', 'exposure triangle', 'EV100', 'physically based camera', 'exposure value'],
    origin: 'Photography\'s exposure triangle, adopted by physically based renderers such as the camera model in Frostbite\'s 2014 "Moving Frostbite to PBR" course notes',
    domains: ['games', 'engineering'],
    intents: ['explain', 'structure'],
    oneLiner:
      'Drive exposure, depth of field, motion blur and noise from real camera settings of aperture, shutter speed and sensitivity, so lights can use physical units and the camera effects stay consistent with each other.',
    useWhen: [
      'our light intensities are arbitrary numbers that only work in one level',
      'the sun has to be set to 3 to look right and the lamps to 0.2',
      'depth of field and exposure are tuned separately and contradict each other',
      'cinematics look nothing like the photographic references we gave the artists',
    ],
    prompt:
      'Introduce a physical camera model into this renderer. Define exposure from aperture as an f-number, shutter time in seconds and ISO, using the exposure value at ISO 100, EV100 equals log2 of N squared over t minus log2 of ISO over 100, and show how that converts to the multiplier applied to scene luminance. Switch lights to physical units, such as lux for the sun and lumens or candela for lamps, and give a table of typical real-world values for sunlight, overcast sky, an office and a candle, so artists start from reality. Link the other effects to the same settings: aperture sets depth of field, shutter time sets motion blur length, and ISO can set sensor noise. Then say where to break physics for gameplay, such as never letting a wide aperture blur the aiming target, and how auto exposure works in EV100 terms.',
    why:
      'Giving the EV100 formula and a real light table anchors the system in numbers artists can look up. Linking all effects to one set of settings removes the contradictions between separately tuned effects.',
    watchOut:
      'Real-world light ranges are enormous, which strains precision and makes emissive materials hard to author. Use physical values as a starting point and allow artistic multipliers.',
    related: ['eye-adaptation', 'depth-of-field', 'motion-blur', 'film-grain', 'tone-mapping'],
    tags: ['rendering', 'camera', 'exposure', 'pbr', 'lighting units'],
  },

  {
    id: 'depth-of-field',
    name: 'Depth of Field',
    aka: ['bokeh', 'DoF', 'focus blur', 'circle of confusion'],
    origin: 'Photographic optics; the circle of confusion describes how a point out of focus spreads into a disc',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Blur what is in front of and behind the focus distance by the size of each point\'s circle of confusion, with out-of-focus highlights spreading into shaped bokeh, to direct the eye and suggest scale.',
    useWhen: [
      'everything in the cinematic is equally sharp and nothing draws the eye',
      'the blurred foreground has a hard sharp outline around it',
      'out of focus lights are soft smudges instead of nice round discs',
      'focus shifts feel jarring in cutscenes',
      'players complain the background is blurry during gameplay',
    ],
    prompt:
      'Design depth of field for this game. Compute a circle of confusion per pixel from focal length, aperture and focus distance, and split the image into near and far fields so out-of-focus foreground blurs over sharp background instead of being cut off at its silhouette. Choose a gather or scatter approach, say how bright highlights become shaped bokeh with the aperture blade count, and how you avoid sharp objects bleeding into blurred ones. Give focus behaviour separately for gameplay and cinematics: how focus is chosen, how fast it pulls, and that the aiming target and UI must never blur. Add a settings option to turn gameplay depth of field off, and state the cost at each quality level.',
    why:
      'Splitting near and far fields is the instruction that fixes the hard foreground outline, the most visible artefact. Separating gameplay from cinematics, with an off option, stops a cinematic effect from making play harder.',
    watchOut:
      'Gameplay blur hides information and some players find constant refocusing tiring. Keep it subtle during play and always offer an off setting.',
    related: ['physical-camera', 'bloom', 'motion-blur', 'accessibility-audit'],
    tags: ['camera', 'post processing', 'bokeh', 'cinematics', 'focus'],
  },

  {
    id: 'motion-blur',
    name: 'Motion Blur',
    aka: ['per-object motion blur', 'camera motion blur', 'shutter angle', 'velocity blur'],
    origin: 'Film and photography, where the shutter stays open for part of each frame; reproduced in games from per-pixel motion vectors',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Smear moving objects and camera motion along their screen-space velocity over a simulated shutter time, so fast motion reads as smooth movement instead of a series of sharp stills.',
    useWhen: [
      'fast spinning wheels and swords look choppy',
      'turning the camera quickly makes the whole screen smear',
      'players say the game makes them feel sick when they look around',
      'moving characters have a sharp halo where the background should be blurred',
      'the blur looks fine at 30 frames per second and wrong at 120',
    ],
    prompt:
      'Design motion blur for this game. Use per-pixel motion vectors and blur along them with a length set by shutter time as a fraction of the frame, such as a 180 degree shutter, and say how that length is defined when frame rate changes. Separate per-object blur from camera rotation blur and give each its own strength, because camera blur is the main cause of discomfort. Use a reconstruction approach that handles edges, so a moving object blurs over the background and the background does not blur over a still object, and clamp the maximum length. Exclude the UI, the crosshair and the player\'s weapon if it fights aiming. Then add separate settings to turn camera blur and object blur off, and default camera blur to low or off.',
    why:
      'Splitting camera and object blur, with separate toggles, keeps the effect that sells speed while letting players remove the part that causes nausea. The frame rate instruction stops the blur from being wrong on high refresh displays.',
    watchOut:
      'Camera motion blur is a common cause of motion sickness and eye strain. Use sparingly, never force it on, and include it in any comfort or accessibility settings menu.',
    related: ['motion-vectors', 'physical-camera', 'accessibility-audit', 'rain-rendering'],
    tags: ['camera', 'post processing', 'motion', 'accessibility', 'comfort'],
  },

  {
    id: 'bloom',
    name: 'Bloom',
    aka: ['glare', 'glow', 'light bleed', 'highlight bloom'],
    origin: 'Optics of lenses and the eye, where scattering spreads bright light into its surroundings; standard real-time post-processing effect',
    domains: ['games', 'design'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Spread a small fraction of very bright light into its surroundings with a wide, multi-scale blur, as lenses and eyes do, so the brightest parts of the image read as brighter than the display can show.',
    useWhen: [
      'the whole screen glows and looks foggy',
      'bright lights do not feel bright because the display is already at white',
      'the glow pops in and out as things cross a brightness threshold',
      'small sparkles flicker with a big glow around them',
      'the glow has a blocky or boxy shape',
    ],
    prompt:
      'Design the bloom for this game. Run it on HDR scene colour before tone mapping, using a chain of downsampled and upsampled images with a wide, smooth filter so the result looks like real scattering rather than a box blur. Avoid a hard brightness threshold, which makes glow pop as things cross it; instead blend in a small fixed percentage of all light, so only very bright pixels produce visible glow. Stabilise small bright pixels in the first downsample, for example by weighting by inverse luminance, so single sparkling pixels do not flicker into large flashing halos. Give a dirt mask or lens texture as optional. Then set intensity so a typical scene does not visibly glow, and explain how bloom interacts with eye adaptation and with emissive materials authored in physical units.',
    why:
      'Dropping the threshold for a fixed blend and stabilising the first downsample are the two instructions that stop popping and flickering. Asking that a typical scene not visibly glow pushes against the common overdone look.',
    watchOut:
      'Bloom is the easiest effect to overdo and lowers contrast everywhere. Strong glow can reduce readability for players with low vision, so keep it modest and let players reduce it.',
    related: ['tone-mapping', 'lens-flare', 'halation', 'temporal-stability'],
    tags: ['post processing', 'hdr', 'glow', 'camera', 'look development'],
  },

  {
    id: 'lens-flare',
    name: 'Lens Flare',
    aka: ['flare ghosts', 'starburst', 'anamorphic streaks', 'sun flare'],
    origin: 'Camera optics, where bright light reflects between lens elements to form ghosts and diffracts around aperture blades to form starbursts',
    domains: ['games', 'design'],
    intents: ['structure', 'critique'],
    oneLiner:
      'Add the ghosts, starbursts and streaks that real lenses produce around very bright lights, gated by whether the light is actually visible, to suggest a camera and the intensity of a light source.',
    useWhen: [
      'the sun shines through walls with a flare in front of everything',
      'the flare stays at full strength when the sun goes behind a tree',
      'every small light in the level has a big flare and it looks cheap',
      'players complain they cannot see enemies when looking towards the sun',
    ],
    prompt:
      'Design lens flares for this game and use them sparingly. Choose between sprite flares placed along the line from the light through the screen centre, which are cheap and art-directable, and a screen-space approach that generates ghosts from bright pixels, which handles every light automatically but is harder to control. Gate visibility by the fraction of the light that is not occluded, measured over a small area, and fade it smoothly over a few frames so it does not pop. Shape starbursts by the same aperture blade count used for bokeh. Restrict flares to a short list of very bright sources, such as the sun and a few hero lights. Then cap brightness so the flare never covers gameplay-critical information, and add a setting to turn flares off.',
    why:
      'Occlusion-gated visibility with a fade is the instruction that stops flares showing through walls, the most common bug. Limiting it to a few sources keeps it from cheapening the image.',
    watchOut:
      'Flares imply a camera, which does not suit every first-person game, and they can block vision when looking towards the light. Use sparingly and include an off toggle.',
    related: ['bloom', 'depth-of-field', 'accessibility-audit'],
    tags: ['post processing', 'camera', 'lens effects', 'vfx', 'art direction'],
  },

  {
    id: 'chromatic-aberration',
    name: 'Chromatic Aberration',
    aka: ['colour fringing', 'RGB split', 'lateral chromatic aberration', 'colour fringes'],
    origin: 'Lens optics: glass bends different wavelengths by different amounts, so colours do not focus to the same point',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Offset the colour channels slightly towards the edges of the frame, as imperfect lenses do, to suggest a real camera or to mark a state such as damage, at the cost of image clarity.',
    useWhen: [
      'the edges of the screen have red and blue fringes and players hate it',
      'the art director wants a cinematic camera look',
      'text near the screen edge looks blurry and doubled',
      'we want a hit or poisoned state to feel disorienting',
    ],
    prompt:
      'Add colour fringing to this game as a controlled, optional effect. Scale the channel offset by distance from the screen centre so the middle stays sharp, keep the maximum to a pixel or two at the edges at 1080p and scale it with resolution, and use several samples along the offset rather than a hard RGB split, so it reads as a lens rather than a broken display. Apply it after the main image and before UI, so text and icons are never fringed. Decide whether it is constant or only used for brief states such as taking damage, and if so how it fades. Then add an off setting, default it to off or very low, and check its interaction with upscaling and sharpening, which can exaggerate fringes.',
    why:
      'Keeping the centre sharp, capping the offset in pixels and excluding UI are the instructions that stop the effect from blurring what players need to read. The off default reflects how many players dislike it.',
    watchOut:
      'Fringing reduces clarity and can cause eye strain or discomfort for some players. Use sparingly, never on UI, and always provide an off toggle.',
    related: ['lens-distortion', 'vignetting', 'film-grain', 'accessibility-audit'],
    tags: ['post processing', 'lens effects', 'camera', 'accessibility', 'comfort'],
  },

  {
    id: 'vignetting',
    name: 'Vignetting',
    aka: ['vignette', 'edge darkening', 'lens falloff', 'corner shading'],
    origin: 'Camera optics, where less light reaches the edges of the frame; long used by photographers and painters to focus attention',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Darken the corners of the frame gently, as lenses do, to pull the eye towards the centre, or use a stronger pulse to communicate a state such as low health.',
    useWhen: [
      'the image feels flat and the eye wanders to the corners',
      'the edges of the screen are so dark I cannot see enemies there',
      'the low health red border makes it hard to see anything',
      'the corners look grey and muddy in dark scenes',
    ],
    prompt:
      'Design the edge darkening in this game. Use a smooth falloff based on distance from centre, corrected for aspect ratio so it does not stretch on ultrawide screens, and apply it in linear light before tone mapping so it darkens like a lens instead of laying a grey film over dark scenes. Keep the base strength subtle, only noticeable when toggled off. Separately design any gameplay vignette, such as for damage or stealth: what it means, how it animates and its maximum strength, and check it does not hide threats at the screen edge or rely only on red to communicate. Then add a setting to turn off both the camera and gameplay versions, or replace the gameplay version with another cue.',
    why:
      'Aspect correction and applying it before tone mapping are the details that keep it subtle on every screen. Separating the camera look from gameplay signals, and checking red-only signals, stops it from becoming an accessibility problem.',
    watchOut:
      'Strong vignettes hide information at the screen edges and red damage borders fail for colour-blind players. Use sparingly and provide an off toggle.',
    related: ['chromatic-aberration', 'visual-hierarchy', 'accessibility-audit', 'tone-mapping'],
    tags: ['post processing', 'lens effects', 'camera', 'accessibility', 'composition'],
  },

  {
    id: 'film-grain',
    name: 'Film Grain',
    aka: ['sensor noise', 'grain', 'noise overlay', 'photographic grain'],
    origin: 'Photographic film and digital sensors, whose grain and noise are part of how filmed images look',
    domains: ['games', 'design'],
    intents: ['critique', 'structure'],
    oneLiner:
      'Overlay fine, moving noise that varies with brightness, as film and camera sensors produce, to add texture, hide banding and make a clean render feel photographed.',
    useWhen: [
      'the image looks too clean and computer generated',
      'smooth gradients in the sky show bands',
      'the grain looks like dirt stuck on the screen',
      'the stream video turns into a blocky mess when the grain is on',
      'players ask how to turn off the noise filter',
    ],
    prompt:
      'Design film grain for this game. Generate it fresh every frame, never as a static texture, and keep it fine, about one pixel at output resolution, applied after tone mapping and upscaling so it is not blurred or magnified. Vary its strength with brightness, stronger in mid-tones and weaker in deep shadow and bright highlight, and decide whether it is in luminance only or has colour. Explain that a small amount doubles as dithering to hide banding. Warn about video compression: grain is costly to encode, so streams and recordings can turn blocky, and players who stream need a way to turn it off. Then add a strength slider that goes to zero, and keep it off UI.',
    why:
      'Regenerating per frame and applying after upscaling avoid the dirty-screen and blurred-noise looks. Raising the streaming cost surfaces a practical reason players turn grain off.',
    watchOut:
      'Many players dislike grain and it can reduce clarity, especially for low vision. Use sparingly and always provide a slider to zero or an off toggle.',
    related: ['blue-noise-dithering', 'physical-camera', 'chromatic-aberration', 'accessibility-audit'],
    tags: ['post processing', 'lens effects', 'noise', 'camera', 'accessibility'],
  },

  {
    id: 'lens-distortion',
    name: 'Lens Distortion',
    aka: ['barrel distortion', 'pincushion distortion', 'fisheye', 'panini projection'],
    origin: 'Camera optics, where real lenses bend straight lines; the Brown-Conrady model is a standard way to describe it',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Warp the rendered image radially to imitate a real lens, or to reduce the stretching of a wide field of view, while keeping aiming, UI and picking consistent with what the player sees.',
    useWhen: [
      'with a wide field of view the edges of the screen are stretched',
      'we want the camera to feel like a bodycam or a fisheye lens',
      'the bullets do not go where the crosshair appears to point after warping',
      'black corners appear when the image is warped',
      'clicking on an object near the edge selects the wrong thing',
    ],
    prompt:
      'Add lens distortion to this game\'s camera. Choose the model, such as a radial polynomial for barrel or pincushion, or a Panini-style projection for reducing stretching at wide fields of view, and give the parameters. Render with enough overscan that warping never pulls in black corners, and say how much extra resolution that costs. Then keep gameplay consistent: anything that maps between screen and world, such as aim rays, mouse picking, world-space UI markers and screen-space effects, must use the same distortion, or the crosshair will lie. Keep the HUD undistorted. Finally, include a setting to reduce or disable it, since strong distortion during camera motion can cause discomfort.',
    why:
      'The instruction to route aim rays and picking through the same mapping catches the bug where the warped image and the game disagree. Overscan stops the black corners that show up on the first test.',
    watchOut:
      'Strong distortion during camera movement is a known motion sickness trigger. Use sparingly, keep the centre nearly rectilinear and provide an off toggle.',
    related: ['chromatic-aberration', 'vignetting', 'accessibility-audit'],
    tags: ['camera', 'post processing', 'lens effects', 'projection', 'comfort'],
  },

  {
    id: 'halation',
    name: 'Halation',
    aka: ['film halation', 'red halo', 'highlight halo', 'film glow'],
    origin: 'Photographic film, where bright light passes through the emulsion, reflects off the film base and exposes the red-sensitive layer again, leaving a reddish glow around highlights',
    domains: ['games', 'design'],
    intents: ['explain', 'critique'],
    oneLiner:
      'Add the warm reddish glow that forms around bright highlights on film, as distinct from neutral bloom, to give a render a filmic quality.',
    useWhen: [
      'the art director wants it to look shot on film and the grain alone is not enough',
      'our glow looks digital and neutral compared to the film references',
      'bright edges against dark backgrounds feel too clinical',
      'everything has a red outline after we tried a film look',
    ],
    prompt:
      'Add film halation to this game\'s post-processing as a separate effect from bloom. Isolate only very bright highlights, blur them by a small radius, and add the result back tinted towards red and orange, because on film the reflected light mostly re-exposes the red-sensitive layer. Keep it tight around high-contrast edges such as lights against a night sky, not spread over the whole image like bloom. Run it in HDR before tone mapping and give the tint, radius and threshold as parameters. Compare the result side by side with bloom so the two read as different, and decide whether both are needed. Then set a strength that is only visible in the brightest edges and make it part of an optional film look preset that can be turned off.',
    why:
      'Explaining the physical cause leads to the right tint and the right radius, which is what separates it from bloom. The side-by-side check stops two glows from stacking into mush.',
    watchOut:
      'Halation is a stylistic choice that suits a filmic look and clashes with clean or stylised art. Overdone, it reads as red outlines rather than film.',
    related: ['bloom', 'film-grain', 'tone-mapping'],
    tags: ['post processing', 'film look', 'look development', 'glow', 'camera'],
  },

  {
    id: 'taa',
    name: 'Temporal Anti-Aliasing',
    aka: ['TAA', 'temporal supersampling', 'ghosting', 'TAA ghosting', 'history clamping'],
    origin: 'Real-time rendering practice; Brian Karis\'s 2014 SIGGRAPH talk on high quality temporal supersampling in Unreal Engine 4 is a standard reference',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Jitter the camera by a sub-pixel amount every frame and blend each frame with reprojected history, so detail accumulates over time into a smooth image, while rejecting history that no longer matches.',
    useWhen: [
      'the image looks blurry and soft since we turned on anti-aliasing',
      'moving characters leave trails or smears behind them',
      'thin wires and fences still shimmer in motion',
      'particles and animated textures smear into a mess',
      'textures look blurrier than they do in the editor',
    ],
    prompt:
      'Implement or audit temporal anti-aliasing for this renderer. Jitter the projection each frame with a low discrepancy sequence such as Halton 2,3 over 8 or 16 frames, and remove the jitter from motion vectors. Reproject history using motion vectors from every moving thing, including skinned meshes and particles. Reject or clamp stale history by constraining it to the range of colours in the current pixel\'s neighbourhood, ideally in YCoCg space, which is what removes trails. Filter history with a sharp kernel such as Catmull-Rom so it does not blur over time, and set a negative texture mip bias to recover texture sharpness lost to accumulation. Handle what has no correct motion, such as transparent effects and scrolling textures, with a mask that reduces history weight there. Then list the expected artefacts, which are ghosting, blur, disocclusion noise and shimmer on thin geometry, and give a debug view for each.',
    why:
      'Neighbourhood clamping and the negative mip bias are the two details most first implementations miss, and they account for most ghosting and blur complaints. Listing artefacts with debug views makes problems diagnosable instead of anecdotal.',
    watchOut:
      'Temporal techniques trade aliasing for softness and motion artefacts. Some players find the softness worse than the aliasing, so offer a sharpening control and, where feasible, another anti-aliasing option.',
    related: ['motion-vectors', 'disocclusion', 'temporal-upscaling', 'spatial-anti-aliasing', 'temporal-stability'],
    tags: ['rendering', 'anti-aliasing', 'temporal', 'post processing', 'image quality'],
  },

  {
    id: 'temporal-upscaling',
    name: 'Temporal Upscaling',
    aka: ['TAAU', 'DLSS', 'FSR', 'XeSS', 'super resolution', 'temporal super resolution'],
    origin: 'Real-time rendering practice; vendor implementations include NVIDIA DLSS, AMD FSR and Intel XeSS',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Render at a lower resolution with jittered sampling and accumulate samples over time into a higher output resolution, trading some motion artefacts for a large performance gain.',
    useWhen: [
      'we cannot hit frame rate at 4K and native resolution is too expensive',
      'the upscaled image looks fine still and falls apart in motion',
      'particles and transparent effects shimmer after we enabled the upscaler',
      'UI text is blurry since we added an upscaler',
      'textures look blurry at the performance preset',
    ],
    prompt:
      'Integrate temporal upscaling into this renderer, whether a vendor library or our own. List the inputs the upscaler needs and confirm each is correct: jittered colour at render resolution, depth, motion vectors for every moving object, the jitter offset, exposure, and a reactive or transparency mask for effects that have no reliable motion. Set the texture mip bias to the log2 of render resolution over output resolution, slightly more negative if needed, so textures are sampled at output detail. Run post effects that need full resolution, such as film grain and UI, after upscaling, and say which effects run before it. Reset history on camera cuts. Then define the quality presets with their render scale and frame cost, and describe how you will test in motion, with fast camera turns, particles and thin geometry, rather than with still screenshots.',
    why:
      'Listing the inputs to verify catches the most common cause of upscaler artefacts, which is bad or missing motion vectors and masks. The mip bias formula and the post-upscale ordering fix blurry textures and UI.',
    watchOut:
      'Upscalers hide low render resolution in still images and reveal it in motion. Judge quality from captured video of gameplay, not from screenshots.',
    related: ['taa', 'motion-vectors', 'mip-mapping', 'disocclusion', 'performance-budget', 'dynamic-resolution-upscaling'],
    tags: ['rendering', 'upscaling', 'performance', 'temporal', 'image quality'],
  },

  {
    id: 'spatial-anti-aliasing',
    name: 'Spatial Anti-Aliasing',
    aka: ['MSAA', 'FXAA', 'SMAA', 'multisample anti-aliasing', 'morphological anti-aliasing'],
    origin: 'Real-time rendering practice; FXAA was developed by Timothy Lottes at NVIDIA and SMAA by Jorge Jimenez and colleagues',
    domains: ['games', 'engineering'],
    intents: ['decide', 'explain'],
    oneLiner:
      'Smooth jagged edges within a single frame, either by taking extra coverage samples per pixel in hardware or by detecting edges in the finished image and blending across them, without relying on history.',
    useWhen: [
      'edges have jaggies and we cannot use temporal methods because of the blur',
      'our VR or fast competitive game needs crisp edges with no smearing',
      'the cheap anti-aliasing blurs the text and textures',
      'turning on multisampling did nothing for the shimmering highlights',
      'deferred rendering makes multisampling very expensive',
    ],
    prompt:
      'Choose a non-temporal anti-aliasing method for this game. Compare MSAA, FXAA and SMAA on the same scene: what kind of aliasing each fixes, its cost at our resolution, and its compatibility with our renderer. Be explicit that MSAA only smooths geometry edges, not aliasing inside shaders such as specular sparkle or alpha-tested foliage unless alpha to coverage is used, and that it is expensive with deferred shading. Note that post-process methods work on the final image and can blur text and fine textures, so they must run before UI. Then recommend one, or a combination with a temporal method, and list the cases it still will not handle, along with what fixes those at the source, such as specular anti-aliasing and mip mapping.',
    why:
      'Forcing a statement of what each method cannot fix stops teams expecting edge anti-aliasing to cure shader aliasing. Pointing to source fixes moves the effort to where it pays off.',
    watchOut:
      'No single method fixes all aliasing. Many visible problems come from content, so fix them in shaders and assets rather than piling on more filtering.',
    related: ['taa', 'specular-aliasing', 'mip-mapping'],
    tags: ['rendering', 'anti-aliasing', 'image quality', 'post processing', 'vr'],
  },

  {
    id: 'disocclusion',
    name: 'Disocclusion',
    aka: ['history rejection', 'newly revealed pixels', 'reprojection failure', 'history invalidation'],
    origin: 'Real-time rendering practice for any technique that reuses previous frames, such as temporal anti-aliasing, upscaling, denoising and frame generation',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Detect pixels that were hidden in the previous frame and have just come into view, which have no valid history, and treat them differently so temporal techniques do not smear stale data into them.',
    useWhen: [
      'there is a noisy or blurry outline behind characters when they move',
      'when an object moves away the area it uncovers looks wrong for a few frames',
      'after a camera cut the image is a mess for half a second',
      'ray traced reflections fizz around the edges of moving things',
      'opening a door shows a smear of the door in the room behind it',
    ],
    prompt:
      'Audit how this renderer handles newly revealed pixels in every temporal pass, such as anti-aliasing, upscaling, denoising and reprojected effects. For each pass, say how it detects that history is invalid: comparing reprojected depth against current depth with a tolerance that scales with distance, comparing normals, checking object or material IDs, and noting when the reprojected position falls off screen. Say what it does on detection: reset the accumulation weight, increase spatial filtering to hide the low sample count, and for denoisers widen the filter radius until history builds up again. Reset all histories on camera cuts and teleports. Then add a debug view that colours pixels by history length, and test with fast lateral motion past a thin object, where disocclusion is worst.',
    why:
      'Treating detection and response as separate steps, per pass, makes it clear where each artefact comes from. The history length debug view turns a vague smear into something measurable.',
    watchOut:
      'Over-eager rejection throws away good history and makes the image noisy or aliased. Tune tolerances in motion and on slopes, where depth changes legitimately.',
    related: ['taa', 'motion-vectors', 'denoising-svgf', 'temporal-upscaling'],
    tags: ['rendering', 'temporal', 'reprojection', 'artefacts', 'image quality'],
  },

  {
    id: 'motion-vectors',
    name: 'Motion Vectors',
    aka: ['velocity buffer', 'screen-space velocity', 'per-pixel motion'],
    origin: 'Real-time rendering practice; the shared input for temporal anti-aliasing, upscaling, motion blur and denoising',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Write, for every pixel, where that surface was on screen in the previous frame, so temporal effects can find its history and motion blur knows which way to smear.',
    useWhen: [
      'animated characters smear but static walls look fine',
      'particles and foliage leave trails since we enabled the upscaler',
      'the edges of moving objects have halos or flicker',
      'motion blur goes the wrong way on spinning objects',
      'the vehicle wheels ghost badly',
    ],
    prompt:
      'Audit the motion vectors in this renderer. List every type of moving content and confirm each writes correct vectors: camera motion for static geometry, object transforms using last frame\'s matrix, skinned meshes using last frame\'s bone matrices, vertex animation such as wind on foliage using last frame\'s time, particles, and anything moved by the CPU after the previous frame was rendered. Make sure jitter is removed and the convention, units and direction are documented, since a sign or scale error is a common bug. Say how translucent and UV-scrolling surfaces are handled, usually with a mask instead of vectors. When sampling, dilate to the vector of the nearest depth in a 3 by 3 neighbourhood so edges use the foreground object\'s motion. Then add a debug view that visualises vectors and a test scene with every content type moving.',
    why:
      'The content type checklist catches the usual culprits, such as foliage wind and skinned meshes with missing previous transforms. Nearest-depth dilation is a specific fix for halos that people rarely think to ask for.',
    watchOut:
      'Some motion cannot be expressed as a single vector per pixel, such as transparency, reflections and refraction. Those need masks or separate handling, not better vectors.',
    related: ['taa', 'temporal-upscaling', 'motion-blur', 'disocclusion'],
    tags: ['rendering', 'temporal', 'motion', 'velocity', 'debugging'],
  },

  {
    id: 'denoising-svgf',
    name: 'Denoising',
    aka: ['SVGF', 'spatiotemporal variance-guided filtering', 'a-trous filter', 'à-trous wavelet', 'ray tracing denoiser'],
    origin: 'Real-time ray tracing practice; spatiotemporal variance-guided filtering (Schied and colleagues, 2017) builds on the edge-avoiding à-trous wavelet filter (Dammertz and colleagues, 2010)',
    domains: ['games', 'engineering'],
    intents: ['structure', 'diagnose'],
    oneLiner:
      'Turn a noisy image from a few rays per pixel into a clean one by accumulating samples over time and filtering across space with edge-stopping weights guided by depth, normals and estimated variance.',
    useWhen: [
      'our ray traced shadows and reflections look grainy and fizzy',
      'the lighting looks clean when still and boils when the camera moves',
      'the textures get blurred along with the lighting noise',
      'fine shadow detail vanishes and contact shadows look smudged',
      'the noise filter smears lighting across object edges',
    ],
    prompt:
      'Design the denoiser for this renderer\'s ray traced signals. Denoise each signal separately, such as shadows, reflections and diffuse indirect light, because each has different noise and blur needs. Before filtering, divide out the surface albedo so the denoiser works on lighting only, then multiply it back afterwards, which keeps texture detail sharp. Accumulate over time with motion vector reprojection and disocclusion checks, and track per-pixel variance and history length. Filter spatially with an à-trous filter using a few passes of increasing step size, with edge-stopping weights from depth, normals and luminance relative to the estimated variance, so the filter strength adapts to how noisy each pixel actually is. Then describe what happens after disocclusion, how the denoiser behaves with very low ray counts, and what fine detail you expect to lose.',
    why:
      'Demodulating albedo is the single most valuable instruction: without it, texture detail gets blurred with the noise. Denoising signals separately avoids one filter compromising them all.',
    watchOut:
      'Denoisers trade noise for lag and blur, and lighting changes can trail behind. Check rapidly moving lights and fast camera motion, not just still scenes.',
    related: ['disocclusion', 'motion-vectors', 'blue-noise-dithering', 'taa'],
    tags: ['rendering', 'ray tracing', 'denoising', 'temporal', 'filtering'],
  },

  {
    id: 'specular-aliasing',
    name: 'Specular Aliasing',
    aka: ['specular sparkle', 'specular shimmer', 'geometric specular anti-aliasing', 'Toksvig'],
    origin: 'Real-time rendering practice; techniques include Toksvig\'s normal map filtering and roughness adjustment from screen-space normal variation',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'structure'],
    oneLiner:
      'Stop shiny surfaces from sparkling and crawling when small bumps or curvature fall below a pixel, by widening the highlight, raising roughness, to account for the normal variation each pixel covers.',
    useWhen: [
      'shiny floors and car paint sparkle and crawl when the camera moves',
      'bumpy metal surfaces flicker with white pixels in the distance',
      'wet surfaces fizz with tiny bright dots',
      'anti-aliasing does not fix the shimmering highlights',
      'the detailed normal maps look noisy far away',
    ],
    prompt:
      'Fix sparkle in highlights on this game\'s shiny materials at the source rather than with more anti-aliasing. Address two causes separately. Normal map detail: when generating mips, measure how much the normals vary within each texel, and fold that variance into the roughness of the same mip, using a Toksvig-style method or a precomputed roughness map, so distant bumpy surfaces get a broader, stable highlight. Geometric curvature: in the shader, use screen-space derivatives of the normal to estimate variance across the pixel and raise roughness accordingly, with a clamp. Show where in the material code each change goes and how artists can tune its strength. Then build a test scene of glossy curved and bumpy surfaces at several distances, and compare it in motion before and after.',
    why:
      'Separating normal-map variance from geometric curvature gives two targeted fixes rather than a general blur. Folding variance into roughness, instead of filtering the result, removes the sparkle without softening the whole image.',
    watchOut:
      'Raising roughness changes the material\'s look, making distant surfaces less glossy. Tune with artists, and keep hero close-ups unaffected.',
    related: ['mip-mapping', 'temporal-stability', 'taa', 'shoreline-wetness'],
    tags: ['rendering', 'anti-aliasing', 'materials', 'specular', 'image quality'],
  },

  {
    id: 'mip-mapping',
    name: 'Mip Mapping',
    aka: ['mipmaps', 'mip levels', 'texture LOD', 'mip bias', 'pyramidal textures'],
    origin: 'Lance Williams, "Pyramidal Parametrics" (1983); mip stands for the Latin multum in parvo, "much in little"',
    domains: ['games', 'engineering'],
    intents: ['explain', 'diagnose'],
    oneLiner:
      'Store each texture as a chain of prefiltered half-size copies and sample the level that matches the on-screen size, so distant textures look smooth instead of noisy and use less bandwidth.',
    useWhen: [
      'distant textures shimmer and look like noise when moving',
      'trees and fences thin out and disappear in the distance',
      'normal mapped surfaces look too shiny far away',
      'textures look darker in the distance than up close',
      'the ground is blurry just a few metres in front of the camera',
    ],
    prompt:
      'Audit how this game generates and samples texture mips. For generation, check that colour textures are filtered in linear space rather than sRGB, which otherwise darkens distant textures; that normal maps are renormalised and their lost variance moved into roughness; and that alpha-tested textures such as foliage preserve alpha coverage per mip, by rescaling alpha so the fraction above the cutoff stays constant, otherwise leaves thin out and vanish in the distance. For sampling, check the texture LOD bias, which should be negative when using temporal anti-aliasing or upscaling, and that custom sampling code computes derivatives correctly, including at the edges of quads. Use a coloured debug mip texture to show which level is sampled where, and report what you find for each texture type.',
    why:
      'The alpha coverage, linear filtering and normal map points are the three generation mistakes that cause the most visible problems, and few people think to check them. The debug texture makes sampling errors visible at a glance.',
    watchOut:
      'Mips trade sharpness for stability at oblique angles, and the blur on floors is fixed by anisotropic filtering, not by forcing sharper mips, which brings back shimmer.',
    related: ['anisotropic-filtering', 'specular-aliasing', 'temporal-upscaling'],
    tags: ['rendering', 'textures', 'filtering', 'image quality', 'assets'],
  },

  {
    id: 'anisotropic-filtering',
    name: 'Anisotropic Filtering',
    aka: ['AF', '16x AF', 'texture filtering', 'oblique texture filtering'],
    origin: 'Real-time rendering practice; a standard GPU sampler feature',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'explain'],
    oneLiner:
      'Take several texture samples along the direction a texture is stretched on screen, so surfaces seen at a grazing angle, such as floors and roads, stay sharp into the distance instead of blurring.',
    useWhen: [
      'the road turns into a blur a short distance ahead',
      'floor textures look sharp from above and smudged when looking along them',
      'the ground looks fine in screenshots from above and bad from the player\'s view',
      'some materials stay blurry even with texture quality on maximum',
    ],
    prompt:
      'Check and configure anisotropic filtering in this game. Explain why mip mapping alone blurs surfaces at grazing angles: the texture is compressed much more in one direction than the other, and an ordinary mip choice uses the larger one. Set anisotropic filtering, such as 8x or 16x, on the samplers for world textures, and list any that should not use it, such as UI and lookup textures. Find code paths that bypass it, such as custom samplers, virtual texturing, manual mip selection, and shaders sampling with explicit levels, and say how each gets correct filtering. Note its cost on our target hardware and with which texture formats. Then compare screenshots along a long road or floor at each setting.',
    why:
      'Asking for code paths that bypass the sampler catches the usual reason "it is on but still blurry". Excluding UI and lookup textures prevents wasted cost and subtle artefacts.',
    watchOut:
      'It sharpens what mips blurred, so it can also reveal shimmer on detailed textures. Pair it with sensible mip generation and specular anti-aliasing.',
    related: ['mip-mapping', 'specular-aliasing'],
    tags: ['rendering', 'textures', 'filtering', 'image quality', 'gpu'],
  },

  {
    id: 'temporal-stability',
    name: 'Temporal Stability',
    aka: ['image stability', 'flicker', 'shimmering', 'crawling edges', 'temporal aliasing'],
    origin: 'Real-time rendering practice; image quality judged in motion, not from still frames',
    domains: ['games', 'engineering'],
    intents: ['diagnose', 'critique'],
    oneLiner:
      'Judge and fix image quality in motion, hunting down anything that flickers, crawls, pops or boils from frame to frame, because a stable slightly softer image looks better than a sharp one that shimmers.',
    useWhen: [
      'the screenshots look great and the game looks noisy when you actually play',
      'shadows crawl and swim along the edges when the camera moves',
      'distant buildings and power lines flicker',
      'the brightness of the scene pulses slightly',
      'objects pop as they change detail level',
    ],
    prompt:
      'Audit this game\'s image for problems that only show in motion. Capture video of a slow camera pan, a fast turn and a still camera with moving objects, and compare consecutive frames rather than judging stills. List every source of instability you find and its cause, checking at least these: specular sparkle, thin geometry smaller than a pixel, alpha-tested foliage, shadow map edges that swim because cascades are not snapped to their texel grid, level of detail and streaming pops, auto exposure pumping, effects seeded with random numbers per frame without a temporal filter, and temporal anti-aliasing failing on particles. For each, propose a fix at the source, rank by how noticeable it is in normal play, and give a reproducible camera path so the fix can be checked again later.',
    why:
      'Requiring video and frame comparison moves the review away from screenshots, where these problems hide. Snapping shadow cascades to texels is a specific, effective fix that rarely gets asked for.',
    watchOut:
      'Stability fixes often cost sharpness or detail. Decide the trade per platform and per scene type, and check with players, since sensitivity to flicker varies.',
    related: ['specular-aliasing', 'taa', 'eye-adaptation', 'mip-mapping', 'visual-regression-testing'],
    tags: ['rendering', 'image quality', 'temporal', 'flicker', 'debugging'],
  },

  {
    id: 'blue-noise-dithering',
    name: 'Blue Noise Dithering',
    aka: ['blue noise', 'dithering', 'banding removal', 'noise-based sampling'],
    origin: 'Signal processing and printing; blue noise has energy concentrated in high frequencies, which the eye notices less and filters remove easily',
    domains: ['games', 'engineering'],
    intents: ['explain', 'structure'],
    oneLiner:
      'Add a tiny amount of high-frequency noise before quantising or when choosing sample positions, so banding and structured artefacts turn into fine grain that the eye and temporal filters hide.',
    useWhen: [
      'the sky and dark gradients show clear bands of colour',
      'our ray marched fog has visible slices',
      'the low sample effect shows ugly repeating patterns',
      'random noise in the shadows looks blotchy and clumpy',
      'fades to black look stepped on some displays',
    ],
    prompt:
      'Apply dithering and blue noise in this renderer. First, find every place where a smooth signal is quantised, such as writing to 8-bit or 10-bit render targets, the final output and lookup tables, and add a dither of about one quantisation step before rounding, with a triangular distribution so the noise does not vary with brightness. Second, find every place that takes a few samples per pixel, such as ray marched fog, clouds, ambient occlusion, shadows and ray tracing, and replace white noise or fixed patterns with a tiled blue noise texture, offset per frame, for example by the golden ratio, so a temporal filter can integrate it. Explain why blue noise needs fewer samples for a smooth result after filtering. Then show before and after on a dark gradient and on a low sample effect, and check that the dither survives tone mapping and is not removed by later precision loss.',
    why:
      'Splitting the job into quantisation points and sampling points covers both uses that people usually treat separately. The per-frame offset instruction is what lets temporal filters remove the noise rather than freezing it in place.',
    watchOut:
      'Dither is noise, and too much reads as grain. Keep it at about one quantisation step, and make sure static blue noise patterns are not visible on a still camera.',
    related: ['film-grain', 'volumetric-fog', 'denoising-svgf', 'colour-grading-lut'],
    tags: ['rendering', 'noise', 'sampling', 'banding', 'image quality'],
  },
]
