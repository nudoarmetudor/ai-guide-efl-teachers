import { pathToRoot } from "../../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { classNames } from "../../util/lang"

// Antetul din stânga: numele ghidului și o bandă în culorile prezentării.
const Brand: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <div class={classNames(displayClass, "ghid-brand")}>
      <a href={baseDir} class="ghid-brand-link" aria-label="Pagina principală a ghidului">
        <span class="ghid-brand-kicker">Ghid pentru profesorii de engleză</span>
        <span class="ghid-brand-title">{cfg.pageTitle}</span>
        <span class="ghid-brand-scurt">AI la ora de engleză</span>
      </a>
      <div class="ghid-banda" aria-hidden="true" />
    </div>
  )
}

Brand.css = `
.ghid-brand { margin: 0; }
.ghid-brand-link { display: flex; flex-direction: column; gap: .35rem; color: var(--dark) !important; text-decoration: none; background: none !important; }
.ghid-brand-kicker { font-size: .72rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--secondary); }
.ghid-brand-title { font-family: var(--titleFont); font-weight: 700; font-size: 1.1rem; line-height: 1.3; }
.ghid-brand-scurt { display: none; }
.ghid-banda { height: 4px; border-radius: 2px; background: var(--fcl-banda); margin-top: .7rem; }
@media all and (max-width: 800px) {
  .ghid-brand-kicker, .ghid-brand-title, .ghid-banda { display: none; }
  .ghid-brand-scurt { display: block; font-family: var(--titleFont); font-weight: 700; font-size: 1rem; line-height: 1.1; }
}
`

export default (() => Brand) satisfies QuartzComponentConstructor
