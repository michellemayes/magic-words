import type { Concept } from '../types'
import { architecture } from './architecture'
import { security } from './security'
import { framing } from './framing'
import { decisions } from './decisions'
import { prioritization } from './prioritization'
import { critique } from './critique'
import { diagnosis } from './diagnosis'
import { planning } from './planning'
import { communication } from './communication'
import { learning } from './learning'
import { research } from './research'
import { strategy } from './strategy'
import { design } from './design'
import { interactionDesign } from './interaction'
import { spatialUi } from './spatialui'
import { humanFactors } from './humanfactors'
import { narrativeCraft } from './narrativecraft'
import { steering } from './steering'
import { testing } from './testing'
import { patterns } from './patterns'
import { distributed } from './distributed'
import { reliability } from './reliability'
import { performance } from './performance'
import { dataSystems } from './data'
import { apis } from './apis'
import { concurrency } from './concurrency'
import { delivery } from './delivery'
import { codecraft } from './codecraft'
import { frontend } from './frontend'
import { practice } from './practice'
import { platform } from './platform'
import { mlSystems } from './mlsystems'
import { gameFeel } from './gamefeel'
import { gameDesign } from './gamedesign'
import { gameUx } from './gameux'
import { gameHud } from './gamehud'
import { gameMenus } from './gamemenus'
import { gameFlow } from './gameflow'
import { gameUiTech } from './gameuitech'
import { netcode } from './netcode'
import { gamePerf } from './gameperf'
import { lighting } from './lighting'
import { materials } from './materials'
import { camera } from './camera'
import { gameWorld } from './gameworld'
import { gameAudio } from './gameaudio'
import { gameProduction } from './gameproduction'
import { agentCraft } from './agentcraft'

export const CONCEPTS: Concept[] = [
  ...framing,
  ...architecture,
  ...security,
  ...decisions,
  ...prioritization,
  ...critique,
  ...diagnosis,
  ...planning,
  ...communication,
  ...learning,
  ...research,
  ...strategy,
  ...design,
  ...interactionDesign,
  ...spatialUi,
  ...humanFactors,
  ...narrativeCraft,
  ...steering,
  ...agentCraft,
  ...testing,
  ...patterns,
  ...distributed,
  ...reliability,
  ...performance,
  ...dataSystems,
  ...apis,
  ...concurrency,
  ...delivery,
  ...codecraft,
  ...frontend,
  ...practice,
  ...platform,
  ...mlSystems,
  ...gameFeel,
  ...gameDesign,
  ...gameUx,
  ...gameHud,
  ...gameMenus,
  ...gameFlow,
  ...gameUiTech,
  ...netcode,
  ...gamePerf,
  ...lighting,
  ...materials,
  ...camera,
  ...gameWorld,
  ...gameAudio,
  ...gameProduction,
]

export const CONCEPTS_BY_ID: ReadonlyMap<string, Concept> = new Map(
  CONCEPTS.map((c) => [c.id, c]),
)

export function getConcept(id: string): Concept | undefined {
  return CONCEPTS_BY_ID.get(id)
}
