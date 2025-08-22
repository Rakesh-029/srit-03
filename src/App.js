import React from "react";
import Home from "./component/Home.js";
import Counter from "./Counter.js";
import Player from "./player.js";

function App() {
  return (
    <>
      <div>
        <h1>Fruit List</h1>
        <Home />
        <Counter />
        <Player>
        </Player>
      </div>
    </>
  );
}

exporet default App;

// import React from "react";
// import Home from "./component/Home";
// import {BrowserRouter as Router,Routes,Route } from 'react-router'
// import Counter from "./component/Counter";

// function App() {
//   React(
//     <Router>

//     </Router>
//     <>
//     <Router ></Router>
//     </>
//   )
// }
