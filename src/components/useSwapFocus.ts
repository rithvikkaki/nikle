import { useEffect, useRef } from 'react'

/**
 * Pressing a button can replace it with another control, such as Add with a stepper.
 * The browser then drops keyboard focus, so this moves it to whatever took its place.
 * Put the ref on the wrapper and call the returned function when the button is pressed.
 */
export function useSwapFocus() {
  const wrapper = useRef<HTMLDivElement>(null)
  const wasPressed = useRef(false)

  useEffect(() => {
    if (!wasPressed.current) return
    wasPressed.current = false
    const controls = wrapper.current?.querySelectorAll<HTMLElement>('button, a')
    controls?.[controls.length - 1]?.focus()
  })

  const onSwap = () => {
    wasPressed.current = true
  }
  return [wrapper, onSwap] as const
}
