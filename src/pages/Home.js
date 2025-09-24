import React from "react"
import { Link } from "react-router-dom"
import "./Home.css";

export default function Home(){
    return(
        
       <div>
      <h2 className="h2">Welcome to Charades!</h2>
      <div className="welcome-txt">
        <Link to="/word" className="start-button">Start Game</Link>
        <Link to="/help" className="Help-button">Help</Link>
      </div>
    </div>

    )
}