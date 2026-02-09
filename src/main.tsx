import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'

//För att kunna använda React-router måste det först importeras
//npm install react-router (äldre versioner hette den react-router-dom)

//Vi lägger BrowserRouter som en wrapper kring hela applikationen. Det innebär att routing och navigering är
//tillgängligt i hela komponentträdet
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
