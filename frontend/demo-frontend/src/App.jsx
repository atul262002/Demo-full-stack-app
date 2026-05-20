import React , {useEffect, useState} from "react";
import FormData from "./components/Forms";
import RenderData from "./components/RenderData";
import {BrowserRouter, Router , Route, Link} from "react-router-dom"
function App(){
  return (
    <BrowserRouter>
    <Router>
      <Route>
        <Link to ="/snippets">snippets</Link>
      </Route>
    </Router>
    </BrowserRouter>
  )

}

export default App