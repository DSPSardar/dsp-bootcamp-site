// The seven levels as a path, for the home page. Names, modules and "what you
// have made" come from src/content/mastery/levels.ts, the same data /mastery
// and /mastery/curriculum use, so the three can never disagree.
import { LEVELS } from '@/content/mastery/levels'
import { moduleLabel } from '@/app/mastery/curriculum'

export default function LevelPath() {
  return (
    <ol className="buildpath levelpath">
      {LEVELS.map((l) => {
        const m = l.modules.map(moduleLabel).map(Number)
        return (
          <li key={l.n}>
            <span className="bp-n" aria-hidden="true">{l.n}</span>
            <b>{l.name}</b>
            <span className="bp-line">{l.artefact}</span>
            <span className="bp-mod">Modules {Math.min(...m)}&ndash;{Math.max(...m)}</span>
          </li>
        )
      })}
    </ol>
  )
}
