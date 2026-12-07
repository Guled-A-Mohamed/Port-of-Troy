import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Users from './Users'
import Huizen from './huizen_component'
import NepLogin from './nepLogin'
import NepRegister from './nepregister'
import './App.css'

function App() {
  return (
    <main>
      <header>
        <h1>Port of Troy</h1>
      </header>
      <section>
        <p>Welkom op de pagina van Port of Troy.</p>
      </section>

      <BrowserRouter>
        <Routes>
          <Route path="/user" element={<Users />} />
          <Route path="/huizen" element={<Huizen />} />
          <Route path="/neplogin" element={<NepLogin />} />
          <Route path="/nepregister" element={<NepRegister />} />
        </Routes>
      </BrowserRouter>
    </main>
  )
}

export default App