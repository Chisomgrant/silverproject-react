import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Home from './pages/Homepage/Home';
import Contact from './pages/Contact/Contact';
import About from './pages/Aboutpage/About';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={ <Home/>} />
          <Route path='/about' element={ <About/>} />
          <Route path='/contact' element={ <Contact/>} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
