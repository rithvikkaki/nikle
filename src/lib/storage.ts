/** localStorage can be full, blocked or hold broken JSON. None of that should crash the shop. */

export function load(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Private mode or full storage: the shop still works, it just won't survive a refresh.
  }
}
