
import {Route, Routes} from 'react-router';
import Header from './components/Header/Header';
import './App.css'
import Home from './components/Pages/Home';
import About from './components/Pages/About';
import Contact from './components/Pages/Contact';
import EducationDetails from './components/EducationDetails/EducationDetails';

function App() {
  
  //Här sätter vi upp kopplingen mellan url och vilken komponent som skall visas. Detta görs med routes
  //Vi kan jämföra detta med hur funkar i ett wep api där det ockå skapas routes för varje endpoint

  //För Routen för education skickas en route parameter med. Detta måste anges här när vi specar
  //hur routen skall se ut
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/education/:id" element={<EducationDetails/>}></Route>


      </Routes>
    </>
  )
}

export default App
