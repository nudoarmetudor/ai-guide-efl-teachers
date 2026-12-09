import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const Subsol: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <footer class={`ghid-subsol ${displayClass ?? ""}`}>
      <div class="ghid-banda" aria-hidden="true" />
      <p>
        © 2026 Tudor Lapp, Lappsus. Prezentarea cursului:{" "}
        <a href="https://talks.lappsus.com/ai-efl-profesori/" target="_blank" rel="noopener">talks.lappsus.com/ai-efl-profesori</a>.
      </p>
      <p class="ghid-subsol-mic">
        Conținut sub licența{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ro" target="_blank" rel="noopener">CC BY-SA 4.0</a>.
        Textele din curriculum aparțin Ministerului Educației și Cercetării, prin{" "}
        <a href="https://curriculum.lappsus.com" target="_blank" rel="noopener">Busola Curriculară</a>.
        Construit cu <a href="https://quartz.jzhao.xyz/" target="_blank" rel="noopener">Quartz</a>; sursa pe{" "}
        <a href="https://github.com/nudoarmetudor/ai-guide-efl-teachers" target="_blank" rel="noopener">GitHub</a>, cod sub licența MIT.
      </p>
    </footer>
  )
}

Subsol.css = `
.ghid-subsol { margin: 3rem 0 4rem; font-size: .92rem; color: var(--darkgray); }
.ghid-subsol .ghid-banda { height: 4px; border-radius: 2px; background: var(--fcl-banda); margin-bottom: 1.2rem; }
.ghid-subsol-mic { opacity: .78; font-size: .82rem; margin-top: .8rem; }
`

export default (() => Subsol) satisfies QuartzComponentConstructor
