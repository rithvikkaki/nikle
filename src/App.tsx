import { Route, Routes } from 'react-router-dom'
import { EmptyState } from './components/EmptyState'
import { Layout } from './components/Layout'
import { Bag } from './screens/Bag'
import { Checkout } from './screens/Checkout'
import { Coupons } from './screens/Coupons'
import { Shop } from './screens/Shop'
import { Success } from './screens/Success'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Shop />} />
        <Route path="bag" element={<Bag />} />
        <Route path="coupons" element={<Coupons />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order/:id" element={<Success />} />
        <Route
          path="*"
          element={<EmptyState title="This page doesn't exist" text="The link may be old or mistyped." linkTo="/" linkText="Go to the shop" />}
        />
      </Route>
    </Routes>
  )
}
