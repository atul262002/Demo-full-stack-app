import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FormData from "./components/Forms";
import RenderData from "./components/RenderData";
import {BrowserRouter, Router , Route, Link} from "react-router-dom"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Router>
      <Route>
        <Link to ="/snippets">{RenderData}</Link>
      </Route>
    </Router>
    </BrowserRouter>
  </StrictMode>
)
