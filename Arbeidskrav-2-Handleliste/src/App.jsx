import { useState } from "react"
import AddForm from "./components/AddForm"
import ShoppingList from "./components/ShoppingList"

const startVarer = [
  { id: 1, name: 'Melk', quantity: 2, bought: false},
  { id: 2, name: 'Brød', quantity: 1, bought: true},
]

function App() {
  const [varer, setVarer] = useState(startVarer)

  function leggTilVare(name, quantity) {
    const vare = {
      id: Date.now(),
      name: name,
      quantity: Number(quantity),
      bought: false
    }
    setVarer([vare, ...varer])
  }

  function toggleKjøpt(id) {
    setVarer(varer.map(vare =>
      vare.id === id ? { ...vare, bought: !vare.bought } : vare
    ))
  }

  function endreAntall(id, quantity) {
    if (quantity < 1) return
    setVarer(varer.map(vare =>
      vare.id === id ? { ...vare, quantity: quantity} : vare
    ))
  }

  return (
    <main>
      <h1>Handleliste</h1>
      <AddForm leggTil={leggTilVare}></AddForm>
      <ShoppingList
      varer={varer}
      toggleKjøpt={toggleKjøpt}
      endreAntall={endreAntall}
      >
      </ShoppingList>
    </main>
  )
}

export default App