//viser en enkelt vare i listen
function ShoppingItem({ vare, toggleKjøpt, endreAntall }) {
    return (
        <li>
            {/* checkbox for å toggle varen som er kjøpt */}
            <input
                type="checkbox"
                checked={vare.bought}
                onChange={() => toggleKjøpt(vare.id)}
            ></input>
            <span>{vare.name}</span>
            {/* Tallfelt for å endre tallet i listen på en vare */}
            <input
                type="number"
                value={vare.quantity}
                min="1"
                onChange={e => {
                    const val = Number(e.target.value)
                    if (val >= 1) endreAntall(vare.id, val)
                }}
            />
        </li>
    )
}

export default ShoppingItem