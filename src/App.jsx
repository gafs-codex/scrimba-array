import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
import './array.css'

function App() {
  const [myFavoriteThings, setMyFavoriteThings] = useState([])
  const allFavoriteThings = ["💦🌹", "😺", "💡🫖", "🔥🧤", "🟤🎁",
    "🐴", "🍎🥧", "🚪🔔", "🛷🔔", "🥩🍝"]
  const thingsElements = myFavoriteThings.map((thing) => {
    return <p key={thing}>{thing}</p>
  })

  function addFavoriteThing() {
    setMyFavoriteThings((prev) => {
      return [...prev, allFavoriteThings[prev.length]]
    })
  }
  console.log(thingsElements);
  return (
    <main>
      <button onClick={addFavoriteThing}>Add item</button>
      <section aria-live="polite">
        {thingsElements}
      </section>
    </main>
  )
}

export default App
