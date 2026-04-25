import {Routes , Route } from 'react-router';
import HomeNavbar from "./Navbars/HomeNavbar";
import Home from "./Pages/Home";
import Create from "./Pages/Create";
import './App.css';
import Update from './Pages/Update';
import Delete from './Pages/Delete';


function App(props){
  return(
    <div>
      
      
      <Routes>
        <Route path='/' element={<HomeNavbar/>}>
        <Route index element={<Home/>}/>
         <Route path='/create-page' element={<Create/>}/>
         <Route path='/update-page/:id' element={<Update/>}/>
         <Route path='/delete-page/:id' element={<Delete/>}/>
         <Route path='*' element={<Home/>}/>
         </Route>
      </Routes>
      </div>
  );
}
export default App;