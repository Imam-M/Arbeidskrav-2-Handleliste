function ShoppingItem({ vare, toggleKjøpt, endreAntall }) {
    return (
        <li className={vare.bought ? 'bought' : ''}>
            <input
                type="checkbox"
                checked={vare.bought}
                onChange={() => toggleKjøpt(vare.id)}
            ></input>
            <span>{vare.name}</span>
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