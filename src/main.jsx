import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Usecontext from './Context/Usecontext.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/Store.js'

createRoot(document.getElementById('root')).render(
 
   <Provider store={store}>
    <Usecontext>
     <App />
    </Usecontext>
    </Provider>
 
)
