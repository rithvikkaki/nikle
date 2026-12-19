import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DepartmentPicker } from '../components/DepartmentPicker'
import { OutfitPanel } from '../components/OutfitPanel'
import { ProductCard } from '../components/ProductCard'
import { Timeline } from '../components/Timeline'
import { TripSentence } from '../components/TripSentence'
import { looksFor } from '../data/looks'
import { categories, products } from '../data/products'
import { useCatalogue } from '../data/useCatalogue'
import { browse, isSortKey, sortOptions } from '../lib/browse'
import { useShop } from '../state/ShopContext'
import { useTrip } from '../state/TripContext'
import type { Category } from '../types'

export function Shop() {
  const { plan, department, now, leaveAt, timing } = useTrip()
  const [lookNumber, setLookNumber] = useState(0)
  const looks = looksFor(plan.id, department)
  const look = looks[lookNumber % looks.length]!

  return (
    <>
      <section className="hero">
        <TripSentence />
        <Timeline
          points={[
            { at: now, label: 'you order' },
            { at: timing.arrivesAt, label: 'at your door', isDelivery: true },
            { at: leaveAt, label: 'out the door' },
          ]}
        />
        <div className="hero-choices">
          <DepartmentPicker />
          <a href="#pieces-title">Pick your own pieces ↓</a>
        </div>
      </section>

      {/* The key replays the entrance for each new look. */}
      <OutfitPanel key={look.id} look={look} onNext={() => setLookNumber(lookNumber + 1)} />

      <PieceList suggestedIds={new Set(looks.flatMap((l) => l.productIds))} />
    </>
  )
}

/** Every product, with search, filter and sort kept in the address bar so they survive a refresh. */
function PieceList({ suggestedIds }: { suggestedIds: Set<string> }) {
  const { department } = useTrip()
  const { saved } = useShop()
  const catalogue = useCatalogue()
  const [params, setParams] = useSearchParams()

  const search = params.get('q') ?? ''
  const category = categories.find((c) => c === params.get('category')) ?? null
  const sortParam = params.get('sort')
  const sort = isSortKey(sortParam) ? sortParam : 'featured'

  function setParam(name: string, value: string) {
    setParams(
      (current) => {
        if (value) current.set(name, value)
        else current.delete(name)
        return current
      },
      { replace: true, preventScrollReset: true },
    )
  }

  const inDepartment = categories.filter((c) => products.some((p) => p.category === c && p.departments.includes(department)))
  const onlySaved = params.has('saved')
  const shown = onlySaved ? catalogue?.filter((p) => saved.includes(p.id)) : catalogue
  const results = shown && browse(shown, { department, category, search, sort, suggestedIds })

  return (
    <section className="pieces" aria-labelledby="pieces-title">
      <h2 id="pieces-title">Or pick your own pieces</h2>
      <div className="filters">
        <div className="chips" role="group" aria-label="Category">
          {[null, ...inDepartment].map((option: Category | null) => (
            <button type="button" key={option ?? 'all'} aria-pressed={option === category} onClick={() => setParam('category', option ?? '')}>
              {option ?? 'Everything'}
            </button>
          ))}
          <button type="button" aria-pressed={onlySaved} onClick={() => setParam('saved', onlySaved ? '' : '1')}>
            ♥ Saved
          </button>
        </div>
        <input
          type="search"
          aria-label="Search"
          placeholder="Search bags, red, watch"
          value={search}
          onChange={(event) => setParam('q', event.target.value)}
        />
        <select aria-label="Sort by" value={sort} onChange={(event) => setParam('sort', event.target.value === 'featured' ? '' : event.target.value)}>
          {Object.entries(sortOptions).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <p className="sr-only" role="status">
        {results ? `${results.length} pieces` : 'Loading pieces'}
      </p>

      {!results && (
        <ul className="grid" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className="card skeleton">
              <div className="card-photo" />
              <span />
              <span />
              <span />
            </li>
          ))}
        </ul>
      )}
      {results && results.length > 0 && (
        <ul className="grid">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
      {results?.length === 0 && (
        <div className="no-results">
          <p>
            {onlySaved ? (
              <>
                <b>Nothing saved here yet.</b> Tap the heart on anything you like.
              </>
            ) : (
              <>
                <b>Nothing matches that.</b> Try a shorter word or a different category.
              </>
            )}
          </p>
          <button type="button" className="button" onClick={() => setParams({}, { replace: true })}>
            {onlySaved ? 'Show everything' : 'Clear search and filters'}
          </button>
        </div>
      )}
    </section>
  )
}
