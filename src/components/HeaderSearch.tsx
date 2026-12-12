import * as React from "react"
import type { CommandPaletteProps } from "@/components/ui/command-palette"

/**
 * Site-wide search panel. The header's search links ([data-search-open]) go to /opportunities until this
 * island loads; after that they open the panel. ⌘K / Ctrl+K opens it on every page (the header search box
 * takes the shortcut itself while it is on screen).
 *
 * The panel and its animation code load only the first time someone opens search, so visitors who never
 * search do not download them.
 */
type Palette = React.ComponentType<CommandPaletteProps>

export default function HeaderSearch() {
  const [mod, setMod] = React.useState<{ Palette: Palette; items: CommandPaletteProps["items"] } | null>(null)
  const loading = React.useRef(false)

  const openPanel = React.useCallback(() => {
    if (mod) { window.dispatchEvent(new Event("becci:search")); return }
    if (loading.current) return
    loading.current = true
    import("@/components/ui/command-palette").then((m) => setMod({ Palette: m.CommandPalette, items: m.BECCI_ITEMS }))
  }, [mod])

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("[data-search-open]")
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      e.preventDefault()
      // The mobile menu is a modal dialog in the top layer; close it so the panel is visible.
      document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((d) => d.close())
      openPanel()
    }
    // Before the panel has loaded, this listener answers the shortcut; afterwards the panel answers it itself.
    const onKey = (e: KeyboardEvent) => {
      if (mod || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k") return
      e.preventDefault()
      openPanel()
    }
    document.addEventListener("click", onClick)
    window.addEventListener("keydown", onKey)
    return () => { document.removeEventListener("click", onClick); window.removeEventListener("keydown", onKey) }
  }, [mod, openPanel])

  if (!mod) return null
  const { Palette, items } = mod
  return <Palette items={items} hideTrigger defaultOpen openEvent="becci:search" placeholder="Search pages, schemes and opportunities" />
}
