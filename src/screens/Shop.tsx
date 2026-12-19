import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { OutfitPanel } from '../components/OutfitPanel'
import { ProductCard } from '../components/ProductCard'
import { Timeline } from '../components/Timeline'
import { TripSentence } from '../components/TripSentence'
import { looksFor } from '../data/looks'
import { categories, products } from '../data/products'
import { useCatalogue } from '../data/useCatalogue'
import { browse, isSortKey, sortOptions } from '../lib/browse'
import { useTrip } from '../state/TripContext'
import type { Category, Department } from '../types'

const departments: Department[] = ['Women', 'Men']

export function Shop() {
  const { plan, department, now, leaveAt, timing, update } = useTrip()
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
        <fieldset className="departments">
          <legend className="sr-only">Show outfits for</legend>
          {departments.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="department"
                checked={option === department}
                onChange={() => update({ department: option })}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
      </section>

      {/* The key gives each look fresh sizes and replays the entrance. */}
      <OutfitPanel key={look.id} look={look} onNext={() => setLookNumber(lookNumber + 1)} />

      <PieceList suggestedIds={new Set(looks.flatMap((l) => l.productIds))} />
    </>
  )
}

/** Every product, with search, filter and sort kept in the address bar so they survive a refresh. */
function PieceList({ suggestedIds }: { suggestedIds: Set<string> }) {
  const { department } = useTrip()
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
  const results = catalogue && browse(catalogue, { department, category, search, sort, suggestedIds })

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
            <b>Nothing matches that.</b> Try a shorter word or a different category.
          </p>
          <button type="button" className="button" onClick={() => setParams({}, { replace: true })}>
            Clear search and filters
          </button>
        </div>
      )}
    </section>
  )
}
