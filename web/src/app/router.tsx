import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from '../features/cooperativas/pages/Home'
import { Layout } from './layout/Layout'

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
