import ShoppingItem from "./ShoppingItem"

function ShoppingList({ varer, toggleKjøpt, endreAntall }) {
    return (
        <ul>
            {varer.map(vare => (
                <ShoppingItem
                    key={vare.id}
                    vare={vare}
                    toggleKjøpt={toggleKjøpt}
                    endreAntall={endreAntall}
                ></ShoppingItem>
            ))}
        </ul>
    )
}

export default ShoppingList