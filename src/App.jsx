import{ BrowserRouter, Router, Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Escri from './Escri.jsx'


function App() {

  return (
    <div>
      <BrowserRouter>
        <Home></Home>
        <Routes>
          <Route path='/acerca' element={<About></About>}> </Route>
          <Route path='/Escri' element={<Escri></Escri>}> </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
