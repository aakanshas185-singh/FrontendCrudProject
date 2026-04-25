
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Store from './Redux/Store.jsx';
import {Provider} from 'react-redux';


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={Store}>
     <App/>
  </Provider>
 
  </BrowserRouter>
)
