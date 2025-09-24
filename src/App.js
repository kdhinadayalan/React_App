import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Help from './pages/Help';
import Play from './pages/Word';
import NotFound from './pages/not-found'; 
import './App.css';

function App() {
  return (
    <Router>
      <div className="front-page">
        <h1 className="H1-tag">Charades Game</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/word" element={<Play />} />
          <Route path="/help" element={<Help />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
