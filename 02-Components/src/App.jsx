import './App.css'
import Card from './Card'

function App() {
  const user = "Raghav"
  const age = 22

  return (
  <div>
    <div>
      <h1>Hii, I'm {user}</h1>
      <h1>And I'm {age} Year Old</h1>
    </div>
    <div>{Card()}</div>
    </div>
  )
}

export default App