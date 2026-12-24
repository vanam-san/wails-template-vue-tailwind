const diagrams = [...document.querySelectorAll<HTMLElement>('pre.mermaid')].map(
  (element) => ({ element, source: element.textContent ?? '' }),
)

// Load Mermaid only on pages that contain a diagram.
if (diagrams.length > 0) {
  const { default: mermaid } = await import('mermaid')

  const render = async () => {
    const dark = document.documentElement.dataset.theme === 'dark'
    mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default' })
    for (const { element, source } of diagrams) {
      element.removeAttribute('data-processed')
      element.textContent = source
    }
    await mermaid.run({ nodes: diagrams.map(({ element }) => element) })
  }

  // Queue renders so quick theme changes cannot overlap.
  let queue = render()
  new MutationObserver(() => {
    queue = queue.then(render)
  }).observe(document.documentElement, { attributeFilter: ['data-theme'] })
}

// Mark this file as a module so it can use top-level await.
export {}
