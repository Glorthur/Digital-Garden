let scrollbarIdleTimer: number | undefined

const showScrollbar = () => {
  document.documentElement.classList.add("is-scrolling")
  window.clearTimeout(scrollbarIdleTimer)
  scrollbarIdleTimer = window.setTimeout(() => {
    document.documentElement.classList.remove("is-scrolling")
  }, 850)
}

const initGardenIndex = () => {
  const root = document.getElementById("garden-index")
  if (!root) return

  let activeTopic = "all"
  let activeStage = "all"
  const rows = Array.from(root.querySelectorAll<HTMLAnchorElement>(".garden-index-list a"))
  const topicBtns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-filter-topic]"))
  const stageBtns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-filter-stage]"))
  const empty = document.getElementById("garden-index-empty")

  const applyFilters = () => {
    let visible = 0
    for (const row of rows) {
      const matchTopic = activeTopic === "all" || row.dataset.topic === activeTopic
      const matchStage = activeStage === "all" || row.dataset.stage === activeStage
      const show = matchTopic && matchStage
      row.style.display = show ? "" : "none"
      if (show) visible++
    }
    if (empty) empty.hidden = visible > 0
  }

  const onTopicClick = (e: Event) => {
    const btn = e.currentTarget as HTMLButtonElement
    activeTopic = btn.dataset.filterTopic || "all"
    for (const b of topicBtns) b.classList.toggle("is-active", b === btn)
    applyFilters()
  }

  const onStageClick = (e: Event) => {
    const btn = e.currentTarget as HTMLButtonElement
    activeStage = btn.dataset.filterStage || "all"
    for (const b of stageBtns) b.classList.toggle("is-active", b === btn)
    applyFilters()
  }

  for (const b of topicBtns) b.addEventListener("click", onTopicClick)
  for (const b of stageBtns) b.addEventListener("click", onStageClick)

  window.addCleanup(() => {
    for (const b of topicBtns) b.removeEventListener("click", onTopicClick)
    for (const b of stageBtns) b.removeEventListener("click", onStageClick)
  })
}

document.addEventListener("nav", () => {
  window.addEventListener("scroll", showScrollbar, { passive: true })
  initGardenIndex()
  window.addCleanup(() => {
    window.removeEventListener("scroll", showScrollbar)
    window.clearTimeout(scrollbarIdleTimer)
  })
})
