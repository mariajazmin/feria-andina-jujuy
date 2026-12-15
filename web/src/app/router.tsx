import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Login } from '../features/auth/pages/Login'
import { Register } from '../features/auth/pages/Register'
import { CooperativaDetalle } from '../features/cooperativas/pages/CooperativaDetalle'
import { Cooperativas } from '../features/cooperativas/pages/Cooperativas'
import { Home } from '../features/cooperativas/pages/Home'
import { Productos } from '../features/productos/pages/Productos'
import { Layout } from './layout/Layout'

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cooperativas" element={<Cooperativas />} />
          <Route path="cooperativas/:id" element={<CooperativaDetalle />} />
          <Route path="productos" element={<Productos />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
