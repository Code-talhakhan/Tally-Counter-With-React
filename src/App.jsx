import './App.css'
import { useState } from "react"

function App() {
  const [number, setnumber] = useState(0)
 
  return (
    <div className="container">
      <div className="counter-card">
        <header className="card-header">
          <span className="subtitle">Productivity Tool</span>
          <h2 className="title">Tally Counter</h2>
        </header>
        
        <div className="display-section">
          <h1 className="number-glow">{number}</h1>
        </div>
        
        <div className="control-panel">
          <button className="btn btn-sub" onClick={() => setnumber(number - 1)}>
            <span className="icon">−</span> Decrease
          </button>
          
          <button className="btn btn-reset" onClick={() => setnumber(0)}>
            Reset
          </button>

          <button className="btn btn-add" onClick={() => setnumber(number + 1)}>
            <span className="icon">+</span> Increase
          </button>
        </div>

        <hr className="divider" />

        <footer className="card-footer">
          <h3>About Tally Counter</h3>
          <p>A minimalist utility designed for tracking repetitions, monitoring habits, or managing inventory with precision and ease.</p>
        </footer>
      </div>
    </div>
  )
}

export default App