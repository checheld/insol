const timing = {
  duration: 520,
  iterations: 1
}

const contentTiming = {
  duration: 520,
  iterations: 1,
  fill: 'both' as FillMode
}

export const openingAnimation = (detail: Element, e: Event, margin: number) => {
  const contentHeight = detail.children[1].clientHeight
  const mainHeight = detail.clientHeight

  if (detail.hasAttribute('open')) {
    e.preventDefault() // stop the default behavior, meaning - the hiding
    detail.children[1].animate([{ opacity: 0.5 }, { opacity: 0 }], contentTiming)

    setTimeout(() => {
      detail.animate(
        [{ height: `${mainHeight}px` }, { height: `${mainHeight - contentHeight - margin}px` }],
        timing
      )
    }, 500)

    setTimeout(() => {
      // only after the animation finishes, close the element
      detail.removeAttribute('open')
    }, 1000)
  } else {
    // This component uses on two pages, but removeEventListener works incorrect,
    // so logic is duplicated and animation works wrong
    // "if" helps to prevent it
    if (contentHeight) {
      detail.children[1].animate(
        [
          { opacity: 0, height: '0' },
          { opacity: 0, height: `${contentHeight}px` }
        ],
        timing
      )
      setTimeout(() => {
        detail.children[1].animate([{ opacity: 0 }, { opacity: 1 }], contentTiming)
      }, 500)
    }
  }
}
