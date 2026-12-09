import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// Ordinea din meniu: cele două direcții, apoi autorii și pagina despre ghid; în interior,
// după numărul din față sau alfabetic. Funcția e trimisă ca text în browser, deci rămâne
// fără referințe din afara ei.
const sortare = (a: any, b: any) => {
  const rang: Record<string, number> = {
    "01-intelegem": 1, "02-construim": 2, "03-validam": 3, "04-resurse": 4, despre: 9,
  }
  const ra = rang[a.slugSegment] ?? 50
  const rb = rang[b.slugSegment] ?? 50
  if (ra !== rb) return ra - rb
  return String(a.slugSegment).localeCompare(String(b.slugSegment), "ro", { numeric: true, sensitivity: "base" })
}

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [Component.Interactiv()],
  footer: Component.Subsol(),
}

const stanga = [
  Component.Brand(),
  Component.MobileOnly(Component.Spacer()),
  Component.Flex({
    components: [
      { Component: Component.Search(), grow: true },
      { Component: Component.Darkmode() },
    ],
  }),
  Component.Explorer({ title: "Ghidul", folderDefaultState: "open", sortFn: sortare }),
]

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs({ rootName: "Acasă" }),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
  ],
  left: stanga,
  right: [
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs({ rootName: "Acasă" }), Component.ArticleTitle()],
  left: stanga,
  right: [],
}
