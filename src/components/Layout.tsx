import { useEffect, useRef, type CSSProperties } from 'react'
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { useShop } from '../state/ShopContext'
import { useTrip } from '../state/TripContext'

const titles: Record<string, string> = { shop: 'Outfits that arrive before you leave', bag: 'Your bag', coupons: 'Coupons', checkout: 'Checkout', order: 'Order placed' }

export function Layout() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const { totals } = useShop()
  const { colour } = useTrip()
  const main = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)
  const screen = pathname.split('/')[1] || 'shop'

  // A page change without a page load: tell the tab, the keyboard and the screen reader about it.
  useEffect(() => {
    document.title = `${titles[screen] ?? 'Not found'} | nikle?`
    // Filters and sorting change the address too, but the shopper is still on the same screen.
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    main.current?.focus({ preventScroll: true })
    // Going back keeps the old scroll position. Going forward starts at the top.
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, screen, navigationType])

  const { itemCount } = totals
  return (
    <div className="app" data-screen={screen} style={{ '--plan': colour } as CSSProperties}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="header">
        <Link className="logo" to="/" aria-label="nikle? Go to the shop">
          nikle?
        </Link>
        <Link className="bag-link" to="/bag" aria-label={`Bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}>
          <svg data-bag-icon viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h16l-1.2 13H5.2L4 8Zm4 3V7a4 4 0 0 1 8 0v4" />
          </svg>
          {/* The key restarts the bump animation each time the number changes. */}
          <span className="bag-count" key={itemCount}>
            {itemCount}
          </span>
        </Link>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer">Made with ❤️ by Rithvik Kaki</footer>
    </div>
  )
}
