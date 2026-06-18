import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useState } from 'react'

// imports
import PropertyDetails from './pages/PropertyDetails'
import Layout from './components/Layout'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      {/* Routes */}
      <Routes>

      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/propertydetails" element={<PropertyDetails />} />
        <Route path="/searchresults" element={<SearchResults />} />
      </Route>

      </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
