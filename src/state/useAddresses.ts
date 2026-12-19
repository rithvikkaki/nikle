import { useEffect, useState } from 'react'
import { savedAddresses } from '../data/addresses'
import { load, save } from '../lib/storage'
import type { Address } from '../types'

const KEY = 'nikle.addresses'

interface Saved {
  added: Address[]
  selectedId: string
}

function readSaved(): Saved {
  const saved = load(KEY) as Partial<Saved> | null
  const added = Array.isArray(saved?.added) ? saved.added.filter((a) => a?.id && a.line && a.pin) : []
  return { added, selectedId: saved?.selectedId ?? savedAddresses[0].id }
}

export function useAddresses() {
  const [{ added, selectedId }, setSaved] = useState(readSaved)
  useEffect(() => save(KEY, { added, selectedId }), [added, selectedId])

  const addresses = [...savedAddresses, ...added]
  return {
    addresses,
    selected: addresses.find((address) => address.id === selectedId) ?? savedAddresses[0],
    select: (id: string) => setSaved((current) => ({ ...current, selectedId: id })),
    add: (address: Address) => setSaved((current) => ({ added: [...current.added, address], selectedId: address.id })),
  }
}
