/** Sends copies of these pictures into the bag icon. Just for show: the bag has already been updated. */
export function flyToBag(images: Iterable<HTMLImageElement>) {
  const bag = document.querySelector('[data-bag-icon]')
  if (!bag || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const end = bag.getBoundingClientRect()

  let order = 0
  for (const image of images) {
    const start = image.getBoundingClientRect()
    const copy = image.cloneNode() as HTMLImageElement
    copy.alt = ''
    copy.className = 'flying'
    Object.assign(copy.style, {
      left: `${start.left}px`,
      top: `${start.top}px`,
      width: `${start.width}px`,
      height: `${start.height}px`,
    })
    document.body.append(copy)

    const x = end.left + end.width / 2 - (start.left + start.width / 2)
    const y = end.top + end.height / 2 - (start.top + start.height / 2)
    copy
      .animate(
        [
          { transform: 'none' },
          { transform: `translate(${x * 0.35}px, ${y * 0.35 - 60}px) scale(0.7) rotate(-8deg)`, offset: 0.4 },
          { transform: `translate(${x}px, ${y}px) scale(0.05) rotate(20deg)` },
        ],
        { duration: 650, delay: order * 70, easing: 'cubic-bezier(0.5, 0, 0.7, 0.4)', fill: 'backwards' },
      )
      .finished.finally(() => copy.remove())
    order += 1
  }
}
