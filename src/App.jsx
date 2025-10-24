
//import './App.css ';
import{Routes,Route}from'react-router-dom';
import Navbar from './components/Navbar';
import Movies from './pages/Movies';
import Episodes from './pages/Episodes';
import Series from './pages/Series';
import All from './pages/Home';
import Details from './pages/Details';




function App() {
  

  return ( 
    <div>
      <Navbar/>
       <Routes>
         <Route path='/' element={<All/>}/>
  <Route path='/movies'  element={<Movies/>}/>
  <Route path='/episodes' element={<Episodes/>}/>
    <Route path='/series' element={<Series/>}/>
        <Route path='movies/:imdbID' element={<Details/>}/>
 </Routes>
    </div>

  
)
 
}

export default App
